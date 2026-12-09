import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  generates: {
    './src/graphql/core/types.ts': {
      schema: './src/graphql/core/schema.graphql',
      plugins: ['typescript', 'typescript-resolvers'],
      config: {
        defaultScalarType: 'unknown',
        maybeValue: 'T | null',
        strictScalars: true,
        useIndexSignature: false,
        scalars: {
          RoleByDatasets: {
            input: "Record<string, 'admin' | 'writer'| 'reader'>",
            output: "Record<string, 'admin' | 'writer'| 'reader'>",
          },
        },
      },
    },
    './src/graphql/dataset/types.ts': {
      schema: ['./src/graphql/neo4j-scalar.graphql', './src/graphql/dataset/schema.graphql'],
      plugins: ['typescript', 'typescript-resolvers'],
      config: {
        defaultScalarType: 'unknown',
        maybeValue: 'T | null',
        strictScalars: false,
        useIndexSignature: false,
      },
    },
  },
};

export default config;
