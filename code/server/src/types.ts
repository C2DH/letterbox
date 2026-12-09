import config from './config';

export type MessageCsvRecord = Record<(typeof config.import.headers)[number], string>;

// This interface MUST be compatible with the "Message" defined in code/server/src/graphql/schema.ts
export type DataMessage<T = string> = {
  id: string;
  year: number;
  filename: string;
  pageNumber: number;
  message: string;
  tags: string[];
  verified: boolean;

  raw_company: T;
  raw_company_spare?: string;
  raw_address?: T;
  raw_address_spare?: string;
  raw_people: T[];
  raw_people_abbr: string[];
  raw_countries: T[];
  raw_message: string;
};

export type ItemType = 'message' | 'company' | 'person' | 'address' | 'country';
export const itemTypes: ItemType[] = ['message', 'company', 'person', 'address', 'country'];

export type ImportReport = { count: number; errors: string[] };
export type NodeItemDefinition = { type: ItemType; id: string };

/**
 * List of the ES indices.
 */
export const EsIndices: Record<ItemType, string> = {
  message: `${config.elastic.index_prefix}messages`,
  company: `${config.elastic.index_prefix}companies`,
  person: `${config.elastic.index_prefix}people`,
  address: `${config.elastic.index_prefix}addresses`,
  country: `${config.elastic.index_prefix}countries`,
};

/**
 * Labels of Neo4j nodes.
 */
export const Neo4jLabels: Record<ItemType, string> = {
  message: `Message`,
  company: `Company`,
  person: `Person`,
  address: `Address`,
  country: `Country`,
};

export const Neo4jLabelsPendingModificationsLabels = {
  ToReIndexFlag: 'ToReIndexFlag',
  IndexingPendingModification: 'IndexingPendingModification',
};

export const ROLES = ['admin', 'writer', 'reader'] as const;
export type Role = (typeof ROLES)[number];

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
// AUTH
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
export interface UserDto {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image?: string | null;
  role: 'admin' | 'user';
  createdAt: Date;
  updatedAt: Date;
  datasets: Record<string, Role>;
}

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
// GRAPH HISTORY
// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

type GraphEventCommon = {
  id: string;
  date: Date;
  userId: string;
};

type GraphEventCreateNode = GraphEventCommon & {
  type: 'createNode';
  nodeId: string;
  nodeType: ItemType;
  messageId: string;
};

type GraphEventLinkNode = GraphEventCommon & {
  type: 'linkNode';
  messageId: string;
  nodeId: string;
  nodeType: ItemType;
};

type GraphEventRenameNode = GraphEventCommon & {
  type: 'renameNode';
  nodeId: string;
  nodeType: ItemType;
  prevValue: string;
  nextValue: string;
};

type GraphEventChangeNodeType = GraphEventCommon & {
  type: 'changeNodeType';
  nodeId: string;
  prevNodeType: ItemType;
  nextNodeType: ItemType;
  nextNodeId: string;
};

type GraphEventUnlinkNode = GraphEventCommon & {
  type: 'unlinkNode';
  nodeId: string;
  nodeType: ItemType;
  messageId: string;
};

type GraphEventDeleteNode = GraphEventCommon & {
  type: 'deleteNode';
  nodeId: string;
  nodeType: ItemType;
};

type GraphEventMergeNodes = GraphEventCommon & {
  type: 'mergeNodes';
  sourceNodes: NodeItemDefinition[];
  targetNodeId: string;
  targetNodeType: ItemType;
};

type GraphEventSplitNodes = GraphEventCommon & {
  type: 'splitNodes';
  sourceNodeId: string;
  sourceNodeType: ItemType;
  targetNodes: NodeItemDefinition[];
};

export type GraphEvent =
  | GraphEventCreateNode
  | GraphEventLinkNode
  | GraphEventRenameNode
  | GraphEventChangeNodeType
  | GraphEventUnlinkNode
  | GraphEventDeleteNode
  | GraphEventMergeNodes
  | GraphEventSplitNodes;
