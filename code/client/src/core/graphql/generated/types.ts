export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** A date and time, represented as an ISO-8601 string */
  DateTime: { input: unknown; output: unknown; }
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
  history: Array<GraphEvent>;
  historyConnection: AddressHistoryConnection;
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


export type AddressHistoryArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<GraphEventWhere>;
};


export type AddressHistoryConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<AddressHistoryConnectionWhere>;
};


export type AddressMessagesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type AddressPeopleArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type AddressConnectInput = {
  history?: InputMaybe<AddressHistoryConnectInput>;
};

export type AddressConnectWhere = {
  node: AddressWhere;
};

export type AddressCreateInput = {
  deleted?: InputMaybe<Scalars['Boolean']['input']>;
  history?: InputMaybe<AddressHistoryCreateInput>;
  id: Scalars['ID']['input'];
  name: Scalars['String']['input'];
  otherNames?: InputMaybe<Array<Scalars['String']['input']>>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  verified?: InputMaybe<Scalars['Boolean']['input']>;
};

export type AddressDeleteInput = {
  history?: InputMaybe<AddressHistoryDeleteInput>;
};

export type AddressDisconnectInput = {
  history?: InputMaybe<AddressHistoryDisconnectInput>;
};

export type AddressEdge = {
  __typename?: 'AddressEdge';
  cursor: Scalars['String']['output'];
  node: Address;
};

export type AddressHistoryConnectInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<AddressHistoryGraphEventChangeNodeTypeConnectFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<AddressHistoryGraphEventCreateNodeConnectFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<AddressHistoryGraphEventDeleteNodesConnectFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<AddressHistoryGraphEventLinkNodeConnectFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<AddressHistoryGraphEventMergeNodesConnectFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<AddressHistoryGraphEventRenameNodeConnectFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<AddressHistoryGraphEventSplitNodesConnectFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<AddressHistoryGraphEventUnlinkNodeConnectFieldInput>>;
};

export type AddressHistoryConnection = {
  __typename?: 'AddressHistoryConnection';
  edges: Array<AddressHistoryRelationship>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type AddressHistoryConnectionFilters = {
  /** Return Addresses where all of the related AddressHistoryConnections match this filter */
  all?: InputMaybe<AddressHistoryConnectionWhere>;
  /** Return Addresses where none of the related AddressHistoryConnections match this filter */
  none?: InputMaybe<AddressHistoryConnectionWhere>;
  /** Return Addresses where one of the related AddressHistoryConnections match this filter */
  single?: InputMaybe<AddressHistoryConnectionWhere>;
  /** Return Addresses where some of the related AddressHistoryConnections match this filter */
  some?: InputMaybe<AddressHistoryConnectionWhere>;
};

export type AddressHistoryConnectionWhere = {
  GraphEventChangeNodeType?: InputMaybe<AddressHistoryGraphEventChangeNodeTypeConnectionWhere>;
  GraphEventCreateNode?: InputMaybe<AddressHistoryGraphEventCreateNodeConnectionWhere>;
  GraphEventDeleteNodes?: InputMaybe<AddressHistoryGraphEventDeleteNodesConnectionWhere>;
  GraphEventLinkNode?: InputMaybe<AddressHistoryGraphEventLinkNodeConnectionWhere>;
  GraphEventMergeNodes?: InputMaybe<AddressHistoryGraphEventMergeNodesConnectionWhere>;
  GraphEventRenameNode?: InputMaybe<AddressHistoryGraphEventRenameNodeConnectionWhere>;
  GraphEventSplitNodes?: InputMaybe<AddressHistoryGraphEventSplitNodesConnectionWhere>;
  GraphEventUnlinkNode?: InputMaybe<AddressHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type AddressHistoryCreateInput = {
  GraphEventChangeNodeType?: InputMaybe<AddressHistoryGraphEventChangeNodeTypeFieldInput>;
  GraphEventCreateNode?: InputMaybe<AddressHistoryGraphEventCreateNodeFieldInput>;
  GraphEventDeleteNodes?: InputMaybe<AddressHistoryGraphEventDeleteNodesFieldInput>;
  GraphEventLinkNode?: InputMaybe<AddressHistoryGraphEventLinkNodeFieldInput>;
  GraphEventMergeNodes?: InputMaybe<AddressHistoryGraphEventMergeNodesFieldInput>;
  GraphEventRenameNode?: InputMaybe<AddressHistoryGraphEventRenameNodeFieldInput>;
  GraphEventSplitNodes?: InputMaybe<AddressHistoryGraphEventSplitNodesFieldInput>;
  GraphEventUnlinkNode?: InputMaybe<AddressHistoryGraphEventUnlinkNodeFieldInput>;
};

export type AddressHistoryDeleteInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<AddressHistoryGraphEventChangeNodeTypeDeleteFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<AddressHistoryGraphEventCreateNodeDeleteFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<AddressHistoryGraphEventDeleteNodesDeleteFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<AddressHistoryGraphEventLinkNodeDeleteFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<AddressHistoryGraphEventMergeNodesDeleteFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<AddressHistoryGraphEventRenameNodeDeleteFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<AddressHistoryGraphEventSplitNodesDeleteFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<AddressHistoryGraphEventUnlinkNodeDeleteFieldInput>>;
};

export type AddressHistoryDisconnectInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<AddressHistoryGraphEventChangeNodeTypeDisconnectFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<AddressHistoryGraphEventCreateNodeDisconnectFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<AddressHistoryGraphEventDeleteNodesDisconnectFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<AddressHistoryGraphEventLinkNodeDisconnectFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<AddressHistoryGraphEventMergeNodesDisconnectFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<AddressHistoryGraphEventRenameNodeDisconnectFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<AddressHistoryGraphEventSplitNodesDisconnectFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<AddressHistoryGraphEventUnlinkNodeDisconnectFieldInput>>;
};

export type AddressHistoryGraphEventChangeNodeTypeConnectFieldInput = {
  where?: InputMaybe<GraphEventChangeNodeTypeConnectWhere>;
};

export type AddressHistoryGraphEventChangeNodeTypeConnectionWhere = {
  AND?: InputMaybe<Array<AddressHistoryGraphEventChangeNodeTypeConnectionWhere>>;
  NOT?: InputMaybe<AddressHistoryGraphEventChangeNodeTypeConnectionWhere>;
  OR?: InputMaybe<Array<AddressHistoryGraphEventChangeNodeTypeConnectionWhere>>;
  node?: InputMaybe<GraphEventChangeNodeTypeWhere>;
};

export type AddressHistoryGraphEventChangeNodeTypeCreateFieldInput = {
  node: GraphEventChangeNodeTypeCreateInput;
};

export type AddressHistoryGraphEventChangeNodeTypeDeleteFieldInput = {
  where?: InputMaybe<AddressHistoryGraphEventChangeNodeTypeConnectionWhere>;
};

export type AddressHistoryGraphEventChangeNodeTypeDisconnectFieldInput = {
  where?: InputMaybe<AddressHistoryGraphEventChangeNodeTypeConnectionWhere>;
};

export type AddressHistoryGraphEventChangeNodeTypeFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventChangeNodeTypeConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventChangeNodeTypeCreateFieldInput>>;
};

export type AddressHistoryGraphEventChangeNodeTypeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventChangeNodeTypeUpdateInput>;
  where?: InputMaybe<AddressHistoryGraphEventChangeNodeTypeConnectionWhere>;
};

export type AddressHistoryGraphEventChangeNodeTypeUpdateFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventChangeNodeTypeConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventChangeNodeTypeCreateFieldInput>>;
  delete?: InputMaybe<Array<AddressHistoryGraphEventChangeNodeTypeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<AddressHistoryGraphEventChangeNodeTypeDisconnectFieldInput>>;
  update?: InputMaybe<AddressHistoryGraphEventChangeNodeTypeUpdateConnectionInput>;
};

export type AddressHistoryGraphEventCreateNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventCreateNodeConnectWhere>;
};

export type AddressHistoryGraphEventCreateNodeConnectionWhere = {
  AND?: InputMaybe<Array<AddressHistoryGraphEventCreateNodeConnectionWhere>>;
  NOT?: InputMaybe<AddressHistoryGraphEventCreateNodeConnectionWhere>;
  OR?: InputMaybe<Array<AddressHistoryGraphEventCreateNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventCreateNodeWhere>;
};

export type AddressHistoryGraphEventCreateNodeCreateFieldInput = {
  node: GraphEventCreateNodeCreateInput;
};

export type AddressHistoryGraphEventCreateNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventCreateNodeDeleteInput>;
  where?: InputMaybe<AddressHistoryGraphEventCreateNodeConnectionWhere>;
};

export type AddressHistoryGraphEventCreateNodeDisconnectFieldInput = {
  where?: InputMaybe<AddressHistoryGraphEventCreateNodeConnectionWhere>;
};

export type AddressHistoryGraphEventCreateNodeFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventCreateNodeConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventCreateNodeCreateFieldInput>>;
};

export type AddressHistoryGraphEventCreateNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventCreateNodeUpdateInput>;
  where?: InputMaybe<AddressHistoryGraphEventCreateNodeConnectionWhere>;
};

export type AddressHistoryGraphEventCreateNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventCreateNodeConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventCreateNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<AddressHistoryGraphEventCreateNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<AddressHistoryGraphEventCreateNodeDisconnectFieldInput>>;
  update?: InputMaybe<AddressHistoryGraphEventCreateNodeUpdateConnectionInput>;
};

export type AddressHistoryGraphEventDeleteNodesConnectFieldInput = {
  connect?: InputMaybe<Array<GraphEventDeleteNodesConnectInput>>;
  where?: InputMaybe<GraphEventDeleteNodesConnectWhere>;
};

export type AddressHistoryGraphEventDeleteNodesConnectionWhere = {
  AND?: InputMaybe<Array<AddressHistoryGraphEventDeleteNodesConnectionWhere>>;
  NOT?: InputMaybe<AddressHistoryGraphEventDeleteNodesConnectionWhere>;
  OR?: InputMaybe<Array<AddressHistoryGraphEventDeleteNodesConnectionWhere>>;
  node?: InputMaybe<GraphEventDeleteNodesWhere>;
};

export type AddressHistoryGraphEventDeleteNodesCreateFieldInput = {
  node: GraphEventDeleteNodesCreateInput;
};

export type AddressHistoryGraphEventDeleteNodesDeleteFieldInput = {
  delete?: InputMaybe<GraphEventDeleteNodesDeleteInput>;
  where?: InputMaybe<AddressHistoryGraphEventDeleteNodesConnectionWhere>;
};

export type AddressHistoryGraphEventDeleteNodesDisconnectFieldInput = {
  disconnect?: InputMaybe<GraphEventDeleteNodesDisconnectInput>;
  where?: InputMaybe<AddressHistoryGraphEventDeleteNodesConnectionWhere>;
};

export type AddressHistoryGraphEventDeleteNodesFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventDeleteNodesConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventDeleteNodesCreateFieldInput>>;
};

export type AddressHistoryGraphEventDeleteNodesUpdateConnectionInput = {
  node?: InputMaybe<GraphEventDeleteNodesUpdateInput>;
  where?: InputMaybe<AddressHistoryGraphEventDeleteNodesConnectionWhere>;
};

export type AddressHistoryGraphEventDeleteNodesUpdateFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventDeleteNodesConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventDeleteNodesCreateFieldInput>>;
  delete?: InputMaybe<Array<AddressHistoryGraphEventDeleteNodesDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<AddressHistoryGraphEventDeleteNodesDisconnectFieldInput>>;
  update?: InputMaybe<AddressHistoryGraphEventDeleteNodesUpdateConnectionInput>;
};

export type AddressHistoryGraphEventLinkNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventLinkNodeConnectWhere>;
};

export type AddressHistoryGraphEventLinkNodeConnectionWhere = {
  AND?: InputMaybe<Array<AddressHistoryGraphEventLinkNodeConnectionWhere>>;
  NOT?: InputMaybe<AddressHistoryGraphEventLinkNodeConnectionWhere>;
  OR?: InputMaybe<Array<AddressHistoryGraphEventLinkNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventLinkNodeWhere>;
};

export type AddressHistoryGraphEventLinkNodeCreateFieldInput = {
  node: GraphEventLinkNodeCreateInput;
};

export type AddressHistoryGraphEventLinkNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventLinkNodeDeleteInput>;
  where?: InputMaybe<AddressHistoryGraphEventLinkNodeConnectionWhere>;
};

export type AddressHistoryGraphEventLinkNodeDisconnectFieldInput = {
  where?: InputMaybe<AddressHistoryGraphEventLinkNodeConnectionWhere>;
};

export type AddressHistoryGraphEventLinkNodeFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventLinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventLinkNodeCreateFieldInput>>;
};

export type AddressHistoryGraphEventLinkNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventLinkNodeUpdateInput>;
  where?: InputMaybe<AddressHistoryGraphEventLinkNodeConnectionWhere>;
};

export type AddressHistoryGraphEventLinkNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventLinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventLinkNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<AddressHistoryGraphEventLinkNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<AddressHistoryGraphEventLinkNodeDisconnectFieldInput>>;
  update?: InputMaybe<AddressHistoryGraphEventLinkNodeUpdateConnectionInput>;
};

export type AddressHistoryGraphEventMergeNodesConnectFieldInput = {
  where?: InputMaybe<GraphEventMergeNodesConnectWhere>;
};

export type AddressHistoryGraphEventMergeNodesConnectionWhere = {
  AND?: InputMaybe<Array<AddressHistoryGraphEventMergeNodesConnectionWhere>>;
  NOT?: InputMaybe<AddressHistoryGraphEventMergeNodesConnectionWhere>;
  OR?: InputMaybe<Array<AddressHistoryGraphEventMergeNodesConnectionWhere>>;
  node?: InputMaybe<GraphEventMergeNodesWhere>;
};

export type AddressHistoryGraphEventMergeNodesCreateFieldInput = {
  node: GraphEventMergeNodesCreateInput;
};

export type AddressHistoryGraphEventMergeNodesDeleteFieldInput = {
  where?: InputMaybe<AddressHistoryGraphEventMergeNodesConnectionWhere>;
};

export type AddressHistoryGraphEventMergeNodesDisconnectFieldInput = {
  where?: InputMaybe<AddressHistoryGraphEventMergeNodesConnectionWhere>;
};

export type AddressHistoryGraphEventMergeNodesFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventMergeNodesConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventMergeNodesCreateFieldInput>>;
};

export type AddressHistoryGraphEventMergeNodesUpdateConnectionInput = {
  node?: InputMaybe<GraphEventMergeNodesUpdateInput>;
  where?: InputMaybe<AddressHistoryGraphEventMergeNodesConnectionWhere>;
};

export type AddressHistoryGraphEventMergeNodesUpdateFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventMergeNodesConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventMergeNodesCreateFieldInput>>;
  delete?: InputMaybe<Array<AddressHistoryGraphEventMergeNodesDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<AddressHistoryGraphEventMergeNodesDisconnectFieldInput>>;
  update?: InputMaybe<AddressHistoryGraphEventMergeNodesUpdateConnectionInput>;
};

export type AddressHistoryGraphEventRenameNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventRenameNodeConnectWhere>;
};

export type AddressHistoryGraphEventRenameNodeConnectionWhere = {
  AND?: InputMaybe<Array<AddressHistoryGraphEventRenameNodeConnectionWhere>>;
  NOT?: InputMaybe<AddressHistoryGraphEventRenameNodeConnectionWhere>;
  OR?: InputMaybe<Array<AddressHistoryGraphEventRenameNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventRenameNodeWhere>;
};

export type AddressHistoryGraphEventRenameNodeCreateFieldInput = {
  node: GraphEventRenameNodeCreateInput;
};

export type AddressHistoryGraphEventRenameNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventRenameNodeDeleteInput>;
  where?: InputMaybe<AddressHistoryGraphEventRenameNodeConnectionWhere>;
};

export type AddressHistoryGraphEventRenameNodeDisconnectFieldInput = {
  where?: InputMaybe<AddressHistoryGraphEventRenameNodeConnectionWhere>;
};

export type AddressHistoryGraphEventRenameNodeFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventRenameNodeConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventRenameNodeCreateFieldInput>>;
};

export type AddressHistoryGraphEventRenameNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventRenameNodeUpdateInput>;
  where?: InputMaybe<AddressHistoryGraphEventRenameNodeConnectionWhere>;
};

export type AddressHistoryGraphEventRenameNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventRenameNodeConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventRenameNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<AddressHistoryGraphEventRenameNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<AddressHistoryGraphEventRenameNodeDisconnectFieldInput>>;
  update?: InputMaybe<AddressHistoryGraphEventRenameNodeUpdateConnectionInput>;
};

export type AddressHistoryGraphEventSplitNodesConnectFieldInput = {
  where?: InputMaybe<GraphEventSplitNodesConnectWhere>;
};

export type AddressHistoryGraphEventSplitNodesConnectionWhere = {
  AND?: InputMaybe<Array<AddressHistoryGraphEventSplitNodesConnectionWhere>>;
  NOT?: InputMaybe<AddressHistoryGraphEventSplitNodesConnectionWhere>;
  OR?: InputMaybe<Array<AddressHistoryGraphEventSplitNodesConnectionWhere>>;
  node?: InputMaybe<GraphEventSplitNodesWhere>;
};

export type AddressHistoryGraphEventSplitNodesCreateFieldInput = {
  node: GraphEventSplitNodesCreateInput;
};

export type AddressHistoryGraphEventSplitNodesDeleteFieldInput = {
  where?: InputMaybe<AddressHistoryGraphEventSplitNodesConnectionWhere>;
};

export type AddressHistoryGraphEventSplitNodesDisconnectFieldInput = {
  where?: InputMaybe<AddressHistoryGraphEventSplitNodesConnectionWhere>;
};

export type AddressHistoryGraphEventSplitNodesFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventSplitNodesConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventSplitNodesCreateFieldInput>>;
};

export type AddressHistoryGraphEventSplitNodesUpdateConnectionInput = {
  node?: InputMaybe<GraphEventSplitNodesUpdateInput>;
  where?: InputMaybe<AddressHistoryGraphEventSplitNodesConnectionWhere>;
};

export type AddressHistoryGraphEventSplitNodesUpdateFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventSplitNodesConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventSplitNodesCreateFieldInput>>;
  delete?: InputMaybe<Array<AddressHistoryGraphEventSplitNodesDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<AddressHistoryGraphEventSplitNodesDisconnectFieldInput>>;
  update?: InputMaybe<AddressHistoryGraphEventSplitNodesUpdateConnectionInput>;
};

export type AddressHistoryGraphEventUnlinkNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventUnlinkNodeConnectWhere>;
};

export type AddressHistoryGraphEventUnlinkNodeConnectionWhere = {
  AND?: InputMaybe<Array<AddressHistoryGraphEventUnlinkNodeConnectionWhere>>;
  NOT?: InputMaybe<AddressHistoryGraphEventUnlinkNodeConnectionWhere>;
  OR?: InputMaybe<Array<AddressHistoryGraphEventUnlinkNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventUnlinkNodeWhere>;
};

export type AddressHistoryGraphEventUnlinkNodeCreateFieldInput = {
  node: GraphEventUnlinkNodeCreateInput;
};

export type AddressHistoryGraphEventUnlinkNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventUnlinkNodeDeleteInput>;
  where?: InputMaybe<AddressHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type AddressHistoryGraphEventUnlinkNodeDisconnectFieldInput = {
  where?: InputMaybe<AddressHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type AddressHistoryGraphEventUnlinkNodeFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventUnlinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventUnlinkNodeCreateFieldInput>>;
};

export type AddressHistoryGraphEventUnlinkNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventUnlinkNodeUpdateInput>;
  where?: InputMaybe<AddressHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type AddressHistoryGraphEventUnlinkNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<AddressHistoryGraphEventUnlinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<AddressHistoryGraphEventUnlinkNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<AddressHistoryGraphEventUnlinkNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<AddressHistoryGraphEventUnlinkNodeDisconnectFieldInput>>;
  update?: InputMaybe<AddressHistoryGraphEventUnlinkNodeUpdateConnectionInput>;
};

export type AddressHistoryRelationship = {
  __typename?: 'AddressHistoryRelationship';
  cursor: Scalars['String']['output'];
  node: GraphEvent;
};

export type AddressHistoryUpdateInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<AddressHistoryGraphEventChangeNodeTypeUpdateFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<AddressHistoryGraphEventCreateNodeUpdateFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<AddressHistoryGraphEventDeleteNodesUpdateFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<AddressHistoryGraphEventLinkNodeUpdateFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<AddressHistoryGraphEventMergeNodesUpdateFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<AddressHistoryGraphEventRenameNodeUpdateFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<AddressHistoryGraphEventSplitNodesUpdateFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<AddressHistoryGraphEventUnlinkNodeUpdateFieldInput>>;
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

export type AddressUpdateInput = {
  deleted?: InputMaybe<BooleanScalarMutations>;
  history?: InputMaybe<AddressHistoryUpdateInput>;
  id?: InputMaybe<IdScalarMutations>;
  name?: InputMaybe<StringScalarMutations>;
  otherNames?: InputMaybe<ListStringMutations>;
  tags?: InputMaybe<ListStringMutations>;
  verified?: InputMaybe<BooleanScalarMutations>;
};

