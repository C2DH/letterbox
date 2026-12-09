import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    fileParallelism: false,
    sequence: {
      concurrent: false,
    },
    include: ['test/**/[^_]*.test.ts'],
    env: {
      ELASTICSEARCH_INDEX_PREFIX: 'test_',
      NEO4J_URL: 'bolt://localhost:8687',
      BASE_URL: 'http://localhost/',
      NODE_ENV: 'test',
    },
    testTimeout: 10000,
  },
});
