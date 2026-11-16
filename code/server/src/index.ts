import { getLogger } from '@ouestware/node-logger';
import express, { json, urlencoded } from 'express';
import http, { Server } from 'http';

import config from './config';
import { errorFilter } from './error';
import { initGraphql } from './graphql';
import { Services } from './services';
import { Auth } from './services/auth';
import { DatasetEdition } from './services/dataset/edition';

async function initServer() {
  const log = getLogger('Server');
  const dataset = Services.get(DatasetEdition);
  const auth = Services.get(Auth);
  try {
    log.info('Init Express');
    const app = express();
    app.set('trust proxy', true);

    // Generic filter to handler errors
    app.use(errorFilter);

    app.all('/api/auth/*splat', auth.getExpressHandler());

    app.use(urlencoded({ extended: true }));
    app.use(json());

    // Create a server
    const server: Server = http.createServer(app);

    // Register GraphQL
    await initGraphql(app, server);
    // Reset db state (ie release all locks)
    await dataset.releaseIndexingPendingModificationLockNode();

    // Start the server
    server.listen(config.server.port, () => log.info(`Server listening at http://localhost:${config.server.port}`));
  } catch (error) {
    log.error('Error while starting the server', error);
  }
}

initServer();
