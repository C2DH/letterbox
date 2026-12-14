/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  fragment AddressInline on Address {\n    id\n    name\n    tags\n    deleted\n    verified\n  }\n": typeof types.AddressInlineFragmentDoc,
    "\n  fragment AddressItemsCounts on Address {\n    companiesCount\n    countriesCount\n    messagesCount\n    peopleCount\n    addressesCount\n  }\n": typeof types.AddressItemsCountsFragmentDoc,
    "\n  fragment CompanyInline on Company {\n    id\n    name\n    years\n    tags\n    deleted\n    verified\n  }\n": typeof types.CompanyInlineFragmentDoc,
    "\n  fragment CompanyItemsCounts on Company {\n    addressesCount\n    countriesCount\n    messagesCount\n    peopleCount\n    companiesCount\n  }\n": typeof types.CompanyItemsCountsFragmentDoc,
    "\n  fragment CountryInline on Country {\n    id\n    name\n    tags\n    deleted\n    verified\n  }\n": typeof types.CountryInlineFragmentDoc,
    "\n  fragment CountryItemsCounts on Country {\n    addressesCount\n    countriesCount\n    companiesCount\n    messagesCount\n    peopleCount\n  }\n": typeof types.CountryItemsCountsFragmentDoc,
    "\n  fragment MessageInline on Message {\n    id\n    year\n    message\n    addresses(limit: 5) {\n      id\n      name\n    }\n    companies(limit: 5) {\n      id\n      name\n    }\n    countries(limit: 5) {\n      id\n      name\n    }\n    people(limit: 5) {\n      id\n      name\n    }\n    tags\n    deleted\n    verified\n    filename\n    pageNumber\n  }\n": typeof types.MessageInlineFragmentDoc,
    "\n  fragment MessageItemsCounts on Message {\n    addressesCount\n    companiesCount\n    countriesCount\n    peopleCount\n  }\n": typeof types.MessageItemsCountsFragmentDoc,
    "\n  fragment PersonInline on Person {\n    id\n    name\n    tags\n    deleted\n    verified\n  }\n": typeof types.PersonInlineFragmentDoc,
    "\n  fragment PersonItemCounts on Person {\n    addressesCount\n    companiesCount\n    countriesCount\n    messagesCount\n    peopleCount\n  }\n": typeof types.PersonItemCountsFragmentDoc,
    "\n  fragment UserFragment on User {\n    id\n    name\n    email\n    image\n    role\n    datasets\n  }\n": typeof types.UserFragmentFragmentDoc,
    "\n  fragment NodeItemFragment on NodeItem {\n    ... on Company {\n      id\n      name\n    }\n    ... on Address {\n      id\n      name\n    }\n    ... on Country {\n      id\n      name\n    }\n    ... on Person {\n      id\n      name\n    }\n    ... on Message {\n      id\n    }\n  }\n": typeof types.NodeItemFragmentFragmentDoc,
    "\n  fragment GraphEventFragment on GraphEvent {\n    ... on GraphEventCreateNode {\n      id\n      date\n      userId\n      message {\n        id\n      }\n    }\n    ... on GraphEventLinkNode {\n      id\n      date\n      userId\n      message {\n        id\n      }\n    }\n    ... on GraphEventRenameNode {\n      id\n      date\n      userId\n      prevValue\n      nextValue\n    }\n    ... on GraphEventChangeNodeType {\n      id\n      date\n      userId\n      prevNodeType\n      prevNode {\n        ...NodeItemFragment\n      }\n      nextNodeType\n      nextNode {\n        ...NodeItemFragment\n      }\n    }\n    ... on GraphEventUnlinkNode {\n      id\n      date\n      userId\n      message {\n        id\n      }\n    }\n    ... on GraphEventDeleteNodes {\n      id\n      date\n      userId\n      nodes {\n        ...NodeItemFragment\n      }\n    }\n    ... on GraphEventMergeNodes {\n      id\n      date\n      userId\n      sourceNodes {\n        ...NodeItemFragment\n      }\n      targetNode {\n        ...NodeItemFragment\n      }\n    }\n    ... on GraphEventSplitNodes {\n      id\n      date\n      userId\n      sourceNode {\n        ...NodeItemFragment\n      }\n      targetNodes {\n        ...NodeItemFragment\n      }\n    }\n  }\n": typeof types.GraphEventFragmentFragmentDoc,
    "\n  mutation DeleteNodes($nodes: [NodeIdentification!]!) {\n    result: deleteNodes(nodes: $nodes)\n  }\n": typeof types.DeleteNodesDocument,
    "\n  mutation UnLinkNodeByTypeId($type: DataItemType!, $id: ID!, $messageId: ID!) {\n    result: unlinkNode(type: $type, id: $id, messageId: $messageId)\n  }\n": typeof types.UnLinkNodeByTypeIdDocument,
    "\n  mutation ChangeTypeByTypeId($type: DataItemType!, $id: ID!, $newType: DataItemType!) {\n    result: changeType(type: $type, id: $id, newType: $newType) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n": typeof types.ChangeTypeByTypeIdDocument,
    "\n  mutation RenameNode($type: DataItemType!, $id: ID!, $name: String!) {\n    result: renameNode(type: $type, id: $id, name: $name) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n": typeof types.RenameNodeDocument,
    "\n  mutation SplitByTypeId($type: DataItemType!, $id: ID!, $values: [String!]!) {\n    result: splitNode(type: $type, id: $id, values: $values) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n": typeof types.SplitByTypeIdDocument,
    "\n  mutation Merge($type: DataItemType!, $name: String!, $items: [NodeIdentification!]!) {\n    result: mergeNodes(type: $type, name: $name, nodes: $items) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n": typeof types.MergeDocument,
    "\n  mutation SetNodeTags($type: DataItemType!, $id: ID!, $tags: [String!]!) {\n    result: setNodeTags(type: $type, id: $id, tags: $tags) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n": typeof types.SetNodeTagsDocument,
    "\n  mutation SetNodeVerified($type: DataItemType!, $id: ID!, $verified: Boolean!) {\n    result: setNodeVerified(type: $type, id: $id, verified: $verified) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n": typeof types.SetNodeVerifiedDocument,
    "\n  query GetAddressById($id: ID!) {\n    result: addresses(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n": typeof types.GetAddressByIdDocument,
    "\n  query GetAddressItemsCount($id: ID!) {\n    result: addresses(where: { id: { eq: $id } }) {\n      ...AddressItemsCounts\n    }\n  }\n": typeof types.GetAddressItemsCountDocument,
    "\n  query GetAddressItemsCountWithCommons($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: addresses(where: { id: { eq: $id } }) {\n      ...AddressItemsCounts\n      commonCount: commonCompaniesCount(type: $fromType, id: $fromId)\n    }\n  }\n": typeof types.GetAddressItemsCountWithCommonsDocument,
    "\n  query GetAddressCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n": typeof types.GetAddressCompaniesDocument,
    "\n  query GetAddressCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n": typeof types.GetAddressCountriesDocument,
    "\n  query GetAddressMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n": typeof types.GetAddressMessagesDocument,
    "\n  query GetAddressPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n": typeof types.GetAddressPeopleDocument,
    "\n  query GetAddressAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n": typeof types.GetAddressAddressesDocument,
    "\n  query GetCompanyById($id: ID!) {\n    result: companies(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n": typeof types.GetCompanyByIdDocument,
    "\n  query GetCompanyItemsCount($id: ID!) {\n    result: companies(where: { id: { eq: $id } }) {\n      ...CompanyItemsCounts\n    }\n  }\n": typeof types.GetCompanyItemsCountDocument,
    "\n  query GetCompanyItemsCountWithCommons($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: companies(where: { id: { eq: $id } }) {\n      ...CompanyItemsCounts\n      commonCount: commonMessagesCount(type: $fromType, id: $fromId)\n    }\n  }\n": typeof types.GetCompanyItemsCountWithCommonsDocument,
    "\n  query GetCompanyAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n": typeof types.GetCompanyAddressesDocument,
    "\n  query GetCompanyCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n": typeof types.GetCompanyCountriesDocument,
    "\n  query GetCompanyMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n": typeof types.GetCompanyMessagesDocument,
    "\n  query GetCompanyPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n": typeof types.GetCompanyPeopleDocument,
    "\n  query GetCompanyCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n": typeof types.GetCompanyCompaniesDocument,
    "\n  query AggregateCompanies($filters: SearchFilters!) {\n    people: aggregate(itemType: company, field: people, size: 20, filters: $filters) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n    addresses: aggregate(itemType: company, field: addresses, size: 20, filters: $filters) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n    countries: aggregate(itemType: company, field: countries, size: 20, filters: $filters) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n": typeof types.AggregateCompaniesDocument,
    "\n  query GetCountryById($id: ID!) {\n    result: countries(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n": typeof types.GetCountryByIdDocument,
    "\n  query GetCountryItemsCounts($id: ID!) {\n    result: countries(where: { id: { eq: $id } }) {\n      ...CountryItemsCounts\n    }\n  }\n": typeof types.GetCountryItemsCountsDocument,
    "\n  query GetCountryItemsCountsWithCommons($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: countries(where: { id: { eq: $id } }) {\n      ...CountryItemsCounts\n      commonCount: commonCompaniesCount(type: $fromType, id: $fromId)\n    }\n  }\n": typeof types.GetCountryItemsCountsWithCommonsDocument,
    "\n  query GetCountryCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n": typeof types.GetCountryCompaniesDocument,
    "\n  query GetCountryAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n": typeof types.GetCountryAddressesDocument,
    "\n  query GetCountryMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n": typeof types.GetCountryMessagesDocument,
    "\n  query GetCountryPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n": typeof types.GetCountryPeopleDocument,
    "\n  query GetCountryCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n": typeof types.GetCountryCountriesDocument,
    "\n  query CountItemsWithPendingModifications {\n    nbItems: countItemsWithPendingModifications\n    onGoingIndexation: indexingPendingModifications {\n      startTime\n      nbItems\n    }\n  }\n": typeof types.CountItemsWithPendingModificationsDocument,
    "\n  mutation Mutation {\n    result: indexPendingModifications {\n      message {\n        count\n        errors\n      }\n      company {\n        count\n        errors\n      }\n      person {\n        count\n        errors\n      }\n      address {\n        count\n        errors\n      }\n      country {\n        count\n        errors\n      }\n    }\n  }\n": typeof types.MutationDocument,
    "\n  query GetMessageById($id: ID!) {\n    result: messages(where: { id: { eq: $id } }) {\n      id\n      year\n      message\n      filename\n      pageNumber\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n": typeof types.GetMessageByIdDocument,
    "\n  query GetMessageItemsCounts($id: ID!) {\n    result: messages(where: { id: { eq: $id } }) {\n      ...MessageItemsCounts\n    }\n  }\n": typeof types.GetMessageItemsCountsDocument,
    "\n  query GetMessageCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n": typeof types.GetMessageCompaniesDocument,
    "\n  query GetMessageCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n": typeof types.GetMessageCountriesDocument,
    "\n  query GetMessageMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n": typeof types.GetMessageMessagesDocument,
    "\n  query GetMessagePeople($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n": typeof types.GetMessagePeopleDocument,
    "\n  query GetPersonById($id: ID!) {\n    result: people(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n": typeof types.GetPersonByIdDocument,
    "\n  query GetPersonItemsCount($id: ID!) {\n    result: people(where: { id: { eq: $id } }) {\n      ...PersonItemCounts\n    }\n  }\n": typeof types.GetPersonItemsCountDocument,
    "\n  query GetPersonItemsCountWithCommon($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: people(where: { id: { eq: $id } }) {\n      ...PersonItemCounts\n      commonCount: commonCompaniesCount(type: $fromType, id: $fromId)\n    }\n  }\n": typeof types.GetPersonItemsCountWithCommonDocument,
    "\n  query GetPersonCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n": typeof types.GetPersonCompaniesDocument,
    "\n  query GetPersonAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n": typeof types.GetPersonAddressesDocument,
    "\n  query GetPersonMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n": typeof types.GetPersonMessagesDocument,
    "\n  query GetPersonCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n": typeof types.GetPersonCountriesDocument,
    "\n  query GetPersonPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n": typeof types.GetPersonPeopleDocument,
    "\n  query SearchItems(\n    $itemType: DataItemType!\n    $filters: SearchFilters!\n    $includes: String = \"\"\n    $from: Int = 0\n    $limit: Int = 10\n    $sortBy: [SortBy!] = []\n  ) {\n    search(\n      itemType: $itemType\n      filters: $filters\n      limit: $limit\n      includes: $includes\n      from: $from\n      sortBy: $sortBy\n    ) {\n      total\n      results {\n        ... on Company {\n          ...CompanyInline\n        }\n        ... on Address {\n          ...AddressInline\n        }\n        ... on Country {\n          ...CountryInline\n        }\n        ... on Message {\n          ...MessageInline\n        }\n        ... on Person {\n          ...PersonInline\n        }\n      }\n    }\n  }\n": typeof types.SearchItemsDocument,
    "\n  query AggregateItems(\n    $itemType: DataItemType!\n    $field: AggregationFields!\n    $filters: SearchFilters!\n    $query: String\n    $includes: String\n    $limit: Int = 10\n  ) {\n    aggregate(\n      itemType: $itemType\n      field: $field\n      filters: $filters\n      query: $query\n      includes: $includes\n      size: $limit\n    ) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n": typeof types.AggregateItemsDocument,
    "\n  query QueryMessagesTimeline($itemType: DataItemType!, $filters: SearchFilters!) {\n    aggregate(itemType: $itemType, field: year, filters: $filters, size: 1000) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n": typeof types.QueryMessagesTimelineDocument,
    "\n  query QueryItemsTimeline($itemType: DataItemType!, $filters: SearchFilters!) {\n    aggregate(itemType: $itemType, field: years, filters: $filters, size: 1000) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n": typeof types.QueryItemsTimelineDocument,
    "\n  query GetUsersList(\n    $inDataset: String\n    $userIds: [String!]\n    $notInDataset: String\n    $search: String\n    $offset: Int = 0\n  ) {\n    result: listUsers(\n      inDataset: $inDataset\n      userIds: $userIds\n      notInDataset: $notInDataset\n      search: $search\n      offset: $offset\n    ) {\n      ...UserFragment\n    }\n  }\n": typeof types.GetUsersListDocument,
    "\n  query WhoAmI {\n    result: whoami {\n      ...UserFragment\n    }\n  }\n": typeof types.WhoAmIDocument,
    "\n  mutation UserChangeDatasetRole($userId: String!, $datasetSlug: String!, $role: DatatsetRole) {\n    result: updateUserDatasetRole(userId: $userId, datasetSlug: $datasetSlug, role: $role)\n  }\n": typeof types.UserChangeDatasetRoleDocument,
};
const documents: Documents = {
    "\n  fragment AddressInline on Address {\n    id\n    name\n    tags\n    deleted\n    verified\n  }\n": types.AddressInlineFragmentDoc,
    "\n  fragment AddressItemsCounts on Address {\n    companiesCount\n    countriesCount\n    messagesCount\n    peopleCount\n    addressesCount\n  }\n": types.AddressItemsCountsFragmentDoc,
    "\n  fragment CompanyInline on Company {\n    id\n    name\n    years\n    tags\n    deleted\n    verified\n  }\n": types.CompanyInlineFragmentDoc,
    "\n  fragment CompanyItemsCounts on Company {\n    addressesCount\n    countriesCount\n    messagesCount\n    peopleCount\n    companiesCount\n  }\n": types.CompanyItemsCountsFragmentDoc,
    "\n  fragment CountryInline on Country {\n    id\n    name\n    tags\n    deleted\n    verified\n  }\n": types.CountryInlineFragmentDoc,
    "\n  fragment CountryItemsCounts on Country {\n    addressesCount\n    countriesCount\n    companiesCount\n    messagesCount\n    peopleCount\n  }\n": types.CountryItemsCountsFragmentDoc,
    "\n  fragment MessageInline on Message {\n    id\n    year\n    message\n    addresses(limit: 5) {\n      id\n      name\n    }\n    companies(limit: 5) {\n      id\n      name\n    }\n    countries(limit: 5) {\n      id\n      name\n    }\n    people(limit: 5) {\n      id\n      name\n    }\n    tags\n    deleted\n    verified\n    filename\n    pageNumber\n  }\n": types.MessageInlineFragmentDoc,
    "\n  fragment MessageItemsCounts on Message {\n    addressesCount\n    companiesCount\n    countriesCount\n    peopleCount\n  }\n": types.MessageItemsCountsFragmentDoc,
    "\n  fragment PersonInline on Person {\n    id\n    name\n    tags\n    deleted\n    verified\n  }\n": types.PersonInlineFragmentDoc,
    "\n  fragment PersonItemCounts on Person {\n    addressesCount\n    companiesCount\n    countriesCount\n    messagesCount\n    peopleCount\n  }\n": types.PersonItemCountsFragmentDoc,
    "\n  fragment UserFragment on User {\n    id\n    name\n    email\n    image\n    role\n    datasets\n  }\n": types.UserFragmentFragmentDoc,
    "\n  fragment NodeItemFragment on NodeItem {\n    ... on Company {\n      id\n      name\n    }\n    ... on Address {\n      id\n      name\n    }\n    ... on Country {\n      id\n      name\n    }\n    ... on Person {\n      id\n      name\n    }\n    ... on Message {\n      id\n    }\n  }\n": types.NodeItemFragmentFragmentDoc,
    "\n  fragment GraphEventFragment on GraphEvent {\n    ... on GraphEventCreateNode {\n      id\n      date\n      userId\n      message {\n        id\n      }\n    }\n    ... on GraphEventLinkNode {\n      id\n      date\n      userId\n      message {\n        id\n      }\n    }\n    ... on GraphEventRenameNode {\n      id\n      date\n      userId\n      prevValue\n      nextValue\n    }\n    ... on GraphEventChangeNodeType {\n      id\n      date\n      userId\n      prevNodeType\n      prevNode {\n        ...NodeItemFragment\n      }\n      nextNodeType\n      nextNode {\n        ...NodeItemFragment\n      }\n    }\n    ... on GraphEventUnlinkNode {\n      id\n      date\n      userId\n      message {\n        id\n      }\n    }\n    ... on GraphEventDeleteNodes {\n      id\n      date\n      userId\n      nodes {\n        ...NodeItemFragment\n      }\n    }\n    ... on GraphEventMergeNodes {\n      id\n      date\n      userId\n      sourceNodes {\n        ...NodeItemFragment\n      }\n      targetNode {\n        ...NodeItemFragment\n      }\n    }\n    ... on GraphEventSplitNodes {\n      id\n      date\n      userId\n      sourceNode {\n        ...NodeItemFragment\n      }\n      targetNodes {\n        ...NodeItemFragment\n      }\n    }\n  }\n": types.GraphEventFragmentFragmentDoc,
    "\n  mutation DeleteNodes($nodes: [NodeIdentification!]!) {\n    result: deleteNodes(nodes: $nodes)\n  }\n": types.DeleteNodesDocument,
    "\n  mutation UnLinkNodeByTypeId($type: DataItemType!, $id: ID!, $messageId: ID!) {\n    result: unlinkNode(type: $type, id: $id, messageId: $messageId)\n  }\n": types.UnLinkNodeByTypeIdDocument,
    "\n  mutation ChangeTypeByTypeId($type: DataItemType!, $id: ID!, $newType: DataItemType!) {\n    result: changeType(type: $type, id: $id, newType: $newType) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n": types.ChangeTypeByTypeIdDocument,
    "\n  mutation RenameNode($type: DataItemType!, $id: ID!, $name: String!) {\n    result: renameNode(type: $type, id: $id, name: $name) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n": types.RenameNodeDocument,
    "\n  mutation SplitByTypeId($type: DataItemType!, $id: ID!, $values: [String!]!) {\n    result: splitNode(type: $type, id: $id, values: $values) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n": types.SplitByTypeIdDocument,
    "\n  mutation Merge($type: DataItemType!, $name: String!, $items: [NodeIdentification!]!) {\n    result: mergeNodes(type: $type, name: $name, nodes: $items) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n": types.MergeDocument,
    "\n  mutation SetNodeTags($type: DataItemType!, $id: ID!, $tags: [String!]!) {\n    result: setNodeTags(type: $type, id: $id, tags: $tags) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n": types.SetNodeTagsDocument,
    "\n  mutation SetNodeVerified($type: DataItemType!, $id: ID!, $verified: Boolean!) {\n    result: setNodeVerified(type: $type, id: $id, verified: $verified) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n": types.SetNodeVerifiedDocument,
    "\n  query GetAddressById($id: ID!) {\n    result: addresses(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n": types.GetAddressByIdDocument,
    "\n  query GetAddressItemsCount($id: ID!) {\n    result: addresses(where: { id: { eq: $id } }) {\n      ...AddressItemsCounts\n    }\n  }\n": types.GetAddressItemsCountDocument,
    "\n  query GetAddressItemsCountWithCommons($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: addresses(where: { id: { eq: $id } }) {\n      ...AddressItemsCounts\n      commonCount: commonCompaniesCount(type: $fromType, id: $fromId)\n    }\n  }\n": types.GetAddressItemsCountWithCommonsDocument,
    "\n  query GetAddressCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n": types.GetAddressCompaniesDocument,
    "\n  query GetAddressCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n": types.GetAddressCountriesDocument,
    "\n  query GetAddressMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n": types.GetAddressMessagesDocument,
    "\n  query GetAddressPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n": types.GetAddressPeopleDocument,
    "\n  query GetAddressAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n": types.GetAddressAddressesDocument,
    "\n  query GetCompanyById($id: ID!) {\n    result: companies(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n": types.GetCompanyByIdDocument,
    "\n  query GetCompanyItemsCount($id: ID!) {\n    result: companies(where: { id: { eq: $id } }) {\n      ...CompanyItemsCounts\n    }\n  }\n": types.GetCompanyItemsCountDocument,
    "\n  query GetCompanyItemsCountWithCommons($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: companies(where: { id: { eq: $id } }) {\n      ...CompanyItemsCounts\n      commonCount: commonMessagesCount(type: $fromType, id: $fromId)\n    }\n  }\n": types.GetCompanyItemsCountWithCommonsDocument,
    "\n  query GetCompanyAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n": types.GetCompanyAddressesDocument,
    "\n  query GetCompanyCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n": types.GetCompanyCountriesDocument,
    "\n  query GetCompanyMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n": types.GetCompanyMessagesDocument,
    "\n  query GetCompanyPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n": types.GetCompanyPeopleDocument,
    "\n  query GetCompanyCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n": types.GetCompanyCompaniesDocument,
    "\n  query AggregateCompanies($filters: SearchFilters!) {\n    people: aggregate(itemType: company, field: people, size: 20, filters: $filters) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n    addresses: aggregate(itemType: company, field: addresses, size: 20, filters: $filters) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n    countries: aggregate(itemType: company, field: countries, size: 20, filters: $filters) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n": types.AggregateCompaniesDocument,
    "\n  query GetCountryById($id: ID!) {\n    result: countries(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n": types.GetCountryByIdDocument,
    "\n  query GetCountryItemsCounts($id: ID!) {\n    result: countries(where: { id: { eq: $id } }) {\n      ...CountryItemsCounts\n    }\n  }\n": types.GetCountryItemsCountsDocument,
    "\n  query GetCountryItemsCountsWithCommons($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: countries(where: { id: { eq: $id } }) {\n      ...CountryItemsCounts\n      commonCount: commonCompaniesCount(type: $fromType, id: $fromId)\n    }\n  }\n": types.GetCountryItemsCountsWithCommonsDocument,
    "\n  query GetCountryCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n": types.GetCountryCompaniesDocument,
    "\n  query GetCountryAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n": types.GetCountryAddressesDocument,
    "\n  query GetCountryMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n": types.GetCountryMessagesDocument,
    "\n  query GetCountryPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n": types.GetCountryPeopleDocument,
    "\n  query GetCountryCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n": types.GetCountryCountriesDocument,
    "\n  query CountItemsWithPendingModifications {\n    nbItems: countItemsWithPendingModifications\n    onGoingIndexation: indexingPendingModifications {\n      startTime\n      nbItems\n    }\n  }\n": types.CountItemsWithPendingModificationsDocument,
    "\n  mutation Mutation {\n    result: indexPendingModifications {\n      message {\n        count\n        errors\n      }\n      company {\n        count\n        errors\n      }\n      person {\n        count\n        errors\n      }\n      address {\n        count\n        errors\n      }\n      country {\n        count\n        errors\n      }\n    }\n  }\n": types.MutationDocument,
    "\n  query GetMessageById($id: ID!) {\n    result: messages(where: { id: { eq: $id } }) {\n      id\n      year\n      message\n      filename\n      pageNumber\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n": types.GetMessageByIdDocument,
    "\n  query GetMessageItemsCounts($id: ID!) {\n    result: messages(where: { id: { eq: $id } }) {\n      ...MessageItemsCounts\n    }\n  }\n": types.GetMessageItemsCountsDocument,
    "\n  query GetMessageCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n": types.GetMessageCompaniesDocument,
    "\n  query GetMessageCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n": types.GetMessageCountriesDocument,
    "\n  query GetMessageMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n": types.GetMessageMessagesDocument,
    "\n  query GetMessagePeople($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n": types.GetMessagePeopleDocument,
    "\n  query GetPersonById($id: ID!) {\n    result: people(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n": types.GetPersonByIdDocument,
    "\n  query GetPersonItemsCount($id: ID!) {\n    result: people(where: { id: { eq: $id } }) {\n      ...PersonItemCounts\n    }\n  }\n": types.GetPersonItemsCountDocument,
    "\n  query GetPersonItemsCountWithCommon($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: people(where: { id: { eq: $id } }) {\n      ...PersonItemCounts\n      commonCount: commonCompaniesCount(type: $fromType, id: $fromId)\n    }\n  }\n": types.GetPersonItemsCountWithCommonDocument,
    "\n  query GetPersonCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n": types.GetPersonCompaniesDocument,
    "\n  query GetPersonAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n": types.GetPersonAddressesDocument,
    "\n  query GetPersonMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n": types.GetPersonMessagesDocument,
    "\n  query GetPersonCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n": types.GetPersonCountriesDocument,
    "\n  query GetPersonPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n": types.GetPersonPeopleDocument,
    "\n  query SearchItems(\n    $itemType: DataItemType!\n    $filters: SearchFilters!\n    $includes: String = \"\"\n    $from: Int = 0\n    $limit: Int = 10\n    $sortBy: [SortBy!] = []\n  ) {\n    search(\n      itemType: $itemType\n      filters: $filters\n      limit: $limit\n      includes: $includes\n      from: $from\n      sortBy: $sortBy\n    ) {\n      total\n      results {\n        ... on Company {\n          ...CompanyInline\n        }\n        ... on Address {\n          ...AddressInline\n        }\n        ... on Country {\n          ...CountryInline\n        }\n        ... on Message {\n          ...MessageInline\n        }\n        ... on Person {\n          ...PersonInline\n        }\n      }\n    }\n  }\n": types.SearchItemsDocument,
    "\n  query AggregateItems(\n    $itemType: DataItemType!\n    $field: AggregationFields!\n    $filters: SearchFilters!\n    $query: String\n    $includes: String\n    $limit: Int = 10\n  ) {\n    aggregate(\n      itemType: $itemType\n      field: $field\n      filters: $filters\n      query: $query\n      includes: $includes\n      size: $limit\n    ) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n": types.AggregateItemsDocument,
    "\n  query QueryMessagesTimeline($itemType: DataItemType!, $filters: SearchFilters!) {\n    aggregate(itemType: $itemType, field: year, filters: $filters, size: 1000) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n": types.QueryMessagesTimelineDocument,
    "\n  query QueryItemsTimeline($itemType: DataItemType!, $filters: SearchFilters!) {\n    aggregate(itemType: $itemType, field: years, filters: $filters, size: 1000) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n": types.QueryItemsTimelineDocument,
    "\n  query GetUsersList(\n    $inDataset: String\n    $userIds: [String!]\n    $notInDataset: String\n    $search: String\n    $offset: Int = 0\n  ) {\n    result: listUsers(\n      inDataset: $inDataset\n      userIds: $userIds\n      notInDataset: $notInDataset\n      search: $search\n      offset: $offset\n    ) {\n      ...UserFragment\n    }\n  }\n": types.GetUsersListDocument,
    "\n  query WhoAmI {\n    result: whoami {\n      ...UserFragment\n    }\n  }\n": types.WhoAmIDocument,
    "\n  mutation UserChangeDatasetRole($userId: String!, $datasetSlug: String!, $role: DatatsetRole) {\n    result: updateUserDatasetRole(userId: $userId, datasetSlug: $datasetSlug, role: $role)\n  }\n": types.UserChangeDatasetRoleDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment AddressInline on Address {\n    id\n    name\n    tags\n    deleted\n    verified\n  }\n"): (typeof documents)["\n  fragment AddressInline on Address {\n    id\n    name\n    tags\n    deleted\n    verified\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment AddressItemsCounts on Address {\n    companiesCount\n    countriesCount\n    messagesCount\n    peopleCount\n    addressesCount\n  }\n"): (typeof documents)["\n  fragment AddressItemsCounts on Address {\n    companiesCount\n    countriesCount\n    messagesCount\n    peopleCount\n    addressesCount\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CompanyInline on Company {\n    id\n    name\n    years\n    tags\n    deleted\n    verified\n  }\n"): (typeof documents)["\n  fragment CompanyInline on Company {\n    id\n    name\n    years\n    tags\n    deleted\n    verified\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CompanyItemsCounts on Company {\n    addressesCount\n    countriesCount\n    messagesCount\n    peopleCount\n    companiesCount\n  }\n"): (typeof documents)["\n  fragment CompanyItemsCounts on Company {\n    addressesCount\n    countriesCount\n    messagesCount\n    peopleCount\n    companiesCount\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CountryInline on Country {\n    id\n    name\n    tags\n    deleted\n    verified\n  }\n"): (typeof documents)["\n  fragment CountryInline on Country {\n    id\n    name\n    tags\n    deleted\n    verified\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CountryItemsCounts on Country {\n    addressesCount\n    countriesCount\n    companiesCount\n    messagesCount\n    peopleCount\n  }\n"): (typeof documents)["\n  fragment CountryItemsCounts on Country {\n    addressesCount\n    countriesCount\n    companiesCount\n    messagesCount\n    peopleCount\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment MessageInline on Message {\n    id\n    year\n    message\n    addresses(limit: 5) {\n      id\n      name\n    }\n    companies(limit: 5) {\n      id\n      name\n    }\n    countries(limit: 5) {\n      id\n      name\n    }\n    people(limit: 5) {\n      id\n      name\n    }\n    tags\n    deleted\n    verified\n    filename\n    pageNumber\n  }\n"): (typeof documents)["\n  fragment MessageInline on Message {\n    id\n    year\n    message\n    addresses(limit: 5) {\n      id\n      name\n    }\n    companies(limit: 5) {\n      id\n      name\n    }\n    countries(limit: 5) {\n      id\n      name\n    }\n    people(limit: 5) {\n      id\n      name\n    }\n    tags\n    deleted\n    verified\n    filename\n    pageNumber\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment MessageItemsCounts on Message {\n    addressesCount\n    companiesCount\n    countriesCount\n    peopleCount\n  }\n"): (typeof documents)["\n  fragment MessageItemsCounts on Message {\n    addressesCount\n    companiesCount\n    countriesCount\n    peopleCount\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment PersonInline on Person {\n    id\n    name\n    tags\n    deleted\n    verified\n  }\n"): (typeof documents)["\n  fragment PersonInline on Person {\n    id\n    name\n    tags\n    deleted\n    verified\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment PersonItemCounts on Person {\n    addressesCount\n    companiesCount\n    countriesCount\n    messagesCount\n    peopleCount\n  }\n"): (typeof documents)["\n  fragment PersonItemCounts on Person {\n    addressesCount\n    companiesCount\n    countriesCount\n    messagesCount\n    peopleCount\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment UserFragment on User {\n    id\n    name\n    email\n    image\n    role\n    datasets\n  }\n"): (typeof documents)["\n  fragment UserFragment on User {\n    id\n    name\n    email\n    image\n    role\n    datasets\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment NodeItemFragment on NodeItem {\n    ... on Company {\n      id\n      name\n    }\n    ... on Address {\n      id\n      name\n    }\n    ... on Country {\n      id\n      name\n    }\n    ... on Person {\n      id\n      name\n    }\n    ... on Message {\n      id\n    }\n  }\n"): (typeof documents)["\n  fragment NodeItemFragment on NodeItem {\n    ... on Company {\n      id\n      name\n    }\n    ... on Address {\n      id\n      name\n    }\n    ... on Country {\n      id\n      name\n    }\n    ... on Person {\n      id\n      name\n    }\n    ... on Message {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment GraphEventFragment on GraphEvent {\n    ... on GraphEventCreateNode {\n      id\n      date\n      userId\n      message {\n        id\n      }\n    }\n    ... on GraphEventLinkNode {\n      id\n      date\n      userId\n      message {\n        id\n      }\n    }\n    ... on GraphEventRenameNode {\n      id\n      date\n      userId\n      prevValue\n      nextValue\n    }\n    ... on GraphEventChangeNodeType {\n      id\n      date\n      userId\n      prevNodeType\n      prevNode {\n        ...NodeItemFragment\n      }\n      nextNodeType\n      nextNode {\n        ...NodeItemFragment\n      }\n    }\n    ... on GraphEventUnlinkNode {\n      id\n      date\n      userId\n      message {\n        id\n      }\n    }\n    ... on GraphEventDeleteNodes {\n      id\n      date\n      userId\n      nodes {\n        ...NodeItemFragment\n      }\n    }\n    ... on GraphEventMergeNodes {\n      id\n      date\n      userId\n      sourceNodes {\n        ...NodeItemFragment\n      }\n      targetNode {\n        ...NodeItemFragment\n      }\n    }\n    ... on GraphEventSplitNodes {\n      id\n      date\n      userId\n      sourceNode {\n        ...NodeItemFragment\n      }\n      targetNodes {\n        ...NodeItemFragment\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment GraphEventFragment on GraphEvent {\n    ... on GraphEventCreateNode {\n      id\n      date\n      userId\n      message {\n        id\n      }\n    }\n    ... on GraphEventLinkNode {\n      id\n      date\n      userId\n      message {\n        id\n      }\n    }\n    ... on GraphEventRenameNode {\n      id\n      date\n      userId\n      prevValue\n      nextValue\n    }\n    ... on GraphEventChangeNodeType {\n      id\n      date\n      userId\n      prevNodeType\n      prevNode {\n        ...NodeItemFragment\n      }\n      nextNodeType\n      nextNode {\n        ...NodeItemFragment\n      }\n    }\n    ... on GraphEventUnlinkNode {\n      id\n      date\n      userId\n      message {\n        id\n      }\n    }\n    ... on GraphEventDeleteNodes {\n      id\n      date\n      userId\n      nodes {\n        ...NodeItemFragment\n      }\n    }\n    ... on GraphEventMergeNodes {\n      id\n      date\n      userId\n      sourceNodes {\n        ...NodeItemFragment\n      }\n      targetNode {\n        ...NodeItemFragment\n      }\n    }\n    ... on GraphEventSplitNodes {\n      id\n      date\n      userId\n      sourceNode {\n        ...NodeItemFragment\n      }\n      targetNodes {\n        ...NodeItemFragment\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteNodes($nodes: [NodeIdentification!]!) {\n    result: deleteNodes(nodes: $nodes)\n  }\n"): (typeof documents)["\n  mutation DeleteNodes($nodes: [NodeIdentification!]!) {\n    result: deleteNodes(nodes: $nodes)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UnLinkNodeByTypeId($type: DataItemType!, $id: ID!, $messageId: ID!) {\n    result: unlinkNode(type: $type, id: $id, messageId: $messageId)\n  }\n"): (typeof documents)["\n  mutation UnLinkNodeByTypeId($type: DataItemType!, $id: ID!, $messageId: ID!) {\n    result: unlinkNode(type: $type, id: $id, messageId: $messageId)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ChangeTypeByTypeId($type: DataItemType!, $id: ID!, $newType: DataItemType!) {\n    result: changeType(type: $type, id: $id, newType: $newType) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation ChangeTypeByTypeId($type: DataItemType!, $id: ID!, $newType: DataItemType!) {\n    result: changeType(type: $type, id: $id, newType: $newType) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RenameNode($type: DataItemType!, $id: ID!, $name: String!) {\n    result: renameNode(type: $type, id: $id, name: $name) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation RenameNode($type: DataItemType!, $id: ID!, $name: String!) {\n    result: renameNode(type: $type, id: $id, name: $name) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation SplitByTypeId($type: DataItemType!, $id: ID!, $values: [String!]!) {\n    result: splitNode(type: $type, id: $id, values: $values) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation SplitByTypeId($type: DataItemType!, $id: ID!, $values: [String!]!) {\n    result: splitNode(type: $type, id: $id, values: $values) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation Merge($type: DataItemType!, $name: String!, $items: [NodeIdentification!]!) {\n    result: mergeNodes(type: $type, name: $name, nodes: $items) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation Merge($type: DataItemType!, $name: String!, $items: [NodeIdentification!]!) {\n    result: mergeNodes(type: $type, name: $name, nodes: $items) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation SetNodeTags($type: DataItemType!, $id: ID!, $tags: [String!]!) {\n    result: setNodeTags(type: $type, id: $id, tags: $tags) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation SetNodeTags($type: DataItemType!, $id: ID!, $tags: [String!]!) {\n    result: setNodeTags(type: $type, id: $id, tags: $tags) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation SetNodeVerified($type: DataItemType!, $id: ID!, $verified: Boolean!) {\n    result: setNodeVerified(type: $type, id: $id, verified: $verified) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation SetNodeVerified($type: DataItemType!, $id: ID!, $verified: Boolean!) {\n    result: setNodeVerified(type: $type, id: $id, verified: $verified) {\n      ... on Address {\n        ...AddressInline\n      }\n      ... on Company {\n        ...CompanyInline\n      }\n      ... on Country {\n        ...CountryInline\n      }\n      ... on Person {\n        ...PersonInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAddressById($id: ID!) {\n    result: addresses(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAddressById($id: ID!) {\n    result: addresses(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAddressItemsCount($id: ID!) {\n    result: addresses(where: { id: { eq: $id } }) {\n      ...AddressItemsCounts\n    }\n  }\n"): (typeof documents)["\n  query GetAddressItemsCount($id: ID!) {\n    result: addresses(where: { id: { eq: $id } }) {\n      ...AddressItemsCounts\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAddressItemsCountWithCommons($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: addresses(where: { id: { eq: $id } }) {\n      ...AddressItemsCounts\n      commonCount: commonCompaniesCount(type: $fromType, id: $fromId)\n    }\n  }\n"): (typeof documents)["\n  query GetAddressItemsCountWithCommons($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: addresses(where: { id: { eq: $id } }) {\n      ...AddressItemsCounts\n      commonCount: commonCompaniesCount(type: $fromType, id: $fromId)\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAddressCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAddressCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAddressCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAddressCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAddressMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAddressMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAddressPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAddressPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetAddressAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetAddressAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: addresses(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCompanyById($id: ID!) {\n    result: companies(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCompanyById($id: ID!) {\n    result: companies(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCompanyItemsCount($id: ID!) {\n    result: companies(where: { id: { eq: $id } }) {\n      ...CompanyItemsCounts\n    }\n  }\n"): (typeof documents)["\n  query GetCompanyItemsCount($id: ID!) {\n    result: companies(where: { id: { eq: $id } }) {\n      ...CompanyItemsCounts\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCompanyItemsCountWithCommons($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: companies(where: { id: { eq: $id } }) {\n      ...CompanyItemsCounts\n      commonCount: commonMessagesCount(type: $fromType, id: $fromId)\n    }\n  }\n"): (typeof documents)["\n  query GetCompanyItemsCountWithCommons($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: companies(where: { id: { eq: $id } }) {\n      ...CompanyItemsCounts\n      commonCount: commonMessagesCount(type: $fromType, id: $fromId)\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCompanyAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCompanyAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCompanyCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCompanyCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCompanyMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCompanyMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCompanyPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCompanyPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCompanyCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCompanyCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: companies(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query AggregateCompanies($filters: SearchFilters!) {\n    people: aggregate(itemType: company, field: people, size: 20, filters: $filters) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n    addresses: aggregate(itemType: company, field: addresses, size: 20, filters: $filters) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n    countries: aggregate(itemType: company, field: countries, size: 20, filters: $filters) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n"): (typeof documents)["\n  query AggregateCompanies($filters: SearchFilters!) {\n    people: aggregate(itemType: company, field: people, size: 20, filters: $filters) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n    addresses: aggregate(itemType: company, field: addresses, size: 20, filters: $filters) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n    countries: aggregate(itemType: company, field: countries, size: 20, filters: $filters) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCountryById($id: ID!) {\n    result: countries(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCountryById($id: ID!) {\n    result: countries(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCountryItemsCounts($id: ID!) {\n    result: countries(where: { id: { eq: $id } }) {\n      ...CountryItemsCounts\n    }\n  }\n"): (typeof documents)["\n  query GetCountryItemsCounts($id: ID!) {\n    result: countries(where: { id: { eq: $id } }) {\n      ...CountryItemsCounts\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCountryItemsCountsWithCommons($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: countries(where: { id: { eq: $id } }) {\n      ...CountryItemsCounts\n      commonCount: commonCompaniesCount(type: $fromType, id: $fromId)\n    }\n  }\n"): (typeof documents)["\n  query GetCountryItemsCountsWithCommons($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: countries(where: { id: { eq: $id } }) {\n      ...CountryItemsCounts\n      commonCount: commonCompaniesCount(type: $fromType, id: $fromId)\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCountryCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCountryCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCountryAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCountryAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCountryMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCountryMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCountryPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCountryPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCountryCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCountryCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: countries(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CountItemsWithPendingModifications {\n    nbItems: countItemsWithPendingModifications\n    onGoingIndexation: indexingPendingModifications {\n      startTime\n      nbItems\n    }\n  }\n"): (typeof documents)["\n  query CountItemsWithPendingModifications {\n    nbItems: countItemsWithPendingModifications\n    onGoingIndexation: indexingPendingModifications {\n      startTime\n      nbItems\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation Mutation {\n    result: indexPendingModifications {\n      message {\n        count\n        errors\n      }\n      company {\n        count\n        errors\n      }\n      person {\n        count\n        errors\n      }\n      address {\n        count\n        errors\n      }\n      country {\n        count\n        errors\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation Mutation {\n    result: indexPendingModifications {\n      message {\n        count\n        errors\n      }\n      company {\n        count\n        errors\n      }\n      person {\n        count\n        errors\n      }\n      address {\n        count\n        errors\n      }\n      country {\n        count\n        errors\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetMessageById($id: ID!) {\n    result: messages(where: { id: { eq: $id } }) {\n      id\n      year\n      message\n      filename\n      pageNumber\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetMessageById($id: ID!) {\n    result: messages(where: { id: { eq: $id } }) {\n      id\n      year\n      message\n      filename\n      pageNumber\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetMessageItemsCounts($id: ID!) {\n    result: messages(where: { id: { eq: $id } }) {\n      ...MessageItemsCounts\n    }\n  }\n"): (typeof documents)["\n  query GetMessageItemsCounts($id: ID!) {\n    result: messages(where: { id: { eq: $id } }) {\n      ...MessageItemsCounts\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetMessageCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetMessageCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetMessageCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetMessageCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetMessageMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetMessageMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetMessagePeople($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetMessagePeople($id: ID!, $skip: Int, $limit: Int) {\n    result: messages(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPersonById($id: ID!) {\n    result: people(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetPersonById($id: ID!) {\n    result: people(where: { id: { eq: $id } }) {\n      id\n      name\n      otherNames\n      tags\n      verified\n      deleted\n      history {\n        ...GraphEventFragment\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPersonItemsCount($id: ID!) {\n    result: people(where: { id: { eq: $id } }) {\n      ...PersonItemCounts\n    }\n  }\n"): (typeof documents)["\n  query GetPersonItemsCount($id: ID!) {\n    result: people(where: { id: { eq: $id } }) {\n      ...PersonItemCounts\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPersonItemsCountWithCommon($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: people(where: { id: { eq: $id } }) {\n      ...PersonItemCounts\n      commonCount: commonCompaniesCount(type: $fromType, id: $fromId)\n    }\n  }\n"): (typeof documents)["\n  query GetPersonItemsCountWithCommon($id: ID!, $fromType: String!, $fromId: ID!) {\n    result: people(where: { id: { eq: $id } }) {\n      ...PersonItemCounts\n      commonCount: commonCompaniesCount(type: $fromType, id: $fromId)\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPersonCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetPersonCompanies($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      companies(skip: $skip, limit: $limit) {\n        ...CompanyInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPersonAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetPersonAddresses($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      addresses(skip: $skip, limit: $limit) {\n        ...AddressInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPersonMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetPersonMessages($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      messages(skip: $skip, limit: $limit) {\n        ...MessageInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPersonCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetPersonCountries($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      countries(skip: $skip, limit: $limit) {\n        ...CountryInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetPersonPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetPersonPeople($id: ID!, $skip: Int, $limit: Int) {\n    result: people(where: { id: { eq: $id } }) {\n      people(skip: $skip, limit: $limit) {\n        ...PersonInline\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query SearchItems(\n    $itemType: DataItemType!\n    $filters: SearchFilters!\n    $includes: String = \"\"\n    $from: Int = 0\n    $limit: Int = 10\n    $sortBy: [SortBy!] = []\n  ) {\n    search(\n      itemType: $itemType\n      filters: $filters\n      limit: $limit\n      includes: $includes\n      from: $from\n      sortBy: $sortBy\n    ) {\n      total\n      results {\n        ... on Company {\n          ...CompanyInline\n        }\n        ... on Address {\n          ...AddressInline\n        }\n        ... on Country {\n          ...CountryInline\n        }\n        ... on Message {\n          ...MessageInline\n        }\n        ... on Person {\n          ...PersonInline\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query SearchItems(\n    $itemType: DataItemType!\n    $filters: SearchFilters!\n    $includes: String = \"\"\n    $from: Int = 0\n    $limit: Int = 10\n    $sortBy: [SortBy!] = []\n  ) {\n    search(\n      itemType: $itemType\n      filters: $filters\n      limit: $limit\n      includes: $includes\n      from: $from\n      sortBy: $sortBy\n    ) {\n      total\n      results {\n        ... on Company {\n          ...CompanyInline\n        }\n        ... on Address {\n          ...AddressInline\n        }\n        ... on Country {\n          ...CountryInline\n        }\n        ... on Message {\n          ...MessageInline\n        }\n        ... on Person {\n          ...PersonInline\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query AggregateItems(\n    $itemType: DataItemType!\n    $field: AggregationFields!\n    $filters: SearchFilters!\n    $query: String\n    $includes: String\n    $limit: Int = 10\n  ) {\n    aggregate(\n      itemType: $itemType\n      field: $field\n      filters: $filters\n      query: $query\n      includes: $includes\n      size: $limit\n    ) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n"): (typeof documents)["\n  query AggregateItems(\n    $itemType: DataItemType!\n    $field: AggregationFields!\n    $filters: SearchFilters!\n    $query: String\n    $includes: String\n    $limit: Int = 10\n  ) {\n    aggregate(\n      itemType: $itemType\n      field: $field\n      filters: $filters\n      query: $query\n      includes: $includes\n      size: $limit\n    ) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query QueryMessagesTimeline($itemType: DataItemType!, $filters: SearchFilters!) {\n    aggregate(itemType: $itemType, field: year, filters: $filters, size: 1000) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n"): (typeof documents)["\n  query QueryMessagesTimeline($itemType: DataItemType!, $filters: SearchFilters!) {\n    aggregate(itemType: $itemType, field: year, filters: $filters, size: 1000) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query QueryItemsTimeline($itemType: DataItemType!, $filters: SearchFilters!) {\n    aggregate(itemType: $itemType, field: years, filters: $filters, size: 1000) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n"): (typeof documents)["\n  query QueryItemsTimeline($itemType: DataItemType!, $filters: SearchFilters!) {\n    aggregate(itemType: $itemType, field: years, filters: $filters, size: 1000) {\n      total\n      values {\n        label\n        id\n        count\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetUsersList(\n    $inDataset: String\n    $userIds: [String!]\n    $notInDataset: String\n    $search: String\n    $offset: Int = 0\n  ) {\n    result: listUsers(\n      inDataset: $inDataset\n      userIds: $userIds\n      notInDataset: $notInDataset\n      search: $search\n      offset: $offset\n    ) {\n      ...UserFragment\n    }\n  }\n"): (typeof documents)["\n  query GetUsersList(\n    $inDataset: String\n    $userIds: [String!]\n    $notInDataset: String\n    $search: String\n    $offset: Int = 0\n  ) {\n    result: listUsers(\n      inDataset: $inDataset\n      userIds: $userIds\n      notInDataset: $notInDataset\n      search: $search\n      offset: $offset\n    ) {\n      ...UserFragment\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query WhoAmI {\n    result: whoami {\n      ...UserFragment\n    }\n  }\n"): (typeof documents)["\n  query WhoAmI {\n    result: whoami {\n      ...UserFragment\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UserChangeDatasetRole($userId: String!, $datasetSlug: String!, $role: DatatsetRole) {\n    result: updateUserDatasetRole(userId: $userId, datasetSlug: $datasetSlug, role: $role)\n  }\n"): (typeof documents)["\n  mutation UserChangeDatasetRole($userId: String!, $datasetSlug: String!, $role: DatatsetRole) {\n    result: updateUserDatasetRole(userId: $userId, datasetSlug: $datasetSlug, role: $role)\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;