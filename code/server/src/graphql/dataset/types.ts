import { GraphQLResolveInfo, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null;
export type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Date: { input: unknown; output: unknown; }
  DateTime: { input: unknown; output: unknown; }
  Duration: { input: unknown; output: unknown; }
  LocalDateTime: { input: unknown; output: unknown; }
  LocalTime: { input: unknown; output: unknown; }
  Time: { input: unknown; output: unknown; }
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
  history: Array<GraphEvent>;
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

export type BoundingBoxFilter = {
  bottomRight?: InputMaybe<Array<InputMaybe<Scalars['Float']['input']>>>;
  topLeft?: InputMaybe<Array<InputMaybe<Scalars['Float']['input']>>>;
  type: FilterTypes;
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
  history: Array<GraphEvent>;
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

export type ContentFilter = {
  query: Scalars['String']['input'];
  type: FilterTypes;
};

export type CountResult = {
  __typename?: 'CountResult';
  byYear?: Maybe<Array<Maybe<YearCountResult>>>;
  total: Scalars['Int']['output'];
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
  history: Array<GraphEvent>;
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

export enum DataItemType {
  Address = 'address',
  Company = 'company',
  Country = 'country',
  Message = 'message',
  Person = 'person'
}

export type DateFilter = {
  max?: InputMaybe<Scalars['Int']['input']>;
  min?: InputMaybe<Scalars['Int']['input']>;
  type: FilterTypes;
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

export type GraphEvent = GraphEventChangeNodeType | GraphEventCreateNode | GraphEventDeleteNode | GraphEventLinkNode | GraphEventMergeNodes | GraphEventRenameNode | GraphEventSplitNodes | GraphEventUnlinkNode;

export type GraphEventChangeNodeType = {
  __typename?: 'GraphEventChangeNodeType';
  date: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  nextNode?: Maybe<NodeItem>;
  nextNodeId: Scalars['ID']['output'];
  nextNodeType: DataItemType;
  prevNode?: Maybe<NodeItem>;
  prevNodeType: DataItemType;
  userId: Scalars['String']['output'];
};

export type GraphEventCreateNode = {
  __typename?: 'GraphEventCreateNode';
  date: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  message?: Maybe<Message>;
  node?: Maybe<NodeItem>;
  userId: Scalars['String']['output'];
};

export type GraphEventDeleteNode = {
  __typename?: 'GraphEventDeleteNode';
  date: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  node?: Maybe<NodeItem>;
  userId: Scalars['String']['output'];
};

export type GraphEventLinkNode = {
  __typename?: 'GraphEventLinkNode';
  date: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  message?: Maybe<Message>;
  node?: Maybe<NodeItem>;
  userId: Scalars['String']['output'];
};

export type GraphEventMergeNodes = {
  __typename?: 'GraphEventMergeNodes';
  date: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  sourceNodes: Array<NodeItem>;
  targetNode?: Maybe<NodeItem>;
  userId: Scalars['String']['output'];
};

export type GraphEventRenameNode = {
  __typename?: 'GraphEventRenameNode';
  date: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  nextValue?: Maybe<Scalars['String']['output']>;
  node?: Maybe<NodeItem>;
  prevValue?: Maybe<Scalars['String']['output']>;
  userId: Scalars['String']['output'];
};

export type GraphEventSplitNodes = {
  __typename?: 'GraphEventSplitNodes';
  date: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  sourceNode?: Maybe<NodeItem>;
  targetNodes: Array<NodeItem>;
  userId: Scalars['String']['output'];
};

export type GraphEventUnlinkNode = {
  __typename?: 'GraphEventUnlinkNode';
  date: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  message?: Maybe<Message>;
  node?: Maybe<NodeItem>;
  userId: Scalars['String']['output'];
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

export type KeywordsFilter = {
  operator?: InputMaybe<KeywordsOperator>;
  type: FilterTypes;
  values: Array<Scalars['String']['input']>;
};

export enum KeywordsOperator {
  And = 'and',
  Or = 'or'
}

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
  history: Array<GraphEvent>;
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

export type Mutation = {
  __typename?: 'Mutation';
  /** Change node's type */
  changeType: NodeItem;
  /** Create a new node on the specified message */
  createNode: NodeItem;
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
};


export type MutationChangeTypeArgs = {
  id: Scalars['ID']['input'];
  newType: DataItemType;
  type: DataItemType;
};


export type MutationCreateNodeArgs = {
  messageId: Scalars['ID']['input'];
  name: Scalars['String']['input'];
  type: DataItemType;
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

export type NodeIdentification = {
  id: Scalars['ID']['input'];
  type: DataItemType;
};

export type NodeItem = Address | Company | Country | Message | Person;

export type NumberFilter = {
  max?: InputMaybe<Scalars['Float']['input']>;
  min?: InputMaybe<Scalars['Float']['input']>;
  type: FilterTypes;
};

export type PendingModificationsIndexationReport = {
  __typename?: 'PendingModificationsIndexationReport';
  address?: Maybe<ImportReport>;
  company?: Maybe<ImportReport>;
  country?: Maybe<ImportReport>;
  message?: Maybe<ImportReport>;
  person?: Maybe<ImportReport>;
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
  history: Array<GraphEvent>;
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

export type Query = {
  __typename?: 'Query';
  _getAddressItems: Array<Address>;
  _getCompanyItems: Array<Company>;
  _getCountryItems: Array<Country>;
  _getMessageItems: Array<Message>;
  _getPersonItems: Array<Person>;
  /** Aggregate results into top values aggregations */
  aggregate: AggregateResults;
  countItemsWithPendingModifications: Scalars['Int']['output'];
  getHistory: Array<GraphEvent>;
  /** Scroll results */
  scroll?: Maybe<SearchResults>;
  /** Search for Items using a set of filters */
  search?: Maybe<SearchResults>;
};


export type QueryAggregateArgs = {
  field: AggregationFields;
  filters: SearchFilters;
  includes?: InputMaybe<Scalars['String']['input']>;
  itemType: DataItemType;
  query?: InputMaybe<Scalars['String']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGetHistoryArgs = {
  id?: InputMaybe<Scalars['ID']['input']>;
  type: DataItemType;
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

export type YearCountResult = {
  __typename?: 'YearCountResult';
  count?: Maybe<Scalars['Int']['output']>;
  year?: Maybe<Scalars['Int']['output']>;
};



export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = ResolverFn<TResult, TParent, TContext, TArgs> | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = Record<PropertyKey, never>, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;



/** Mapping of union types */
export type ResolversUnionTypes<_RefType extends Record<string, unknown>> = {
  GraphEvent:
    | ( Omit<GraphEventChangeNodeType, 'nextNode' | 'prevNode'> & { nextNode?: Maybe<_RefType['NodeItem']>, prevNode?: Maybe<_RefType['NodeItem']> } )
    | ( Omit<GraphEventCreateNode, 'message' | 'node'> & { message?: Maybe<_RefType['Message']>, node?: Maybe<_RefType['NodeItem']> } )
    | ( Omit<GraphEventDeleteNode, 'node'> & { node?: Maybe<_RefType['NodeItem']> } )
    | ( Omit<GraphEventLinkNode, 'message' | 'node'> & { message?: Maybe<_RefType['Message']>, node?: Maybe<_RefType['NodeItem']> } )
    | ( Omit<GraphEventMergeNodes, 'sourceNodes' | 'targetNode'> & { sourceNodes: Array<_RefType['NodeItem']>, targetNode?: Maybe<_RefType['NodeItem']> } )
    | ( Omit<GraphEventRenameNode, 'node'> & { node?: Maybe<_RefType['NodeItem']> } )
    | ( Omit<GraphEventSplitNodes, 'sourceNode' | 'targetNodes'> & { sourceNode?: Maybe<_RefType['NodeItem']>, targetNodes: Array<_RefType['NodeItem']> } )
    | ( Omit<GraphEventUnlinkNode, 'message' | 'node'> & { message?: Maybe<_RefType['Message']>, node?: Maybe<_RefType['NodeItem']> } )
  ;
  NodeItem:
    | ( Omit<Address, 'addresses' | 'companies' | 'countries' | 'history' | 'messages' | 'people'> & { addresses: Array<_RefType['Address']>, companies: Array<_RefType['Company']>, countries: Array<_RefType['Country']>, history: Array<_RefType['GraphEvent']>, messages: Array<_RefType['Message']>, people: Array<_RefType['Person']> } )
    | ( Omit<Company, 'addresses' | 'companies' | 'countries' | 'history' | 'messages' | 'people'> & { addresses: Array<_RefType['Address']>, companies: Array<_RefType['Company']>, countries: Array<_RefType['Country']>, history: Array<_RefType['GraphEvent']>, messages: Array<_RefType['Message']>, people: Array<_RefType['Person']> } )
    | ( Omit<Country, 'addresses' | 'companies' | 'countries' | 'history' | 'messages' | 'people'> & { addresses: Array<_RefType['Address']>, companies: Array<_RefType['Company']>, countries: Array<_RefType['Country']>, history: Array<_RefType['GraphEvent']>, messages: Array<_RefType['Message']>, people: Array<_RefType['Person']> } )
    | ( Omit<Message, 'addresses' | 'companies' | 'countries' | 'history' | 'people'> & { addresses: Array<_RefType['Address']>, companies: Array<_RefType['Company']>, countries: Array<_RefType['Country']>, history: Array<_RefType['GraphEvent']>, people: Array<_RefType['Person']> } )
    | ( Omit<Person, 'addresses' | 'companies' | 'countries' | 'history' | 'messages' | 'people'> & { addresses: Array<_RefType['Address']>, companies: Array<_RefType['Company']>, countries: Array<_RefType['Country']>, history: Array<_RefType['GraphEvent']>, messages: Array<_RefType['Message']>, people: Array<_RefType['Person']> } )
  ;
};


/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = {
  Address: ResolverTypeWrapper<Omit<Address, 'addresses' | 'companies' | 'countries' | 'history' | 'messages' | 'people'> & { addresses: Array<ResolversTypes['Address']>, companies: Array<ResolversTypes['Company']>, countries: Array<ResolversTypes['Country']>, history: Array<ResolversTypes['GraphEvent']>, messages: Array<ResolversTypes['Message']>, people: Array<ResolversTypes['Person']> }>;
  AggregateResults: ResolverTypeWrapper<AggregateResults>;
  AggregateValue: ResolverTypeWrapper<AggregateValue>;
  AggregationFields: AggregationFields;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  BooleanFilter: BooleanFilter;
  BoundingBoxFilter: BoundingBoxFilter;
  Company: ResolverTypeWrapper<Omit<Company, 'addresses' | 'companies' | 'countries' | 'history' | 'messages' | 'people'> & { addresses: Array<ResolversTypes['Address']>, companies: Array<ResolversTypes['Company']>, countries: Array<ResolversTypes['Country']>, history: Array<ResolversTypes['GraphEvent']>, messages: Array<ResolversTypes['Message']>, people: Array<ResolversTypes['Person']> }>;
  ContentFilter: ContentFilter;
  CountResult: ResolverTypeWrapper<CountResult>;
  Country: ResolverTypeWrapper<Omit<Country, 'addresses' | 'companies' | 'countries' | 'history' | 'messages' | 'people'> & { addresses: Array<ResolversTypes['Address']>, companies: Array<ResolversTypes['Company']>, countries: Array<ResolversTypes['Country']>, history: Array<ResolversTypes['GraphEvent']>, messages: Array<ResolversTypes['Message']>, people: Array<ResolversTypes['Person']> }>;
  DataItemType: DataItemType;
  Date: ResolverTypeWrapper<Scalars['Date']['output']>;
  DateFilter: DateFilter;
  DateTime: ResolverTypeWrapper<Scalars['DateTime']['output']>;
  Duration: ResolverTypeWrapper<Scalars['Duration']['output']>;
  EsSortDirection: EsSortDirection;
  FilterTypes: FilterTypes;
  Float: ResolverTypeWrapper<Scalars['Float']['output']>;
  GraphEvent: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['GraphEvent']>;
  GraphEventChangeNodeType: ResolverTypeWrapper<Omit<GraphEventChangeNodeType, 'nextNode' | 'prevNode'> & { nextNode?: Maybe<ResolversTypes['NodeItem']>, prevNode?: Maybe<ResolversTypes['NodeItem']> }>;
  GraphEventCreateNode: ResolverTypeWrapper<Omit<GraphEventCreateNode, 'message' | 'node'> & { message?: Maybe<ResolversTypes['Message']>, node?: Maybe<ResolversTypes['NodeItem']> }>;
  GraphEventDeleteNode: ResolverTypeWrapper<Omit<GraphEventDeleteNode, 'node'> & { node?: Maybe<ResolversTypes['NodeItem']> }>;
  GraphEventLinkNode: ResolverTypeWrapper<Omit<GraphEventLinkNode, 'message' | 'node'> & { message?: Maybe<ResolversTypes['Message']>, node?: Maybe<ResolversTypes['NodeItem']> }>;
  GraphEventMergeNodes: ResolverTypeWrapper<Omit<GraphEventMergeNodes, 'sourceNodes' | 'targetNode'> & { sourceNodes: Array<ResolversTypes['NodeItem']>, targetNode?: Maybe<ResolversTypes['NodeItem']> }>;
  GraphEventRenameNode: ResolverTypeWrapper<Omit<GraphEventRenameNode, 'node'> & { node?: Maybe<ResolversTypes['NodeItem']> }>;
  GraphEventSplitNodes: ResolverTypeWrapper<Omit<GraphEventSplitNodes, 'sourceNode' | 'targetNodes'> & { sourceNode?: Maybe<ResolversTypes['NodeItem']>, targetNodes: Array<ResolversTypes['NodeItem']> }>;
  GraphEventUnlinkNode: ResolverTypeWrapper<Omit<GraphEventUnlinkNode, 'message' | 'node'> & { message?: Maybe<ResolversTypes['Message']>, node?: Maybe<ResolversTypes['NodeItem']> }>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  ImportReport: ResolverTypeWrapper<ImportReport>;
  IndexingPendingModification: ResolverTypeWrapper<IndexingPendingModification>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  KeywordsFilter: KeywordsFilter;
  KeywordsOperator: KeywordsOperator;
  LocalDateTime: ResolverTypeWrapper<Scalars['LocalDateTime']['output']>;
  LocalTime: ResolverTypeWrapper<Scalars['LocalTime']['output']>;
  Message: ResolverTypeWrapper<Omit<Message, 'addresses' | 'companies' | 'countries' | 'history' | 'people'> & { addresses: Array<ResolversTypes['Address']>, companies: Array<ResolversTypes['Company']>, countries: Array<ResolversTypes['Country']>, history: Array<ResolversTypes['GraphEvent']>, people: Array<ResolversTypes['Person']> }>;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  NodeIdentification: NodeIdentification;
  NodeItem: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['NodeItem']>;
  NumberFilter: NumberFilter;
  PendingModificationsIndexationReport: ResolverTypeWrapper<PendingModificationsIndexationReport>;
  Person: ResolverTypeWrapper<Omit<Person, 'addresses' | 'companies' | 'countries' | 'history' | 'messages' | 'people'> & { addresses: Array<ResolversTypes['Address']>, companies: Array<ResolversTypes['Company']>, countries: Array<ResolversTypes['Country']>, history: Array<ResolversTypes['GraphEvent']>, messages: Array<ResolversTypes['Message']>, people: Array<ResolversTypes['Person']> }>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  SearchFilters: SearchFilters;
  SearchResults: ResolverTypeWrapper<Omit<SearchResults, 'results'> & { results: Array<Maybe<ResolversTypes['NodeItem']>> }>;
  SortBy: SortBy;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Time: ResolverTypeWrapper<Scalars['Time']['output']>;
  YearCountResult: ResolverTypeWrapper<YearCountResult>;
};

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = {
  Address: Omit<Address, 'addresses' | 'companies' | 'countries' | 'history' | 'messages' | 'people'> & { addresses: Array<ResolversParentTypes['Address']>, companies: Array<ResolversParentTypes['Company']>, countries: Array<ResolversParentTypes['Country']>, history: Array<ResolversParentTypes['GraphEvent']>, messages: Array<ResolversParentTypes['Message']>, people: Array<ResolversParentTypes['Person']> };
  AggregateResults: AggregateResults;
  AggregateValue: AggregateValue;
  Boolean: Scalars['Boolean']['output'];
  BooleanFilter: BooleanFilter;
  BoundingBoxFilter: BoundingBoxFilter;
  Company: Omit<Company, 'addresses' | 'companies' | 'countries' | 'history' | 'messages' | 'people'> & { addresses: Array<ResolversParentTypes['Address']>, companies: Array<ResolversParentTypes['Company']>, countries: Array<ResolversParentTypes['Country']>, history: Array<ResolversParentTypes['GraphEvent']>, messages: Array<ResolversParentTypes['Message']>, people: Array<ResolversParentTypes['Person']> };
  ContentFilter: ContentFilter;
  CountResult: CountResult;
  Country: Omit<Country, 'addresses' | 'companies' | 'countries' | 'history' | 'messages' | 'people'> & { addresses: Array<ResolversParentTypes['Address']>, companies: Array<ResolversParentTypes['Company']>, countries: Array<ResolversParentTypes['Country']>, history: Array<ResolversParentTypes['GraphEvent']>, messages: Array<ResolversParentTypes['Message']>, people: Array<ResolversParentTypes['Person']> };
  Date: Scalars['Date']['output'];
  DateFilter: DateFilter;
  DateTime: Scalars['DateTime']['output'];
  Duration: Scalars['Duration']['output'];
  Float: Scalars['Float']['output'];
  GraphEvent: ResolversUnionTypes<ResolversParentTypes>['GraphEvent'];
  GraphEventChangeNodeType: Omit<GraphEventChangeNodeType, 'nextNode' | 'prevNode'> & { nextNode?: Maybe<ResolversParentTypes['NodeItem']>, prevNode?: Maybe<ResolversParentTypes['NodeItem']> };
  GraphEventCreateNode: Omit<GraphEventCreateNode, 'message' | 'node'> & { message?: Maybe<ResolversParentTypes['Message']>, node?: Maybe<ResolversParentTypes['NodeItem']> };
  GraphEventDeleteNode: Omit<GraphEventDeleteNode, 'node'> & { node?: Maybe<ResolversParentTypes['NodeItem']> };
  GraphEventLinkNode: Omit<GraphEventLinkNode, 'message' | 'node'> & { message?: Maybe<ResolversParentTypes['Message']>, node?: Maybe<ResolversParentTypes['NodeItem']> };
  GraphEventMergeNodes: Omit<GraphEventMergeNodes, 'sourceNodes' | 'targetNode'> & { sourceNodes: Array<ResolversParentTypes['NodeItem']>, targetNode?: Maybe<ResolversParentTypes['NodeItem']> };
  GraphEventRenameNode: Omit<GraphEventRenameNode, 'node'> & { node?: Maybe<ResolversParentTypes['NodeItem']> };
  GraphEventSplitNodes: Omit<GraphEventSplitNodes, 'sourceNode' | 'targetNodes'> & { sourceNode?: Maybe<ResolversParentTypes['NodeItem']>, targetNodes: Array<ResolversParentTypes['NodeItem']> };
  GraphEventUnlinkNode: Omit<GraphEventUnlinkNode, 'message' | 'node'> & { message?: Maybe<ResolversParentTypes['Message']>, node?: Maybe<ResolversParentTypes['NodeItem']> };
  ID: Scalars['ID']['output'];
  ImportReport: ImportReport;
  IndexingPendingModification: IndexingPendingModification;
  Int: Scalars['Int']['output'];
  KeywordsFilter: KeywordsFilter;
  LocalDateTime: Scalars['LocalDateTime']['output'];
  LocalTime: Scalars['LocalTime']['output'];
  Message: Omit<Message, 'addresses' | 'companies' | 'countries' | 'history' | 'people'> & { addresses: Array<ResolversParentTypes['Address']>, companies: Array<ResolversParentTypes['Company']>, countries: Array<ResolversParentTypes['Country']>, history: Array<ResolversParentTypes['GraphEvent']>, people: Array<ResolversParentTypes['Person']> };
  Mutation: Record<PropertyKey, never>;
  NodeIdentification: NodeIdentification;
  NodeItem: ResolversUnionTypes<ResolversParentTypes>['NodeItem'];
  NumberFilter: NumberFilter;
  PendingModificationsIndexationReport: PendingModificationsIndexationReport;
  Person: Omit<Person, 'addresses' | 'companies' | 'countries' | 'history' | 'messages' | 'people'> & { addresses: Array<ResolversParentTypes['Address']>, companies: Array<ResolversParentTypes['Company']>, countries: Array<ResolversParentTypes['Country']>, history: Array<ResolversParentTypes['GraphEvent']>, messages: Array<ResolversParentTypes['Message']>, people: Array<ResolversParentTypes['Person']> };
  Query: Record<PropertyKey, never>;
  SearchFilters: SearchFilters;
  SearchResults: Omit<SearchResults, 'results'> & { results: Array<Maybe<ResolversParentTypes['NodeItem']>> };
  SortBy: SortBy;
  String: Scalars['String']['output'];
  Time: Scalars['Time']['output'];
  YearCountResult: YearCountResult;
};

export type AddressResolvers<ContextType = any, ParentType extends ResolversParentTypes['Address'] = ResolversParentTypes['Address']> = {
  addresses?: Resolver<Array<ResolversTypes['Address']>, ParentType, ContextType, RequireFields<AddressAddressesArgs, 'limit' | 'skip'>>;
  addressesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  commonCompaniesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType, RequireFields<AddressCommonCompaniesCountArgs, 'id' | 'type'>>;
  companies?: Resolver<Array<ResolversTypes['Company']>, ParentType, ContextType, RequireFields<AddressCompaniesArgs, 'limit' | 'skip'>>;
  companiesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  countries?: Resolver<Array<ResolversTypes['Country']>, ParentType, ContextType, RequireFields<AddressCountriesArgs, 'limit' | 'skip'>>;
  countriesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  deleted?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  history?: Resolver<Array<ResolversTypes['GraphEvent']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  messages?: Resolver<Array<ResolversTypes['Message']>, ParentType, ContextType, RequireFields<AddressMessagesArgs, 'limit' | 'skip'>>;
  messagesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  otherNames?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
  people?: Resolver<Array<ResolversTypes['Person']>, ParentType, ContextType, RequireFields<AddressPeopleArgs, 'limit' | 'skip'>>;
  peopleCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  tags?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
  verified?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type AggregateResultsResolvers<ContextType = any, ParentType extends ResolversParentTypes['AggregateResults'] = ResolversParentTypes['AggregateResults']> = {
  total?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  values?: Resolver<Array<ResolversTypes['AggregateValue']>, ParentType, ContextType>;
};

export type AggregateValueResolvers<ContextType = any, ParentType extends ResolversParentTypes['AggregateValue'] = ResolversParentTypes['AggregateValue']> = {
  count?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  label?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
};

export type CompanyResolvers<ContextType = any, ParentType extends ResolversParentTypes['Company'] = ResolversParentTypes['Company']> = {
  addresses?: Resolver<Array<ResolversTypes['Address']>, ParentType, ContextType, RequireFields<CompanyAddressesArgs, 'limit' | 'skip'>>;
  addressesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  commonMessagesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType, RequireFields<CompanyCommonMessagesCountArgs, 'id' | 'type'>>;
  companies?: Resolver<Array<ResolversTypes['Company']>, ParentType, ContextType, RequireFields<CompanyCompaniesArgs, 'limit' | 'skip'>>;
  companiesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  countries?: Resolver<Array<ResolversTypes['Country']>, ParentType, ContextType, RequireFields<CompanyCountriesArgs, 'limit' | 'skip'>>;
  countriesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  deleted?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  history?: Resolver<Array<ResolversTypes['GraphEvent']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  messages?: Resolver<Array<ResolversTypes['Message']>, ParentType, ContextType, RequireFields<CompanyMessagesArgs, 'limit' | 'skip'>>;
  messagesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  otherNames?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
  people?: Resolver<Array<ResolversTypes['Person']>, ParentType, ContextType, RequireFields<CompanyPeopleArgs, 'limit' | 'skip'>>;
  peopleCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  tags?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
  verified?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  years?: Resolver<Maybe<Array<Maybe<ResolversTypes['Int']>>>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type CountResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['CountResult'] = ResolversParentTypes['CountResult']> = {
  byYear?: Resolver<Maybe<Array<Maybe<ResolversTypes['YearCountResult']>>>, ParentType, ContextType>;
  total?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
};

export type CountryResolvers<ContextType = any, ParentType extends ResolversParentTypes['Country'] = ResolversParentTypes['Country']> = {
  addresses?: Resolver<Array<ResolversTypes['Address']>, ParentType, ContextType, RequireFields<CountryAddressesArgs, 'limit' | 'skip'>>;
  addressesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  commonCompaniesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType, RequireFields<CountryCommonCompaniesCountArgs, 'id' | 'type'>>;
  companies?: Resolver<Array<ResolversTypes['Company']>, ParentType, ContextType, RequireFields<CountryCompaniesArgs, 'limit' | 'skip'>>;
  companiesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  countries?: Resolver<Array<ResolversTypes['Country']>, ParentType, ContextType, RequireFields<CountryCountriesArgs, 'limit' | 'skip'>>;
  countriesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  deleted?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  history?: Resolver<Array<ResolversTypes['GraphEvent']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  messages?: Resolver<Array<ResolversTypes['Message']>, ParentType, ContextType, RequireFields<CountryMessagesArgs, 'limit' | 'skip'>>;
  messagesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  otherNames?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
  people?: Resolver<Array<ResolversTypes['Person']>, ParentType, ContextType, RequireFields<CountryPeopleArgs, 'limit' | 'skip'>>;
  peopleCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  tags?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
  verified?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export interface DateScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Date'], any> {
  name: 'Date';
}

export interface DateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['DateTime'], any> {
  name: 'DateTime';
}

export interface DurationScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Duration'], any> {
  name: 'Duration';
}

export type GraphEventResolvers<ContextType = any, ParentType extends ResolversParentTypes['GraphEvent'] = ResolversParentTypes['GraphEvent']> = {
  __resolveType: TypeResolveFn<'GraphEventChangeNodeType' | 'GraphEventCreateNode' | 'GraphEventDeleteNode' | 'GraphEventLinkNode' | 'GraphEventMergeNodes' | 'GraphEventRenameNode' | 'GraphEventSplitNodes' | 'GraphEventUnlinkNode', ParentType, ContextType>;
};

export type GraphEventChangeNodeTypeResolvers<ContextType = any, ParentType extends ResolversParentTypes['GraphEventChangeNodeType'] = ResolversParentTypes['GraphEventChangeNodeType']> = {
  date?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  nextNode?: Resolver<Maybe<ResolversTypes['NodeItem']>, ParentType, ContextType>;
  nextNodeId?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  nextNodeType?: Resolver<ResolversTypes['DataItemType'], ParentType, ContextType>;
  prevNode?: Resolver<Maybe<ResolversTypes['NodeItem']>, ParentType, ContextType>;
  prevNodeType?: Resolver<ResolversTypes['DataItemType'], ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GraphEventCreateNodeResolvers<ContextType = any, ParentType extends ResolversParentTypes['GraphEventCreateNode'] = ResolversParentTypes['GraphEventCreateNode']> = {
  date?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  message?: Resolver<Maybe<ResolversTypes['Message']>, ParentType, ContextType>;
  node?: Resolver<Maybe<ResolversTypes['NodeItem']>, ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GraphEventDeleteNodeResolvers<ContextType = any, ParentType extends ResolversParentTypes['GraphEventDeleteNode'] = ResolversParentTypes['GraphEventDeleteNode']> = {
  date?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  node?: Resolver<Maybe<ResolversTypes['NodeItem']>, ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GraphEventLinkNodeResolvers<ContextType = any, ParentType extends ResolversParentTypes['GraphEventLinkNode'] = ResolversParentTypes['GraphEventLinkNode']> = {
  date?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  message?: Resolver<Maybe<ResolversTypes['Message']>, ParentType, ContextType>;
  node?: Resolver<Maybe<ResolversTypes['NodeItem']>, ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GraphEventMergeNodesResolvers<ContextType = any, ParentType extends ResolversParentTypes['GraphEventMergeNodes'] = ResolversParentTypes['GraphEventMergeNodes']> = {
  date?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  sourceNodes?: Resolver<Array<ResolversTypes['NodeItem']>, ParentType, ContextType>;
  targetNode?: Resolver<Maybe<ResolversTypes['NodeItem']>, ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GraphEventRenameNodeResolvers<ContextType = any, ParentType extends ResolversParentTypes['GraphEventRenameNode'] = ResolversParentTypes['GraphEventRenameNode']> = {
  date?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  nextValue?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  node?: Resolver<Maybe<ResolversTypes['NodeItem']>, ParentType, ContextType>;
  prevValue?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GraphEventSplitNodesResolvers<ContextType = any, ParentType extends ResolversParentTypes['GraphEventSplitNodes'] = ResolversParentTypes['GraphEventSplitNodes']> = {
  date?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  sourceNode?: Resolver<Maybe<ResolversTypes['NodeItem']>, ParentType, ContextType>;
  targetNodes?: Resolver<Array<ResolversTypes['NodeItem']>, ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GraphEventUnlinkNodeResolvers<ContextType = any, ParentType extends ResolversParentTypes['GraphEventUnlinkNode'] = ResolversParentTypes['GraphEventUnlinkNode']> = {
  date?: Resolver<ResolversTypes['DateTime'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  message?: Resolver<Maybe<ResolversTypes['Message']>, ParentType, ContextType>;
  node?: Resolver<Maybe<ResolversTypes['NodeItem']>, ParentType, ContextType>;
  userId?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type ImportReportResolvers<ContextType = any, ParentType extends ResolversParentTypes['ImportReport'] = ResolversParentTypes['ImportReport']> = {
  count?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  errors?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
};

export type IndexingPendingModificationResolvers<ContextType = any, ParentType extends ResolversParentTypes['IndexingPendingModification'] = ResolversParentTypes['IndexingPendingModification']> = {
  nbItems?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  startTime?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
};

export interface LocalDateTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['LocalDateTime'], any> {
  name: 'LocalDateTime';
}

export interface LocalTimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['LocalTime'], any> {
  name: 'LocalTime';
}

export type MessageResolvers<ContextType = any, ParentType extends ResolversParentTypes['Message'] = ResolversParentTypes['Message']> = {
  addresses?: Resolver<Array<ResolversTypes['Address']>, ParentType, ContextType, RequireFields<MessageAddressesArgs, 'limit' | 'skip'>>;
  addressesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  companies?: Resolver<Array<ResolversTypes['Company']>, ParentType, ContextType, RequireFields<MessageCompaniesArgs, 'limit' | 'skip'>>;
  companiesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  countries?: Resolver<Array<ResolversTypes['Country']>, ParentType, ContextType, RequireFields<MessageCountriesArgs, 'limit' | 'skip'>>;
  countriesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  deleted?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  filename?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  history?: Resolver<Array<ResolversTypes['GraphEvent']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  message?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  pageNumber?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
  people?: Resolver<Array<ResolversTypes['Person']>, ParentType, ContextType, RequireFields<MessagePeopleArgs, 'limit' | 'skip'>>;
  peopleCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  raw_address?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  raw_company?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  raw_countries?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
  raw_message?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  raw_people?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
  tags?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
  verified?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  year?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type MutationResolvers<ContextType = any, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = {
  changeType?: Resolver<ResolversTypes['NodeItem'], ParentType, ContextType, RequireFields<MutationChangeTypeArgs, 'id' | 'newType' | 'type'>>;
  createNode?: Resolver<ResolversTypes['NodeItem'], ParentType, ContextType, RequireFields<MutationCreateNodeArgs, 'messageId' | 'name' | 'type'>>;
  deleteNode?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<MutationDeleteNodeArgs, 'id' | 'type'>>;
  import?: Resolver<Maybe<ResolversTypes['ImportReport']>, ParentType, ContextType, Partial<MutationImportArgs>>;
  index?: Resolver<Maybe<ResolversTypes['ImportReport']>, ParentType, ContextType>;
  indexPendingModifications?: Resolver<Maybe<ResolversTypes['PendingModificationsIndexationReport']>, ParentType, ContextType>;
  mergeNodes?: Resolver<ResolversTypes['NodeItem'], ParentType, ContextType, RequireFields<MutationMergeNodesArgs, 'name' | 'nodes' | 'type'>>;
  renameNode?: Resolver<ResolversTypes['NodeItem'], ParentType, ContextType, RequireFields<MutationRenameNodeArgs, 'id' | 'name' | 'type'>>;
  setNodeTags?: Resolver<ResolversTypes['NodeItem'], ParentType, ContextType, RequireFields<MutationSetNodeTagsArgs, 'id' | 'tags' | 'type'>>;
  setNodeVerified?: Resolver<ResolversTypes['NodeItem'], ParentType, ContextType, RequireFields<MutationSetNodeVerifiedArgs, 'id' | 'type' | 'verified'>>;
  splitNode?: Resolver<Array<ResolversTypes['NodeItem']>, ParentType, ContextType, RequireFields<MutationSplitNodeArgs, 'id' | 'type' | 'values'>>;
  unlinkNode?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType, RequireFields<MutationUnlinkNodeArgs, 'id' | 'messageId' | 'type'>>;
};

export type NodeItemResolvers<ContextType = any, ParentType extends ResolversParentTypes['NodeItem'] = ResolversParentTypes['NodeItem']> = {
  __resolveType: TypeResolveFn<'Address' | 'Company' | 'Country' | 'Message' | 'Person', ParentType, ContextType>;
};

export type PendingModificationsIndexationReportResolvers<ContextType = any, ParentType extends ResolversParentTypes['PendingModificationsIndexationReport'] = ResolversParentTypes['PendingModificationsIndexationReport']> = {
  address?: Resolver<Maybe<ResolversTypes['ImportReport']>, ParentType, ContextType>;
  company?: Resolver<Maybe<ResolversTypes['ImportReport']>, ParentType, ContextType>;
  country?: Resolver<Maybe<ResolversTypes['ImportReport']>, ParentType, ContextType>;
  message?: Resolver<Maybe<ResolversTypes['ImportReport']>, ParentType, ContextType>;
  person?: Resolver<Maybe<ResolversTypes['ImportReport']>, ParentType, ContextType>;
};

export type PersonResolvers<ContextType = any, ParentType extends ResolversParentTypes['Person'] = ResolversParentTypes['Person']> = {
  addresses?: Resolver<Array<ResolversTypes['Address']>, ParentType, ContextType, RequireFields<PersonAddressesArgs, 'limit' | 'skip'>>;
  addressesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  commonCompaniesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType, RequireFields<PersonCommonCompaniesCountArgs, 'id' | 'type'>>;
  companies?: Resolver<Array<ResolversTypes['Company']>, ParentType, ContextType, RequireFields<PersonCompaniesArgs, 'limit' | 'skip'>>;
  companiesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  countries?: Resolver<Array<ResolversTypes['Country']>, ParentType, ContextType, RequireFields<PersonCountriesArgs, 'limit' | 'skip'>>;
  countriesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  deleted?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  history?: Resolver<Array<ResolversTypes['GraphEvent']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  messages?: Resolver<Array<ResolversTypes['Message']>, ParentType, ContextType, RequireFields<PersonMessagesArgs, 'limit' | 'skip'>>;
  messagesCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  otherNames?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
  people?: Resolver<Array<ResolversTypes['Person']>, ParentType, ContextType, RequireFields<PersonPeopleArgs, 'limit' | 'skip'>>;
  peopleCount?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  tags?: Resolver<Maybe<Array<ResolversTypes['String']>>, ParentType, ContextType>;
  verified?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type QueryResolvers<ContextType = any, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = {
  _getAddressItems?: Resolver<Array<ResolversTypes['Address']>, ParentType, ContextType>;
  _getCompanyItems?: Resolver<Array<ResolversTypes['Company']>, ParentType, ContextType>;
  _getCountryItems?: Resolver<Array<ResolversTypes['Country']>, ParentType, ContextType>;
  _getMessageItems?: Resolver<Array<ResolversTypes['Message']>, ParentType, ContextType>;
  _getPersonItems?: Resolver<Array<ResolversTypes['Person']>, ParentType, ContextType>;
  aggregate?: Resolver<ResolversTypes['AggregateResults'], ParentType, ContextType, RequireFields<QueryAggregateArgs, 'field' | 'filters' | 'itemType'>>;
  countItemsWithPendingModifications?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  getHistory?: Resolver<Array<ResolversTypes['GraphEvent']>, ParentType, ContextType, RequireFields<QueryGetHistoryArgs, 'type'>>;
  scroll?: Resolver<Maybe<ResolversTypes['SearchResults']>, ParentType, ContextType, RequireFields<QueryScrollArgs, 'itemType' | 'scrollId'>>;
  search?: Resolver<Maybe<ResolversTypes['SearchResults']>, ParentType, ContextType, RequireFields<QuerySearchArgs, 'filters' | 'itemType'>>;
};

export type SearchResultsResolvers<ContextType = any, ParentType extends ResolversParentTypes['SearchResults'] = ResolversParentTypes['SearchResults']> = {
  results?: Resolver<Array<Maybe<ResolversTypes['NodeItem']>>, ParentType, ContextType>;
  scrollId?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  total?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
};

export interface TimeScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['Time'], any> {
  name: 'Time';
}

export type YearCountResultResolvers<ContextType = any, ParentType extends ResolversParentTypes['YearCountResult'] = ResolversParentTypes['YearCountResult']> = {
  count?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  year?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
};

export type Resolvers<ContextType = any> = {
  Address?: AddressResolvers<ContextType>;
  AggregateResults?: AggregateResultsResolvers<ContextType>;
  AggregateValue?: AggregateValueResolvers<ContextType>;
  Company?: CompanyResolvers<ContextType>;
  CountResult?: CountResultResolvers<ContextType>;
  Country?: CountryResolvers<ContextType>;
  Date?: GraphQLScalarType;
  DateTime?: GraphQLScalarType;
  Duration?: GraphQLScalarType;
  GraphEvent?: GraphEventResolvers<ContextType>;
  GraphEventChangeNodeType?: GraphEventChangeNodeTypeResolvers<ContextType>;
  GraphEventCreateNode?: GraphEventCreateNodeResolvers<ContextType>;
  GraphEventDeleteNode?: GraphEventDeleteNodeResolvers<ContextType>;
  GraphEventLinkNode?: GraphEventLinkNodeResolvers<ContextType>;
  GraphEventMergeNodes?: GraphEventMergeNodesResolvers<ContextType>;
  GraphEventRenameNode?: GraphEventRenameNodeResolvers<ContextType>;
  GraphEventSplitNodes?: GraphEventSplitNodesResolvers<ContextType>;
  GraphEventUnlinkNode?: GraphEventUnlinkNodeResolvers<ContextType>;
  ImportReport?: ImportReportResolvers<ContextType>;
  IndexingPendingModification?: IndexingPendingModificationResolvers<ContextType>;
  LocalDateTime?: GraphQLScalarType;
  LocalTime?: GraphQLScalarType;
  Message?: MessageResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  NodeItem?: NodeItemResolvers<ContextType>;
  PendingModificationsIndexationReport?: PendingModificationsIndexationReportResolvers<ContextType>;
  Person?: PersonResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  SearchResults?: SearchResultsResolvers<ContextType>;
  Time?: GraphQLScalarType;
  YearCountResult?: YearCountResultResolvers<ContextType>;
};

