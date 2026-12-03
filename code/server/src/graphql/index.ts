import { type Express } from 'express';
import { type Server } from 'http';

import { initCoreGraphql } from './core';
import { initDatasetGraphql } from './dataset';

export async function initGraphql(app: Express, httpServer: Server): Promise<void> {
  await initCoreGraphql(app, httpServer);
  await initDatasetGraphql(app, httpServer, 'lux');
}