export type AddressWhere = {
  AND?: InputMaybe<Array<AddressWhere>>;
  NOT?: InputMaybe<AddressWhere>;
  OR?: InputMaybe<Array<AddressWhere>>;
  addressesCount?: InputMaybe<IntScalarFilters>;
  companiesCount?: InputMaybe<IntScalarFilters>;
  countriesCount?: InputMaybe<IntScalarFilters>;
  deleted?: InputMaybe<BooleanScalarFilters>;
  history?: InputMaybe<GraphEventRelationshipFilters>;
  historyConnection?: InputMaybe<AddressHistoryConnectionFilters>;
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
  history: Array<GraphEvent>;
  historyConnection: CompanyHistoryConnection;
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


export type CompanyHistoryArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<GraphEventWhere>;
};


export type CompanyHistoryConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<CompanyHistoryConnectionWhere>;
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

export type CompanyConnectInput = {
  history?: InputMaybe<CompanyHistoryConnectInput>;
};

export type CompanyConnectWhere = {
  node: CompanyWhere;
};

export type CompanyCreateInput = {
  deleted?: InputMaybe<Scalars['Boolean']['input']>;
  history?: InputMaybe<CompanyHistoryCreateInput>;
  id: Scalars['ID']['input'];
  name: Scalars['String']['input'];
  otherNames?: InputMaybe<Array<Scalars['String']['input']>>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  verified?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CompanyDeleteInput = {
  history?: InputMaybe<CompanyHistoryDeleteInput>;
};

export type CompanyDisconnectInput = {
  history?: InputMaybe<CompanyHistoryDisconnectInput>;
};

export type CompanyEdge = {
  __typename?: 'CompanyEdge';
  cursor: Scalars['String']['output'];
  node: Company;
};

export type CompanyHistoryConnectInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<CompanyHistoryGraphEventChangeNodeTypeConnectFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<CompanyHistoryGraphEventCreateNodeConnectFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<CompanyHistoryGraphEventDeleteNodesConnectFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<CompanyHistoryGraphEventLinkNodeConnectFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<CompanyHistoryGraphEventMergeNodesConnectFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<CompanyHistoryGraphEventRenameNodeConnectFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<CompanyHistoryGraphEventSplitNodesConnectFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<CompanyHistoryGraphEventUnlinkNodeConnectFieldInput>>;
};

export type CompanyHistoryConnection = {
  __typename?: 'CompanyHistoryConnection';
  edges: Array<CompanyHistoryRelationship>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type CompanyHistoryConnectionFilters = {
  /** Return Companies where all of the related CompanyHistoryConnections match this filter */
  all?: InputMaybe<CompanyHistoryConnectionWhere>;
  /** Return Companies where none of the related CompanyHistoryConnections match this filter */
  none?: InputMaybe<CompanyHistoryConnectionWhere>;
  /** Return Companies where one of the related CompanyHistoryConnections match this filter */
  single?: InputMaybe<CompanyHistoryConnectionWhere>;
  /** Return Companies where some of the related CompanyHistoryConnections match this filter */
  some?: InputMaybe<CompanyHistoryConnectionWhere>;
};

export type CompanyHistoryConnectionWhere = {
  GraphEventChangeNodeType?: InputMaybe<CompanyHistoryGraphEventChangeNodeTypeConnectionWhere>;
  GraphEventCreateNode?: InputMaybe<CompanyHistoryGraphEventCreateNodeConnectionWhere>;
  GraphEventDeleteNodes?: InputMaybe<CompanyHistoryGraphEventDeleteNodesConnectionWhere>;
  GraphEventLinkNode?: InputMaybe<CompanyHistoryGraphEventLinkNodeConnectionWhere>;
  GraphEventMergeNodes?: InputMaybe<CompanyHistoryGraphEventMergeNodesConnectionWhere>;
  GraphEventRenameNode?: InputMaybe<CompanyHistoryGraphEventRenameNodeConnectionWhere>;
  GraphEventSplitNodes?: InputMaybe<CompanyHistoryGraphEventSplitNodesConnectionWhere>;
  GraphEventUnlinkNode?: InputMaybe<CompanyHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type CompanyHistoryCreateInput = {
  GraphEventChangeNodeType?: InputMaybe<CompanyHistoryGraphEventChangeNodeTypeFieldInput>;
  GraphEventCreateNode?: InputMaybe<CompanyHistoryGraphEventCreateNodeFieldInput>;
  GraphEventDeleteNodes?: InputMaybe<CompanyHistoryGraphEventDeleteNodesFieldInput>;
  GraphEventLinkNode?: InputMaybe<CompanyHistoryGraphEventLinkNodeFieldInput>;
  GraphEventMergeNodes?: InputMaybe<CompanyHistoryGraphEventMergeNodesFieldInput>;
  GraphEventRenameNode?: InputMaybe<CompanyHistoryGraphEventRenameNodeFieldInput>;
  GraphEventSplitNodes?: InputMaybe<CompanyHistoryGraphEventSplitNodesFieldInput>;
  GraphEventUnlinkNode?: InputMaybe<CompanyHistoryGraphEventUnlinkNodeFieldInput>;
};

export type CompanyHistoryDeleteInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<CompanyHistoryGraphEventChangeNodeTypeDeleteFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<CompanyHistoryGraphEventCreateNodeDeleteFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<CompanyHistoryGraphEventDeleteNodesDeleteFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<CompanyHistoryGraphEventLinkNodeDeleteFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<CompanyHistoryGraphEventMergeNodesDeleteFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<CompanyHistoryGraphEventRenameNodeDeleteFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<CompanyHistoryGraphEventSplitNodesDeleteFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<CompanyHistoryGraphEventUnlinkNodeDeleteFieldInput>>;
};

export type CompanyHistoryDisconnectInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<CompanyHistoryGraphEventChangeNodeTypeDisconnectFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<CompanyHistoryGraphEventCreateNodeDisconnectFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<CompanyHistoryGraphEventDeleteNodesDisconnectFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<CompanyHistoryGraphEventLinkNodeDisconnectFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<CompanyHistoryGraphEventMergeNodesDisconnectFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<CompanyHistoryGraphEventRenameNodeDisconnectFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<CompanyHistoryGraphEventSplitNodesDisconnectFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<CompanyHistoryGraphEventUnlinkNodeDisconnectFieldInput>>;
};

export type CompanyHistoryGraphEventChangeNodeTypeConnectFieldInput = {
  where?: InputMaybe<GraphEventChangeNodeTypeConnectWhere>;
};

export type CompanyHistoryGraphEventChangeNodeTypeConnectionWhere = {
  AND?: InputMaybe<Array<CompanyHistoryGraphEventChangeNodeTypeConnectionWhere>>;
  NOT?: InputMaybe<CompanyHistoryGraphEventChangeNodeTypeConnectionWhere>;
  OR?: InputMaybe<Array<CompanyHistoryGraphEventChangeNodeTypeConnectionWhere>>;
  node?: InputMaybe<GraphEventChangeNodeTypeWhere>;
};

export type CompanyHistoryGraphEventChangeNodeTypeCreateFieldInput = {
  node: GraphEventChangeNodeTypeCreateInput;
};

export type CompanyHistoryGraphEventChangeNodeTypeDeleteFieldInput = {
  where?: InputMaybe<CompanyHistoryGraphEventChangeNodeTypeConnectionWhere>;
};

export type CompanyHistoryGraphEventChangeNodeTypeDisconnectFieldInput = {
  where?: InputMaybe<CompanyHistoryGraphEventChangeNodeTypeConnectionWhere>;
};

export type CompanyHistoryGraphEventChangeNodeTypeFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventChangeNodeTypeConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventChangeNodeTypeCreateFieldInput>>;
};

export type CompanyHistoryGraphEventChangeNodeTypeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventChangeNodeTypeUpdateInput>;
  where?: InputMaybe<CompanyHistoryGraphEventChangeNodeTypeConnectionWhere>;
};

export type CompanyHistoryGraphEventChangeNodeTypeUpdateFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventChangeNodeTypeConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventChangeNodeTypeCreateFieldInput>>;
  delete?: InputMaybe<Array<CompanyHistoryGraphEventChangeNodeTypeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CompanyHistoryGraphEventChangeNodeTypeDisconnectFieldInput>>;
  update?: InputMaybe<CompanyHistoryGraphEventChangeNodeTypeUpdateConnectionInput>;
};

export type CompanyHistoryGraphEventCreateNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventCreateNodeConnectWhere>;
};

export type CompanyHistoryGraphEventCreateNodeConnectionWhere = {
  AND?: InputMaybe<Array<CompanyHistoryGraphEventCreateNodeConnectionWhere>>;
  NOT?: InputMaybe<CompanyHistoryGraphEventCreateNodeConnectionWhere>;
  OR?: InputMaybe<Array<CompanyHistoryGraphEventCreateNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventCreateNodeWhere>;
};

export type CompanyHistoryGraphEventCreateNodeCreateFieldInput = {
  node: GraphEventCreateNodeCreateInput;
};

export type CompanyHistoryGraphEventCreateNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventCreateNodeDeleteInput>;
  where?: InputMaybe<CompanyHistoryGraphEventCreateNodeConnectionWhere>;
};

export type CompanyHistoryGraphEventCreateNodeDisconnectFieldInput = {
  where?: InputMaybe<CompanyHistoryGraphEventCreateNodeConnectionWhere>;
};

export type CompanyHistoryGraphEventCreateNodeFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventCreateNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventCreateNodeCreateFieldInput>>;
};

export type CompanyHistoryGraphEventCreateNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventCreateNodeUpdateInput>;
  where?: InputMaybe<CompanyHistoryGraphEventCreateNodeConnectionWhere>;
};

export type CompanyHistoryGraphEventCreateNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventCreateNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventCreateNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<CompanyHistoryGraphEventCreateNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CompanyHistoryGraphEventCreateNodeDisconnectFieldInput>>;
  update?: InputMaybe<CompanyHistoryGraphEventCreateNodeUpdateConnectionInput>;
};

export type CompanyHistoryGraphEventDeleteNodesConnectFieldInput = {
  connect?: InputMaybe<Array<GraphEventDeleteNodesConnectInput>>;
  where?: InputMaybe<GraphEventDeleteNodesConnectWhere>;
};

export type CompanyHistoryGraphEventDeleteNodesConnectionWhere = {
  AND?: InputMaybe<Array<CompanyHistoryGraphEventDeleteNodesConnectionWhere>>;
  NOT?: InputMaybe<CompanyHistoryGraphEventDeleteNodesConnectionWhere>;
  OR?: InputMaybe<Array<CompanyHistoryGraphEventDeleteNodesConnectionWhere>>;
  node?: InputMaybe<GraphEventDeleteNodesWhere>;
};

export type CompanyHistoryGraphEventDeleteNodesCreateFieldInput = {
  node: GraphEventDeleteNodesCreateInput;
};

export type CompanyHistoryGraphEventDeleteNodesDeleteFieldInput = {
  delete?: InputMaybe<GraphEventDeleteNodesDeleteInput>;
  where?: InputMaybe<CompanyHistoryGraphEventDeleteNodesConnectionWhere>;
};

export type CompanyHistoryGraphEventDeleteNodesDisconnectFieldInput = {
  disconnect?: InputMaybe<GraphEventDeleteNodesDisconnectInput>;
  where?: InputMaybe<CompanyHistoryGraphEventDeleteNodesConnectionWhere>;
};

export type CompanyHistoryGraphEventDeleteNodesFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventDeleteNodesConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventDeleteNodesCreateFieldInput>>;
};

export type CompanyHistoryGraphEventDeleteNodesUpdateConnectionInput = {
  node?: InputMaybe<GraphEventDeleteNodesUpdateInput>;
  where?: InputMaybe<CompanyHistoryGraphEventDeleteNodesConnectionWhere>;
};

export type CompanyHistoryGraphEventDeleteNodesUpdateFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventDeleteNodesConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventDeleteNodesCreateFieldInput>>;
  delete?: InputMaybe<Array<CompanyHistoryGraphEventDeleteNodesDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CompanyHistoryGraphEventDeleteNodesDisconnectFieldInput>>;
  update?: InputMaybe<CompanyHistoryGraphEventDeleteNodesUpdateConnectionInput>;
};

export type CompanyHistoryGraphEventLinkNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventLinkNodeConnectWhere>;
};

export type CompanyHistoryGraphEventLinkNodeConnectionWhere = {
  AND?: InputMaybe<Array<CompanyHistoryGraphEventLinkNodeConnectionWhere>>;
  NOT?: InputMaybe<CompanyHistoryGraphEventLinkNodeConnectionWhere>;
  OR?: InputMaybe<Array<CompanyHistoryGraphEventLinkNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventLinkNodeWhere>;
};

export type CompanyHistoryGraphEventLinkNodeCreateFieldInput = {
  node: GraphEventLinkNodeCreateInput;
};

export type CompanyHistoryGraphEventLinkNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventLinkNodeDeleteInput>;
  where?: InputMaybe<CompanyHistoryGraphEventLinkNodeConnectionWhere>;
};

export type CompanyHistoryGraphEventLinkNodeDisconnectFieldInput = {
  where?: InputMaybe<CompanyHistoryGraphEventLinkNodeConnectionWhere>;
};

export type CompanyHistoryGraphEventLinkNodeFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventLinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventLinkNodeCreateFieldInput>>;
};

export type CompanyHistoryGraphEventLinkNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventLinkNodeUpdateInput>;
  where?: InputMaybe<CompanyHistoryGraphEventLinkNodeConnectionWhere>;
};

export type CompanyHistoryGraphEventLinkNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventLinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventLinkNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<CompanyHistoryGraphEventLinkNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CompanyHistoryGraphEventLinkNodeDisconnectFieldInput>>;
  update?: InputMaybe<CompanyHistoryGraphEventLinkNodeUpdateConnectionInput>;
};

export type CompanyHistoryGraphEventMergeNodesConnectFieldInput = {
  where?: InputMaybe<GraphEventMergeNodesConnectWhere>;
};

export type CompanyHistoryGraphEventMergeNodesConnectionWhere = {
  AND?: InputMaybe<Array<CompanyHistoryGraphEventMergeNodesConnectionWhere>>;
  NOT?: InputMaybe<CompanyHistoryGraphEventMergeNodesConnectionWhere>;
  OR?: InputMaybe<Array<CompanyHistoryGraphEventMergeNodesConnectionWhere>>;
  node?: InputMaybe<GraphEventMergeNodesWhere>;
};

export type CompanyHistoryGraphEventMergeNodesCreateFieldInput = {
  node: GraphEventMergeNodesCreateInput;
};

export type CompanyHistoryGraphEventMergeNodesDeleteFieldInput = {
  where?: InputMaybe<CompanyHistoryGraphEventMergeNodesConnectionWhere>;
};

export type CompanyHistoryGraphEventMergeNodesDisconnectFieldInput = {
  where?: InputMaybe<CompanyHistoryGraphEventMergeNodesConnectionWhere>;
};

export type CompanyHistoryGraphEventMergeNodesFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventMergeNodesConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventMergeNodesCreateFieldInput>>;
};

export type CompanyHistoryGraphEventMergeNodesUpdateConnectionInput = {
  node?: InputMaybe<GraphEventMergeNodesUpdateInput>;
  where?: InputMaybe<CompanyHistoryGraphEventMergeNodesConnectionWhere>;
};

export type CompanyHistoryGraphEventMergeNodesUpdateFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventMergeNodesConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventMergeNodesCreateFieldInput>>;
  delete?: InputMaybe<Array<CompanyHistoryGraphEventMergeNodesDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CompanyHistoryGraphEventMergeNodesDisconnectFieldInput>>;
  update?: InputMaybe<CompanyHistoryGraphEventMergeNodesUpdateConnectionInput>;
};

export type CompanyHistoryGraphEventRenameNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventRenameNodeConnectWhere>;
};

export type CompanyHistoryGraphEventRenameNodeConnectionWhere = {
  AND?: InputMaybe<Array<CompanyHistoryGraphEventRenameNodeConnectionWhere>>;
  NOT?: InputMaybe<CompanyHistoryGraphEventRenameNodeConnectionWhere>;
  OR?: InputMaybe<Array<CompanyHistoryGraphEventRenameNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventRenameNodeWhere>;
};

export type CompanyHistoryGraphEventRenameNodeCreateFieldInput = {
  node: GraphEventRenameNodeCreateInput;
};

export type CompanyHistoryGraphEventRenameNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventRenameNodeDeleteInput>;
  where?: InputMaybe<CompanyHistoryGraphEventRenameNodeConnectionWhere>;
};

export type CompanyHistoryGraphEventRenameNodeDisconnectFieldInput = {
  where?: InputMaybe<CompanyHistoryGraphEventRenameNodeConnectionWhere>;
};

export type CompanyHistoryGraphEventRenameNodeFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventRenameNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventRenameNodeCreateFieldInput>>;
};

export type CompanyHistoryGraphEventRenameNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventRenameNodeUpdateInput>;
  where?: InputMaybe<CompanyHistoryGraphEventRenameNodeConnectionWhere>;
};

export type CompanyHistoryGraphEventRenameNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventRenameNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventRenameNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<CompanyHistoryGraphEventRenameNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CompanyHistoryGraphEventRenameNodeDisconnectFieldInput>>;
  update?: InputMaybe<CompanyHistoryGraphEventRenameNodeUpdateConnectionInput>;
};

export type CompanyHistoryGraphEventSplitNodesConnectFieldInput = {
  where?: InputMaybe<GraphEventSplitNodesConnectWhere>;
};

export type CompanyHistoryGraphEventSplitNodesConnectionWhere = {
  AND?: InputMaybe<Array<CompanyHistoryGraphEventSplitNodesConnectionWhere>>;
  NOT?: InputMaybe<CompanyHistoryGraphEventSplitNodesConnectionWhere>;
  OR?: InputMaybe<Array<CompanyHistoryGraphEventSplitNodesConnectionWhere>>;
  node?: InputMaybe<GraphEventSplitNodesWhere>;
};

export type CompanyHistoryGraphEventSplitNodesCreateFieldInput = {
  node: GraphEventSplitNodesCreateInput;
};

export type CompanyHistoryGraphEventSplitNodesDeleteFieldInput = {
  where?: InputMaybe<CompanyHistoryGraphEventSplitNodesConnectionWhere>;
};

export type CompanyHistoryGraphEventSplitNodesDisconnectFieldInput = {
  where?: InputMaybe<CompanyHistoryGraphEventSplitNodesConnectionWhere>;
};

export type CompanyHistoryGraphEventSplitNodesFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventSplitNodesConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventSplitNodesCreateFieldInput>>;
};

export type CompanyHistoryGraphEventSplitNodesUpdateConnectionInput = {
  node?: InputMaybe<GraphEventSplitNodesUpdateInput>;
  where?: InputMaybe<CompanyHistoryGraphEventSplitNodesConnectionWhere>;
};

export type CompanyHistoryGraphEventSplitNodesUpdateFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventSplitNodesConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventSplitNodesCreateFieldInput>>;
  delete?: InputMaybe<Array<CompanyHistoryGraphEventSplitNodesDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CompanyHistoryGraphEventSplitNodesDisconnectFieldInput>>;
  update?: InputMaybe<CompanyHistoryGraphEventSplitNodesUpdateConnectionInput>;
};

export type CompanyHistoryGraphEventUnlinkNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventUnlinkNodeConnectWhere>;
};

export type CompanyHistoryGraphEventUnlinkNodeConnectionWhere = {
  AND?: InputMaybe<Array<CompanyHistoryGraphEventUnlinkNodeConnectionWhere>>;
  NOT?: InputMaybe<CompanyHistoryGraphEventUnlinkNodeConnectionWhere>;
  OR?: InputMaybe<Array<CompanyHistoryGraphEventUnlinkNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventUnlinkNodeWhere>;
};

export type CompanyHistoryGraphEventUnlinkNodeCreateFieldInput = {
  node: GraphEventUnlinkNodeCreateInput;
};

export type CompanyHistoryGraphEventUnlinkNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventUnlinkNodeDeleteInput>;
  where?: InputMaybe<CompanyHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type CompanyHistoryGraphEventUnlinkNodeDisconnectFieldInput = {
  where?: InputMaybe<CompanyHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type CompanyHistoryGraphEventUnlinkNodeFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventUnlinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventUnlinkNodeCreateFieldInput>>;
};

export type CompanyHistoryGraphEventUnlinkNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventUnlinkNodeUpdateInput>;
  where?: InputMaybe<CompanyHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type CompanyHistoryGraphEventUnlinkNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<CompanyHistoryGraphEventUnlinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CompanyHistoryGraphEventUnlinkNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<CompanyHistoryGraphEventUnlinkNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CompanyHistoryGraphEventUnlinkNodeDisconnectFieldInput>>;
  update?: InputMaybe<CompanyHistoryGraphEventUnlinkNodeUpdateConnectionInput>;
};

export type CompanyHistoryRelationship = {
  __typename?: 'CompanyHistoryRelationship';
  cursor: Scalars['String']['output'];
  node: GraphEvent;
};

export type CompanyHistoryUpdateInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<CompanyHistoryGraphEventChangeNodeTypeUpdateFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<CompanyHistoryGraphEventCreateNodeUpdateFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<CompanyHistoryGraphEventDeleteNodesUpdateFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<CompanyHistoryGraphEventLinkNodeUpdateFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<CompanyHistoryGraphEventMergeNodesUpdateFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<CompanyHistoryGraphEventRenameNodeUpdateFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<CompanyHistoryGraphEventSplitNodesUpdateFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<CompanyHistoryGraphEventUnlinkNodeUpdateFieldInput>>;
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
  history?: InputMaybe<CompanyHistoryUpdateInput>;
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
  history?: InputMaybe<GraphEventRelationshipFilters>;
  historyConnection?: InputMaybe<CompanyHistoryConnectionFilters>;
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
  history: Array<GraphEvent>;
  historyConnection: CountryHistoryConnection;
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


