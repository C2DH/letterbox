import { Facet } from '@ouestware/facets';
import { ValueWithCount } from '@ouestware/facets-client';
import { keyBy, without } from 'lodash';
import type { IconType } from 'react-icons';
import { RiArticleLine, RiBuildingLine, RiFlagLine, RiHistoryFill, RiMapPin2Line, RiUser2Line } from 'react-icons/ri';

import { DataItemType } from './graphql';

export const APP_LANGUAGE = 'en-US';

export const ITEM_TYPES = ['company', 'address', 'person', 'country', 'message'] as const;
export const ITEM_TYPES_SET = new Set<string>(ITEM_TYPES);
export type ItemType = (typeof ITEM_TYPES)[number];

export const FILTERABLE_ITEM_TYPES = without(ITEM_TYPES, 'message');
export const FILTERABLE_ITEM_TYPES_SET = new Set(FILTERABLE_ITEM_TYPES);

export const CompanyIcon = RiBuildingLine;
export const AddressIcon = RiMapPin2Line;
export const CountryIcon = RiFlagLine;
export const PersonIcon = RiUser2Line;
export const MessageIcon = RiArticleLine;
export const HistoryIcon = RiHistoryFill;

export const ITEM_TYPE_ICONS: Record<ItemType, IconType> = {
  company: CompanyIcon,
  address: AddressIcon,
  country: CountryIcon,
  person: PersonIcon,
  message: MessageIcon,
};

export const ITEM_TYPE_LABELS: Record<ItemType, string> = {
  company: 'Company',
  address: 'Address',
  country: 'Country',
  person: 'Person',
  message: 'Message',
};

export const LABEL_ITEM_TYPE: Record<string, ItemType> = {
  Company: 'company',
  Address: 'address',
  Country: 'country',
  Person: 'person',
  Message: 'message',
};

export const ITEM_TYPES_AFFINITIES: Record<ItemType, Set<ItemType>> = {
  company: new Set(['address', 'person']),
  address: new Set(['person', 'company']),
  country: new Set(['address', 'person', 'company', 'country']),
  person: new Set(['person', 'company']),
  message: new Set(['address', 'person', 'company', 'country']),
};

export const ITEM_TYPE_TO_FIELD = {
  company: 'companies',
  address: 'addresses',
  country: 'countries',
  person: 'people',
  message: 'messages',
  tags: 'tags',
} as const;

export const ITEM_TYPE_TO_COUNT_FIELD = {
  company: 'companiesCount',
  address: 'addressesCount',
  country: 'countriesCount',
  person: 'peopleCount',
  message: 'messagesCount',
} as const;

export const ITEM_TYPE_TO_DATA_TYPE: Record<ItemType, DataItemType> = {
  company: DataItemType.Company,
  address: DataItemType.Address,
  country: DataItemType.Country,
  person: DataItemType.Person,
  message: DataItemType.Message,
} as const;

export const ITEM_TYPE_LABELS_PLURAL: Record<ItemType, string> = {
  company: 'Companies',
  address: 'Addresses',
  country: 'Countries',
  person: 'People',
  message: 'Messages',
};

export const VERIFIED_FACET = {
  id: 'verified',
  type: 'boolean',
  label: 'Verified',
};
export const DATE_FACET = {
  id: 'date',
  type: 'date',
  label: 'Dates',
};
export const TAGS_FACET = {
  id: 'tags',
  type: 'keywords',
  label: 'Tags',
  autocomplete: true,
  histogram: false,
  isMulti: true,
};

export const FACETS = FILTERABLE_ITEM_TYPES.map(
  (itemType) =>
    ({
      id: itemType,
      type: 'keywords',
      label: ITEM_TYPE_LABELS_PLURAL[itemType],
      isMulti: true,
      histogram: true,
      autocomplete: true,
    }) as Facet,
).concat([DATE_FACET as Facet, VERIFIED_FACET as Facet, TAGS_FACET as Facet]);

export const FACETS_DICT = keyBy(FACETS, 'id');

export type ItemValue = ValueWithCount & { link?: string; label?: string };

export const DEFAULT_TOOLTIP_CLASSNAME = 'tooltip show opacity-100 text-primary';
