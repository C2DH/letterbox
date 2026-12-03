import { ApolloClient, ApolloLink, HttpLink, InMemoryCache, ServerError } from '@apollo/client';
import { ErrorLink } from '@apollo/client/link/error';
import { ApolloProvider as AP } from '@apollo/client/react';
import { type FC, type PropsWithChildren, useMemo } from 'react';

const errorLink = new ErrorLink(({ error }) => {
  if (ServerError.is(error) && error.statusCode === 401) {
    // redirect to sign-in page with a callback url
    const currentUrl = window.location.pathname + window.location.search;
    window.location.href = `/auth/sign-in?url=${currentUrl}`;
  }
});

/**
 * Build an instance of the apollo client for the dataset
 */
function getDatasetApolloCLient(datasetSlug: string) {
  const datasetLink = ApolloLink.from([errorLink, new HttpLink({ uri: `/api/${datasetSlug}/graphql` })]);
  const coreLink = ApolloLink.from([errorLink, new HttpLink({ uri: `/api/graphql` })]);
  const link = ApolloLink.split((operation) => operation.getContext().api === 'core', coreLink, datasetLink);

  const client = new ApolloClient({
    cache: new InMemoryCache(),
    link,
    defaultOptions: {
      watchQuery: {
        fetchPolicy: 'no-cache',
      },
      query: {
        fetchPolicy: 'no-cache',
      },
    },
  });
  return client;
}

/**
 * Apollo  client provider.
 */
export const ApolloProvider: FC<PropsWithChildren> = ({ children }) => {
  const apolloClient = useMemo(() => getDatasetApolloCLient('lux'), []);
  return <AP client={apolloClient}>{children}</AP>;
};
