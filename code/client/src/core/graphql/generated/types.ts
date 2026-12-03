export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  RoleByDatasets: { input: unknown; output: unknown; }
};

export type Address = {
  __typename?: 'Address';
  addresses: Array<Address>;
  addressesCount: Scalars['Int']['output'];
  commonCompaniesCount: Scalars['Int']['output'];
  companies: Array<Company>;
  companiesCount: Scalars['Int']['output'];
  countries: Array<Country>;
  countriesCount: Scalars['Int']['output'];
  deleted?: Maybe<Scalars['Boolean']['output']>;
  id: Scalars['ID']['output'];
  messages: Array<Message>;
  messagesCount: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  otherNames?: Maybe<Array<Scalars['String']['output']>>;
  people: Array<Person>;
  peopleCount: Scalars['Int']['output'];
  tags?: Maybe<Array<Scalars['String']['output']>>;
  verified?: Maybe<Scalars['Boolean']['output']>;
};


export type AddressAddressesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type AddressCommonCompaniesCountArgs = {
  id: Scalars['ID']['input'];
  type: Scalars['String']['input'];
};


export type AddressCompaniesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type AddressCountriesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type AddressMessagesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type AddressPeopleArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type AddressEdge = {
  __typename?: 'AddressEdge';
  cursor: Scalars['String']['output'];
  node: Address;
};

/** Fields to sort Addresses by. The order in which sorts are applied is not guaranteed when specifying many fields in one AddressSort object. */
export type AddressSort = {
  addressesCount?: InputMaybe<SortDirection>;
  companiesCount?: InputMaybe<SortDirection>;
  countriesCount?: InputMaybe<SortDirection>;
  deleted?: InputMaybe<SortDirection>;
  id?: InputMaybe<SortDirection>;
  messagesCount?: InputMaybe<SortDirection>;
  name?: InputMaybe<SortDirection>;
  peopleCount?: InputMaybe<SortDirection>;
  verified?: InputMaybe<SortDirection>;
};

export type AddressWhere = {
  AND?: InputMaybe<Array<AddressWhere>>;
  NOT?: InputMaybe<AddressWhere>;
  OR?: InputMaybe<Array<AddressWhere>>;
  addressesCount?: InputMaybe<IntScalarFilters>;
  companiesCount?: InputMaybe<IntScalarFilters>;
  countriesCount?: InputMaybe<IntScalarFilters>;
  deleted?: InputMaybe<BooleanScalarFilters>;
  id?: InputMaybe<IdScalarFilters>;
  messagesCount?: InputMaybe<IntScalarFilters>;
  name?: InputMaybe<StringScalarFilters>;
  otherNames?: InputMaybe<StringListFilters>;
  peopleCount?: InputMaybe<IntScalarFilters>;
  tags?: InputMaybe<StringListFilters>;
  verified?: InputMaybe<BooleanScalarFilters>;
};

