import { ApolloServer } from '@apollo/server';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import {
  ApolloServerPluginLandingPageLocalDefault,
  ApolloServerPluginLandingPageProductionDefault,
} from '@apollo/server/plugin/landingPage/default';
import { expressMiddleware } from '@as-integrations/express5';
import Boom from '@hapi/boom';
import { Neo4jGraphQL } from '@neo4j/graphql';
import { getLogger } from '@ouestware/node-logger';
import { json } from 'body-parser';
import cors from 'cors';
import { Express } from 'express';
import { Server } from 'http';

import { GraphqlCoreContext } from '../core';
import { isIntrospectionQuery } from './introspection';
import { resolvers, typeDefs } from './schema';
import { Services } from '~/services';
import { Auth } from '~/services/auth';
import { Neo4j } from '~/services/neo4j';
import { UserDto } from '~/types';

export type GraphqlDatasetContext = GraphqlCoreContext & { user: UserDto; datasetSlug: string };

const constraints = ['CREATE CONSTRAINT GraphEvent_id_unique IF NOT EXISTS FOR (n:GraphEvent) REQUIRE n.id IS UNIQUE'];

export async function initDatasetGraphql(app: Express, httpServer: Server, datasetSlug: string): Promise<void> {
  const neo4j = Services.get(Neo4j);
  const log = getLogger(`GraphQl-${datasetSlug}`);
  const auth = Services.get(Auth);

  log.info('Init Dataset GraphQl server', datasetSlug);
  for (const query of constraints) {
    await neo4j.getFirstResultQuery(query, {});
  }

  log.debug('Create Neo4j GraphQl schema');
  const neoSchema = new Neo4jGraphQL({ typeDefs, resolvers, driver: neo4j.driver, debug: false, validate: true });
  const schema = await neoSchema.getSchema();
  await neoSchema.checkNeo4jCompat();
  await neoSchema.assertIndexesAndConstraints({
    driver: neo4j.driver,
    sessionConfig: { database: neo4j.database },
  });

  log.debug('Create Apollo server');
  const server = new ApolloServer({
    schema,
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
  log.debug('Starting Apollo server');
  await server.start();

  // Add the server to express
  app.use(
    `/api/${datasetSlug}/graphql`,
    cors<cors.CorsRequest>(),
    json(),
    async (req, res, next) => {
      try {
        const user = await auth?.getRequestUser(req);
        if (!user) {
          const request = req.method === 'GET' ? req.query : req.body;
          if (isIntrospectionQuery(request?.query, request?.operationName)) return next();
          throw Boom.unauthorized();
        }

        Auth.checkUserCanRead(user, datasetSlug);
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
        datasetSlug,
      }),
    }),
  );
}
