import { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: ['http://localhost:4000/api/graphql', 'http://localhost:4000/api/lux/graphql'],
  documents: ['src/**/*.{ts,tsx}', '!src/core/graphql/generated/*'],
  generates: {
    './src/core/graphql/generated/': {
      preset: 'client',
      presetConfig: {
        fragmentMasking: false,
      },
      config: {
        dedupeFragments: true,
        maybeValue: 'T | null',
      },
    },
    './src/core/graphql/generated/types.ts': {
      plugins: ['typescript'],
      config: {
        maybeValue: 'T | null',
      },
    },
  },
  watch: true,
};

export default config;