export type AddressesConnection = {
  __typename?: 'AddressesConnection';
  edges: Array<AddressEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type AggregateResults = {
  __typename?: 'AggregateResults';
  total: Scalars['Int']['output'];
  values: Array<AggregateValue>;
};

export type AggregateValue = {
  __typename?: 'AggregateValue';
  count: Scalars['Int']['output'];
  id: Scalars['String']['output'];
  label: Scalars['String']['output'];
};

export enum AggregationFields {
  Addresses = 'addresses',
  Companies = 'companies',
  Countries = 'countries',
  Fingerprint = 'fingerprint',
  People = 'people',
  Tags = 'tags',
  Verified = 'verified',
  Year = 'year',
  Years = 'years'
}

export type BooleanFilter = {
  type: FilterTypes;
  value: Scalars['Boolean']['input'];
};

/** Boolean filters */
export type BooleanScalarFilters = {
  eq?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Boolean mutations */
export type BooleanScalarMutations = {
  set?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CompaniesConnection = {
  __typename?: 'CompaniesConnection';
  aggregate: CompanyAggregate;
  edges: Array<CompanyEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Company = {
  __typename?: 'Company';
  addresses: Array<Address>;
  addressesCount: Scalars['Int']['output'];
  commonMessagesCount: Scalars['Int']['output'];
  companies: Array<Company>;
  companiesCount: Scalars['Int']['output'];
  countries: Array<Country>;
  countriesCount: Scalars['Int']['output'];
  deleted?: Maybe<Scalars['Boolean']['output']>;
  id: Scalars['ID']['output'];
  messages: Array<Message>;
  messagesCount: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  otherNames?: Maybe<Array<Scalars['String']['output']>>;
  people: Array<Person>;
  peopleCount: Scalars['Int']['output'];
  tags?: Maybe<Array<Scalars['String']['output']>>;
  verified?: Maybe<Scalars['Boolean']['output']>;
  years?: Maybe<Array<Maybe<Scalars['Int']['output']>>>;
};


export type CompanyAddressesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type CompanyCommonMessagesCountArgs = {
  id: Scalars['ID']['input'];
  type: Scalars['String']['input'];
};


export type CompanyCompaniesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type CompanyCountriesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type CompanyMessagesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type CompanyPeopleArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type CompanyAggregate = {
  __typename?: 'CompanyAggregate';
  count: Count;
  node: CompanyAggregateNode;
};

export type CompanyAggregateNode = {
  __typename?: 'CompanyAggregateNode';
  name: StringAggregateSelection;
};

export type CompanyCreateInput = {
  deleted?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['ID']['input'];
  name: Scalars['String']['input'];
  otherNames?: InputMaybe<Array<Scalars['String']['input']>>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  verified?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CompanyEdge = {
  __typename?: 'CompanyEdge';
  cursor: Scalars['String']['output'];
  node: Company;
};

/** Fields to sort Companies by. The order in which sorts are applied is not guaranteed when specifying many fields in one CompanySort object. */
export type CompanySort = {
  addressesCount?: InputMaybe<SortDirection>;
  companiesCount?: InputMaybe<SortDirection>;
  countriesCount?: InputMaybe<SortDirection>;
  deleted?: InputMaybe<SortDirection>;
  id?: InputMaybe<SortDirection>;
  messagesCount?: InputMaybe<SortDirection>;
  name?: InputMaybe<SortDirection>;
  peopleCount?: InputMaybe<SortDirection>;
  verified?: InputMaybe<SortDirection>;
};

export type CompanyUpdateInput = {
  deleted?: InputMaybe<BooleanScalarMutations>;
  id?: InputMaybe<IdScalarMutations>;
  name?: InputMaybe<StringScalarMutations>;
  otherNames?: InputMaybe<ListStringMutations>;
  tags?: InputMaybe<ListStringMutations>;
  verified?: InputMaybe<BooleanScalarMutations>;
};

export type CompanyWhere = {
  AND?: InputMaybe<Array<CompanyWhere>>;
  NOT?: InputMaybe<CompanyWhere>;
  OR?: InputMaybe<Array<CompanyWhere>>;
  addressesCount?: InputMaybe<IntScalarFilters>;
  companiesCount?: InputMaybe<IntScalarFilters>;
  countriesCount?: InputMaybe<IntScalarFilters>;
  deleted?: InputMaybe<BooleanScalarFilters>;
  id?: InputMaybe<IdScalarFilters>;
  messagesCount?: InputMaybe<IntScalarFilters>;
  name?: InputMaybe<StringScalarFilters>;
  otherNames?: InputMaybe<StringListFilters>;
  peopleCount?: InputMaybe<IntScalarFilters>;
  tags?: InputMaybe<StringListFilters>;
  verified?: InputMaybe<BooleanScalarFilters>;
  years?: InputMaybe<IntListFilters>;
};

export type ContentFilter = {
  query: Scalars['String']['input'];
  type: FilterTypes;
};

export enum CoreRole {
  Admin = 'admin',
  User = 'user'
}

export type Count = {
  __typename?: 'Count';
  nodes: Scalars['Int']['output'];
};

export type CountriesConnection = {
  __typename?: 'CountriesConnection';
  edges: Array<CountryEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Country = {
  __typename?: 'Country';
  addresses: Array<Address>;
  addressesCount: Scalars['Int']['output'];
  commonCompaniesCount: Scalars['Int']['output'];
  companies: Array<Company>;
  companiesCount: Scalars['Int']['output'];
  countries: Array<Country>;
  countriesCount: Scalars['Int']['output'];
  deleted?: Maybe<Scalars['Boolean']['output']>;
  id: Scalars['ID']['output'];
  messages: Array<Message>;
  messagesCount: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  otherNames?: Maybe<Array<Scalars['String']['output']>>;
  people: Array<Person>;
  peopleCount: Scalars['Int']['output'];
  tags?: Maybe<Array<Scalars['String']['output']>>;
  verified?: Maybe<Scalars['Boolean']['output']>;
};


export type CountryAddressesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type CountryCommonCompaniesCountArgs = {
  id: Scalars['ID']['input'];
  type: Scalars['String']['input'];
};


export type CountryCompaniesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type CountryCountriesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type CountryMessagesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type CountryPeopleArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type CountryEdge = {
  __typename?: 'CountryEdge';
  cursor: Scalars['String']['output'];
  node: Country;
};

/** Fields to sort Countries by. The order in which sorts are applied is not guaranteed when specifying many fields in one CountrySort object. */
export type CountrySort = {
  addressesCount?: InputMaybe<SortDirection>;
  companiesCount?: InputMaybe<SortDirection>;
  countriesCount?: InputMaybe<SortDirection>;
  deleted?: InputMaybe<SortDirection>;
  id?: InputMaybe<SortDirection>;
  messagesCount?: InputMaybe<SortDirection>;
  name?: InputMaybe<SortDirection>;
  peopleCount?: InputMaybe<SortDirection>;
  verified?: InputMaybe<SortDirection>;
};

export type CountryWhere = {
  AND?: InputMaybe<Array<CountryWhere>>;
  NOT?: InputMaybe<CountryWhere>;
  OR?: InputMaybe<Array<CountryWhere>>;
  addressesCount?: InputMaybe<IntScalarFilters>;
  companiesCount?: InputMaybe<IntScalarFilters>;
  countriesCount?: InputMaybe<IntScalarFilters>;
  deleted?: InputMaybe<BooleanScalarFilters>;
  id?: InputMaybe<IdScalarFilters>;
  messagesCount?: InputMaybe<IntScalarFilters>;
  name?: InputMaybe<StringScalarFilters>;
  otherNames?: InputMaybe<StringListFilters>;
  peopleCount?: InputMaybe<IntScalarFilters>;
  tags?: InputMaybe<StringListFilters>;
  verified?: InputMaybe<BooleanScalarFilters>;
};

export type CreateCompaniesMutationResponse = {
  __typename?: 'CreateCompaniesMutationResponse';
  companies: Array<Company>;
  info: CreateInfo;
};

/** Information about the number of nodes and relationships created during a create mutation */
export type CreateInfo = {
  __typename?: 'CreateInfo';
  nodesCreated: Scalars['Int']['output'];
  relationshipsCreated: Scalars['Int']['output'];
};

export enum DataItemType {
  Address = 'address',
  Company = 'company',
  Country = 'country',
  Message = 'message',
  Person = 'person'
}

export enum DatatsetRole {
  Admin = 'admin',
  Reader = 'reader',
  Writer = 'writer'
}

export type DateFilter = {
  max?: InputMaybe<Scalars['Int']['input']>;
  min?: InputMaybe<Scalars['Int']['input']>;
  type: FilterTypes;
};

/** Information about the number of nodes and relationships deleted during a delete mutation */
export type DeleteInfo = {
  __typename?: 'DeleteInfo';
  nodesDeleted: Scalars['Int']['output'];
  relationshipsDeleted: Scalars['Int']['output'];
};

export enum EsSortDirection {
  Asc = 'asc',
  Desc = 'desc'
}

export enum FilterTypes {
  Boolean = 'boolean',
  BoundingBox = 'boundingBox',
  Content = 'content',
  Date = 'date',
  Keywords = 'keywords',
  Number = 'number'
}

/** Float filters */
export type FloatScalarFilters = {
  eq?: InputMaybe<Scalars['Float']['input']>;
  gt?: InputMaybe<Scalars['Float']['input']>;
  gte?: InputMaybe<Scalars['Float']['input']>;
  in?: InputMaybe<Array<Scalars['Float']['input']>>;
  lt?: InputMaybe<Scalars['Float']['input']>;
  lte?: InputMaybe<Scalars['Float']['input']>;
};

/** ID filters */
export type IdScalarFilters = {
  contains?: InputMaybe<Scalars['ID']['input']>;
  endsWith?: InputMaybe<Scalars['ID']['input']>;
  eq?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  startsWith?: InputMaybe<Scalars['ID']['input']>;
};

/** ID mutations */
export type IdScalarMutations = {
  set?: InputMaybe<Scalars['ID']['input']>;
};

export type ImportReport = {
  __typename?: 'ImportReport';
  count: Scalars['Int']['output'];
  errors?: Maybe<Array<Scalars['String']['output']>>;
};

export type IndexingPendingModification = {
  __typename?: 'IndexingPendingModification';
  nbItems: Scalars['Int']['output'];
  startTime: Scalars['String']['output'];
};

export type IndexingPendingModificationEdge = {
  __typename?: 'IndexingPendingModificationEdge';
  cursor: Scalars['String']['output'];
  node: IndexingPendingModification;
};

/** Fields to sort IndexingPendingModifications by. The order in which sorts are applied is not guaranteed when specifying many fields in one IndexingPendingModificationSort object. */
export type IndexingPendingModificationSort = {
  nbItems?: InputMaybe<SortDirection>;
  startTime?: InputMaybe<SortDirection>;
};

export type IndexingPendingModificationWhere = {
  AND?: InputMaybe<Array<IndexingPendingModificationWhere>>;
  NOT?: InputMaybe<IndexingPendingModificationWhere>;
  OR?: InputMaybe<Array<IndexingPendingModificationWhere>>;
  nbItems?: InputMaybe<IntScalarFilters>;
  startTime?: InputMaybe<StringScalarFilters>;
};

export type IndexingPendingModificationsConnection = {
  __typename?: 'IndexingPendingModificationsConnection';
  edges: Array<IndexingPendingModificationEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

/** Int list filters */
export type IntListFilters = {
  eq?: InputMaybe<Array<Scalars['Int']['input']>>;
  includes?: InputMaybe<Scalars['Int']['input']>;
};

/** Int filters */
export type IntScalarFilters = {
  eq?: InputMaybe<Scalars['Int']['input']>;
  gt?: InputMaybe<Scalars['Int']['input']>;
  gte?: InputMaybe<Scalars['Int']['input']>;
  in?: InputMaybe<Array<Scalars['Int']['input']>>;
  lt?: InputMaybe<Scalars['Int']['input']>;
  lte?: InputMaybe<Scalars['Int']['input']>;
};

export type KeywordsFilter = {
  operator?: InputMaybe<KeywordsOperator>;
  type: FilterTypes;
  values: Array<Scalars['String']['input']>;
};

export enum KeywordsOperator {
  And = 'and',
  Or = 'or'
}

/** Mutations for a list for String */
export type ListStringMutations = {
  pop?: InputMaybe<Scalars['Int']['input']>;
  push?: InputMaybe<Array<Scalars['String']['input']>>;
  set?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type Message = {
  __typename?: 'Message';
  addresses: Array<Address>;
  addressesCount: Scalars['Int']['output'];
  companies: Array<Company>;
  companiesCount: Scalars['Int']['output'];
  countries: Array<Country>;
  countriesCount: Scalars['Int']['output'];
  deleted?: Maybe<Scalars['Boolean']['output']>;
  filename: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  message: Scalars['String']['output'];
  pageNumber: Scalars['Float']['output'];
  people: Array<Person>;
  peopleCount: Scalars['Int']['output'];
  raw_address: Scalars['String']['output'];
  raw_company: Scalars['String']['output'];
  raw_countries?: Maybe<Array<Scalars['String']['output']>>;
  raw_message: Scalars['String']['output'];
  raw_people?: Maybe<Array<Scalars['String']['output']>>;
  tags?: Maybe<Array<Scalars['String']['output']>>;
  verified?: Maybe<Scalars['Boolean']['output']>;
  year: Scalars['Int']['output'];
};


export type MessageAddressesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type MessageCompaniesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type MessageCountriesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type MessagePeopleArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type MessageEdge = {
  __typename?: 'MessageEdge';
  cursor: Scalars['String']['output'];
  node: Message;
};

/** Fields to sort Messages by. The order in which sorts are applied is not guaranteed when specifying many fields in one MessageSort object. */
export type MessageSort = {
  addressesCount?: InputMaybe<SortDirection>;
  companiesCount?: InputMaybe<SortDirection>;
  countriesCount?: InputMaybe<SortDirection>;
  deleted?: InputMaybe<SortDirection>;
  filename?: InputMaybe<SortDirection>;
  id?: InputMaybe<SortDirection>;
  message?: InputMaybe<SortDirection>;
  pageNumber?: InputMaybe<SortDirection>;
  peopleCount?: InputMaybe<SortDirection>;
  raw_address?: InputMaybe<SortDirection>;
  raw_company?: InputMaybe<SortDirection>;
  raw_message?: InputMaybe<SortDirection>;
  verified?: InputMaybe<SortDirection>;
  year?: InputMaybe<SortDirection>;
};

export type MessageWhere = {
  AND?: InputMaybe<Array<MessageWhere>>;
  NOT?: InputMaybe<MessageWhere>;
  OR?: InputMaybe<Array<MessageWhere>>;
  addressesCount?: InputMaybe<IntScalarFilters>;
  companiesCount?: InputMaybe<IntScalarFilters>;
  countriesCount?: InputMaybe<IntScalarFilters>;
  deleted?: InputMaybe<BooleanScalarFilters>;
  filename?: InputMaybe<StringScalarFilters>;
  id?: InputMaybe<IdScalarFilters>;
  message?: InputMaybe<StringScalarFilters>;
  pageNumber?: InputMaybe<FloatScalarFilters>;
  peopleCount?: InputMaybe<IntScalarFilters>;
  raw_address?: InputMaybe<StringScalarFilters>;
  raw_company?: InputMaybe<StringScalarFilters>;
  raw_countries?: InputMaybe<StringListFilters>;
  raw_message?: InputMaybe<StringScalarFilters>;
  raw_people?: InputMaybe<StringListFilters>;
  tags?: InputMaybe<StringListFilters>;
  verified?: InputMaybe<BooleanScalarFilters>;
  year?: InputMaybe<IntScalarFilters>;
};

export type MessagesConnection = {
  __typename?: 'MessagesConnection';
  edges: Array<MessageEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  /** Change node's type */
  changeType: NodeItem;
  createCompanies: CreateCompaniesMutationResponse;
  /** Create a new node on the specified message */
  createNode: NodeItem;
  deleteCompanies: DeleteInfo;
  /** Delete a node */
  deleteNode: Scalars['Boolean']['output'];
  /** Create a graph in the database */
  import?: Maybe<ImportReport>;
  /** Index the graph in the search engine */
  index?: Maybe<ImportReport>;
  /** Index Pending modifications */
  indexPendingModifications?: Maybe<PendingModificationsIndexationReport>;
  /** Merge nodes */
  mergeNodes: NodeItem;
  /** Rename a node value */
  renameNode: NodeItem;
  /** set Tags */
  setNodeTags: NodeItem;
  /** set Verified */
  setNodeVerified: NodeItem;
  /** Split a node */
  splitNode: Array<NodeItem>;
  /** Unlink a node */
  unlinkNode: Scalars['Boolean']['output'];
  updateCompanies: UpdateCompaniesMutationResponse;
  /** Update the role of a user on a dataset */
  updateUserDatasetRole?: Maybe<Scalars['Boolean']['output']>;
  /** Update the role of user */
  updateUserRole?: Maybe<Scalars['Boolean']['output']>;
};


export type MutationChangeTypeArgs = {
  id: Scalars['ID']['input'];
  newType: DataItemType;
  type: DataItemType;
};


export type MutationCreateCompaniesArgs = {
  input: Array<CompanyCreateInput>;
};


export type MutationCreateNodeArgs = {
  messageId: Scalars['ID']['input'];
  name: Scalars['String']['input'];
  type: DataItemType;
};


export type MutationDeleteCompaniesArgs = {
  where?: InputMaybe<CompanyWhere>;
};


export type MutationDeleteNodeArgs = {
  id: Scalars['ID']['input'];
  type: DataItemType;
};


export type MutationImportArgs = {
  fileNamePattern?: InputMaybe<Scalars['String']['input']>;
};


export type MutationMergeNodesArgs = {
  name: Scalars['String']['input'];
  nodes: Array<NodeIdentification>;
  type: DataItemType;
};


export type MutationRenameNodeArgs = {
  id: Scalars['ID']['input'];
  name: Scalars['String']['input'];
  type: DataItemType;
};


export type MutationSetNodeTagsArgs = {
  id: Scalars['ID']['input'];
  tags: Array<Scalars['String']['input']>;
  type: DataItemType;
};


export type MutationSetNodeVerifiedArgs = {
  id: Scalars['ID']['input'];
  type: DataItemType;
  verified: Scalars['Boolean']['input'];
};


export type MutationSplitNodeArgs = {
  id: Scalars['ID']['input'];
  type: DataItemType;
  values: Array<Scalars['String']['input']>;
};


export type MutationUnlinkNodeArgs = {
  id: Scalars['ID']['input'];
  messageId: Scalars['ID']['input'];
  type: DataItemType;
};


export type MutationUpdateCompaniesArgs = {
  update?: InputMaybe<CompanyUpdateInput>;
  where?: InputMaybe<CompanyWhere>;
};


export type MutationUpdateUserDatasetRoleArgs = {
  datasetSlug: Scalars['String']['input'];
  role?: InputMaybe<DatatsetRole>;
  userId: Scalars['String']['input'];
};


export type MutationUpdateUserRoleArgs = {
  role: CoreRole;
  userId: Scalars['String']['input'];
};

export type NodeIdentification = {
  id: Scalars['ID']['input'];
  type: DataItemType;
};

export type NodeItem = Address | Company | Country | Message | Person;

export type NodeItemWhere = {
  Address?: InputMaybe<AddressWhere>;
  Company?: InputMaybe<CompanyWhere>;
  Country?: InputMaybe<CountryWhere>;
  Message?: InputMaybe<MessageWhere>;
  Person?: InputMaybe<PersonWhere>;
};

/** Pagination information (Relay) */
export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPreviousPage: Scalars['Boolean']['output'];
  startCursor?: Maybe<Scalars['String']['output']>;
};

export type PendingModificationsIndexationReport = {
  __typename?: 'PendingModificationsIndexationReport';
  address?: Maybe<ImportReport>;
  company?: Maybe<ImportReport>;
  country?: Maybe<ImportReport>;
  message?: Maybe<ImportReport>;
  person?: Maybe<ImportReport>;
};

export type PeopleConnection = {
  __typename?: 'PeopleConnection';
  edges: Array<PersonEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type Person = {
  __typename?: 'Person';
  addresses: Array<Address>;
  addressesCount: Scalars['Int']['output'];
  commonCompaniesCount: Scalars['Int']['output'];
  companies: Array<Company>;
  companiesCount: Scalars['Int']['output'];
  countries: Array<Country>;
  countriesCount: Scalars['Int']['output'];
  deleted?: Maybe<Scalars['Boolean']['output']>;
  id: Scalars['ID']['output'];
  messages: Array<Message>;
  messagesCount: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  otherNames?: Maybe<Array<Scalars['String']['output']>>;
  people: Array<Person>;
  peopleCount: Scalars['Int']['output'];
  tags?: Maybe<Array<Scalars['String']['output']>>;
  verified?: Maybe<Scalars['Boolean']['output']>;
};


export type PersonAddressesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type PersonCommonCompaniesCountArgs = {
  id: Scalars['ID']['input'];
  type: Scalars['String']['input'];
};


export type PersonCompaniesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type PersonCountriesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type PersonMessagesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type PersonPeopleArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type PersonEdge = {
  __typename?: 'PersonEdge';
  cursor: Scalars['String']['output'];
  node: Person;
};

/** Fields to sort People by. The order in which sorts are applied is not guaranteed when specifying many fields in one PersonSort object. */
export type PersonSort = {
  addressesCount?: InputMaybe<SortDirection>;
  companiesCount?: InputMaybe<SortDirection>;
  countriesCount?: InputMaybe<SortDirection>;
  deleted?: InputMaybe<SortDirection>;
  id?: InputMaybe<SortDirection>;
  messagesCount?: InputMaybe<SortDirection>;
  name?: InputMaybe<SortDirection>;
  peopleCount?: InputMaybe<SortDirection>;
  verified?: InputMaybe<SortDirection>;
};

export type PersonWhere = {
  AND?: InputMaybe<Array<PersonWhere>>;
  NOT?: InputMaybe<PersonWhere>;
  OR?: InputMaybe<Array<PersonWhere>>;
  addressesCount?: InputMaybe<IntScalarFilters>;
  companiesCount?: InputMaybe<IntScalarFilters>;
  countriesCount?: InputMaybe<IntScalarFilters>;
  deleted?: InputMaybe<BooleanScalarFilters>;
  id?: InputMaybe<IdScalarFilters>;
  messagesCount?: InputMaybe<IntScalarFilters>;
  name?: InputMaybe<StringScalarFilters>;
  otherNames?: InputMaybe<StringListFilters>;
  peopleCount?: InputMaybe<IntScalarFilters>;
  tags?: InputMaybe<StringListFilters>;
  verified?: InputMaybe<BooleanScalarFilters>;
};

export type Query = {
  __typename?: 'Query';
  _getAddressItems: Array<Address>;
  _getCompanyItems: Array<Company>;
  _getCountryItems: Array<Country>;
  _getMessageItems: Array<Message>;
  _getPersonItems: Array<Person>;
  addresses: Array<Address>;
  addressesConnection: AddressesConnection;
  /** Aggregate results into top values aggregations */
  aggregate: AggregateResults;
  companies: Array<Company>;
  companiesConnection: CompaniesConnection;
  countItemsWithPendingModifications: Scalars['Int']['output'];
  countries: Array<Country>;
  countriesConnection: CountriesConnection;
  indexingPendingModifications: Array<IndexingPendingModification>;
  indexingPendingModificationsConnection: IndexingPendingModificationsConnection;
  /** Search users */
  listUsers: Array<User>;
  messages: Array<Message>;
  messagesConnection: MessagesConnection;
  nodeItems: Array<NodeItem>;
  people: Array<Person>;
  peopleConnection: PeopleConnection;
  /** Scroll results */
  scroll?: Maybe<SearchResults>;
  /** Search for Items using a set of filters */
  search?: Maybe<SearchResults>;
  /** Returns the connected user */
  whoami?: Maybe<User>;
};


export type QueryAddressesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<AddressSort>>;
  where?: InputMaybe<AddressWhere>;
};


export type QueryAddressesConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<AddressSort>>;
  where?: InputMaybe<AddressWhere>;
};


export type QueryAggregateArgs = {
  field: AggregationFields;
  filters: SearchFilters;
  includes?: InputMaybe<Scalars['String']['input']>;
  itemType: DataItemType;
  query?: InputMaybe<Scalars['String']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCompaniesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<CompanySort>>;
  where?: InputMaybe<CompanyWhere>;
};


export type QueryCompaniesConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<CompanySort>>;
  where?: InputMaybe<CompanyWhere>;
};


export type QueryCountriesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<CountrySort>>;
  where?: InputMaybe<CountryWhere>;
};


export type QueryCountriesConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<CountrySort>>;
  where?: InputMaybe<CountryWhere>;
};


export type QueryIndexingPendingModificationsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<IndexingPendingModificationSort>>;
  where?: InputMaybe<IndexingPendingModificationWhere>;
};


export type QueryIndexingPendingModificationsConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<IndexingPendingModificationSort>>;
  where?: InputMaybe<IndexingPendingModificationWhere>;
};


export type QueryListUsersArgs = {
  inDataset?: InputMaybe<Scalars['String']['input']>;
  notInDataset?: InputMaybe<Scalars['String']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
};


export type QueryMessagesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<MessageSort>>;
  where?: InputMaybe<MessageWhere>;
};


