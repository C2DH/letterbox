import { Spinner } from '@ouestware/loaders';
import { FC, useState } from 'react';

import * as authClient from '../../core/auth';
import { AsyncStatus } from '~/types';

export const ReSendVerificationEmail: FC<{ email?: string }> = ({ email }) => {
  const [status, setStatus] = useState<AsyncStatus>({ type: 'idle' });

  if (!email) return null;
  return (
    <>
      {status.type === 'success' ? (
        <span>Mail has been sent</span>
      ) : (
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={async () => {
            try {
              setStatus({ type: 'loading' });
              await authClient.sendVerificationEmail({ email });
              setStatus({ type: 'success' });
            } catch (e) {
              setStatus({ type: 'error' });
              console.error(e);
            }
          }}
        >
          Resent confirmation email {status.type === 'loading' && <Spinner className="spinner-border-sm" />}
        </button>
      )}
    </>
  );
};