export type CountryHistoryArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<GraphEventWhere>;
};


export type CountryHistoryConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<CountryHistoryConnectionWhere>;
};


export type CountryMessagesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type CountryPeopleArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type CountryConnectInput = {
  history?: InputMaybe<CountryHistoryConnectInput>;
};

export type CountryConnectWhere = {
  node: CountryWhere;
};

export type CountryCreateInput = {
  deleted?: InputMaybe<Scalars['Boolean']['input']>;
  history?: InputMaybe<CountryHistoryCreateInput>;
  id: Scalars['ID']['input'];
  name: Scalars['String']['input'];
  otherNames?: InputMaybe<Array<Scalars['String']['input']>>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  verified?: InputMaybe<Scalars['Boolean']['input']>;
};

export type CountryDeleteInput = {
  history?: InputMaybe<CountryHistoryDeleteInput>;
};

export type CountryDisconnectInput = {
  history?: InputMaybe<CountryHistoryDisconnectInput>;
};

export type CountryEdge = {
  __typename?: 'CountryEdge';
  cursor: Scalars['String']['output'];
  node: Country;
};

export type CountryHistoryConnectInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<CountryHistoryGraphEventChangeNodeTypeConnectFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<CountryHistoryGraphEventCreateNodeConnectFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<CountryHistoryGraphEventDeleteNodesConnectFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<CountryHistoryGraphEventLinkNodeConnectFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<CountryHistoryGraphEventMergeNodesConnectFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<CountryHistoryGraphEventRenameNodeConnectFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<CountryHistoryGraphEventSplitNodesConnectFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<CountryHistoryGraphEventUnlinkNodeConnectFieldInput>>;
};

export type CountryHistoryConnection = {
  __typename?: 'CountryHistoryConnection';
  edges: Array<CountryHistoryRelationship>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type CountryHistoryConnectionFilters = {
  /** Return Countries where all of the related CountryHistoryConnections match this filter */
  all?: InputMaybe<CountryHistoryConnectionWhere>;
  /** Return Countries where none of the related CountryHistoryConnections match this filter */
  none?: InputMaybe<CountryHistoryConnectionWhere>;
  /** Return Countries where one of the related CountryHistoryConnections match this filter */
  single?: InputMaybe<CountryHistoryConnectionWhere>;
  /** Return Countries where some of the related CountryHistoryConnections match this filter */
  some?: InputMaybe<CountryHistoryConnectionWhere>;
};

export type CountryHistoryConnectionWhere = {
  GraphEventChangeNodeType?: InputMaybe<CountryHistoryGraphEventChangeNodeTypeConnectionWhere>;
  GraphEventCreateNode?: InputMaybe<CountryHistoryGraphEventCreateNodeConnectionWhere>;
  GraphEventDeleteNodes?: InputMaybe<CountryHistoryGraphEventDeleteNodesConnectionWhere>;
  GraphEventLinkNode?: InputMaybe<CountryHistoryGraphEventLinkNodeConnectionWhere>;
  GraphEventMergeNodes?: InputMaybe<CountryHistoryGraphEventMergeNodesConnectionWhere>;
  GraphEventRenameNode?: InputMaybe<CountryHistoryGraphEventRenameNodeConnectionWhere>;
  GraphEventSplitNodes?: InputMaybe<CountryHistoryGraphEventSplitNodesConnectionWhere>;
  GraphEventUnlinkNode?: InputMaybe<CountryHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type CountryHistoryCreateInput = {
  GraphEventChangeNodeType?: InputMaybe<CountryHistoryGraphEventChangeNodeTypeFieldInput>;
  GraphEventCreateNode?: InputMaybe<CountryHistoryGraphEventCreateNodeFieldInput>;
  GraphEventDeleteNodes?: InputMaybe<CountryHistoryGraphEventDeleteNodesFieldInput>;
  GraphEventLinkNode?: InputMaybe<CountryHistoryGraphEventLinkNodeFieldInput>;
  GraphEventMergeNodes?: InputMaybe<CountryHistoryGraphEventMergeNodesFieldInput>;
  GraphEventRenameNode?: InputMaybe<CountryHistoryGraphEventRenameNodeFieldInput>;
  GraphEventSplitNodes?: InputMaybe<CountryHistoryGraphEventSplitNodesFieldInput>;
  GraphEventUnlinkNode?: InputMaybe<CountryHistoryGraphEventUnlinkNodeFieldInput>;
};

export type CountryHistoryDeleteInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<CountryHistoryGraphEventChangeNodeTypeDeleteFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<CountryHistoryGraphEventCreateNodeDeleteFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<CountryHistoryGraphEventDeleteNodesDeleteFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<CountryHistoryGraphEventLinkNodeDeleteFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<CountryHistoryGraphEventMergeNodesDeleteFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<CountryHistoryGraphEventRenameNodeDeleteFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<CountryHistoryGraphEventSplitNodesDeleteFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<CountryHistoryGraphEventUnlinkNodeDeleteFieldInput>>;
};

export type CountryHistoryDisconnectInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<CountryHistoryGraphEventChangeNodeTypeDisconnectFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<CountryHistoryGraphEventCreateNodeDisconnectFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<CountryHistoryGraphEventDeleteNodesDisconnectFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<CountryHistoryGraphEventLinkNodeDisconnectFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<CountryHistoryGraphEventMergeNodesDisconnectFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<CountryHistoryGraphEventRenameNodeDisconnectFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<CountryHistoryGraphEventSplitNodesDisconnectFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<CountryHistoryGraphEventUnlinkNodeDisconnectFieldInput>>;
};

export type CountryHistoryGraphEventChangeNodeTypeConnectFieldInput = {
  where?: InputMaybe<GraphEventChangeNodeTypeConnectWhere>;
};

export type CountryHistoryGraphEventChangeNodeTypeConnectionWhere = {
  AND?: InputMaybe<Array<CountryHistoryGraphEventChangeNodeTypeConnectionWhere>>;
  NOT?: InputMaybe<CountryHistoryGraphEventChangeNodeTypeConnectionWhere>;
  OR?: InputMaybe<Array<CountryHistoryGraphEventChangeNodeTypeConnectionWhere>>;
  node?: InputMaybe<GraphEventChangeNodeTypeWhere>;
};

export type CountryHistoryGraphEventChangeNodeTypeCreateFieldInput = {
  node: GraphEventChangeNodeTypeCreateInput;
};

export type CountryHistoryGraphEventChangeNodeTypeDeleteFieldInput = {
  where?: InputMaybe<CountryHistoryGraphEventChangeNodeTypeConnectionWhere>;
};

export type CountryHistoryGraphEventChangeNodeTypeDisconnectFieldInput = {
  where?: InputMaybe<CountryHistoryGraphEventChangeNodeTypeConnectionWhere>;
};

export type CountryHistoryGraphEventChangeNodeTypeFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventChangeNodeTypeConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventChangeNodeTypeCreateFieldInput>>;
};

export type CountryHistoryGraphEventChangeNodeTypeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventChangeNodeTypeUpdateInput>;
  where?: InputMaybe<CountryHistoryGraphEventChangeNodeTypeConnectionWhere>;
};

export type CountryHistoryGraphEventChangeNodeTypeUpdateFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventChangeNodeTypeConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventChangeNodeTypeCreateFieldInput>>;
  delete?: InputMaybe<Array<CountryHistoryGraphEventChangeNodeTypeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CountryHistoryGraphEventChangeNodeTypeDisconnectFieldInput>>;
  update?: InputMaybe<CountryHistoryGraphEventChangeNodeTypeUpdateConnectionInput>;
};

export type CountryHistoryGraphEventCreateNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventCreateNodeConnectWhere>;
};

export type CountryHistoryGraphEventCreateNodeConnectionWhere = {
  AND?: InputMaybe<Array<CountryHistoryGraphEventCreateNodeConnectionWhere>>;
  NOT?: InputMaybe<CountryHistoryGraphEventCreateNodeConnectionWhere>;
  OR?: InputMaybe<Array<CountryHistoryGraphEventCreateNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventCreateNodeWhere>;
};

export type CountryHistoryGraphEventCreateNodeCreateFieldInput = {
  node: GraphEventCreateNodeCreateInput;
};

export type CountryHistoryGraphEventCreateNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventCreateNodeDeleteInput>;
  where?: InputMaybe<CountryHistoryGraphEventCreateNodeConnectionWhere>;
};

export type CountryHistoryGraphEventCreateNodeDisconnectFieldInput = {
  where?: InputMaybe<CountryHistoryGraphEventCreateNodeConnectionWhere>;
};

export type CountryHistoryGraphEventCreateNodeFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventCreateNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventCreateNodeCreateFieldInput>>;
};

export type CountryHistoryGraphEventCreateNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventCreateNodeUpdateInput>;
  where?: InputMaybe<CountryHistoryGraphEventCreateNodeConnectionWhere>;
};

export type CountryHistoryGraphEventCreateNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventCreateNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventCreateNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<CountryHistoryGraphEventCreateNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CountryHistoryGraphEventCreateNodeDisconnectFieldInput>>;
  update?: InputMaybe<CountryHistoryGraphEventCreateNodeUpdateConnectionInput>;
};

export type CountryHistoryGraphEventDeleteNodesConnectFieldInput = {
  connect?: InputMaybe<Array<GraphEventDeleteNodesConnectInput>>;
  where?: InputMaybe<GraphEventDeleteNodesConnectWhere>;
};

export type CountryHistoryGraphEventDeleteNodesConnectionWhere = {
  AND?: InputMaybe<Array<CountryHistoryGraphEventDeleteNodesConnectionWhere>>;
  NOT?: InputMaybe<CountryHistoryGraphEventDeleteNodesConnectionWhere>;
  OR?: InputMaybe<Array<CountryHistoryGraphEventDeleteNodesConnectionWhere>>;
  node?: InputMaybe<GraphEventDeleteNodesWhere>;
};

export type CountryHistoryGraphEventDeleteNodesCreateFieldInput = {
  node: GraphEventDeleteNodesCreateInput;
};

export type CountryHistoryGraphEventDeleteNodesDeleteFieldInput = {
  delete?: InputMaybe<GraphEventDeleteNodesDeleteInput>;
  where?: InputMaybe<CountryHistoryGraphEventDeleteNodesConnectionWhere>;
};

export type CountryHistoryGraphEventDeleteNodesDisconnectFieldInput = {
  disconnect?: InputMaybe<GraphEventDeleteNodesDisconnectInput>;
  where?: InputMaybe<CountryHistoryGraphEventDeleteNodesConnectionWhere>;
};

export type CountryHistoryGraphEventDeleteNodesFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventDeleteNodesConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventDeleteNodesCreateFieldInput>>;
};

export type CountryHistoryGraphEventDeleteNodesUpdateConnectionInput = {
  node?: InputMaybe<GraphEventDeleteNodesUpdateInput>;
  where?: InputMaybe<CountryHistoryGraphEventDeleteNodesConnectionWhere>;
};

export type CountryHistoryGraphEventDeleteNodesUpdateFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventDeleteNodesConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventDeleteNodesCreateFieldInput>>;
  delete?: InputMaybe<Array<CountryHistoryGraphEventDeleteNodesDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CountryHistoryGraphEventDeleteNodesDisconnectFieldInput>>;
  update?: InputMaybe<CountryHistoryGraphEventDeleteNodesUpdateConnectionInput>;
};

export type CountryHistoryGraphEventLinkNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventLinkNodeConnectWhere>;
};

export type CountryHistoryGraphEventLinkNodeConnectionWhere = {
  AND?: InputMaybe<Array<CountryHistoryGraphEventLinkNodeConnectionWhere>>;
  NOT?: InputMaybe<CountryHistoryGraphEventLinkNodeConnectionWhere>;
  OR?: InputMaybe<Array<CountryHistoryGraphEventLinkNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventLinkNodeWhere>;
};

export type CountryHistoryGraphEventLinkNodeCreateFieldInput = {
  node: GraphEventLinkNodeCreateInput;
};

export type CountryHistoryGraphEventLinkNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventLinkNodeDeleteInput>;
  where?: InputMaybe<CountryHistoryGraphEventLinkNodeConnectionWhere>;
};

export type CountryHistoryGraphEventLinkNodeDisconnectFieldInput = {
  where?: InputMaybe<CountryHistoryGraphEventLinkNodeConnectionWhere>;
};

export type CountryHistoryGraphEventLinkNodeFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventLinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventLinkNodeCreateFieldInput>>;
};

export type CountryHistoryGraphEventLinkNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventLinkNodeUpdateInput>;
  where?: InputMaybe<CountryHistoryGraphEventLinkNodeConnectionWhere>;
};

export type CountryHistoryGraphEventLinkNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventLinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventLinkNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<CountryHistoryGraphEventLinkNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CountryHistoryGraphEventLinkNodeDisconnectFieldInput>>;
  update?: InputMaybe<CountryHistoryGraphEventLinkNodeUpdateConnectionInput>;
};

export type CountryHistoryGraphEventMergeNodesConnectFieldInput = {
  where?: InputMaybe<GraphEventMergeNodesConnectWhere>;
};

export type CountryHistoryGraphEventMergeNodesConnectionWhere = {
  AND?: InputMaybe<Array<CountryHistoryGraphEventMergeNodesConnectionWhere>>;
  NOT?: InputMaybe<CountryHistoryGraphEventMergeNodesConnectionWhere>;
  OR?: InputMaybe<Array<CountryHistoryGraphEventMergeNodesConnectionWhere>>;
  node?: InputMaybe<GraphEventMergeNodesWhere>;
};

export type CountryHistoryGraphEventMergeNodesCreateFieldInput = {
  node: GraphEventMergeNodesCreateInput;
};

export type CountryHistoryGraphEventMergeNodesDeleteFieldInput = {
  where?: InputMaybe<CountryHistoryGraphEventMergeNodesConnectionWhere>;
};

export type CountryHistoryGraphEventMergeNodesDisconnectFieldInput = {
  where?: InputMaybe<CountryHistoryGraphEventMergeNodesConnectionWhere>;
};

export type CountryHistoryGraphEventMergeNodesFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventMergeNodesConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventMergeNodesCreateFieldInput>>;
};

export type CountryHistoryGraphEventMergeNodesUpdateConnectionInput = {
  node?: InputMaybe<GraphEventMergeNodesUpdateInput>;
  where?: InputMaybe<CountryHistoryGraphEventMergeNodesConnectionWhere>;
};

export type CountryHistoryGraphEventMergeNodesUpdateFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventMergeNodesConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventMergeNodesCreateFieldInput>>;
  delete?: InputMaybe<Array<CountryHistoryGraphEventMergeNodesDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CountryHistoryGraphEventMergeNodesDisconnectFieldInput>>;
  update?: InputMaybe<CountryHistoryGraphEventMergeNodesUpdateConnectionInput>;
};

export type CountryHistoryGraphEventRenameNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventRenameNodeConnectWhere>;
};

export type CountryHistoryGraphEventRenameNodeConnectionWhere = {
  AND?: InputMaybe<Array<CountryHistoryGraphEventRenameNodeConnectionWhere>>;
  NOT?: InputMaybe<CountryHistoryGraphEventRenameNodeConnectionWhere>;
  OR?: InputMaybe<Array<CountryHistoryGraphEventRenameNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventRenameNodeWhere>;
};

export type CountryHistoryGraphEventRenameNodeCreateFieldInput = {
  node: GraphEventRenameNodeCreateInput;
};

export type CountryHistoryGraphEventRenameNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventRenameNodeDeleteInput>;
  where?: InputMaybe<CountryHistoryGraphEventRenameNodeConnectionWhere>;
};

export type CountryHistoryGraphEventRenameNodeDisconnectFieldInput = {
  where?: InputMaybe<CountryHistoryGraphEventRenameNodeConnectionWhere>;
};

export type CountryHistoryGraphEventRenameNodeFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventRenameNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventRenameNodeCreateFieldInput>>;
};

export type CountryHistoryGraphEventRenameNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventRenameNodeUpdateInput>;
  where?: InputMaybe<CountryHistoryGraphEventRenameNodeConnectionWhere>;
};

export type CountryHistoryGraphEventRenameNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventRenameNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventRenameNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<CountryHistoryGraphEventRenameNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CountryHistoryGraphEventRenameNodeDisconnectFieldInput>>;
  update?: InputMaybe<CountryHistoryGraphEventRenameNodeUpdateConnectionInput>;
};

export type CountryHistoryGraphEventSplitNodesConnectFieldInput = {
  where?: InputMaybe<GraphEventSplitNodesConnectWhere>;
};

export type CountryHistoryGraphEventSplitNodesConnectionWhere = {
  AND?: InputMaybe<Array<CountryHistoryGraphEventSplitNodesConnectionWhere>>;
  NOT?: InputMaybe<CountryHistoryGraphEventSplitNodesConnectionWhere>;
  OR?: InputMaybe<Array<CountryHistoryGraphEventSplitNodesConnectionWhere>>;
  node?: InputMaybe<GraphEventSplitNodesWhere>;
};

export type CountryHistoryGraphEventSplitNodesCreateFieldInput = {
  node: GraphEventSplitNodesCreateInput;
};

export type CountryHistoryGraphEventSplitNodesDeleteFieldInput = {
  where?: InputMaybe<CountryHistoryGraphEventSplitNodesConnectionWhere>;
};

export type CountryHistoryGraphEventSplitNodesDisconnectFieldInput = {
  where?: InputMaybe<CountryHistoryGraphEventSplitNodesConnectionWhere>;
};

export type CountryHistoryGraphEventSplitNodesFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventSplitNodesConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventSplitNodesCreateFieldInput>>;
};

export type CountryHistoryGraphEventSplitNodesUpdateConnectionInput = {
  node?: InputMaybe<GraphEventSplitNodesUpdateInput>;
  where?: InputMaybe<CountryHistoryGraphEventSplitNodesConnectionWhere>;
};

export type CountryHistoryGraphEventSplitNodesUpdateFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventSplitNodesConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventSplitNodesCreateFieldInput>>;
  delete?: InputMaybe<Array<CountryHistoryGraphEventSplitNodesDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CountryHistoryGraphEventSplitNodesDisconnectFieldInput>>;
  update?: InputMaybe<CountryHistoryGraphEventSplitNodesUpdateConnectionInput>;
};

export type CountryHistoryGraphEventUnlinkNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventUnlinkNodeConnectWhere>;
};

export type CountryHistoryGraphEventUnlinkNodeConnectionWhere = {
  AND?: InputMaybe<Array<CountryHistoryGraphEventUnlinkNodeConnectionWhere>>;
  NOT?: InputMaybe<CountryHistoryGraphEventUnlinkNodeConnectionWhere>;
  OR?: InputMaybe<Array<CountryHistoryGraphEventUnlinkNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventUnlinkNodeWhere>;
};

export type CountryHistoryGraphEventUnlinkNodeCreateFieldInput = {
  node: GraphEventUnlinkNodeCreateInput;
};

export type CountryHistoryGraphEventUnlinkNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventUnlinkNodeDeleteInput>;
  where?: InputMaybe<CountryHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type CountryHistoryGraphEventUnlinkNodeDisconnectFieldInput = {
  where?: InputMaybe<CountryHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type CountryHistoryGraphEventUnlinkNodeFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventUnlinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventUnlinkNodeCreateFieldInput>>;
};

export type CountryHistoryGraphEventUnlinkNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventUnlinkNodeUpdateInput>;
  where?: InputMaybe<CountryHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type CountryHistoryGraphEventUnlinkNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<CountryHistoryGraphEventUnlinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<CountryHistoryGraphEventUnlinkNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<CountryHistoryGraphEventUnlinkNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<CountryHistoryGraphEventUnlinkNodeDisconnectFieldInput>>;
  update?: InputMaybe<CountryHistoryGraphEventUnlinkNodeUpdateConnectionInput>;
};

export type CountryHistoryRelationship = {
  __typename?: 'CountryHistoryRelationship';
  cursor: Scalars['String']['output'];
  node: GraphEvent;
};

export type CountryHistoryUpdateInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<CountryHistoryGraphEventChangeNodeTypeUpdateFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<CountryHistoryGraphEventCreateNodeUpdateFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<CountryHistoryGraphEventDeleteNodesUpdateFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<CountryHistoryGraphEventLinkNodeUpdateFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<CountryHistoryGraphEventMergeNodesUpdateFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<CountryHistoryGraphEventRenameNodeUpdateFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<CountryHistoryGraphEventSplitNodesUpdateFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<CountryHistoryGraphEventUnlinkNodeUpdateFieldInput>>;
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

export type CountryUpdateInput = {
  deleted?: InputMaybe<BooleanScalarMutations>;
  history?: InputMaybe<CountryHistoryUpdateInput>;
  id?: InputMaybe<IdScalarMutations>;
  name?: InputMaybe<StringScalarMutations>;
  otherNames?: InputMaybe<ListStringMutations>;
  tags?: InputMaybe<ListStringMutations>;
  verified?: InputMaybe<BooleanScalarMutations>;
};

