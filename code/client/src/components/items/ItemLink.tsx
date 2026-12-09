import { FC } from 'react';
import { Link } from 'react-router-dom';

import { ItemIcon } from './ItemIcon';
import { LABEL_ITEM_TYPE } from '~/core/consts';
import { NodeItem } from '~/core/graphql';
import { getItemLink, getItemName } from '~/utils/data';

export const ItemLink: FC<{ item: NodeItem }> = ({ item }) => (
  <Link to={getItemLink(item)}>
    <ItemIcon type={LABEL_ITEM_TYPE[item.__typename!]} />
    {getItemName(item)}
  </Link>
);
