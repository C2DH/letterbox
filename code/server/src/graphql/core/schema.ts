import * as path from 'path';
import Boom from '@hapi/boom';
import { readFileSync } from 'node:fs';

import { type GraphqlCoreContext } from './index';
import { CoreRole, type Resolvers } from './types';
import { Services } from '~/services';
import { Auth } from '~/services/auth';

export const typeDefs = readFileSync(path.resolve(__dirname, './schema.graphql'), 'utf8');

const auth = Services.get(Auth);

/**
 * GraphQL schema resolvers
 */
export const resolvers: Resolvers<GraphqlCoreContext> = {
  Query: {
    /**
     * Returns the current user or null
     */
    whoami: (_root, _params, context, _info) => {
      if (!context.user) return null;

      return { ...context.user, role: context.user?.role === 'admin' ? CoreRole.Admin : CoreRole.User };
    },
    /**
     * Returns the current user or null
     */
    listUsers: async (_root, { search, userIds, inDataset, notInDataset, offset, size }, _context, _info) => {
      return (
        await auth.listUser({
          searchValue: search ?? undefined,
          userIds: userIds ?? undefined,
          inDataset: inDataset ?? undefined,
          notInDataset: notInDataset ?? undefined,
          offset: offset ?? 0,
          size: size ?? 50,
        })
      ).map((u) => ({ ...u, role: u.role === 'admin' ? CoreRole.Admin : CoreRole.User }));
    },
  },
  Mutation: {
    /**
     * Update the role of user
     */
    updateUserRole: async (_root, { userId, role }, context, _info) => {
      // Only an admin can do that
      if (context.user?.role !== 'admin') throw Boom.forbidden("Role 'admin is required");

      await auth.updateUserRole(userId, role);
      return true;
    },
    /**
     * Update the role of a user on a dataset
     */
    updateUserDatasetRole: async (_root, { userId, datasetSlug, role }, context, _info) => {
      // Only a dataset admin can do that
      Auth.checkUserCanAdmin(context.user, datasetSlug);

      await auth.updateUserDatasetRole(userId, datasetSlug, role || null);
      return true;
    },
  },
};