export type QueryMessagesConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<MessageSort>>;
  where?: InputMaybe<MessageWhere>;
};


export type QueryNodeItemsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<NodeItemWhere>;
};


export type QueryPeopleArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<PersonSort>>;
  where?: InputMaybe<PersonWhere>;
};


export type QueryPeopleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<Array<PersonSort>>;
  where?: InputMaybe<PersonWhere>;
};


export type QueryScrollArgs = {
  itemType: DataItemType;
  scrollId: Scalars['String']['input'];
  scrollTimeout?: InputMaybe<Scalars['String']['input']>;
};


export type QuerySearchArgs = {
  filters: SearchFilters;
  from?: InputMaybe<Scalars['Int']['input']>;
  includes?: InputMaybe<Scalars['String']['input']>;
  itemType: DataItemType;
  limit?: InputMaybe<Scalars['Int']['input']>;
  scrollTimeout?: InputMaybe<Scalars['String']['input']>;
  sortBy?: InputMaybe<Array<SortBy>>;
};

export type SearchFilters = {
  addresses?: InputMaybe<KeywordsFilter>;
  companies?: InputMaybe<KeywordsFilter>;
  content?: InputMaybe<ContentFilter>;
  countries?: InputMaybe<KeywordsFilter>;
  people?: InputMaybe<KeywordsFilter>;
  tags?: InputMaybe<KeywordsFilter>;
  verified?: InputMaybe<BooleanFilter>;
  year?: InputMaybe<DateFilter>;
  years?: InputMaybe<DateFilter>;
};

