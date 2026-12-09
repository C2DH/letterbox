import { useLazyQuery } from '@apollo/client/react';
import { useAsyncMemo } from '@ouestware/hooks';
import { Loader } from '@ouestware/loaders';
import { sortBy } from 'lodash';
import type { FC } from 'react';
import React from 'react';
import { FaUser } from 'react-icons/fa';

import type { NodeItem, User } from '../../core/graphql';
import { EditionIcons } from '../edition/EditionIcons';
import { ItemLink } from './ItemLink';
import { ITEM_TYPE_LABELS } from '~/core/consts';
import { getUsersList } from '~/core/graphql/queries/users';
import { displayDate } from '~/utils/date';

const LogEntry: FC<{ entry: NodeItem['history'][0]; usersById?: Record<string, User> }> = ({ entry, usersById }) => {
  const user = usersById?.[entry.userId];

  const dateWithUser = (
    <span>
      {displayDate(entry.date)} by{' '}
      {user?.image ? (
        <img className="avatar avatar-sm" src={user.image} alt={user.name} />
      ) : (
        <span className="text-body">
          <FaUser className="p-1" size={'1.5em'} title={user?.name || entry.userId} />
        </span>
      )}{' '}
      {user?.name} :{' '}
    </span>
  );
  switch (entry.__typename) {
    case 'GraphEventChangeNodeType':
      return (
        <span>
          {dateWithUser}
          Changed type from{' '}
          <i>
            {ITEM_TYPE_LABELS[entry.prevNodeType]} (<ItemLink item={entry.prevNode!} />)
          </i>{' '}
          to{' '}
          <i>
            {ITEM_TYPE_LABELS[entry.nextNodeType]} (<ItemLink item={entry.nextNode!} />)
          </i>
        </span>
      );
    case 'GraphEventCreateNode':
      return (
        <span>
          {dateWithUser}
          Created
        </span>
      );
    case 'GraphEventDeleteNode':
      return (
        <span>
          {dateWithUser}
          <EditionIcons.delete /> Deleted
        </span>
      );
    case 'GraphEventLinkNode':
      return (
        <span>
          {dateWithUser}
          Linked to <ItemLink item={entry.message!} />
        </span>
      );
    case 'GraphEventSplitNodes':
      return (
        <span>
          {dateWithUser}
          <EditionIcons.split />
          Splitted <ItemLink item={entry.sourceNode!} /> into{' '}
          {entry.targetNodes.map((entry, index) => (
            <React.Fragment key={entry.id}>
              {index > 0 && ', '}
              <ItemLink item={entry} />
            </React.Fragment>
          ))}{' '}
        </span>
      );
    case 'GraphEventUnlinkNode':
      return (
        <span>
          {dateWithUser}
          <EditionIcons.unlink /> Unlinked from <ItemLink item={entry.message!} />
        </span>
      );
    case 'GraphEventRenameNode':
      return (
        <span>
          {dateWithUser}
          <EditionIcons.rename /> Renamed from <i>"{entry.prevValue}"</i> to <i>"{entry.nextValue}"</i>
        </span>
      );
    case 'GraphEventMergeNodes':
      return (
        <span>
          {dateWithUser}
          <EditionIcons.merge /> Merged{' '}
          {entry.sourceNodes.map((entry, index) => (
            <React.Fragment key={entry.id}>
              {index > 0 && ', '}
              <ItemLink item={entry} />
            </React.Fragment>
          ))}{' '}
          into <ItemLink item={entry.targetNode!} />
        </span>
      );
  }
};

export const ItemHistory: FC<{ item: Pick<NodeItem, 'history'> }> = ({ item }) => {
  const [getUsers] = useLazyQuery(getUsersList);

  const usersById = useAsyncMemo(async () => {
    const userIds = new Set<string>();
    item.history.forEach((e) => userIds.add(e.userId));

    const response = await getUsers({
      context: { api: 'core' },
      variables: { userIds: Array.from(userIds) },
    });
    return response.data?.result.reduce((acc, curr) => ({ ...acc, [curr.id]: curr }), {} as Record<string, User>);
  }, [item.history, getUsers]);

  if (!item.history) return null;

  return (
    <>
      {usersById.type === 'loading' && <Loader />}
      {usersById.type === 'ready' && (
        <ul className="list-unstyled">
          {sortBy(item.history, (e) => e.date)
            .reverse()
            .map((entry) => (
              <li key={entry.id}>
                <LogEntry entry={entry} usersById={usersById.data} />
              </li>
            ))}
        </ul>
      )}
    </>
  );
};
