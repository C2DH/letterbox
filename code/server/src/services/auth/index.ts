import Boom from '@hapi/boom';
import { getLogger } from '@ouestware/node-logger';
import { betterAuth } from 'better-auth';
import { toNodeHandler } from 'better-auth/node';
import { admin, testUtils } from 'better-auth/plugins';
import { Request } from 'express';
import { inject, singleton } from 'tsyringe';

import config from '../../config';
import { Mailer } from '../mailer';
import { Neo4j } from '../neo4j';
import { neo4jAdapter } from './neo4j-adapter';
import { ROLES, Role, UserDto } from '~/types';

@singleton()
export class Auth {
  /**
   * The logger
   */
  private log = getLogger('Auth');

  /**
   * Better-auth instance
   */
  betterAuth;

  /**
   * Default constructor
   */
  constructor(
    @inject(Neo4j) public neo4j: Neo4j,
    @inject(Mailer) public mailer: Mailer,
  ) {
    this.log.info('Auth intialization', config.server);
    this.betterAuth = betterAuth({
      secret: config.server.secret,
      baseURL: config.server.baseUrl,
      basePath: 'api/auth',
      advanced: {
        disableCSRFCheck: process.env.MODE === 'dev',
        useSecureCookies: config.server.ssl,
      },
      database: neo4jAdapter(config.neo4j),
      trustedOrigins: [config.server.baseUrl],
      emailAndPassword: {
        enabled: true,
        requireEmailVerification: true,
        sendResetPassword: async ({ user, url }) => {
          this.log.debug('Sending forgot password', { user });
          await this.mailer.userForgotPassword(user, url);
        },
      },
      emailVerification: {
        sendOnSignUp: true,
        autoSignInAfterVerification: true,
        sendVerificationEmail: async ({ user, url, token }) => {
          this.log.debug('Sending email verification', { user, url, token });
          await this.mailer.userConfirmation(user, url);
        },
      },
      plugins: [admin({ defaultRole: 'user' }), ...(process.env.NODE_ENV === 'test' ? [testUtils()] : [])],
    });
  }

  /**
   * Get the express handler of better-auth
   */
  getExpressHandler() {
    this.log.info('Getting express handler');
    return toNodeHandler(this.betterAuth);
  }

  /**
   * Get the connected user from the request.
   */
  async getRequestUser(request: Request): Promise<UserDto | null> {
    const session = await this.betterAuth.api.getSession({
      headers: new Headers(request.headers as unknown as Headers),
    });
    if (!session || !session.user) return null;

    return this.getUserById(session.user.id);
  }

  /**
   * Get the connected user from the request.
   */
  async getUserOrThrow(request: Request): Promise<UserDto> {
    // Check for token first
    const user = await this.getRequestUser(request);
    if (!user) throw Boom.unauthorized();
    return user;
  }

  /**
   * Get a user
   */
  async getUserById(userId: string): Promise<UserDto | null> {
    // Run the query
    return await this.neo4j.getFirstResultQuery<UserDto>(
      `MATCH (u:User { id: $userId}) RETURN  u { .*, datasets:  apoc.map.fromPairs([(u)-[r:HAS_ACCESS]->(d:Dataset) | [d.slug, r.role]])} AS result`,
      { userId },
    );
  }

  /**
   * List users.
   */
  async listUser(params: {
    searchValue?: string;
    userIds?: string[];
    inDataset?: string;
    notInDataset?: string;
    offset?: number;
    size?: number;
  }): Promise<UserDto[]> {
    // Building the where clause
    const wheres = [];
    if (params.searchValue)
      wheres.push('(lower(u.name) CONTAINS lower($searchValue) OR lower(u.email) CONTAINS lower($searchValue))');
    if (params.userIds && params.userIds.length) wheres.push('u.id IN $userIds');
    if (params.inDataset) wheres.push('exists((u)-[:HAS_ACCESS]->(:Dataset {slug: $inDataset}))');
    if (params.notInDataset) wheres.push('NOT exists((u)-[:HAS_ACCESS]->(:Dataset {slug: $notInDataset}))');

    const where = wheres.length > 0 ? ` WHERE ${wheres.join(' AND ')}` : '';

    // Run the query
    return await this.neo4j.getResultQuery<UserDto>(
      `MATCH (u:User) 
       ${where} 
       RETURN  u { .*, datasets:  apoc.map.fromPairs([(u)-[r:HAS_ACCESS]->(d:Dataset) | [d.slug, r.role]])} AS result
       ORDER BY lower(u.name) ASC
       SKIP $offset 
       LIMIT $size`,
      {
        offset: 0,
        size: 50,
        ...params,
      },
    );
  }

  /**
   * Update the role of user.
   */
  async updateUserRole(userId: string, role: UserDto['role']): Promise<void> {
    this.log.debug("Changing user's role", { userId, role });
    const result = await this.neo4j.getFirstResultQuery<boolean>(
      `MATCH (u:User {id: $userId}) SET u.role = $role RETURN true`,
      {
        userId,
        role,
      },
    );
    if (!result) throw Boom.notFound(`User ${userId} not found`);
  }

  /**
   * Update the role of user on a dataset.
   * If role is null it means we remove the dataset from the record
   */
  async updateUserDatasetRole(userId: string, datasetSlug: string, role: Role | null): Promise<void> {
    this.log.debug("Changin user's dataset role", { userId, datasetSlug, role });
    const user = this.getUserById(userId);
    if (!user) throw Boom.notAcceptable(`User ${userId} not found`);

    if (!role) {
      const result = await this.neo4j.getFirstResultQuery<boolean>(
        'MATCH (u:User {id: $userId})-[r:HAS_ACCESS]->(d:Dataset {slug:$datasetSlug}) DELETE r RETURN true as result',
        { userId, datasetSlug },
      );
      if (!result) throw Boom.notFound(`Dataset ${datasetSlug} not found`);
    } else {
      const result = await this.neo4j.getFirstResultQuery<boolean>(
        `MATCH (u:User {id: $userId })
         MATCH (d:Dataset {slug:$datasetSlug})
         MERGE (u)-[r:HAS_ACCESS]->(d)
         SET r.role = $role
         RETURN true as result`,
        { userId, datasetSlug, role },
      );
      if (!result) throw Boom.notFound(`Dataset ${datasetSlug} not found`);
    }
  }

  /**
   * Returns the user role for the given dataset.
   */
  static getUserRole(user: UserDto, datasetSlug: string): Role | null {
    const userRole: Role | undefined = user.role === 'admin' ? 'admin' : user.datasets[datasetSlug];
    if (!ROLES.includes(userRole)) return null;
    return userRole;
  }

  static checkUserCanRead(user: UserDto | undefined, datasetSlug: string) {
    if (!user) throw Boom.unauthorized();
    const role = Auth.getUserRole(user, datasetSlug);
    if (!role) throw Boom.forbidden("Role 'reader is required");
  }

  static checkUserCanWrite(user: UserDto | undefined, datasetSlug: string) {
    if (!user) throw Boom.unauthorized();
    const role = Auth.getUserRole(user, datasetSlug);
    if (!role || role === 'reader') throw Boom.forbidden("Role 'writer is required");
  }

  static checkUserCanAdmin(user: UserDto | undefined, datasetSlug: string) {
    if (!user) throw Boom.unauthorized();
    const role = Auth.getUserRole(user, datasetSlug);
    if (!role || role !== 'admin') throw Boom.forbidden("Role 'admin is required");
  }
}