export type SearchResults = {
  __typename?: 'SearchResults';
  results: Array<Maybe<NodeItem>>;
  scrollId?: Maybe<Scalars['String']['output']>;
  total: Scalars['Int']['output'];
};

export type SortBy = {
  direction: EsSortDirection;
  field: Scalars['String']['input'];
};

/** An enum for sorting in either ascending or descending order. */
export enum SortDirection {
  /** Sort by field values in ascending order. */
  Asc = 'ASC',
  /** Sort by field values in descending order. */
  Desc = 'DESC'
}

export type StringAggregateSelection = {
  __typename?: 'StringAggregateSelection';
  longest?: Maybe<Scalars['String']['output']>;
  shortest?: Maybe<Scalars['String']['output']>;
};

/** String list filters */
export type StringListFilters = {
  eq?: InputMaybe<Array<Scalars['String']['input']>>;
  includes?: InputMaybe<Scalars['String']['input']>;
};

/** String filters */
export type StringScalarFilters = {
  contains?: InputMaybe<Scalars['String']['input']>;
  endsWith?: InputMaybe<Scalars['String']['input']>;
  eq?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  startsWith?: InputMaybe<Scalars['String']['input']>;
};

/** String mutations */
export type StringScalarMutations = {
  set?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateCompaniesMutationResponse = {
  __typename?: 'UpdateCompaniesMutationResponse';
  companies: Array<Company>;
  info: UpdateInfo;
};

/** Information about the number of nodes and relationships created and deleted during an update mutation */
export type UpdateInfo = {
  __typename?: 'UpdateInfo';
  nodesCreated: Scalars['Int']['output'];
  nodesDeleted: Scalars['Int']['output'];
  relationshipsCreated: Scalars['Int']['output'];
  relationshipsDeleted: Scalars['Int']['output'];
};

export type User = {
  __typename?: 'User';
  datasets?: Maybe<Scalars['RoleByDatasets']['output']>;
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  image?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  role: CoreRole;
};
