import { UserFragmentFragment } from './generated/graphql';

export * from './client';
export * from './generated';
export * from './generated/graphql';
export {
  type NodeItem,
  type Address,
  type Company,
  type Country,
  type Message,
  type Person,
  DataItemType,
  FilterTypes,
  KeywordsOperator,
} from './generated/types';
export * from './queries/addresses';
export * from './queries/companies';
export * from './queries/countries';
export * from './queries/indexationManagement';
export * from './queries/messages';
export * from './queries/people';

export type User = UserFragmentFragment;