export type CountryWhere = {
  AND?: InputMaybe<Array<CountryWhere>>;
  NOT?: InputMaybe<CountryWhere>;
  OR?: InputMaybe<Array<CountryWhere>>;
  addressesCount?: InputMaybe<IntScalarFilters>;
  companiesCount?: InputMaybe<IntScalarFilters>;
  countriesCount?: InputMaybe<IntScalarFilters>;
  deleted?: InputMaybe<BooleanScalarFilters>;
  history?: InputMaybe<GraphEventRelationshipFilters>;
  historyConnection?: InputMaybe<CountryHistoryConnectionFilters>;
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

/** DataItemType filters */
export type DataItemTypeEnumScalarFilters = {
  eq?: InputMaybe<DataItemType>;
  in?: InputMaybe<Array<DataItemType>>;
};

/** DataItemType mutations */
export type DataItemTypeEnumScalarMutations = {
  set?: InputMaybe<DataItemType>;
};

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

/** DateTime filters */
export type DateTimeScalarFilters = {
  eq?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  in?: InputMaybe<Array<Scalars['DateTime']['input']>>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
};

/** DateTime mutations */
export type DateTimeScalarMutations = {
  set?: InputMaybe<Scalars['DateTime']['input']>;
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

/** Float mutations */
export type FloatScalarMutations = {
  add?: InputMaybe<Scalars['Float']['input']>;
  divide?: InputMaybe<Scalars['Float']['input']>;
  multiply?: InputMaybe<Scalars['Float']['input']>;
  set?: InputMaybe<Scalars['Float']['input']>;
  subtract?: InputMaybe<Scalars['Float']['input']>;
};

export type GraphEvent = GraphEventChangeNodeType | GraphEventCreateNode | GraphEventDeleteNodes | GraphEventLinkNode | GraphEventMergeNodes | GraphEventRenameNode | GraphEventSplitNodes | GraphEventUnlinkNode;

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

export type GraphEventChangeNodeTypeConnectWhere = {
  node: GraphEventChangeNodeTypeWhere;
};

export type GraphEventChangeNodeTypeCreateInput = {
  date: Scalars['DateTime']['input'];
  id: Scalars['ID']['input'];
  nextNodeId: Scalars['ID']['input'];
  nextNodeType: DataItemType;
  prevNodeType: DataItemType;
  userId: Scalars['String']['input'];
};

export type GraphEventChangeNodeTypeUpdateInput = {
  date?: InputMaybe<DateTimeScalarMutations>;
  id?: InputMaybe<IdScalarMutations>;
  nextNodeId?: InputMaybe<IdScalarMutations>;
  nextNodeType?: InputMaybe<DataItemTypeEnumScalarMutations>;
  prevNodeType?: InputMaybe<DataItemTypeEnumScalarMutations>;
  userId?: InputMaybe<StringScalarMutations>;
};

export type GraphEventChangeNodeTypeWhere = {
  AND?: InputMaybe<Array<GraphEventChangeNodeTypeWhere>>;
  NOT?: InputMaybe<GraphEventChangeNodeTypeWhere>;
  OR?: InputMaybe<Array<GraphEventChangeNodeTypeWhere>>;
  date?: InputMaybe<DateTimeScalarFilters>;
  id?: InputMaybe<IdScalarFilters>;
  nextNodeId?: InputMaybe<IdScalarFilters>;
  nextNodeType?: InputMaybe<DataItemTypeEnumScalarFilters>;
  prevNodeType?: InputMaybe<DataItemTypeEnumScalarFilters>;
  userId?: InputMaybe<StringScalarFilters>;
};

export type GraphEventCreateNode = {
  __typename?: 'GraphEventCreateNode';
  date: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  message?: Maybe<Message>;
  messageConnection: GraphEventCreateNodeMessageConnection;
  node?: Maybe<NodeItem>;
  nodeConnection: GraphEventCreateNodeNodeConnection;
  userId: Scalars['String']['output'];
};

export type GraphEventCreateNodeConnectWhere = {
  node: GraphEventCreateNodeWhere;
};

export type GraphEventCreateNodeCreateInput = {
  date: Scalars['DateTime']['input'];
  id: Scalars['ID']['input'];
  message?: InputMaybe<GraphEventCreateNodeMessageFieldInput>;
  node?: InputMaybe<GraphEventCreateNodeNodeCreateInput>;
  userId: Scalars['String']['input'];
};

export type GraphEventCreateNodeDeleteInput = {
  message?: InputMaybe<GraphEventCreateNodeMessageDeleteFieldInput>;
  node?: InputMaybe<GraphEventCreateNodeNodeDeleteInput>;
};

export type GraphEventCreateNodeMessageConnection = {
  __typename?: 'GraphEventCreateNodeMessageConnection';
  edges: Array<GraphEventCreateNodeMessageRelationship>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type GraphEventCreateNodeMessageConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventCreateNodeMessageConnectionWhere>>;
  NOT?: InputMaybe<GraphEventCreateNodeMessageConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventCreateNodeMessageConnectionWhere>>;
  node?: InputMaybe<MessageWhere>;
};

export type GraphEventCreateNodeMessageCreateFieldInput = {
  node: MessageCreateInput;
};

export type GraphEventCreateNodeMessageDeleteFieldInput = {
  delete?: InputMaybe<MessageDeleteInput>;
  where?: InputMaybe<GraphEventCreateNodeMessageConnectionWhere>;
};

export type GraphEventCreateNodeMessageFieldInput = {
  create?: InputMaybe<GraphEventCreateNodeMessageCreateFieldInput>;
};

export type GraphEventCreateNodeMessageRelationship = {
  __typename?: 'GraphEventCreateNodeMessageRelationship';
  cursor: Scalars['String']['output'];
  node: Message;
};

export type GraphEventCreateNodeNodeAddressConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventCreateNodeNodeAddressConnectionWhere>>;
  NOT?: InputMaybe<GraphEventCreateNodeNodeAddressConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventCreateNodeNodeAddressConnectionWhere>>;
  node?: InputMaybe<AddressWhere>;
};

export type GraphEventCreateNodeNodeAddressCreateFieldInput = {
  node: AddressCreateInput;
};

export type GraphEventCreateNodeNodeAddressDeleteFieldInput = {
  delete?: InputMaybe<AddressDeleteInput>;
  where?: InputMaybe<GraphEventCreateNodeNodeAddressConnectionWhere>;
};

export type GraphEventCreateNodeNodeAddressFieldInput = {
  create?: InputMaybe<GraphEventCreateNodeNodeAddressCreateFieldInput>;
};

export type GraphEventCreateNodeNodeCompanyConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventCreateNodeNodeCompanyConnectionWhere>>;
  NOT?: InputMaybe<GraphEventCreateNodeNodeCompanyConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventCreateNodeNodeCompanyConnectionWhere>>;
  node?: InputMaybe<CompanyWhere>;
};

export type GraphEventCreateNodeNodeCompanyCreateFieldInput = {
  node: CompanyCreateInput;
};

export type GraphEventCreateNodeNodeCompanyDeleteFieldInput = {
  delete?: InputMaybe<CompanyDeleteInput>;
  where?: InputMaybe<GraphEventCreateNodeNodeCompanyConnectionWhere>;
};

export type GraphEventCreateNodeNodeCompanyFieldInput = {
  create?: InputMaybe<GraphEventCreateNodeNodeCompanyCreateFieldInput>;
};

export type GraphEventCreateNodeNodeConnection = {
  __typename?: 'GraphEventCreateNodeNodeConnection';
  edges: Array<GraphEventCreateNodeNodeRelationship>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type GraphEventCreateNodeNodeConnectionWhere = {
  Address?: InputMaybe<GraphEventCreateNodeNodeAddressConnectionWhere>;
  Company?: InputMaybe<GraphEventCreateNodeNodeCompanyConnectionWhere>;
  Country?: InputMaybe<GraphEventCreateNodeNodeCountryConnectionWhere>;
  Message?: InputMaybe<GraphEventCreateNodeNodeMessageConnectionWhere>;
  Person?: InputMaybe<GraphEventCreateNodeNodePersonConnectionWhere>;
};

export type GraphEventCreateNodeNodeCountryConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventCreateNodeNodeCountryConnectionWhere>>;
  NOT?: InputMaybe<GraphEventCreateNodeNodeCountryConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventCreateNodeNodeCountryConnectionWhere>>;
  node?: InputMaybe<CountryWhere>;
};

export type GraphEventCreateNodeNodeCountryCreateFieldInput = {
  node: CountryCreateInput;
};

export type GraphEventCreateNodeNodeCountryDeleteFieldInput = {
  delete?: InputMaybe<CountryDeleteInput>;
  where?: InputMaybe<GraphEventCreateNodeNodeCountryConnectionWhere>;
};

export type GraphEventCreateNodeNodeCountryFieldInput = {
  create?: InputMaybe<GraphEventCreateNodeNodeCountryCreateFieldInput>;
};

export type GraphEventCreateNodeNodeCreateInput = {
  Address?: InputMaybe<GraphEventCreateNodeNodeAddressFieldInput>;
  Company?: InputMaybe<GraphEventCreateNodeNodeCompanyFieldInput>;
  Country?: InputMaybe<GraphEventCreateNodeNodeCountryFieldInput>;
  Message?: InputMaybe<GraphEventCreateNodeNodeMessageFieldInput>;
  Person?: InputMaybe<GraphEventCreateNodeNodePersonFieldInput>;
};

export type GraphEventCreateNodeNodeDeleteInput = {
  Address?: InputMaybe<GraphEventCreateNodeNodeAddressDeleteFieldInput>;
  Company?: InputMaybe<GraphEventCreateNodeNodeCompanyDeleteFieldInput>;
  Country?: InputMaybe<GraphEventCreateNodeNodeCountryDeleteFieldInput>;
  Message?: InputMaybe<GraphEventCreateNodeNodeMessageDeleteFieldInput>;
  Person?: InputMaybe<GraphEventCreateNodeNodePersonDeleteFieldInput>;
};

export type GraphEventCreateNodeNodeMessageConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventCreateNodeNodeMessageConnectionWhere>>;
  NOT?: InputMaybe<GraphEventCreateNodeNodeMessageConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventCreateNodeNodeMessageConnectionWhere>>;
  node?: InputMaybe<MessageWhere>;
};

export type GraphEventCreateNodeNodeMessageCreateFieldInput = {
  node: MessageCreateInput;
};

export type GraphEventCreateNodeNodeMessageDeleteFieldInput = {
  delete?: InputMaybe<MessageDeleteInput>;
  where?: InputMaybe<GraphEventCreateNodeNodeMessageConnectionWhere>;
};

export type GraphEventCreateNodeNodeMessageFieldInput = {
  create?: InputMaybe<GraphEventCreateNodeNodeMessageCreateFieldInput>;
};

export type GraphEventCreateNodeNodePersonConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventCreateNodeNodePersonConnectionWhere>>;
  NOT?: InputMaybe<GraphEventCreateNodeNodePersonConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventCreateNodeNodePersonConnectionWhere>>;
  node?: InputMaybe<PersonWhere>;
};

export type GraphEventCreateNodeNodePersonCreateFieldInput = {
  node: PersonCreateInput;
};

export type GraphEventCreateNodeNodePersonDeleteFieldInput = {
  delete?: InputMaybe<PersonDeleteInput>;
  where?: InputMaybe<GraphEventCreateNodeNodePersonConnectionWhere>;
};

export type GraphEventCreateNodeNodePersonFieldInput = {
  create?: InputMaybe<GraphEventCreateNodeNodePersonCreateFieldInput>;
};

export type GraphEventCreateNodeNodeRelationship = {
  __typename?: 'GraphEventCreateNodeNodeRelationship';
  cursor: Scalars['String']['output'];
  node: NodeItem;
};

export type GraphEventCreateNodeUpdateInput = {
  date?: InputMaybe<DateTimeScalarMutations>;
  id?: InputMaybe<IdScalarMutations>;
  userId?: InputMaybe<StringScalarMutations>;
};

export type GraphEventCreateNodeWhere = {
  AND?: InputMaybe<Array<GraphEventCreateNodeWhere>>;
  NOT?: InputMaybe<GraphEventCreateNodeWhere>;
  OR?: InputMaybe<Array<GraphEventCreateNodeWhere>>;
  date?: InputMaybe<DateTimeScalarFilters>;
  id?: InputMaybe<IdScalarFilters>;
  message?: InputMaybe<MessageWhere>;
  messageConnection?: InputMaybe<GraphEventCreateNodeMessageConnectionWhere>;
  node?: InputMaybe<NodeItemWhere>;
  nodeConnection?: InputMaybe<GraphEventCreateNodeNodeConnectionWhere>;
  userId?: InputMaybe<StringScalarFilters>;
};

export type GraphEventDeleteNodes = {
  __typename?: 'GraphEventDeleteNodes';
  date: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  nodes: Array<NodeItem>;
  nodesConnection: GraphEventDeleteNodesNodesConnection;
  userId: Scalars['String']['output'];
};


export type GraphEventDeleteNodesNodesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<NodeItemWhere>;
};


export type GraphEventDeleteNodesNodesConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<GraphEventDeleteNodesNodesConnectionWhere>;
};

export type GraphEventDeleteNodesConnectInput = {
  nodes?: InputMaybe<GraphEventDeleteNodesNodesConnectInput>;
};

export type GraphEventDeleteNodesConnectWhere = {
  node: GraphEventDeleteNodesWhere;
};

export type GraphEventDeleteNodesCreateInput = {
  date: Scalars['DateTime']['input'];
  id: Scalars['ID']['input'];
  nodes?: InputMaybe<GraphEventDeleteNodesNodesCreateInput>;
  userId: Scalars['String']['input'];
};

export type GraphEventDeleteNodesDeleteInput = {
  nodes?: InputMaybe<GraphEventDeleteNodesNodesDeleteInput>;
};

export type GraphEventDeleteNodesDisconnectInput = {
  nodes?: InputMaybe<GraphEventDeleteNodesNodesDisconnectInput>;
};

export type GraphEventDeleteNodesNodesAddressConnectFieldInput = {
  connect?: InputMaybe<Array<AddressConnectInput>>;
  where?: InputMaybe<AddressConnectWhere>;
};

export type GraphEventDeleteNodesNodesAddressConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventDeleteNodesNodesAddressConnectionWhere>>;
  NOT?: InputMaybe<GraphEventDeleteNodesNodesAddressConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventDeleteNodesNodesAddressConnectionWhere>>;
  node?: InputMaybe<AddressWhere>;
};

export type GraphEventDeleteNodesNodesAddressCreateFieldInput = {
  node: AddressCreateInput;
};

export type GraphEventDeleteNodesNodesAddressDeleteFieldInput = {
  delete?: InputMaybe<AddressDeleteInput>;
  where?: InputMaybe<GraphEventDeleteNodesNodesAddressConnectionWhere>;
};

export type GraphEventDeleteNodesNodesAddressDisconnectFieldInput = {
  disconnect?: InputMaybe<AddressDisconnectInput>;
  where?: InputMaybe<GraphEventDeleteNodesNodesAddressConnectionWhere>;
};

export type GraphEventDeleteNodesNodesAddressFieldInput = {
  connect?: InputMaybe<Array<GraphEventDeleteNodesNodesAddressConnectFieldInput>>;
  create?: InputMaybe<Array<GraphEventDeleteNodesNodesAddressCreateFieldInput>>;
};

export type GraphEventDeleteNodesNodesAddressUpdateConnectionInput = {
  node?: InputMaybe<AddressUpdateInput>;
  where?: InputMaybe<GraphEventDeleteNodesNodesAddressConnectionWhere>;
};

export type GraphEventDeleteNodesNodesAddressUpdateFieldInput = {
  connect?: InputMaybe<Array<GraphEventDeleteNodesNodesAddressConnectFieldInput>>;
  create?: InputMaybe<Array<GraphEventDeleteNodesNodesAddressCreateFieldInput>>;
  delete?: InputMaybe<Array<GraphEventDeleteNodesNodesAddressDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<GraphEventDeleteNodesNodesAddressDisconnectFieldInput>>;
  update?: InputMaybe<GraphEventDeleteNodesNodesAddressUpdateConnectionInput>;
};

export type GraphEventDeleteNodesNodesCompanyConnectFieldInput = {
  connect?: InputMaybe<Array<CompanyConnectInput>>;
  where?: InputMaybe<CompanyConnectWhere>;
};

export type GraphEventDeleteNodesNodesCompanyConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventDeleteNodesNodesCompanyConnectionWhere>>;
  NOT?: InputMaybe<GraphEventDeleteNodesNodesCompanyConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventDeleteNodesNodesCompanyConnectionWhere>>;
  node?: InputMaybe<CompanyWhere>;
};

export type GraphEventDeleteNodesNodesCompanyCreateFieldInput = {
  node: CompanyCreateInput;
};

export type GraphEventDeleteNodesNodesCompanyDeleteFieldInput = {
  delete?: InputMaybe<CompanyDeleteInput>;
  where?: InputMaybe<GraphEventDeleteNodesNodesCompanyConnectionWhere>;
};

export type GraphEventDeleteNodesNodesCompanyDisconnectFieldInput = {
  disconnect?: InputMaybe<CompanyDisconnectInput>;
  where?: InputMaybe<GraphEventDeleteNodesNodesCompanyConnectionWhere>;
};

export type GraphEventDeleteNodesNodesCompanyFieldInput = {
  connect?: InputMaybe<Array<GraphEventDeleteNodesNodesCompanyConnectFieldInput>>;
  create?: InputMaybe<Array<GraphEventDeleteNodesNodesCompanyCreateFieldInput>>;
};

export type GraphEventDeleteNodesNodesCompanyUpdateConnectionInput = {
  node?: InputMaybe<CompanyUpdateInput>;
  where?: InputMaybe<GraphEventDeleteNodesNodesCompanyConnectionWhere>;
};

export type GraphEventDeleteNodesNodesCompanyUpdateFieldInput = {
  connect?: InputMaybe<Array<GraphEventDeleteNodesNodesCompanyConnectFieldInput>>;
  create?: InputMaybe<Array<GraphEventDeleteNodesNodesCompanyCreateFieldInput>>;
  delete?: InputMaybe<Array<GraphEventDeleteNodesNodesCompanyDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<GraphEventDeleteNodesNodesCompanyDisconnectFieldInput>>;
  update?: InputMaybe<GraphEventDeleteNodesNodesCompanyUpdateConnectionInput>;
};

export type GraphEventDeleteNodesNodesConnectInput = {
  Address?: InputMaybe<Array<GraphEventDeleteNodesNodesAddressConnectFieldInput>>;
  Company?: InputMaybe<Array<GraphEventDeleteNodesNodesCompanyConnectFieldInput>>;
  Country?: InputMaybe<Array<GraphEventDeleteNodesNodesCountryConnectFieldInput>>;
  Message?: InputMaybe<Array<GraphEventDeleteNodesNodesMessageConnectFieldInput>>;
  Person?: InputMaybe<Array<GraphEventDeleteNodesNodesPersonConnectFieldInput>>;
};

export type GraphEventDeleteNodesNodesConnection = {
  __typename?: 'GraphEventDeleteNodesNodesConnection';
  edges: Array<GraphEventDeleteNodesNodesRelationship>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type GraphEventDeleteNodesNodesConnectionFilters = {
  /** Return GraphEventDeleteNodes where all of the related GraphEventDeleteNodesNodesConnections match this filter */
  all?: InputMaybe<GraphEventDeleteNodesNodesConnectionWhere>;
  /** Return GraphEventDeleteNodes where none of the related GraphEventDeleteNodesNodesConnections match this filter */
  none?: InputMaybe<GraphEventDeleteNodesNodesConnectionWhere>;
  /** Return GraphEventDeleteNodes where one of the related GraphEventDeleteNodesNodesConnections match this filter */
  single?: InputMaybe<GraphEventDeleteNodesNodesConnectionWhere>;
  /** Return GraphEventDeleteNodes where some of the related GraphEventDeleteNodesNodesConnections match this filter */
  some?: InputMaybe<GraphEventDeleteNodesNodesConnectionWhere>;
};

export type GraphEventDeleteNodesNodesConnectionWhere = {
  Address?: InputMaybe<GraphEventDeleteNodesNodesAddressConnectionWhere>;
  Company?: InputMaybe<GraphEventDeleteNodesNodesCompanyConnectionWhere>;
  Country?: InputMaybe<GraphEventDeleteNodesNodesCountryConnectionWhere>;
  Message?: InputMaybe<GraphEventDeleteNodesNodesMessageConnectionWhere>;
  Person?: InputMaybe<GraphEventDeleteNodesNodesPersonConnectionWhere>;
};

export type GraphEventDeleteNodesNodesCountryConnectFieldInput = {
  connect?: InputMaybe<Array<CountryConnectInput>>;
  where?: InputMaybe<CountryConnectWhere>;
};

export type GraphEventDeleteNodesNodesCountryConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventDeleteNodesNodesCountryConnectionWhere>>;
  NOT?: InputMaybe<GraphEventDeleteNodesNodesCountryConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventDeleteNodesNodesCountryConnectionWhere>>;
  node?: InputMaybe<CountryWhere>;
};

export type GraphEventDeleteNodesNodesCountryCreateFieldInput = {
  node: CountryCreateInput;
};

export type GraphEventDeleteNodesNodesCountryDeleteFieldInput = {
  delete?: InputMaybe<CountryDeleteInput>;
  where?: InputMaybe<GraphEventDeleteNodesNodesCountryConnectionWhere>;
};

export type GraphEventDeleteNodesNodesCountryDisconnectFieldInput = {
  disconnect?: InputMaybe<CountryDisconnectInput>;
  where?: InputMaybe<GraphEventDeleteNodesNodesCountryConnectionWhere>;
};

