import { ApolloServer, BaseContext } from '@apollo/server';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import {
  ApolloServerPluginLandingPageLocalDefault,
  ApolloServerPluginLandingPageProductionDefault,
} from '@apollo/server/plugin/landingPage/default';
import { expressMiddleware } from '@as-integrations/express5';
import Boom from '@hapi/boom';
import { getLogger } from '@ouestware/node-logger';
import { json } from 'body-parser';
import cors from 'cors';
import { Express } from 'express';
import { Server } from 'http';

import { resolvers, typeDefs } from './schema';
import { Services } from '~/services';
import { Auth } from '~/services/auth';
import { Neo4j } from '~/services/neo4j';
import { UserDto } from '~/types';

const schema = [
  'CREATE CONSTRAINT User_email_unique IF NOT EXISTS FOR (n:User) REQUIRE n.email IS UNIQUE',
  'CREATE CONSTRAINT User_id_unique IF NOT EXISTS FOR (n:User) REQUIRE n.id IS UNIQUE',
  'CREATE CONSTRAINT Session_id_unique IF NOT EXISTS FOR (n:Session) REQUIRE n.id IS UNIQUE',
  'CREATE CONSTRAINT Verification_id_unique IF NOT EXISTS FOR (n:Verification) REQUIRE n.id IS UNIQUE',
  'CREATE CONSTRAINT Jwks_id_unique IF NOT EXISTS FOR (n:Jwks) REQUIRE n.id IS UNIQUE',
  'CREATE CONSTRAINT Dataset_slug_unique IF NOT EXISTS FOR (n:Dataset) REQUIRE n.slug IS UNIQUE',
  'MERGE (d:Dataset {slug:" lux"}) SET d.name = "Luxembourg"',
];
export type GraphqlCoreContext = { req: Request; res: Response; user?: UserDto };

export async function initCoreGraphql(app: Express, httpServer: Server): Promise<void> {
  const log = getLogger('GraphQlCORE');
  const auth = Services.get(Auth);
  const neo4j = Services.get(Neo4j);

  log.info('Init CORE GraphQl schema');
  for (const query of schema) {
    await neo4j.getFirstResultQuery(query, {});
  }

  log.info('Init CORE GraphQl server');
  const server = new ApolloServer<BaseContext>({
    resolvers,
    typeDefs,
    logger: log,
    introspection: true,
    plugins: [
      ApolloServerPluginDrainHttpServer({ httpServer }),
      process.env.NODE_ENV === 'production'
        ? ApolloServerPluginLandingPageProductionDefault()
        : ApolloServerPluginLandingPageLocalDefault(),
    ],
  });

  // Starting the server
  log.debug('Starting CORE Apollo server');
  await server.start();

  // Add the server to express
  app.use(
    `/api/graphql`,
    cors<cors.CorsRequest>(),
    json(),
    async (req, res, next) => {
      try {
        const user = await auth?.getRequestUser(req);
        res.locals.user = user;
        return next();
      } catch (error) {
        if (Boom.isBoom(error)) {
          const { statusCode, payload } = error.output;
          return res.status(statusCode).json(payload);
        }
        return next(error);
      }
    },
    expressMiddleware(server, {
      context: async ({ req, res }) => ({
        req,
        res,
        user: res.locals.user,
      }),
    }),
  );
}
