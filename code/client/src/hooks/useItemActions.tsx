import { useMutation } from '@apollo/client/react';
import { useCallback } from 'react';

import type { DataItemType } from '../core/graphql';
import {
  changeTypeByTypeId,
  deleteNodes,
  merge,
  renameByTypeId,
  splitByTypeId,
  unlinkNodeByTypeId,
} from '../core/graphql/queries/actions';
import { ItemType } from '~/core/consts';

export const useItemActions = () => {
  // Change the type of a node
  const [changeTypeMutation] = useMutation(changeTypeByTypeId, {});
  const changeItemType = useCallback(
    async (type: DataItemType, id: string, newType: DataItemType) => {
      const response = await changeTypeMutation({ variables: { type, id, newType } });
      return response.data?.result;
    },
    [changeTypeMutation],
  );

  // Rename a node
  const [renameMutation] = useMutation(renameByTypeId, {});
  const renameItem = useCallback(
    async (type: DataItemType, id: string, name: string) => {
      const response = await renameMutation({ variables: { type, id, name } });
      return response.data?.result;
    },
    [renameMutation],
  );

  // Delete nodes
  const [deleteMutation] = useMutation(deleteNodes, {});
  const deleteItems = useCallback(
    async (nodes: Array<{ type: ItemType; id: string }>) => {
      await deleteMutation({ variables: { nodes } });
    },
    [deleteMutation],
  );

  // Unlink a node
  const [unlinkMutation] = useMutation(unlinkNodeByTypeId, {});
  const unlinkItem = useCallback(
    async (type: DataItemType, id: string, messageId: string) => {
      await unlinkMutation({ variables: { type, id, messageId } });
    },
    [unlinkMutation],
  );

  // merge nodes
  const [mergeMutation] = useMutation(merge, {});
  const mergeItems = useCallback(
    async (type: DataItemType, name: string, items: { type: DataItemType; id: string }[]) => {
      const response = await mergeMutation({ variables: { type, name, items } });
      return response.data?.result;
    },
    [mergeMutation],
  );

  // split node
  const [splitMutation] = useMutation(splitByTypeId, {});
  const splitItem = useCallback(
    async (type: DataItemType, id: string, names: string[]) => {
      const response = await splitMutation({ variables: { type, id, values: names } });
      return response.data?.result;
    },
    [splitMutation],
  );

  return {
    changeItemType,
    renameItem,
    deleteItems,
    mergeItems,
    splitItem,
    unlinkItem,
  };
};