export type GraphEventDeleteNodesNodesCountryFieldInput = {
  connect?: InputMaybe<Array<GraphEventDeleteNodesNodesCountryConnectFieldInput>>;
  create?: InputMaybe<Array<GraphEventDeleteNodesNodesCountryCreateFieldInput>>;
};

export type GraphEventDeleteNodesNodesCountryUpdateConnectionInput = {
  node?: InputMaybe<CountryUpdateInput>;
  where?: InputMaybe<GraphEventDeleteNodesNodesCountryConnectionWhere>;
};

export type GraphEventDeleteNodesNodesCountryUpdateFieldInput = {
  connect?: InputMaybe<Array<GraphEventDeleteNodesNodesCountryConnectFieldInput>>;
  create?: InputMaybe<Array<GraphEventDeleteNodesNodesCountryCreateFieldInput>>;
  delete?: InputMaybe<Array<GraphEventDeleteNodesNodesCountryDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<GraphEventDeleteNodesNodesCountryDisconnectFieldInput>>;
  update?: InputMaybe<GraphEventDeleteNodesNodesCountryUpdateConnectionInput>;
};

export type GraphEventDeleteNodesNodesCreateInput = {
  Address?: InputMaybe<GraphEventDeleteNodesNodesAddressFieldInput>;
  Company?: InputMaybe<GraphEventDeleteNodesNodesCompanyFieldInput>;
  Country?: InputMaybe<GraphEventDeleteNodesNodesCountryFieldInput>;
  Message?: InputMaybe<GraphEventDeleteNodesNodesMessageFieldInput>;
  Person?: InputMaybe<GraphEventDeleteNodesNodesPersonFieldInput>;
};

export type GraphEventDeleteNodesNodesDeleteInput = {
  Address?: InputMaybe<Array<GraphEventDeleteNodesNodesAddressDeleteFieldInput>>;
  Company?: InputMaybe<Array<GraphEventDeleteNodesNodesCompanyDeleteFieldInput>>;
  Country?: InputMaybe<Array<GraphEventDeleteNodesNodesCountryDeleteFieldInput>>;
  Message?: InputMaybe<Array<GraphEventDeleteNodesNodesMessageDeleteFieldInput>>;
  Person?: InputMaybe<Array<GraphEventDeleteNodesNodesPersonDeleteFieldInput>>;
};

export type GraphEventDeleteNodesNodesDisconnectInput = {
  Address?: InputMaybe<Array<GraphEventDeleteNodesNodesAddressDisconnectFieldInput>>;
  Company?: InputMaybe<Array<GraphEventDeleteNodesNodesCompanyDisconnectFieldInput>>;
  Country?: InputMaybe<Array<GraphEventDeleteNodesNodesCountryDisconnectFieldInput>>;
  Message?: InputMaybe<Array<GraphEventDeleteNodesNodesMessageDisconnectFieldInput>>;
  Person?: InputMaybe<Array<GraphEventDeleteNodesNodesPersonDisconnectFieldInput>>;
};

export type GraphEventDeleteNodesNodesMessageConnectFieldInput = {
  connect?: InputMaybe<Array<MessageConnectInput>>;
  where?: InputMaybe<MessageConnectWhere>;
};

export type GraphEventDeleteNodesNodesMessageConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventDeleteNodesNodesMessageConnectionWhere>>;
  NOT?: InputMaybe<GraphEventDeleteNodesNodesMessageConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventDeleteNodesNodesMessageConnectionWhere>>;
  node?: InputMaybe<MessageWhere>;
};

export type GraphEventDeleteNodesNodesMessageCreateFieldInput = {
  node: MessageCreateInput;
};

export type GraphEventDeleteNodesNodesMessageDeleteFieldInput = {
  delete?: InputMaybe<MessageDeleteInput>;
  where?: InputMaybe<GraphEventDeleteNodesNodesMessageConnectionWhere>;
};

export type GraphEventDeleteNodesNodesMessageDisconnectFieldInput = {
  disconnect?: InputMaybe<MessageDisconnectInput>;
  where?: InputMaybe<GraphEventDeleteNodesNodesMessageConnectionWhere>;
};

export type GraphEventDeleteNodesNodesMessageFieldInput = {
  connect?: InputMaybe<Array<GraphEventDeleteNodesNodesMessageConnectFieldInput>>;
  create?: InputMaybe<Array<GraphEventDeleteNodesNodesMessageCreateFieldInput>>;
};

export type GraphEventDeleteNodesNodesMessageUpdateConnectionInput = {
  node?: InputMaybe<MessageUpdateInput>;
  where?: InputMaybe<GraphEventDeleteNodesNodesMessageConnectionWhere>;
};

export type GraphEventDeleteNodesNodesMessageUpdateFieldInput = {
  connect?: InputMaybe<Array<GraphEventDeleteNodesNodesMessageConnectFieldInput>>;
  create?: InputMaybe<Array<GraphEventDeleteNodesNodesMessageCreateFieldInput>>;
  delete?: InputMaybe<Array<GraphEventDeleteNodesNodesMessageDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<GraphEventDeleteNodesNodesMessageDisconnectFieldInput>>;
  update?: InputMaybe<GraphEventDeleteNodesNodesMessageUpdateConnectionInput>;
};

export type GraphEventDeleteNodesNodesPersonConnectFieldInput = {
  connect?: InputMaybe<Array<PersonConnectInput>>;
  where?: InputMaybe<PersonConnectWhere>;
};

export type GraphEventDeleteNodesNodesPersonConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventDeleteNodesNodesPersonConnectionWhere>>;
  NOT?: InputMaybe<GraphEventDeleteNodesNodesPersonConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventDeleteNodesNodesPersonConnectionWhere>>;
  node?: InputMaybe<PersonWhere>;
};

export type GraphEventDeleteNodesNodesPersonCreateFieldInput = {
  node: PersonCreateInput;
};

export type GraphEventDeleteNodesNodesPersonDeleteFieldInput = {
  delete?: InputMaybe<PersonDeleteInput>;
  where?: InputMaybe<GraphEventDeleteNodesNodesPersonConnectionWhere>;
};

export type GraphEventDeleteNodesNodesPersonDisconnectFieldInput = {
  disconnect?: InputMaybe<PersonDisconnectInput>;
  where?: InputMaybe<GraphEventDeleteNodesNodesPersonConnectionWhere>;
};

export type GraphEventDeleteNodesNodesPersonFieldInput = {
  connect?: InputMaybe<Array<GraphEventDeleteNodesNodesPersonConnectFieldInput>>;
  create?: InputMaybe<Array<GraphEventDeleteNodesNodesPersonCreateFieldInput>>;
};

export type GraphEventDeleteNodesNodesPersonUpdateConnectionInput = {
  node?: InputMaybe<PersonUpdateInput>;
  where?: InputMaybe<GraphEventDeleteNodesNodesPersonConnectionWhere>;
};

export type GraphEventDeleteNodesNodesPersonUpdateFieldInput = {
  connect?: InputMaybe<Array<GraphEventDeleteNodesNodesPersonConnectFieldInput>>;
  create?: InputMaybe<Array<GraphEventDeleteNodesNodesPersonCreateFieldInput>>;
  delete?: InputMaybe<Array<GraphEventDeleteNodesNodesPersonDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<GraphEventDeleteNodesNodesPersonDisconnectFieldInput>>;
  update?: InputMaybe<GraphEventDeleteNodesNodesPersonUpdateConnectionInput>;
};

export type GraphEventDeleteNodesNodesRelationship = {
  __typename?: 'GraphEventDeleteNodesNodesRelationship';
  cursor: Scalars['String']['output'];
  node: NodeItem;
};

export type GraphEventDeleteNodesNodesUpdateInput = {
  Address?: InputMaybe<Array<GraphEventDeleteNodesNodesAddressUpdateFieldInput>>;
  Company?: InputMaybe<Array<GraphEventDeleteNodesNodesCompanyUpdateFieldInput>>;
  Country?: InputMaybe<Array<GraphEventDeleteNodesNodesCountryUpdateFieldInput>>;
  Message?: InputMaybe<Array<GraphEventDeleteNodesNodesMessageUpdateFieldInput>>;
  Person?: InputMaybe<Array<GraphEventDeleteNodesNodesPersonUpdateFieldInput>>;
};

export type GraphEventDeleteNodesUpdateInput = {
  date?: InputMaybe<DateTimeScalarMutations>;
  id?: InputMaybe<IdScalarMutations>;
  nodes?: InputMaybe<GraphEventDeleteNodesNodesUpdateInput>;
  userId?: InputMaybe<StringScalarMutations>;
};

export type GraphEventDeleteNodesWhere = {
  AND?: InputMaybe<Array<GraphEventDeleteNodesWhere>>;
  NOT?: InputMaybe<GraphEventDeleteNodesWhere>;
  OR?: InputMaybe<Array<GraphEventDeleteNodesWhere>>;
  date?: InputMaybe<DateTimeScalarFilters>;
  id?: InputMaybe<IdScalarFilters>;
  nodes?: InputMaybe<NodeItemRelationshipFilters>;
  nodesConnection?: InputMaybe<GraphEventDeleteNodesNodesConnectionFilters>;
  userId?: InputMaybe<StringScalarFilters>;
};

export type GraphEventLinkNode = {
  __typename?: 'GraphEventLinkNode';
  date: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  message?: Maybe<Message>;
  messageConnection: GraphEventLinkNodeMessageConnection;
  node?: Maybe<NodeItem>;
  nodeConnection: GraphEventLinkNodeNodeConnection;
  userId: Scalars['String']['output'];
};

export type GraphEventLinkNodeConnectWhere = {
  node: GraphEventLinkNodeWhere;
};

export type GraphEventLinkNodeCreateInput = {
  date: Scalars['DateTime']['input'];
  id: Scalars['ID']['input'];
  message?: InputMaybe<GraphEventLinkNodeMessageFieldInput>;
  node?: InputMaybe<GraphEventLinkNodeNodeCreateInput>;
  userId: Scalars['String']['input'];
};

export type GraphEventLinkNodeDeleteInput = {
  message?: InputMaybe<GraphEventLinkNodeMessageDeleteFieldInput>;
  node?: InputMaybe<GraphEventLinkNodeNodeDeleteInput>;
};

export type GraphEventLinkNodeMessageConnection = {
  __typename?: 'GraphEventLinkNodeMessageConnection';
  edges: Array<GraphEventLinkNodeMessageRelationship>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type GraphEventLinkNodeMessageConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventLinkNodeMessageConnectionWhere>>;
  NOT?: InputMaybe<GraphEventLinkNodeMessageConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventLinkNodeMessageConnectionWhere>>;
  node?: InputMaybe<MessageWhere>;
};

export type GraphEventLinkNodeMessageCreateFieldInput = {
  node: MessageCreateInput;
};

export type GraphEventLinkNodeMessageDeleteFieldInput = {
  delete?: InputMaybe<MessageDeleteInput>;
  where?: InputMaybe<GraphEventLinkNodeMessageConnectionWhere>;
};

export type GraphEventLinkNodeMessageFieldInput = {
  create?: InputMaybe<GraphEventLinkNodeMessageCreateFieldInput>;
};

export type GraphEventLinkNodeMessageRelationship = {
  __typename?: 'GraphEventLinkNodeMessageRelationship';
  cursor: Scalars['String']['output'];
  node: Message;
};

export type GraphEventLinkNodeNodeAddressConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventLinkNodeNodeAddressConnectionWhere>>;
  NOT?: InputMaybe<GraphEventLinkNodeNodeAddressConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventLinkNodeNodeAddressConnectionWhere>>;
  node?: InputMaybe<AddressWhere>;
};

export type GraphEventLinkNodeNodeAddressCreateFieldInput = {
  node: AddressCreateInput;
};

export type GraphEventLinkNodeNodeAddressDeleteFieldInput = {
  delete?: InputMaybe<AddressDeleteInput>;
  where?: InputMaybe<GraphEventLinkNodeNodeAddressConnectionWhere>;
};

export type GraphEventLinkNodeNodeAddressFieldInput = {
  create?: InputMaybe<GraphEventLinkNodeNodeAddressCreateFieldInput>;
};

export type GraphEventLinkNodeNodeCompanyConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventLinkNodeNodeCompanyConnectionWhere>>;
  NOT?: InputMaybe<GraphEventLinkNodeNodeCompanyConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventLinkNodeNodeCompanyConnectionWhere>>;
  node?: InputMaybe<CompanyWhere>;
};

export type GraphEventLinkNodeNodeCompanyCreateFieldInput = {
  node: CompanyCreateInput;
};

export type GraphEventLinkNodeNodeCompanyDeleteFieldInput = {
  delete?: InputMaybe<CompanyDeleteInput>;
  where?: InputMaybe<GraphEventLinkNodeNodeCompanyConnectionWhere>;
};

export type GraphEventLinkNodeNodeCompanyFieldInput = {
  create?: InputMaybe<GraphEventLinkNodeNodeCompanyCreateFieldInput>;
};

export type GraphEventLinkNodeNodeConnection = {
  __typename?: 'GraphEventLinkNodeNodeConnection';
  edges: Array<GraphEventLinkNodeNodeRelationship>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type GraphEventLinkNodeNodeConnectionWhere = {
  Address?: InputMaybe<GraphEventLinkNodeNodeAddressConnectionWhere>;
  Company?: InputMaybe<GraphEventLinkNodeNodeCompanyConnectionWhere>;
  Country?: InputMaybe<GraphEventLinkNodeNodeCountryConnectionWhere>;
  Message?: InputMaybe<GraphEventLinkNodeNodeMessageConnectionWhere>;
  Person?: InputMaybe<GraphEventLinkNodeNodePersonConnectionWhere>;
};

export type GraphEventLinkNodeNodeCountryConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventLinkNodeNodeCountryConnectionWhere>>;
  NOT?: InputMaybe<GraphEventLinkNodeNodeCountryConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventLinkNodeNodeCountryConnectionWhere>>;
  node?: InputMaybe<CountryWhere>;
};

export type GraphEventLinkNodeNodeCountryCreateFieldInput = {
  node: CountryCreateInput;
};

export type GraphEventLinkNodeNodeCountryDeleteFieldInput = {
  delete?: InputMaybe<CountryDeleteInput>;
  where?: InputMaybe<GraphEventLinkNodeNodeCountryConnectionWhere>;
};

export type GraphEventLinkNodeNodeCountryFieldInput = {
  create?: InputMaybe<GraphEventLinkNodeNodeCountryCreateFieldInput>;
};

export type GraphEventLinkNodeNodeCreateInput = {
  Address?: InputMaybe<GraphEventLinkNodeNodeAddressFieldInput>;
  Company?: InputMaybe<GraphEventLinkNodeNodeCompanyFieldInput>;
  Country?: InputMaybe<GraphEventLinkNodeNodeCountryFieldInput>;
  Message?: InputMaybe<GraphEventLinkNodeNodeMessageFieldInput>;
  Person?: InputMaybe<GraphEventLinkNodeNodePersonFieldInput>;
};

export type GraphEventLinkNodeNodeDeleteInput = {
  Address?: InputMaybe<GraphEventLinkNodeNodeAddressDeleteFieldInput>;
  Company?: InputMaybe<GraphEventLinkNodeNodeCompanyDeleteFieldInput>;
  Country?: InputMaybe<GraphEventLinkNodeNodeCountryDeleteFieldInput>;
  Message?: InputMaybe<GraphEventLinkNodeNodeMessageDeleteFieldInput>;
  Person?: InputMaybe<GraphEventLinkNodeNodePersonDeleteFieldInput>;
};

export type GraphEventLinkNodeNodeMessageConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventLinkNodeNodeMessageConnectionWhere>>;
  NOT?: InputMaybe<GraphEventLinkNodeNodeMessageConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventLinkNodeNodeMessageConnectionWhere>>;
  node?: InputMaybe<MessageWhere>;
};

export type GraphEventLinkNodeNodeMessageCreateFieldInput = {
  node: MessageCreateInput;
};

export type GraphEventLinkNodeNodeMessageDeleteFieldInput = {
  delete?: InputMaybe<MessageDeleteInput>;
  where?: InputMaybe<GraphEventLinkNodeNodeMessageConnectionWhere>;
};

export type GraphEventLinkNodeNodeMessageFieldInput = {
  create?: InputMaybe<GraphEventLinkNodeNodeMessageCreateFieldInput>;
};

export type GraphEventLinkNodeNodePersonConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventLinkNodeNodePersonConnectionWhere>>;
  NOT?: InputMaybe<GraphEventLinkNodeNodePersonConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventLinkNodeNodePersonConnectionWhere>>;
  node?: InputMaybe<PersonWhere>;
};

export type GraphEventLinkNodeNodePersonCreateFieldInput = {
  node: PersonCreateInput;
};

export type GraphEventLinkNodeNodePersonDeleteFieldInput = {
  delete?: InputMaybe<PersonDeleteInput>;
  where?: InputMaybe<GraphEventLinkNodeNodePersonConnectionWhere>;
};

export type GraphEventLinkNodeNodePersonFieldInput = {
  create?: InputMaybe<GraphEventLinkNodeNodePersonCreateFieldInput>;
};

export type GraphEventLinkNodeNodeRelationship = {
  __typename?: 'GraphEventLinkNodeNodeRelationship';
  cursor: Scalars['String']['output'];
  node: NodeItem;
};

export type GraphEventLinkNodeUpdateInput = {
  date?: InputMaybe<DateTimeScalarMutations>;
  id?: InputMaybe<IdScalarMutations>;
  userId?: InputMaybe<StringScalarMutations>;
};

export type GraphEventLinkNodeWhere = {
  AND?: InputMaybe<Array<GraphEventLinkNodeWhere>>;
  NOT?: InputMaybe<GraphEventLinkNodeWhere>;
  OR?: InputMaybe<Array<GraphEventLinkNodeWhere>>;
  date?: InputMaybe<DateTimeScalarFilters>;
  id?: InputMaybe<IdScalarFilters>;
  message?: InputMaybe<MessageWhere>;
  messageConnection?: InputMaybe<GraphEventLinkNodeMessageConnectionWhere>;
  node?: InputMaybe<NodeItemWhere>;
  nodeConnection?: InputMaybe<GraphEventLinkNodeNodeConnectionWhere>;
  userId?: InputMaybe<StringScalarFilters>;
};

export type GraphEventMergeNodes = {
  __typename?: 'GraphEventMergeNodes';
  date: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  sourceNodes: Array<NodeItem>;
  targetNode?: Maybe<NodeItem>;
  userId: Scalars['String']['output'];
};

export type GraphEventMergeNodesConnectWhere = {
  node: GraphEventMergeNodesWhere;
};

export type GraphEventMergeNodesCreateInput = {
  date: Scalars['DateTime']['input'];
  id: Scalars['ID']['input'];
  userId: Scalars['String']['input'];
};

export type GraphEventMergeNodesUpdateInput = {
  date?: InputMaybe<DateTimeScalarMutations>;
  id?: InputMaybe<IdScalarMutations>;
  userId?: InputMaybe<StringScalarMutations>;
};

export type GraphEventMergeNodesWhere = {
  AND?: InputMaybe<Array<GraphEventMergeNodesWhere>>;
  NOT?: InputMaybe<GraphEventMergeNodesWhere>;
  OR?: InputMaybe<Array<GraphEventMergeNodesWhere>>;
  date?: InputMaybe<DateTimeScalarFilters>;
  id?: InputMaybe<IdScalarFilters>;
  userId?: InputMaybe<StringScalarFilters>;
};

export type GraphEventRelationshipFilters = {
  /** Filter type where all of the related GraphEvents match this filter */
  all?: InputMaybe<GraphEventWhere>;
  /** Filter type where none of the related GraphEvents match this filter */
  none?: InputMaybe<GraphEventWhere>;
  /** Filter type where one of the related GraphEvents match this filter */
  single?: InputMaybe<GraphEventWhere>;
  /** Filter type where some of the related GraphEvents match this filter */
  some?: InputMaybe<GraphEventWhere>;
};

export type GraphEventRenameNode = {
  __typename?: 'GraphEventRenameNode';
  date: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  nextValue?: Maybe<Scalars['String']['output']>;
  node?: Maybe<NodeItem>;
  nodeConnection: GraphEventRenameNodeNodeConnection;
  prevValue?: Maybe<Scalars['String']['output']>;
  userId: Scalars['String']['output'];
};

export type GraphEventRenameNodeConnectWhere = {
  node: GraphEventRenameNodeWhere;
};

export type GraphEventRenameNodeCreateInput = {
  date: Scalars['DateTime']['input'];
  id: Scalars['ID']['input'];
  nextValue?: InputMaybe<Scalars['String']['input']>;
  node?: InputMaybe<GraphEventRenameNodeNodeCreateInput>;
  prevValue?: InputMaybe<Scalars['String']['input']>;
  userId: Scalars['String']['input'];
};

export type GraphEventRenameNodeDeleteInput = {
  node?: InputMaybe<GraphEventRenameNodeNodeDeleteInput>;
};

export type GraphEventRenameNodeNodeAddressConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventRenameNodeNodeAddressConnectionWhere>>;
  NOT?: InputMaybe<GraphEventRenameNodeNodeAddressConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventRenameNodeNodeAddressConnectionWhere>>;
  node?: InputMaybe<AddressWhere>;
};

export type GraphEventRenameNodeNodeAddressCreateFieldInput = {
  node: AddressCreateInput;
};

export type GraphEventRenameNodeNodeAddressDeleteFieldInput = {
  delete?: InputMaybe<AddressDeleteInput>;
  where?: InputMaybe<GraphEventRenameNodeNodeAddressConnectionWhere>;
};

