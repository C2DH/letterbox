import { LoaderFill } from '@ouestware/loaders';
import { FC, useState } from 'react';

import { SelectRole } from '../auth/SelectRole';
import { ErrorInline } from '../error';
import { UserSearch } from './UserSearch';
import { DatatsetRole } from '~/core/graphql';
import { AsyncStatus } from '~/types';
import { getErrorData } from '~/utils/error';

export const UserAddForm: FC<{
  className?: string;
  datasetSlug: string;
  onSubmit: (userId: string, role: DatatsetRole) => Promise<void>;
}> = ({ className, datasetSlug, onSubmit }) => {
  const [role, setRole] = useState<DatatsetRole>('reader');
  const [userId, setUserId] = useState<string | null>(null);
  const [status, setStatus] = useState<AsyncStatus>({ type: 'idle' });

  return (
    <form
      className={className}
      onSubmit={async (e) => {
        e.preventDefault();
        if (!userId) return;
        try {
          setStatus({ type: 'loading' });
          onSubmit(userId, role);
          setStatus({ type: 'success' });
        } catch (e) {
          setStatus({ type: 'error', message: getErrorData(e).message });
        }
      }}
    >
      {status.type === 'error' && <ErrorInline message={status.message} />}
      {status.type === 'loading' && <LoaderFill />}
      <div className="d-flex">
        <div className="col-8 d-flex flex-column pe-1">
          <label htmlFor="user" className="form-label">
            User
          </label>
          <UserSearch notInDataset={datasetSlug} onChange={(u) => setUserId(u?.id || null)} />
        </div>

        <div className="col-4 d-flex flex-column">
          <label htmlFor="role" className="form-label">
            Role
          </label>
          <SelectRole value={role} onChange={(role) => setRole(role || 'reader')} />
        </div>
      </div>
      <div className="col-12 d-flex justify-content-end mt-1">
        <button className="btn btn-primary" type="submit" disabled={!userId} title="Add user to dataset">
          Add
        </button>
      </div>
    </form>
  );
};
