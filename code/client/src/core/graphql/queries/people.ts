import { graphql } from '../generated/gql';

export const getPersonById = graphql(`
  query GetPersonById($id: ID!) {
    result: people(where: { id: { eq: $id } }) {
      id
      name
      otherNames
      tags
      verified
      deleted
      history {
        ...GraphEventFragment
      }
    }
  }
`);

export const getPersonItemsCounts = graphql(`
  query GetPersonItemsCount($id: ID!) {
    result: people(where: { id: { eq: $id } }) {
      ...PersonItemCounts
    }
  }
`);

export const getPersonItemsCountsWithCommons = graphql(`
  query GetPersonItemsCountWithCommon($id: ID!, $fromType: String!, $fromId: ID!) {
    result: people(where: { id: { eq: $id } }) {
      ...PersonItemCounts
      commonCount: commonCompaniesCount(type: $fromType, id: $fromId)
    }
  }
`);

export const getPersonCompanies = graphql(`
  query GetPersonCompanies($id: ID!, $skip: Int, $limit: Int) {
    result: people(where: { id: { eq: $id } }) {
      companies(skip: $skip, limit: $limit) {
        ...CompanyInline
      }
    }
  }
`);

export const getPersonAddresses = graphql(`
  query GetPersonAddresses($id: ID!, $skip: Int, $limit: Int) {
    result: people(where: { id: { eq: $id } }) {
      addresses(skip: $skip, limit: $limit) {
        ...AddressInline
      }
    }
  }
`);

export const getPersonMessages = graphql(`
  query GetPersonMessages($id: ID!, $skip: Int, $limit: Int) {
    result: people(where: { id: { eq: $id } }) {
      messages(skip: $skip, limit: $limit) {
        ...MessageInline
      }
    }
  }
`);

export const getPersonCountries = graphql(`
  query GetPersonCountries($id: ID!, $skip: Int, $limit: Int) {
    result: people(where: { id: { eq: $id } }) {
      countries(skip: $skip, limit: $limit) {
        ...CountryInline
      }
    }
  }
`);

export const getPersonPeople = graphql(`
  query GetPersonPeople($id: ID!, $skip: Int, $limit: Int) {
    result: people(where: { id: { eq: $id } }) {
      people(skip: $skip, limit: $limit) {
        ...PersonInline
      }
    }
  }
`);