export type GraphEventRenameNodeNodeAddressFieldInput = {
  create?: InputMaybe<GraphEventRenameNodeNodeAddressCreateFieldInput>;
};

export type GraphEventRenameNodeNodeCompanyConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventRenameNodeNodeCompanyConnectionWhere>>;
  NOT?: InputMaybe<GraphEventRenameNodeNodeCompanyConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventRenameNodeNodeCompanyConnectionWhere>>;
  node?: InputMaybe<CompanyWhere>;
};

export type GraphEventRenameNodeNodeCompanyCreateFieldInput = {
  node: CompanyCreateInput;
};

export type GraphEventRenameNodeNodeCompanyDeleteFieldInput = {
  delete?: InputMaybe<CompanyDeleteInput>;
  where?: InputMaybe<GraphEventRenameNodeNodeCompanyConnectionWhere>;
};

export type GraphEventRenameNodeNodeCompanyFieldInput = {
  create?: InputMaybe<GraphEventRenameNodeNodeCompanyCreateFieldInput>;
};

export type GraphEventRenameNodeNodeConnection = {
  __typename?: 'GraphEventRenameNodeNodeConnection';
  edges: Array<GraphEventRenameNodeNodeRelationship>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type GraphEventRenameNodeNodeConnectionWhere = {
  Address?: InputMaybe<GraphEventRenameNodeNodeAddressConnectionWhere>;
  Company?: InputMaybe<GraphEventRenameNodeNodeCompanyConnectionWhere>;
  Country?: InputMaybe<GraphEventRenameNodeNodeCountryConnectionWhere>;
  Message?: InputMaybe<GraphEventRenameNodeNodeMessageConnectionWhere>;
  Person?: InputMaybe<GraphEventRenameNodeNodePersonConnectionWhere>;
};

export type GraphEventRenameNodeNodeCountryConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventRenameNodeNodeCountryConnectionWhere>>;
  NOT?: InputMaybe<GraphEventRenameNodeNodeCountryConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventRenameNodeNodeCountryConnectionWhere>>;
  node?: InputMaybe<CountryWhere>;
};

export type GraphEventRenameNodeNodeCountryCreateFieldInput = {
  node: CountryCreateInput;
};

export type GraphEventRenameNodeNodeCountryDeleteFieldInput = {
  delete?: InputMaybe<CountryDeleteInput>;
  where?: InputMaybe<GraphEventRenameNodeNodeCountryConnectionWhere>;
};

export type GraphEventRenameNodeNodeCountryFieldInput = {
  create?: InputMaybe<GraphEventRenameNodeNodeCountryCreateFieldInput>;
};

export type GraphEventRenameNodeNodeCreateInput = {
  Address?: InputMaybe<GraphEventRenameNodeNodeAddressFieldInput>;
  Company?: InputMaybe<GraphEventRenameNodeNodeCompanyFieldInput>;
  Country?: InputMaybe<GraphEventRenameNodeNodeCountryFieldInput>;
  Message?: InputMaybe<GraphEventRenameNodeNodeMessageFieldInput>;
  Person?: InputMaybe<GraphEventRenameNodeNodePersonFieldInput>;
};

export type GraphEventRenameNodeNodeDeleteInput = {
  Address?: InputMaybe<GraphEventRenameNodeNodeAddressDeleteFieldInput>;
  Company?: InputMaybe<GraphEventRenameNodeNodeCompanyDeleteFieldInput>;
  Country?: InputMaybe<GraphEventRenameNodeNodeCountryDeleteFieldInput>;
  Message?: InputMaybe<GraphEventRenameNodeNodeMessageDeleteFieldInput>;
  Person?: InputMaybe<GraphEventRenameNodeNodePersonDeleteFieldInput>;
};

export type GraphEventRenameNodeNodeMessageConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventRenameNodeNodeMessageConnectionWhere>>;
  NOT?: InputMaybe<GraphEventRenameNodeNodeMessageConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventRenameNodeNodeMessageConnectionWhere>>;
  node?: InputMaybe<MessageWhere>;
};

export type GraphEventRenameNodeNodeMessageCreateFieldInput = {
  node: MessageCreateInput;
};

export type GraphEventRenameNodeNodeMessageDeleteFieldInput = {
  delete?: InputMaybe<MessageDeleteInput>;
  where?: InputMaybe<GraphEventRenameNodeNodeMessageConnectionWhere>;
};

export type GraphEventRenameNodeNodeMessageFieldInput = {
  create?: InputMaybe<GraphEventRenameNodeNodeMessageCreateFieldInput>;
};

export type GraphEventRenameNodeNodePersonConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventRenameNodeNodePersonConnectionWhere>>;
  NOT?: InputMaybe<GraphEventRenameNodeNodePersonConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventRenameNodeNodePersonConnectionWhere>>;
  node?: InputMaybe<PersonWhere>;
};

export type GraphEventRenameNodeNodePersonCreateFieldInput = {
  node: PersonCreateInput;
};

export type GraphEventRenameNodeNodePersonDeleteFieldInput = {
  delete?: InputMaybe<PersonDeleteInput>;
  where?: InputMaybe<GraphEventRenameNodeNodePersonConnectionWhere>;
};

export type GraphEventRenameNodeNodePersonFieldInput = {
  create?: InputMaybe<GraphEventRenameNodeNodePersonCreateFieldInput>;
};

export type GraphEventRenameNodeNodeRelationship = {
  __typename?: 'GraphEventRenameNodeNodeRelationship';
  cursor: Scalars['String']['output'];
  node: NodeItem;
};

export type GraphEventRenameNodeUpdateInput = {
  date?: InputMaybe<DateTimeScalarMutations>;
  id?: InputMaybe<IdScalarMutations>;
  nextValue?: InputMaybe<StringScalarMutations>;
  prevValue?: InputMaybe<StringScalarMutations>;
  userId?: InputMaybe<StringScalarMutations>;
};

export type GraphEventRenameNodeWhere = {
  AND?: InputMaybe<Array<GraphEventRenameNodeWhere>>;
  NOT?: InputMaybe<GraphEventRenameNodeWhere>;
  OR?: InputMaybe<Array<GraphEventRenameNodeWhere>>;
  date?: InputMaybe<DateTimeScalarFilters>;
  id?: InputMaybe<IdScalarFilters>;
  nextValue?: InputMaybe<StringScalarFilters>;
  node?: InputMaybe<NodeItemWhere>;
  nodeConnection?: InputMaybe<GraphEventRenameNodeNodeConnectionWhere>;
  prevValue?: InputMaybe<StringScalarFilters>;
  userId?: InputMaybe<StringScalarFilters>;
};

export type GraphEventSplitNodes = {
  __typename?: 'GraphEventSplitNodes';
  date: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  sourceNode?: Maybe<NodeItem>;
  targetNodes: Array<NodeItem>;
  userId: Scalars['String']['output'];
};

export type GraphEventSplitNodesConnectWhere = {
  node: GraphEventSplitNodesWhere;
};

export type GraphEventSplitNodesCreateInput = {
  date: Scalars['DateTime']['input'];
  id: Scalars['ID']['input'];
  userId: Scalars['String']['input'];
};

export type GraphEventSplitNodesUpdateInput = {
  date?: InputMaybe<DateTimeScalarMutations>;
  id?: InputMaybe<IdScalarMutations>;
  userId?: InputMaybe<StringScalarMutations>;
};

export type GraphEventSplitNodesWhere = {
  AND?: InputMaybe<Array<GraphEventSplitNodesWhere>>;
  NOT?: InputMaybe<GraphEventSplitNodesWhere>;
  OR?: InputMaybe<Array<GraphEventSplitNodesWhere>>;
  date?: InputMaybe<DateTimeScalarFilters>;
  id?: InputMaybe<IdScalarFilters>;
  userId?: InputMaybe<StringScalarFilters>;
};

export type GraphEventUnlinkNode = {
  __typename?: 'GraphEventUnlinkNode';
  date: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  message?: Maybe<Message>;
  messageConnection: GraphEventUnlinkNodeMessageConnection;
  node?: Maybe<NodeItem>;
  nodeConnection: GraphEventUnlinkNodeNodeConnection;
  userId: Scalars['String']['output'];
};

export type GraphEventUnlinkNodeConnectWhere = {
  node: GraphEventUnlinkNodeWhere;
};

export type GraphEventUnlinkNodeCreateInput = {
  date: Scalars['DateTime']['input'];
  id: Scalars['ID']['input'];
  message?: InputMaybe<GraphEventUnlinkNodeMessageFieldInput>;
  node?: InputMaybe<GraphEventUnlinkNodeNodeCreateInput>;
  userId: Scalars['String']['input'];
};

export type GraphEventUnlinkNodeDeleteInput = {
  message?: InputMaybe<GraphEventUnlinkNodeMessageDeleteFieldInput>;
  node?: InputMaybe<GraphEventUnlinkNodeNodeDeleteInput>;
};

export type GraphEventUnlinkNodeMessageConnection = {
  __typename?: 'GraphEventUnlinkNodeMessageConnection';
  edges: Array<GraphEventUnlinkNodeMessageRelationship>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type GraphEventUnlinkNodeMessageConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventUnlinkNodeMessageConnectionWhere>>;
  NOT?: InputMaybe<GraphEventUnlinkNodeMessageConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventUnlinkNodeMessageConnectionWhere>>;
  node?: InputMaybe<MessageWhere>;
};

export type GraphEventUnlinkNodeMessageCreateFieldInput = {
  node: MessageCreateInput;
};

export type GraphEventUnlinkNodeMessageDeleteFieldInput = {
  delete?: InputMaybe<MessageDeleteInput>;
  where?: InputMaybe<GraphEventUnlinkNodeMessageConnectionWhere>;
};

export type GraphEventUnlinkNodeMessageFieldInput = {
  create?: InputMaybe<GraphEventUnlinkNodeMessageCreateFieldInput>;
};

export type GraphEventUnlinkNodeMessageRelationship = {
  __typename?: 'GraphEventUnlinkNodeMessageRelationship';
  cursor: Scalars['String']['output'];
  node: Message;
};

export type GraphEventUnlinkNodeNodeAddressConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventUnlinkNodeNodeAddressConnectionWhere>>;
  NOT?: InputMaybe<GraphEventUnlinkNodeNodeAddressConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventUnlinkNodeNodeAddressConnectionWhere>>;
  node?: InputMaybe<AddressWhere>;
};

export type GraphEventUnlinkNodeNodeAddressCreateFieldInput = {
  node: AddressCreateInput;
};

export type GraphEventUnlinkNodeNodeAddressDeleteFieldInput = {
  delete?: InputMaybe<AddressDeleteInput>;
  where?: InputMaybe<GraphEventUnlinkNodeNodeAddressConnectionWhere>;
};

export type GraphEventUnlinkNodeNodeAddressFieldInput = {
  create?: InputMaybe<GraphEventUnlinkNodeNodeAddressCreateFieldInput>;
};

export type GraphEventUnlinkNodeNodeCompanyConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventUnlinkNodeNodeCompanyConnectionWhere>>;
  NOT?: InputMaybe<GraphEventUnlinkNodeNodeCompanyConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventUnlinkNodeNodeCompanyConnectionWhere>>;
  node?: InputMaybe<CompanyWhere>;
};

export type GraphEventUnlinkNodeNodeCompanyCreateFieldInput = {
  node: CompanyCreateInput;
};

export type GraphEventUnlinkNodeNodeCompanyDeleteFieldInput = {
  delete?: InputMaybe<CompanyDeleteInput>;
  where?: InputMaybe<GraphEventUnlinkNodeNodeCompanyConnectionWhere>;
};

export type GraphEventUnlinkNodeNodeCompanyFieldInput = {
  create?: InputMaybe<GraphEventUnlinkNodeNodeCompanyCreateFieldInput>;
};

export type GraphEventUnlinkNodeNodeConnection = {
  __typename?: 'GraphEventUnlinkNodeNodeConnection';
  edges: Array<GraphEventUnlinkNodeNodeRelationship>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type GraphEventUnlinkNodeNodeConnectionWhere = {
  Address?: InputMaybe<GraphEventUnlinkNodeNodeAddressConnectionWhere>;
  Company?: InputMaybe<GraphEventUnlinkNodeNodeCompanyConnectionWhere>;
  Country?: InputMaybe<GraphEventUnlinkNodeNodeCountryConnectionWhere>;
  Message?: InputMaybe<GraphEventUnlinkNodeNodeMessageConnectionWhere>;
  Person?: InputMaybe<GraphEventUnlinkNodeNodePersonConnectionWhere>;
};

export type GraphEventUnlinkNodeNodeCountryConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventUnlinkNodeNodeCountryConnectionWhere>>;
  NOT?: InputMaybe<GraphEventUnlinkNodeNodeCountryConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventUnlinkNodeNodeCountryConnectionWhere>>;
  node?: InputMaybe<CountryWhere>;
};

export type GraphEventUnlinkNodeNodeCountryCreateFieldInput = {
  node: CountryCreateInput;
};

export type GraphEventUnlinkNodeNodeCountryDeleteFieldInput = {
  delete?: InputMaybe<CountryDeleteInput>;
  where?: InputMaybe<GraphEventUnlinkNodeNodeCountryConnectionWhere>;
};

export type GraphEventUnlinkNodeNodeCountryFieldInput = {
  create?: InputMaybe<GraphEventUnlinkNodeNodeCountryCreateFieldInput>;
};

export type GraphEventUnlinkNodeNodeCreateInput = {
  Address?: InputMaybe<GraphEventUnlinkNodeNodeAddressFieldInput>;
  Company?: InputMaybe<GraphEventUnlinkNodeNodeCompanyFieldInput>;
  Country?: InputMaybe<GraphEventUnlinkNodeNodeCountryFieldInput>;
  Message?: InputMaybe<GraphEventUnlinkNodeNodeMessageFieldInput>;
  Person?: InputMaybe<GraphEventUnlinkNodeNodePersonFieldInput>;
};

export type GraphEventUnlinkNodeNodeDeleteInput = {
  Address?: InputMaybe<GraphEventUnlinkNodeNodeAddressDeleteFieldInput>;
  Company?: InputMaybe<GraphEventUnlinkNodeNodeCompanyDeleteFieldInput>;
  Country?: InputMaybe<GraphEventUnlinkNodeNodeCountryDeleteFieldInput>;
  Message?: InputMaybe<GraphEventUnlinkNodeNodeMessageDeleteFieldInput>;
  Person?: InputMaybe<GraphEventUnlinkNodeNodePersonDeleteFieldInput>;
};

export type GraphEventUnlinkNodeNodeMessageConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventUnlinkNodeNodeMessageConnectionWhere>>;
  NOT?: InputMaybe<GraphEventUnlinkNodeNodeMessageConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventUnlinkNodeNodeMessageConnectionWhere>>;
  node?: InputMaybe<MessageWhere>;
};

export type GraphEventUnlinkNodeNodeMessageCreateFieldInput = {
  node: MessageCreateInput;
};

export type GraphEventUnlinkNodeNodeMessageDeleteFieldInput = {
  delete?: InputMaybe<MessageDeleteInput>;
  where?: InputMaybe<GraphEventUnlinkNodeNodeMessageConnectionWhere>;
};

export type GraphEventUnlinkNodeNodeMessageFieldInput = {
  create?: InputMaybe<GraphEventUnlinkNodeNodeMessageCreateFieldInput>;
};

export type GraphEventUnlinkNodeNodePersonConnectionWhere = {
  AND?: InputMaybe<Array<GraphEventUnlinkNodeNodePersonConnectionWhere>>;
  NOT?: InputMaybe<GraphEventUnlinkNodeNodePersonConnectionWhere>;
  OR?: InputMaybe<Array<GraphEventUnlinkNodeNodePersonConnectionWhere>>;
  node?: InputMaybe<PersonWhere>;
};

export type GraphEventUnlinkNodeNodePersonCreateFieldInput = {
  node: PersonCreateInput;
};

export type GraphEventUnlinkNodeNodePersonDeleteFieldInput = {
  delete?: InputMaybe<PersonDeleteInput>;
  where?: InputMaybe<GraphEventUnlinkNodeNodePersonConnectionWhere>;
};

export type GraphEventUnlinkNodeNodePersonFieldInput = {
  create?: InputMaybe<GraphEventUnlinkNodeNodePersonCreateFieldInput>;
};

export type GraphEventUnlinkNodeNodeRelationship = {
  __typename?: 'GraphEventUnlinkNodeNodeRelationship';
  cursor: Scalars['String']['output'];
  node: NodeItem;
};

export type GraphEventUnlinkNodeUpdateInput = {
  date?: InputMaybe<DateTimeScalarMutations>;
  id?: InputMaybe<IdScalarMutations>;
  userId?: InputMaybe<StringScalarMutations>;
};

export type GraphEventUnlinkNodeWhere = {
  AND?: InputMaybe<Array<GraphEventUnlinkNodeWhere>>;
  NOT?: InputMaybe<GraphEventUnlinkNodeWhere>;
  OR?: InputMaybe<Array<GraphEventUnlinkNodeWhere>>;
  date?: InputMaybe<DateTimeScalarFilters>;
  id?: InputMaybe<IdScalarFilters>;
  message?: InputMaybe<MessageWhere>;
  messageConnection?: InputMaybe<GraphEventUnlinkNodeMessageConnectionWhere>;
  node?: InputMaybe<NodeItemWhere>;
  nodeConnection?: InputMaybe<GraphEventUnlinkNodeNodeConnectionWhere>;
  userId?: InputMaybe<StringScalarFilters>;
};

export type GraphEventWhere = {
  GraphEventChangeNodeType?: InputMaybe<GraphEventChangeNodeTypeWhere>;
  GraphEventCreateNode?: InputMaybe<GraphEventCreateNodeWhere>;
  GraphEventDeleteNodes?: InputMaybe<GraphEventDeleteNodesWhere>;
  GraphEventLinkNode?: InputMaybe<GraphEventLinkNodeWhere>;
  GraphEventMergeNodes?: InputMaybe<GraphEventMergeNodesWhere>;
  GraphEventRenameNode?: InputMaybe<GraphEventRenameNodeWhere>;
  GraphEventSplitNodes?: InputMaybe<GraphEventSplitNodesWhere>;
  GraphEventUnlinkNode?: InputMaybe<GraphEventUnlinkNodeWhere>;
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

/** Int mutations */
export type IntScalarMutations = {
  add?: InputMaybe<Scalars['Int']['input']>;
  set?: InputMaybe<Scalars['Int']['input']>;
  subtract?: InputMaybe<Scalars['Int']['input']>;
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
  history: Array<GraphEvent>;
  historyConnection: MessageHistoryConnection;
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


export type MessageHistoryArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<GraphEventWhere>;
};


export type MessageHistoryConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<MessageHistoryConnectionWhere>;
};


export type MessagePeopleArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type MessageConnectInput = {
  history?: InputMaybe<MessageHistoryConnectInput>;
};

export type MessageConnectWhere = {
  node: MessageWhere;
};

export type MessageCreateInput = {
  deleted?: InputMaybe<Scalars['Boolean']['input']>;
  filename: Scalars['String']['input'];
  history?: InputMaybe<MessageHistoryCreateInput>;
  id: Scalars['ID']['input'];
  message: Scalars['String']['input'];
  pageNumber: Scalars['Float']['input'];
  raw_address: Scalars['String']['input'];
  raw_company: Scalars['String']['input'];
  raw_countries?: InputMaybe<Array<Scalars['String']['input']>>;
  raw_message: Scalars['String']['input'];
  raw_people?: InputMaybe<Array<Scalars['String']['input']>>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  verified?: InputMaybe<Scalars['Boolean']['input']>;
  year: Scalars['Int']['input'];
};

export type MessageDeleteInput = {
  history?: InputMaybe<MessageHistoryDeleteInput>;
};

export type MessageDisconnectInput = {
  history?: InputMaybe<MessageHistoryDisconnectInput>;
};

export type MessageEdge = {
  __typename?: 'MessageEdge';
  cursor: Scalars['String']['output'];
  node: Message;
};

export type MessageHistoryConnectInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<MessageHistoryGraphEventChangeNodeTypeConnectFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<MessageHistoryGraphEventCreateNodeConnectFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<MessageHistoryGraphEventDeleteNodesConnectFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<MessageHistoryGraphEventLinkNodeConnectFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<MessageHistoryGraphEventMergeNodesConnectFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<MessageHistoryGraphEventRenameNodeConnectFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<MessageHistoryGraphEventSplitNodesConnectFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<MessageHistoryGraphEventUnlinkNodeConnectFieldInput>>;
};

