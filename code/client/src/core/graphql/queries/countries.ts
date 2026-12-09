import { graphql } from '../generated/gql';

export const getCountryById = graphql(`
  query GetCountryById($id: ID!) {
    result: countries(where: { id: { eq: $id } }) {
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

export const getCountryItemsCounts = graphql(`
  query GetCountryItemsCounts($id: ID!) {
    result: countries(where: { id: { eq: $id } }) {
      ...CountryItemsCounts
    }
  }
`);

export const getCountryItemsCountsWithCommons = graphql(`
  query GetCountryItemsCountsWithCommons($id: ID!, $fromType: String!, $fromId: ID!) {
    result: countries(where: { id: { eq: $id } }) {
      ...CountryItemsCounts
      commonCount: commonCompaniesCount(type: $fromType, id: $fromId)
    }
  }
`);

export const getCountryCompanies = graphql(`
  query GetCountryCompanies($id: ID!, $skip: Int, $limit: Int) {
    result: countries(where: { id: { eq: $id } }) {
      companies(skip: $skip, limit: $limit) {
        ...CompanyInline
      }
    }
  }
`);

export const getCountryAddresses = graphql(`
  query GetCountryAddresses($id: ID!, $skip: Int, $limit: Int) {
    result: countries(where: { id: { eq: $id } }) {
      addresses(skip: $skip, limit: $limit) {
        ...AddressInline
      }
    }
  }
`);

export const getCountryMessages = graphql(`
  query GetCountryMessages($id: ID!, $skip: Int, $limit: Int) {
    result: countries(where: { id: { eq: $id } }) {
      messages(skip: $skip, limit: $limit) {
        ...MessageInline
      }
    }
  }
`);

export const getCountryPeople = graphql(`
  query GetCountryPeople($id: ID!, $skip: Int, $limit: Int) {
    result: countries(where: { id: { eq: $id } }) {
      people(skip: $skip, limit: $limit) {
        ...PersonInline
      }
    }
  }
`);

export const getCountryCountries = graphql(`
  query GetCountryCountries($id: ID!, $skip: Int, $limit: Int) {
    result: countries(where: { id: { eq: $id } }) {
      countries(skip: $skip, limit: $limit) {
        ...CountryInline
      }
    }
  }
`);
