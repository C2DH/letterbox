import { graphql } from '../generated/gql';

export const getMessageById = graphql(`
  query GetMessageById($id: ID!) {
    result: messages(where: { id: { eq: $id } }) {
      id
      year
      message
      filename
      pageNumber
      deleted
      history {
        ...GraphEventFragment
      }
    }
  }
`);

export const getMessageItemsCounts = graphql(`
  query GetMessageItemsCounts($id: ID!) {
    result: messages(where: { id: { eq: $id } }) {
      ...MessageItemsCounts
    }
  }
`);

export const getMessageCompanies = graphql(`
  query GetMessageCompanies($id: ID!, $skip: Int, $limit: Int) {
    result: messages(where: { id: { eq: $id } }) {
      companies(skip: $skip, limit: $limit) {
        ...CompanyInline
      }
    }
  }
`);

export const getMessageAddresses = graphql(`
  query GetMessageCountries($id: ID!, $skip: Int, $limit: Int) {
    result: messages(where: { id: { eq: $id } }) {
      addresses(skip: $skip, limit: $limit) {
        ...AddressInline
      }
    }
  }
`);

export const getMessagePeople = graphql(`
  query GetMessageMessages($id: ID!, $skip: Int, $limit: Int) {
    result: messages(where: { id: { eq: $id } }) {
      people(skip: $skip, limit: $limit) {
        ...PersonInline
      }
    }
  }
`);

export const getMessageCountries = graphql(`
  query GetMessagePeople($id: ID!, $skip: Int, $limit: Int) {
    result: messages(where: { id: { eq: $id } }) {
      countries(skip: $skip, limit: $limit) {
        ...CountryInline
      }
    }
  }
`);
