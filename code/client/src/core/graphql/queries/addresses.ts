import { graphql } from '../generated/gql';

export const getAddressById = graphql(`
  query GetAddressById($id: ID!) {
    result: addresses(where: { id: { eq: $id } }) {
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

export const getAddressItemsCounts = graphql(`
  query GetAddressItemsCount($id: ID!) {
    result: addresses(where: { id: { eq: $id } }) {
      ...AddressItemsCounts
    }
  }
`);

export const getAddressItemsCountsWithCommons = graphql(`
  query GetAddressItemsCountWithCommons($id: ID!, $fromType: String!, $fromId: ID!) {
    result: addresses(where: { id: { eq: $id } }) {
      ...AddressItemsCounts
      commonCount: commonCompaniesCount(type: $fromType, id: $fromId)
    }
  }
`);

export const getAddressCompanies = graphql(`
  query GetAddressCompanies($id: ID!, $skip: Int, $limit: Int) {
    result: addresses(where: { id: { eq: $id } }) {
      companies(skip: $skip, limit: $limit) {
        ...CompanyInline
      }
    }
  }
`);

export const getAddressCountries = graphql(`
  query GetAddressCountries($id: ID!, $skip: Int, $limit: Int) {
    result: addresses(where: { id: { eq: $id } }) {
      countries(skip: $skip, limit: $limit) {
        ...CountryInline
      }
    }
  }
`);

export const getAddressMessages = graphql(`
  query GetAddressMessages($id: ID!, $skip: Int, $limit: Int) {
    result: addresses(where: { id: { eq: $id } }) {
      messages(skip: $skip, limit: $limit) {
        ...MessageInline
      }
    }
  }
`);

export const getAddressPeople = graphql(`
  query GetAddressPeople($id: ID!, $skip: Int, $limit: Int) {
    result: addresses(where: { id: { eq: $id } }) {
      people(skip: $skip, limit: $limit) {
        ...PersonInline
      }
    }
  }
`);

export const getAddressAddresses = graphql(`
  query GetAddressAddresses($id: ID!, $skip: Int, $limit: Int) {
    result: addresses(where: { id: { eq: $id } }) {
      addresses(skip: $skip, limit: $limit) {
        ...AddressInline
      }
    }
  }
`);