export type MessageHistoryConnection = {
  __typename?: 'MessageHistoryConnection';
  edges: Array<MessageHistoryRelationship>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type MessageHistoryConnectionFilters = {
  /** Return Messages where all of the related MessageHistoryConnections match this filter */
  all?: InputMaybe<MessageHistoryConnectionWhere>;
  /** Return Messages where none of the related MessageHistoryConnections match this filter */
  none?: InputMaybe<MessageHistoryConnectionWhere>;
  /** Return Messages where one of the related MessageHistoryConnections match this filter */
  single?: InputMaybe<MessageHistoryConnectionWhere>;
  /** Return Messages where some of the related MessageHistoryConnections match this filter */
  some?: InputMaybe<MessageHistoryConnectionWhere>;
};

export type MessageHistoryConnectionWhere = {
  GraphEventChangeNodeType?: InputMaybe<MessageHistoryGraphEventChangeNodeTypeConnectionWhere>;
  GraphEventCreateNode?: InputMaybe<MessageHistoryGraphEventCreateNodeConnectionWhere>;
  GraphEventDeleteNodes?: InputMaybe<MessageHistoryGraphEventDeleteNodesConnectionWhere>;
  GraphEventLinkNode?: InputMaybe<MessageHistoryGraphEventLinkNodeConnectionWhere>;
  GraphEventMergeNodes?: InputMaybe<MessageHistoryGraphEventMergeNodesConnectionWhere>;
  GraphEventRenameNode?: InputMaybe<MessageHistoryGraphEventRenameNodeConnectionWhere>;
  GraphEventSplitNodes?: InputMaybe<MessageHistoryGraphEventSplitNodesConnectionWhere>;
  GraphEventUnlinkNode?: InputMaybe<MessageHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type MessageHistoryCreateInput = {
  GraphEventChangeNodeType?: InputMaybe<MessageHistoryGraphEventChangeNodeTypeFieldInput>;
  GraphEventCreateNode?: InputMaybe<MessageHistoryGraphEventCreateNodeFieldInput>;
  GraphEventDeleteNodes?: InputMaybe<MessageHistoryGraphEventDeleteNodesFieldInput>;
  GraphEventLinkNode?: InputMaybe<MessageHistoryGraphEventLinkNodeFieldInput>;
  GraphEventMergeNodes?: InputMaybe<MessageHistoryGraphEventMergeNodesFieldInput>;
  GraphEventRenameNode?: InputMaybe<MessageHistoryGraphEventRenameNodeFieldInput>;
  GraphEventSplitNodes?: InputMaybe<MessageHistoryGraphEventSplitNodesFieldInput>;
  GraphEventUnlinkNode?: InputMaybe<MessageHistoryGraphEventUnlinkNodeFieldInput>;
};

export type MessageHistoryDeleteInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<MessageHistoryGraphEventChangeNodeTypeDeleteFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<MessageHistoryGraphEventCreateNodeDeleteFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<MessageHistoryGraphEventDeleteNodesDeleteFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<MessageHistoryGraphEventLinkNodeDeleteFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<MessageHistoryGraphEventMergeNodesDeleteFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<MessageHistoryGraphEventRenameNodeDeleteFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<MessageHistoryGraphEventSplitNodesDeleteFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<MessageHistoryGraphEventUnlinkNodeDeleteFieldInput>>;
};

export type MessageHistoryDisconnectInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<MessageHistoryGraphEventChangeNodeTypeDisconnectFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<MessageHistoryGraphEventCreateNodeDisconnectFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<MessageHistoryGraphEventDeleteNodesDisconnectFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<MessageHistoryGraphEventLinkNodeDisconnectFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<MessageHistoryGraphEventMergeNodesDisconnectFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<MessageHistoryGraphEventRenameNodeDisconnectFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<MessageHistoryGraphEventSplitNodesDisconnectFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<MessageHistoryGraphEventUnlinkNodeDisconnectFieldInput>>;
};

export type MessageHistoryGraphEventChangeNodeTypeConnectFieldInput = {
  where?: InputMaybe<GraphEventChangeNodeTypeConnectWhere>;
};

export type MessageHistoryGraphEventChangeNodeTypeConnectionWhere = {
  AND?: InputMaybe<Array<MessageHistoryGraphEventChangeNodeTypeConnectionWhere>>;
  NOT?: InputMaybe<MessageHistoryGraphEventChangeNodeTypeConnectionWhere>;
  OR?: InputMaybe<Array<MessageHistoryGraphEventChangeNodeTypeConnectionWhere>>;
  node?: InputMaybe<GraphEventChangeNodeTypeWhere>;
};

export type MessageHistoryGraphEventChangeNodeTypeCreateFieldInput = {
  node: GraphEventChangeNodeTypeCreateInput;
};

export type MessageHistoryGraphEventChangeNodeTypeDeleteFieldInput = {
  where?: InputMaybe<MessageHistoryGraphEventChangeNodeTypeConnectionWhere>;
};

export type MessageHistoryGraphEventChangeNodeTypeDisconnectFieldInput = {
  where?: InputMaybe<MessageHistoryGraphEventChangeNodeTypeConnectionWhere>;
};

export type MessageHistoryGraphEventChangeNodeTypeFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventChangeNodeTypeConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventChangeNodeTypeCreateFieldInput>>;
};

export type MessageHistoryGraphEventChangeNodeTypeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventChangeNodeTypeUpdateInput>;
  where?: InputMaybe<MessageHistoryGraphEventChangeNodeTypeConnectionWhere>;
};

export type MessageHistoryGraphEventChangeNodeTypeUpdateFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventChangeNodeTypeConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventChangeNodeTypeCreateFieldInput>>;
  delete?: InputMaybe<Array<MessageHistoryGraphEventChangeNodeTypeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<MessageHistoryGraphEventChangeNodeTypeDisconnectFieldInput>>;
  update?: InputMaybe<MessageHistoryGraphEventChangeNodeTypeUpdateConnectionInput>;
};

export type MessageHistoryGraphEventCreateNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventCreateNodeConnectWhere>;
};

export type MessageHistoryGraphEventCreateNodeConnectionWhere = {
  AND?: InputMaybe<Array<MessageHistoryGraphEventCreateNodeConnectionWhere>>;
  NOT?: InputMaybe<MessageHistoryGraphEventCreateNodeConnectionWhere>;
  OR?: InputMaybe<Array<MessageHistoryGraphEventCreateNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventCreateNodeWhere>;
};

export type MessageHistoryGraphEventCreateNodeCreateFieldInput = {
  node: GraphEventCreateNodeCreateInput;
};

export type MessageHistoryGraphEventCreateNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventCreateNodeDeleteInput>;
  where?: InputMaybe<MessageHistoryGraphEventCreateNodeConnectionWhere>;
};

export type MessageHistoryGraphEventCreateNodeDisconnectFieldInput = {
  where?: InputMaybe<MessageHistoryGraphEventCreateNodeConnectionWhere>;
};

export type MessageHistoryGraphEventCreateNodeFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventCreateNodeConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventCreateNodeCreateFieldInput>>;
};

export type MessageHistoryGraphEventCreateNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventCreateNodeUpdateInput>;
  where?: InputMaybe<MessageHistoryGraphEventCreateNodeConnectionWhere>;
};

export type MessageHistoryGraphEventCreateNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventCreateNodeConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventCreateNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<MessageHistoryGraphEventCreateNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<MessageHistoryGraphEventCreateNodeDisconnectFieldInput>>;
  update?: InputMaybe<MessageHistoryGraphEventCreateNodeUpdateConnectionInput>;
};

export type MessageHistoryGraphEventDeleteNodesConnectFieldInput = {
  connect?: InputMaybe<Array<GraphEventDeleteNodesConnectInput>>;
  where?: InputMaybe<GraphEventDeleteNodesConnectWhere>;
};

export type MessageHistoryGraphEventDeleteNodesConnectionWhere = {
  AND?: InputMaybe<Array<MessageHistoryGraphEventDeleteNodesConnectionWhere>>;
  NOT?: InputMaybe<MessageHistoryGraphEventDeleteNodesConnectionWhere>;
  OR?: InputMaybe<Array<MessageHistoryGraphEventDeleteNodesConnectionWhere>>;
  node?: InputMaybe<GraphEventDeleteNodesWhere>;
};

export type MessageHistoryGraphEventDeleteNodesCreateFieldInput = {
  node: GraphEventDeleteNodesCreateInput;
};

export type MessageHistoryGraphEventDeleteNodesDeleteFieldInput = {
  delete?: InputMaybe<GraphEventDeleteNodesDeleteInput>;
  where?: InputMaybe<MessageHistoryGraphEventDeleteNodesConnectionWhere>;
};

export type MessageHistoryGraphEventDeleteNodesDisconnectFieldInput = {
  disconnect?: InputMaybe<GraphEventDeleteNodesDisconnectInput>;
  where?: InputMaybe<MessageHistoryGraphEventDeleteNodesConnectionWhere>;
};

export type MessageHistoryGraphEventDeleteNodesFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventDeleteNodesConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventDeleteNodesCreateFieldInput>>;
};

export type MessageHistoryGraphEventDeleteNodesUpdateConnectionInput = {
  node?: InputMaybe<GraphEventDeleteNodesUpdateInput>;
  where?: InputMaybe<MessageHistoryGraphEventDeleteNodesConnectionWhere>;
};

export type MessageHistoryGraphEventDeleteNodesUpdateFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventDeleteNodesConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventDeleteNodesCreateFieldInput>>;
  delete?: InputMaybe<Array<MessageHistoryGraphEventDeleteNodesDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<MessageHistoryGraphEventDeleteNodesDisconnectFieldInput>>;
  update?: InputMaybe<MessageHistoryGraphEventDeleteNodesUpdateConnectionInput>;
};

export type MessageHistoryGraphEventLinkNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventLinkNodeConnectWhere>;
};

export type MessageHistoryGraphEventLinkNodeConnectionWhere = {
  AND?: InputMaybe<Array<MessageHistoryGraphEventLinkNodeConnectionWhere>>;
  NOT?: InputMaybe<MessageHistoryGraphEventLinkNodeConnectionWhere>;
  OR?: InputMaybe<Array<MessageHistoryGraphEventLinkNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventLinkNodeWhere>;
};

export type MessageHistoryGraphEventLinkNodeCreateFieldInput = {
  node: GraphEventLinkNodeCreateInput;
};

export type MessageHistoryGraphEventLinkNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventLinkNodeDeleteInput>;
  where?: InputMaybe<MessageHistoryGraphEventLinkNodeConnectionWhere>;
};

export type MessageHistoryGraphEventLinkNodeDisconnectFieldInput = {
  where?: InputMaybe<MessageHistoryGraphEventLinkNodeConnectionWhere>;
};

export type MessageHistoryGraphEventLinkNodeFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventLinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventLinkNodeCreateFieldInput>>;
};

export type MessageHistoryGraphEventLinkNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventLinkNodeUpdateInput>;
  where?: InputMaybe<MessageHistoryGraphEventLinkNodeConnectionWhere>;
};

export type MessageHistoryGraphEventLinkNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventLinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventLinkNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<MessageHistoryGraphEventLinkNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<MessageHistoryGraphEventLinkNodeDisconnectFieldInput>>;
  update?: InputMaybe<MessageHistoryGraphEventLinkNodeUpdateConnectionInput>;
};

export type MessageHistoryGraphEventMergeNodesConnectFieldInput = {
  where?: InputMaybe<GraphEventMergeNodesConnectWhere>;
};

export type MessageHistoryGraphEventMergeNodesConnectionWhere = {
  AND?: InputMaybe<Array<MessageHistoryGraphEventMergeNodesConnectionWhere>>;
  NOT?: InputMaybe<MessageHistoryGraphEventMergeNodesConnectionWhere>;
  OR?: InputMaybe<Array<MessageHistoryGraphEventMergeNodesConnectionWhere>>;
  node?: InputMaybe<GraphEventMergeNodesWhere>;
};

export type MessageHistoryGraphEventMergeNodesCreateFieldInput = {
  node: GraphEventMergeNodesCreateInput;
};

export type MessageHistoryGraphEventMergeNodesDeleteFieldInput = {
  where?: InputMaybe<MessageHistoryGraphEventMergeNodesConnectionWhere>;
};

export type MessageHistoryGraphEventMergeNodesDisconnectFieldInput = {
  where?: InputMaybe<MessageHistoryGraphEventMergeNodesConnectionWhere>;
};

export type MessageHistoryGraphEventMergeNodesFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventMergeNodesConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventMergeNodesCreateFieldInput>>;
};

export type MessageHistoryGraphEventMergeNodesUpdateConnectionInput = {
  node?: InputMaybe<GraphEventMergeNodesUpdateInput>;
  where?: InputMaybe<MessageHistoryGraphEventMergeNodesConnectionWhere>;
};

export type MessageHistoryGraphEventMergeNodesUpdateFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventMergeNodesConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventMergeNodesCreateFieldInput>>;
  delete?: InputMaybe<Array<MessageHistoryGraphEventMergeNodesDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<MessageHistoryGraphEventMergeNodesDisconnectFieldInput>>;
  update?: InputMaybe<MessageHistoryGraphEventMergeNodesUpdateConnectionInput>;
};

export type MessageHistoryGraphEventRenameNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventRenameNodeConnectWhere>;
};

export type MessageHistoryGraphEventRenameNodeConnectionWhere = {
  AND?: InputMaybe<Array<MessageHistoryGraphEventRenameNodeConnectionWhere>>;
  NOT?: InputMaybe<MessageHistoryGraphEventRenameNodeConnectionWhere>;
  OR?: InputMaybe<Array<MessageHistoryGraphEventRenameNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventRenameNodeWhere>;
};

export type MessageHistoryGraphEventRenameNodeCreateFieldInput = {
  node: GraphEventRenameNodeCreateInput;
};

export type MessageHistoryGraphEventRenameNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventRenameNodeDeleteInput>;
  where?: InputMaybe<MessageHistoryGraphEventRenameNodeConnectionWhere>;
};

export type MessageHistoryGraphEventRenameNodeDisconnectFieldInput = {
  where?: InputMaybe<MessageHistoryGraphEventRenameNodeConnectionWhere>;
};

export type MessageHistoryGraphEventRenameNodeFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventRenameNodeConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventRenameNodeCreateFieldInput>>;
};

export type MessageHistoryGraphEventRenameNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventRenameNodeUpdateInput>;
  where?: InputMaybe<MessageHistoryGraphEventRenameNodeConnectionWhere>;
};

export type MessageHistoryGraphEventRenameNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventRenameNodeConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventRenameNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<MessageHistoryGraphEventRenameNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<MessageHistoryGraphEventRenameNodeDisconnectFieldInput>>;
  update?: InputMaybe<MessageHistoryGraphEventRenameNodeUpdateConnectionInput>;
};

export type MessageHistoryGraphEventSplitNodesConnectFieldInput = {
  where?: InputMaybe<GraphEventSplitNodesConnectWhere>;
};

export type MessageHistoryGraphEventSplitNodesConnectionWhere = {
  AND?: InputMaybe<Array<MessageHistoryGraphEventSplitNodesConnectionWhere>>;
  NOT?: InputMaybe<MessageHistoryGraphEventSplitNodesConnectionWhere>;
  OR?: InputMaybe<Array<MessageHistoryGraphEventSplitNodesConnectionWhere>>;
  node?: InputMaybe<GraphEventSplitNodesWhere>;
};

export type MessageHistoryGraphEventSplitNodesCreateFieldInput = {
  node: GraphEventSplitNodesCreateInput;
};

export type MessageHistoryGraphEventSplitNodesDeleteFieldInput = {
  where?: InputMaybe<MessageHistoryGraphEventSplitNodesConnectionWhere>;
};

export type MessageHistoryGraphEventSplitNodesDisconnectFieldInput = {
  where?: InputMaybe<MessageHistoryGraphEventSplitNodesConnectionWhere>;
};

export type MessageHistoryGraphEventSplitNodesFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventSplitNodesConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventSplitNodesCreateFieldInput>>;
};

export type MessageHistoryGraphEventSplitNodesUpdateConnectionInput = {
  node?: InputMaybe<GraphEventSplitNodesUpdateInput>;
  where?: InputMaybe<MessageHistoryGraphEventSplitNodesConnectionWhere>;
};

export type MessageHistoryGraphEventSplitNodesUpdateFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventSplitNodesConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventSplitNodesCreateFieldInput>>;
  delete?: InputMaybe<Array<MessageHistoryGraphEventSplitNodesDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<MessageHistoryGraphEventSplitNodesDisconnectFieldInput>>;
  update?: InputMaybe<MessageHistoryGraphEventSplitNodesUpdateConnectionInput>;
};

export type MessageHistoryGraphEventUnlinkNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventUnlinkNodeConnectWhere>;
};

export type MessageHistoryGraphEventUnlinkNodeConnectionWhere = {
  AND?: InputMaybe<Array<MessageHistoryGraphEventUnlinkNodeConnectionWhere>>;
  NOT?: InputMaybe<MessageHistoryGraphEventUnlinkNodeConnectionWhere>;
  OR?: InputMaybe<Array<MessageHistoryGraphEventUnlinkNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventUnlinkNodeWhere>;
};

export type MessageHistoryGraphEventUnlinkNodeCreateFieldInput = {
  node: GraphEventUnlinkNodeCreateInput;
};

export type MessageHistoryGraphEventUnlinkNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventUnlinkNodeDeleteInput>;
  where?: InputMaybe<MessageHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type MessageHistoryGraphEventUnlinkNodeDisconnectFieldInput = {
  where?: InputMaybe<MessageHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type MessageHistoryGraphEventUnlinkNodeFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventUnlinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventUnlinkNodeCreateFieldInput>>;
};

export type MessageHistoryGraphEventUnlinkNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventUnlinkNodeUpdateInput>;
  where?: InputMaybe<MessageHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type MessageHistoryGraphEventUnlinkNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<MessageHistoryGraphEventUnlinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<MessageHistoryGraphEventUnlinkNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<MessageHistoryGraphEventUnlinkNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<MessageHistoryGraphEventUnlinkNodeDisconnectFieldInput>>;
  update?: InputMaybe<MessageHistoryGraphEventUnlinkNodeUpdateConnectionInput>;
};

export type MessageHistoryRelationship = {
  __typename?: 'MessageHistoryRelationship';
  cursor: Scalars['String']['output'];
  node: GraphEvent;
};

export type MessageHistoryUpdateInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<MessageHistoryGraphEventChangeNodeTypeUpdateFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<MessageHistoryGraphEventCreateNodeUpdateFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<MessageHistoryGraphEventDeleteNodesUpdateFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<MessageHistoryGraphEventLinkNodeUpdateFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<MessageHistoryGraphEventMergeNodesUpdateFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<MessageHistoryGraphEventRenameNodeUpdateFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<MessageHistoryGraphEventSplitNodesUpdateFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<MessageHistoryGraphEventUnlinkNodeUpdateFieldInput>>;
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

export type MessageUpdateInput = {
  deleted?: InputMaybe<BooleanScalarMutations>;
  filename?: InputMaybe<StringScalarMutations>;
  history?: InputMaybe<MessageHistoryUpdateInput>;
  id?: InputMaybe<IdScalarMutations>;
  message?: InputMaybe<StringScalarMutations>;
  pageNumber?: InputMaybe<FloatScalarMutations>;
  raw_address?: InputMaybe<StringScalarMutations>;
  raw_company?: InputMaybe<StringScalarMutations>;
  raw_countries?: InputMaybe<ListStringMutations>;
  raw_message?: InputMaybe<StringScalarMutations>;
  raw_people?: InputMaybe<ListStringMutations>;
  tags?: InputMaybe<ListStringMutations>;
  verified?: InputMaybe<BooleanScalarMutations>;
  year?: InputMaybe<IntScalarMutations>;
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
  history?: InputMaybe<GraphEventRelationshipFilters>;
  historyConnection?: InputMaybe<MessageHistoryConnectionFilters>;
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
  /** Delete nodes */
  deleteNodes: Scalars['Boolean']['output'];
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
  delete?: InputMaybe<CompanyDeleteInput>;
  where?: InputMaybe<CompanyWhere>;
};


export type MutationDeleteNodesArgs = {
  nodes: Array<NodeIdentification>;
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

export type NodeItemRelationshipFilters = {
  /** Filter type where all of the related NodeItems match this filter */
  all?: InputMaybe<NodeItemWhere>;
  /** Filter type where none of the related NodeItems match this filter */
  none?: InputMaybe<NodeItemWhere>;
  /** Filter type where one of the related NodeItems match this filter */
  single?: InputMaybe<NodeItemWhere>;
  /** Filter type where some of the related NodeItems match this filter */
  some?: InputMaybe<NodeItemWhere>;
};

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
  history: Array<GraphEvent>;
  historyConnection: PersonHistoryConnection;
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


export type PersonHistoryArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<GraphEventWhere>;
};


export type PersonHistoryConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<PersonHistoryConnectionWhere>;
};


export type PersonMessagesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};


export type PersonPeopleArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type PersonConnectInput = {
  history?: InputMaybe<PersonHistoryConnectInput>;
};

export type PersonConnectWhere = {
  node: PersonWhere;
};

export type PersonCreateInput = {
  deleted?: InputMaybe<Scalars['Boolean']['input']>;
  history?: InputMaybe<PersonHistoryCreateInput>;
  id: Scalars['ID']['input'];
  name: Scalars['String']['input'];
  otherNames?: InputMaybe<Array<Scalars['String']['input']>>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  verified?: InputMaybe<Scalars['Boolean']['input']>;
};

export type PersonDeleteInput = {
  history?: InputMaybe<PersonHistoryDeleteInput>;
};

export type PersonDisconnectInput = {
  history?: InputMaybe<PersonHistoryDisconnectInput>;
};

export type PersonEdge = {
  __typename?: 'PersonEdge';
  cursor: Scalars['String']['output'];
  node: Person;
};

export type PersonHistoryConnectInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<PersonHistoryGraphEventChangeNodeTypeConnectFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<PersonHistoryGraphEventCreateNodeConnectFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<PersonHistoryGraphEventDeleteNodesConnectFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<PersonHistoryGraphEventLinkNodeConnectFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<PersonHistoryGraphEventMergeNodesConnectFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<PersonHistoryGraphEventRenameNodeConnectFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<PersonHistoryGraphEventSplitNodesConnectFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<PersonHistoryGraphEventUnlinkNodeConnectFieldInput>>;
};

