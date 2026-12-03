import { useLazyQuery, useMutation } from '@apollo/client/react';
import { InfiniteScroll } from '@ouestware/infinite-scroll';
import { LoaderFill, Spinner } from '@ouestware/loaders';
import { FC, useCallback, useState } from 'react';

import { Collapsable } from '../Collapsable';
import { SelectRole } from '../auth/SelectRole';
import { Error as ErrorMessage } from '../error';
import { UserAddForm } from '../user/UserAddForm';
import { UserCard } from '../user/UserCard';
import { DatatsetRole } from '~/core/graphql';
import { getUsersList, userChangeDatasetRole } from '~/core/graphql/queries/users';

export const UserList: FC<{ datasetSlug: string }> = ({ datasetSlug }) => {
  const [loadUserApi, { loading, error }] = useLazyQuery(getUsersList);
  const [update] = useMutation(userChangeDatasetRole);
  const [refreshList, setRefreshList] = useState(0);

  /**
   * Function to update the role of a user on the dataset
   */
  const updatUsereDatasetRole = useCallback(
    async (userId: string, role: DatatsetRole | null) => {
      if (!datasetSlug) throw new Error("Can't update user dataset role, without a dataset");
      await update({ context: { api: 'core' }, variables: { userId, datasetSlug, role } });
      setRefreshList((p) => p + 1);
    },
    [datasetSlug, update],
  );

  /**
   * Loading the users from the API
   */
  const loadUsers = useCallback(
    async (offset: number) => {
      const resp = await loadUserApi({
        context: { api: 'core' },
        variables: { search: '', inDataset: datasetSlug, offset },
      });
      return { data: resp.data?.result || [], total: -1 };
    },
    [loadUserApi, datasetSlug],
  );

  return (
    <div>
      {error && <ErrorMessage error={error} />}
      {loading && <LoaderFill />}

      <Collapsable title="Add user">
        <UserAddForm
          datasetSlug={datasetSlug}
          onSubmit={async (userId, role) => {
            await updatUsereDatasetRole(userId, role);
          }}
        />
      </Collapsable>

      <Collapsable title="Members" defaultOpen>
        <InfiniteScroll
          key={refreshList}
          list={({ children }) => <ul className="list-unstyled d-flex flex-column gap-1">{children}</ul>}
          bottom={() => (
            <li className="text-center pt-3">
              <Spinner />
            </li>
          )}
          loadData={loadUsers}
          getDataId={(user) => user.email}
          element={({ data: user }) => (
            <li className="d-flex">
              <UserCard className="col-8" user={user} />

              <SelectRole
                className="col-4"
                value={(user.datasets as Record<string, DatatsetRole>)[datasetSlug]}
                onChange={(role) => updatUsereDatasetRole(user.id, role || null)}
              />
            </li>
          )}
        />
      </Collapsable>
    </div>
  );
};
