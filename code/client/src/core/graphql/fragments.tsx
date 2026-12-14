import { graphql } from './generated';

export const AddressInline = graphql(`
  fragment AddressInline on Address {
    id
    name
    tags
    deleted
    verified
  }
`);

export const AddressItemsCounts = graphql(`
  fragment AddressItemsCounts on Address {
    companiesCount
    countriesCount
    messagesCount
    peopleCount
    addressesCount
  }
`);

export const CompanyInline = graphql(`
  fragment CompanyInline on Company {
    id
    name
    years
    tags
    deleted
    verified
  }
`);

export const CompanyItemsCounts = graphql(`
  fragment CompanyItemsCounts on Company {
    addressesCount
    countriesCount
    messagesCount
    peopleCount
    companiesCount
  }
`);

export const CountryInline = graphql(`
  fragment CountryInline on Country {
    id
    name
    tags
    deleted
    verified
  }
`);

export const CountryItemsCounts = graphql(`
  fragment CountryItemsCounts on Country {
    addressesCount
    countriesCount
    companiesCount
    messagesCount
    peopleCount
  }
`);

export const MessageInline = graphql(`
  fragment MessageInline on Message {
    id
    year
    message
    addresses(limit: 5) {
      id
      name
    }
    companies(limit: 5) {
      id
      name
    }
    countries(limit: 5) {
      id
      name
    }
    people(limit: 5) {
      id
      name
    }
    tags
    deleted
    verified
    filename
    pageNumber
  }
`);

export const MessageItemsCounts = graphql(`
  fragment MessageItemsCounts on Message {
    addressesCount
    companiesCount
    countriesCount
    peopleCount
  }
`);

export const PersonInline = graphql(`
  fragment PersonInline on Person {
    id
    name
    tags
    deleted
    verified
  }
`);

export const PersonItemCounts = graphql(`
  fragment PersonItemCounts on Person {
    addressesCount
    companiesCount
    countriesCount
    messagesCount
    peopleCount
  }
`);

export const User = graphql(`
  fragment UserFragment on User {
    id
    name
    email
    image
    role
    datasets
  }
`);

export const NodeItem = graphql(`
  fragment NodeItemFragment on NodeItem {
    ... on Company {
      id
      name
    }
    ... on Address {
      id
      name
    }
    ... on Country {
      id
      name
    }
    ... on Person {
      id
      name
    }
    ... on Message {
      id
    }
  }
`);

export const GraphEvent = graphql(`
  fragment GraphEventFragment on GraphEvent {
    ... on GraphEventCreateNode {
      id
      date
      userId
      message {
        id
      }
    }
    ... on GraphEventLinkNode {
      id
      date
      userId
      message {
        id
      }
    }
    ... on GraphEventRenameNode {
      id
      date
      userId
      prevValue
      nextValue
    }
    ... on GraphEventChangeNodeType {
      id
      date
      userId
      prevNodeType
      prevNode {
        ...NodeItemFragment
      }
      nextNodeType
      nextNode {
        ...NodeItemFragment
      }
    }
    ... on GraphEventUnlinkNode {
      id
      date
      userId
      message {
        id
      }
    }
    ... on GraphEventDeleteNodes {
      id
      date
      userId
      nodes {
        ...NodeItemFragment
      }
    }
    ... on GraphEventMergeNodes {
      id
      date
      userId
      sourceNodes {
        ...NodeItemFragment
      }
      targetNode {
        ...NodeItemFragment
      }
    }
    ... on GraphEventSplitNodes {
      id
      date
      userId
      sourceNode {
        ...NodeItemFragment
      }
      targetNodes {
        ...NodeItemFragment
      }
    }
  }
`);
