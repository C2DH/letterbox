import { graphql } from '../generated/gql';

export const getUsersList = graphql(`
  query GetUsersList(
    $inDataset: String
    $userIds: [String!]
    $notInDataset: String
    $search: String
    $offset: Int = 0
  ) {
    result: listUsers(
      inDataset: $inDataset
      userIds: $userIds
      notInDataset: $notInDataset
      search: $search
      offset: $offset
    ) {
      ...UserFragment
    }
  }
`);

export const whoami = graphql(`
  query WhoAmI {
    result: whoami {
      ...UserFragment
    }
  }
`);

export const userChangeDatasetRole = graphql(`
  mutation UserChangeDatasetRole($userId: String!, $datasetSlug: String!, $role: DatatsetRole) {
    result: updateUserDatasetRole(userId: $userId, datasetSlug: $datasetSlug, role: $role)
  }
`);