export type PersonHistoryConnection = {
  __typename?: 'PersonHistoryConnection';
  edges: Array<PersonHistoryRelationship>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type PersonHistoryConnectionFilters = {
  /** Return People where all of the related PersonHistoryConnections match this filter */
  all?: InputMaybe<PersonHistoryConnectionWhere>;
  /** Return People where none of the related PersonHistoryConnections match this filter */
  none?: InputMaybe<PersonHistoryConnectionWhere>;
  /** Return People where one of the related PersonHistoryConnections match this filter */
  single?: InputMaybe<PersonHistoryConnectionWhere>;
  /** Return People where some of the related PersonHistoryConnections match this filter */
  some?: InputMaybe<PersonHistoryConnectionWhere>;
};

export type PersonHistoryConnectionWhere = {
  GraphEventChangeNodeType?: InputMaybe<PersonHistoryGraphEventChangeNodeTypeConnectionWhere>;
  GraphEventCreateNode?: InputMaybe<PersonHistoryGraphEventCreateNodeConnectionWhere>;
  GraphEventDeleteNodes?: InputMaybe<PersonHistoryGraphEventDeleteNodesConnectionWhere>;
  GraphEventLinkNode?: InputMaybe<PersonHistoryGraphEventLinkNodeConnectionWhere>;
  GraphEventMergeNodes?: InputMaybe<PersonHistoryGraphEventMergeNodesConnectionWhere>;
  GraphEventRenameNode?: InputMaybe<PersonHistoryGraphEventRenameNodeConnectionWhere>;
  GraphEventSplitNodes?: InputMaybe<PersonHistoryGraphEventSplitNodesConnectionWhere>;
  GraphEventUnlinkNode?: InputMaybe<PersonHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type PersonHistoryCreateInput = {
  GraphEventChangeNodeType?: InputMaybe<PersonHistoryGraphEventChangeNodeTypeFieldInput>;
  GraphEventCreateNode?: InputMaybe<PersonHistoryGraphEventCreateNodeFieldInput>;
  GraphEventDeleteNodes?: InputMaybe<PersonHistoryGraphEventDeleteNodesFieldInput>;
  GraphEventLinkNode?: InputMaybe<PersonHistoryGraphEventLinkNodeFieldInput>;
  GraphEventMergeNodes?: InputMaybe<PersonHistoryGraphEventMergeNodesFieldInput>;
  GraphEventRenameNode?: InputMaybe<PersonHistoryGraphEventRenameNodeFieldInput>;
  GraphEventSplitNodes?: InputMaybe<PersonHistoryGraphEventSplitNodesFieldInput>;
  GraphEventUnlinkNode?: InputMaybe<PersonHistoryGraphEventUnlinkNodeFieldInput>;
};

export type PersonHistoryDeleteInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<PersonHistoryGraphEventChangeNodeTypeDeleteFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<PersonHistoryGraphEventCreateNodeDeleteFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<PersonHistoryGraphEventDeleteNodesDeleteFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<PersonHistoryGraphEventLinkNodeDeleteFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<PersonHistoryGraphEventMergeNodesDeleteFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<PersonHistoryGraphEventRenameNodeDeleteFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<PersonHistoryGraphEventSplitNodesDeleteFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<PersonHistoryGraphEventUnlinkNodeDeleteFieldInput>>;
};

export type PersonHistoryDisconnectInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<PersonHistoryGraphEventChangeNodeTypeDisconnectFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<PersonHistoryGraphEventCreateNodeDisconnectFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<PersonHistoryGraphEventDeleteNodesDisconnectFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<PersonHistoryGraphEventLinkNodeDisconnectFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<PersonHistoryGraphEventMergeNodesDisconnectFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<PersonHistoryGraphEventRenameNodeDisconnectFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<PersonHistoryGraphEventSplitNodesDisconnectFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<PersonHistoryGraphEventUnlinkNodeDisconnectFieldInput>>;
};

export type PersonHistoryGraphEventChangeNodeTypeConnectFieldInput = {
  where?: InputMaybe<GraphEventChangeNodeTypeConnectWhere>;
};

export type PersonHistoryGraphEventChangeNodeTypeConnectionWhere = {
  AND?: InputMaybe<Array<PersonHistoryGraphEventChangeNodeTypeConnectionWhere>>;
  NOT?: InputMaybe<PersonHistoryGraphEventChangeNodeTypeConnectionWhere>;
  OR?: InputMaybe<Array<PersonHistoryGraphEventChangeNodeTypeConnectionWhere>>;
  node?: InputMaybe<GraphEventChangeNodeTypeWhere>;
};

export type PersonHistoryGraphEventChangeNodeTypeCreateFieldInput = {
  node: GraphEventChangeNodeTypeCreateInput;
};

export type PersonHistoryGraphEventChangeNodeTypeDeleteFieldInput = {
  where?: InputMaybe<PersonHistoryGraphEventChangeNodeTypeConnectionWhere>;
};

export type PersonHistoryGraphEventChangeNodeTypeDisconnectFieldInput = {
  where?: InputMaybe<PersonHistoryGraphEventChangeNodeTypeConnectionWhere>;
};

export type PersonHistoryGraphEventChangeNodeTypeFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventChangeNodeTypeConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventChangeNodeTypeCreateFieldInput>>;
};

export type PersonHistoryGraphEventChangeNodeTypeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventChangeNodeTypeUpdateInput>;
  where?: InputMaybe<PersonHistoryGraphEventChangeNodeTypeConnectionWhere>;
};

export type PersonHistoryGraphEventChangeNodeTypeUpdateFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventChangeNodeTypeConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventChangeNodeTypeCreateFieldInput>>;
  delete?: InputMaybe<Array<PersonHistoryGraphEventChangeNodeTypeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<PersonHistoryGraphEventChangeNodeTypeDisconnectFieldInput>>;
  update?: InputMaybe<PersonHistoryGraphEventChangeNodeTypeUpdateConnectionInput>;
};

export type PersonHistoryGraphEventCreateNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventCreateNodeConnectWhere>;
};

export type PersonHistoryGraphEventCreateNodeConnectionWhere = {
  AND?: InputMaybe<Array<PersonHistoryGraphEventCreateNodeConnectionWhere>>;
  NOT?: InputMaybe<PersonHistoryGraphEventCreateNodeConnectionWhere>;
  OR?: InputMaybe<Array<PersonHistoryGraphEventCreateNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventCreateNodeWhere>;
};

export type PersonHistoryGraphEventCreateNodeCreateFieldInput = {
  node: GraphEventCreateNodeCreateInput;
};

export type PersonHistoryGraphEventCreateNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventCreateNodeDeleteInput>;
  where?: InputMaybe<PersonHistoryGraphEventCreateNodeConnectionWhere>;
};

export type PersonHistoryGraphEventCreateNodeDisconnectFieldInput = {
  where?: InputMaybe<PersonHistoryGraphEventCreateNodeConnectionWhere>;
};

export type PersonHistoryGraphEventCreateNodeFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventCreateNodeConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventCreateNodeCreateFieldInput>>;
};

export type PersonHistoryGraphEventCreateNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventCreateNodeUpdateInput>;
  where?: InputMaybe<PersonHistoryGraphEventCreateNodeConnectionWhere>;
};

export type PersonHistoryGraphEventCreateNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventCreateNodeConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventCreateNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<PersonHistoryGraphEventCreateNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<PersonHistoryGraphEventCreateNodeDisconnectFieldInput>>;
  update?: InputMaybe<PersonHistoryGraphEventCreateNodeUpdateConnectionInput>;
};

export type PersonHistoryGraphEventDeleteNodesConnectFieldInput = {
  connect?: InputMaybe<Array<GraphEventDeleteNodesConnectInput>>;
  where?: InputMaybe<GraphEventDeleteNodesConnectWhere>;
};

export type PersonHistoryGraphEventDeleteNodesConnectionWhere = {
  AND?: InputMaybe<Array<PersonHistoryGraphEventDeleteNodesConnectionWhere>>;
  NOT?: InputMaybe<PersonHistoryGraphEventDeleteNodesConnectionWhere>;
  OR?: InputMaybe<Array<PersonHistoryGraphEventDeleteNodesConnectionWhere>>;
  node?: InputMaybe<GraphEventDeleteNodesWhere>;
};

export type PersonHistoryGraphEventDeleteNodesCreateFieldInput = {
  node: GraphEventDeleteNodesCreateInput;
};

export type PersonHistoryGraphEventDeleteNodesDeleteFieldInput = {
  delete?: InputMaybe<GraphEventDeleteNodesDeleteInput>;
  where?: InputMaybe<PersonHistoryGraphEventDeleteNodesConnectionWhere>;
};

export type PersonHistoryGraphEventDeleteNodesDisconnectFieldInput = {
  disconnect?: InputMaybe<GraphEventDeleteNodesDisconnectInput>;
  where?: InputMaybe<PersonHistoryGraphEventDeleteNodesConnectionWhere>;
};

export type PersonHistoryGraphEventDeleteNodesFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventDeleteNodesConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventDeleteNodesCreateFieldInput>>;
};

export type PersonHistoryGraphEventDeleteNodesUpdateConnectionInput = {
  node?: InputMaybe<GraphEventDeleteNodesUpdateInput>;
  where?: InputMaybe<PersonHistoryGraphEventDeleteNodesConnectionWhere>;
};

export type PersonHistoryGraphEventDeleteNodesUpdateFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventDeleteNodesConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventDeleteNodesCreateFieldInput>>;
  delete?: InputMaybe<Array<PersonHistoryGraphEventDeleteNodesDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<PersonHistoryGraphEventDeleteNodesDisconnectFieldInput>>;
  update?: InputMaybe<PersonHistoryGraphEventDeleteNodesUpdateConnectionInput>;
};

export type PersonHistoryGraphEventLinkNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventLinkNodeConnectWhere>;
};

export type PersonHistoryGraphEventLinkNodeConnectionWhere = {
  AND?: InputMaybe<Array<PersonHistoryGraphEventLinkNodeConnectionWhere>>;
  NOT?: InputMaybe<PersonHistoryGraphEventLinkNodeConnectionWhere>;
  OR?: InputMaybe<Array<PersonHistoryGraphEventLinkNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventLinkNodeWhere>;
};

export type PersonHistoryGraphEventLinkNodeCreateFieldInput = {
  node: GraphEventLinkNodeCreateInput;
};

export type PersonHistoryGraphEventLinkNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventLinkNodeDeleteInput>;
  where?: InputMaybe<PersonHistoryGraphEventLinkNodeConnectionWhere>;
};

export type PersonHistoryGraphEventLinkNodeDisconnectFieldInput = {
  where?: InputMaybe<PersonHistoryGraphEventLinkNodeConnectionWhere>;
};

export type PersonHistoryGraphEventLinkNodeFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventLinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventLinkNodeCreateFieldInput>>;
};

export type PersonHistoryGraphEventLinkNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventLinkNodeUpdateInput>;
  where?: InputMaybe<PersonHistoryGraphEventLinkNodeConnectionWhere>;
};

export type PersonHistoryGraphEventLinkNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventLinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventLinkNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<PersonHistoryGraphEventLinkNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<PersonHistoryGraphEventLinkNodeDisconnectFieldInput>>;
  update?: InputMaybe<PersonHistoryGraphEventLinkNodeUpdateConnectionInput>;
};

export type PersonHistoryGraphEventMergeNodesConnectFieldInput = {
  where?: InputMaybe<GraphEventMergeNodesConnectWhere>;
};

export type PersonHistoryGraphEventMergeNodesConnectionWhere = {
  AND?: InputMaybe<Array<PersonHistoryGraphEventMergeNodesConnectionWhere>>;
  NOT?: InputMaybe<PersonHistoryGraphEventMergeNodesConnectionWhere>;
  OR?: InputMaybe<Array<PersonHistoryGraphEventMergeNodesConnectionWhere>>;
  node?: InputMaybe<GraphEventMergeNodesWhere>;
};

export type PersonHistoryGraphEventMergeNodesCreateFieldInput = {
  node: GraphEventMergeNodesCreateInput;
};

export type PersonHistoryGraphEventMergeNodesDeleteFieldInput = {
  where?: InputMaybe<PersonHistoryGraphEventMergeNodesConnectionWhere>;
};

export type PersonHistoryGraphEventMergeNodesDisconnectFieldInput = {
  where?: InputMaybe<PersonHistoryGraphEventMergeNodesConnectionWhere>;
};

export type PersonHistoryGraphEventMergeNodesFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventMergeNodesConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventMergeNodesCreateFieldInput>>;
};

export type PersonHistoryGraphEventMergeNodesUpdateConnectionInput = {
  node?: InputMaybe<GraphEventMergeNodesUpdateInput>;
  where?: InputMaybe<PersonHistoryGraphEventMergeNodesConnectionWhere>;
};

export type PersonHistoryGraphEventMergeNodesUpdateFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventMergeNodesConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventMergeNodesCreateFieldInput>>;
  delete?: InputMaybe<Array<PersonHistoryGraphEventMergeNodesDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<PersonHistoryGraphEventMergeNodesDisconnectFieldInput>>;
  update?: InputMaybe<PersonHistoryGraphEventMergeNodesUpdateConnectionInput>;
};

export type PersonHistoryGraphEventRenameNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventRenameNodeConnectWhere>;
};

export type PersonHistoryGraphEventRenameNodeConnectionWhere = {
  AND?: InputMaybe<Array<PersonHistoryGraphEventRenameNodeConnectionWhere>>;
  NOT?: InputMaybe<PersonHistoryGraphEventRenameNodeConnectionWhere>;
  OR?: InputMaybe<Array<PersonHistoryGraphEventRenameNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventRenameNodeWhere>;
};

export type PersonHistoryGraphEventRenameNodeCreateFieldInput = {
  node: GraphEventRenameNodeCreateInput;
};

export type PersonHistoryGraphEventRenameNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventRenameNodeDeleteInput>;
  where?: InputMaybe<PersonHistoryGraphEventRenameNodeConnectionWhere>;
};

export type PersonHistoryGraphEventRenameNodeDisconnectFieldInput = {
  where?: InputMaybe<PersonHistoryGraphEventRenameNodeConnectionWhere>;
};

export type PersonHistoryGraphEventRenameNodeFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventRenameNodeConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventRenameNodeCreateFieldInput>>;
};

export type PersonHistoryGraphEventRenameNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventRenameNodeUpdateInput>;
  where?: InputMaybe<PersonHistoryGraphEventRenameNodeConnectionWhere>;
};

export type PersonHistoryGraphEventRenameNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventRenameNodeConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventRenameNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<PersonHistoryGraphEventRenameNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<PersonHistoryGraphEventRenameNodeDisconnectFieldInput>>;
  update?: InputMaybe<PersonHistoryGraphEventRenameNodeUpdateConnectionInput>;
};

export type PersonHistoryGraphEventSplitNodesConnectFieldInput = {
  where?: InputMaybe<GraphEventSplitNodesConnectWhere>;
};

export type PersonHistoryGraphEventSplitNodesConnectionWhere = {
  AND?: InputMaybe<Array<PersonHistoryGraphEventSplitNodesConnectionWhere>>;
  NOT?: InputMaybe<PersonHistoryGraphEventSplitNodesConnectionWhere>;
  OR?: InputMaybe<Array<PersonHistoryGraphEventSplitNodesConnectionWhere>>;
  node?: InputMaybe<GraphEventSplitNodesWhere>;
};

export type PersonHistoryGraphEventSplitNodesCreateFieldInput = {
  node: GraphEventSplitNodesCreateInput;
};

export type PersonHistoryGraphEventSplitNodesDeleteFieldInput = {
  where?: InputMaybe<PersonHistoryGraphEventSplitNodesConnectionWhere>;
};

export type PersonHistoryGraphEventSplitNodesDisconnectFieldInput = {
  where?: InputMaybe<PersonHistoryGraphEventSplitNodesConnectionWhere>;
};

export type PersonHistoryGraphEventSplitNodesFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventSplitNodesConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventSplitNodesCreateFieldInput>>;
};

export type PersonHistoryGraphEventSplitNodesUpdateConnectionInput = {
  node?: InputMaybe<GraphEventSplitNodesUpdateInput>;
  where?: InputMaybe<PersonHistoryGraphEventSplitNodesConnectionWhere>;
};

export type PersonHistoryGraphEventSplitNodesUpdateFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventSplitNodesConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventSplitNodesCreateFieldInput>>;
  delete?: InputMaybe<Array<PersonHistoryGraphEventSplitNodesDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<PersonHistoryGraphEventSplitNodesDisconnectFieldInput>>;
  update?: InputMaybe<PersonHistoryGraphEventSplitNodesUpdateConnectionInput>;
};

export type PersonHistoryGraphEventUnlinkNodeConnectFieldInput = {
  where?: InputMaybe<GraphEventUnlinkNodeConnectWhere>;
};

export type PersonHistoryGraphEventUnlinkNodeConnectionWhere = {
  AND?: InputMaybe<Array<PersonHistoryGraphEventUnlinkNodeConnectionWhere>>;
  NOT?: InputMaybe<PersonHistoryGraphEventUnlinkNodeConnectionWhere>;
  OR?: InputMaybe<Array<PersonHistoryGraphEventUnlinkNodeConnectionWhere>>;
  node?: InputMaybe<GraphEventUnlinkNodeWhere>;
};

export type PersonHistoryGraphEventUnlinkNodeCreateFieldInput = {
  node: GraphEventUnlinkNodeCreateInput;
};

export type PersonHistoryGraphEventUnlinkNodeDeleteFieldInput = {
  delete?: InputMaybe<GraphEventUnlinkNodeDeleteInput>;
  where?: InputMaybe<PersonHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type PersonHistoryGraphEventUnlinkNodeDisconnectFieldInput = {
  where?: InputMaybe<PersonHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type PersonHistoryGraphEventUnlinkNodeFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventUnlinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventUnlinkNodeCreateFieldInput>>;
};

export type PersonHistoryGraphEventUnlinkNodeUpdateConnectionInput = {
  node?: InputMaybe<GraphEventUnlinkNodeUpdateInput>;
  where?: InputMaybe<PersonHistoryGraphEventUnlinkNodeConnectionWhere>;
};

export type PersonHistoryGraphEventUnlinkNodeUpdateFieldInput = {
  connect?: InputMaybe<Array<PersonHistoryGraphEventUnlinkNodeConnectFieldInput>>;
  create?: InputMaybe<Array<PersonHistoryGraphEventUnlinkNodeCreateFieldInput>>;
  delete?: InputMaybe<Array<PersonHistoryGraphEventUnlinkNodeDeleteFieldInput>>;
  disconnect?: InputMaybe<Array<PersonHistoryGraphEventUnlinkNodeDisconnectFieldInput>>;
  update?: InputMaybe<PersonHistoryGraphEventUnlinkNodeUpdateConnectionInput>;
};

export type PersonHistoryRelationship = {
  __typename?: 'PersonHistoryRelationship';
  cursor: Scalars['String']['output'];
  node: GraphEvent;
};

export type PersonHistoryUpdateInput = {
  GraphEventChangeNodeType?: InputMaybe<Array<PersonHistoryGraphEventChangeNodeTypeUpdateFieldInput>>;
  GraphEventCreateNode?: InputMaybe<Array<PersonHistoryGraphEventCreateNodeUpdateFieldInput>>;
  GraphEventDeleteNodes?: InputMaybe<Array<PersonHistoryGraphEventDeleteNodesUpdateFieldInput>>;
  GraphEventLinkNode?: InputMaybe<Array<PersonHistoryGraphEventLinkNodeUpdateFieldInput>>;
  GraphEventMergeNodes?: InputMaybe<Array<PersonHistoryGraphEventMergeNodesUpdateFieldInput>>;
  GraphEventRenameNode?: InputMaybe<Array<PersonHistoryGraphEventRenameNodeUpdateFieldInput>>;
  GraphEventSplitNodes?: InputMaybe<Array<PersonHistoryGraphEventSplitNodesUpdateFieldInput>>;
  GraphEventUnlinkNode?: InputMaybe<Array<PersonHistoryGraphEventUnlinkNodeUpdateFieldInput>>;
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

export type PersonUpdateInput = {
  deleted?: InputMaybe<BooleanScalarMutations>;
  history?: InputMaybe<PersonHistoryUpdateInput>;
  id?: InputMaybe<IdScalarMutations>;
  name?: InputMaybe<StringScalarMutations>;
  otherNames?: InputMaybe<ListStringMutations>;
  tags?: InputMaybe<ListStringMutations>;
  verified?: InputMaybe<BooleanScalarMutations>;
};

export type PersonWhere = {
  AND?: InputMaybe<Array<PersonWhere>>;
  NOT?: InputMaybe<PersonWhere>;
  OR?: InputMaybe<Array<PersonWhere>>;
  addressesCount?: InputMaybe<IntScalarFilters>;
  companiesCount?: InputMaybe<IntScalarFilters>;
  countriesCount?: InputMaybe<IntScalarFilters>;
  deleted?: InputMaybe<BooleanScalarFilters>;
  history?: InputMaybe<GraphEventRelationshipFilters>;
  historyConnection?: InputMaybe<PersonHistoryConnectionFilters>;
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
  getHistory: Array<GraphEvent>;
  graphEvents: Array<GraphEvent>;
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


export type QueryGetHistoryArgs = {
  id?: InputMaybe<Scalars['ID']['input']>;
  type: DataItemType;
};


export type QueryGraphEventsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<GraphEventWhere>;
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
  size?: InputMaybe<Scalars['Int']['input']>;
  userIds?: InputMaybe<Array<Scalars['String']['input']>>;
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
