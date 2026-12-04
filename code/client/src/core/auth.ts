import { useLazyQuery } from '@apollo/client/react';
import { adminClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';
import { useEffect, useMemo, useState } from 'react';

import { whoami } from './graphql/queries/users';
import { DatatsetRole, User } from '~/core/graphql';

export const {
  useSession,
  signUp,
  signIn,
  signOut,
  changePassword,
  requestPasswordReset,
  resetPassword,
  sendVerificationEmail,
} = createAuthClient({
  baseURL: window.location.origin, // the base url of your auth server
  plugins: [adminClient()],
});

export function useAuth() {
  const { data } = useSession();
  const [user, setUser] = useState<User | null>(null);
  const [checkWhoAmI] = useLazyQuery(whoami);

  useEffect(() => {
    checkWhoAmI({ context: { api: 'core' } }).then((resp) => {
      if (resp.error) console.error(resp.error);
      setUser(resp?.data?.result || null);
    });
  }, [data?.user, checkWhoAmI]);

  return user;
}

export function useAuthz(datasetSlug: string = 'lux') {
  const user = useAuth();
  const userDatasetRole = useMemo(() => {
    if (user && user.datasets && (user.datasets as Record<string, DatatsetRole>)[datasetSlug]) {
      return (user.datasets as Record<string, DatatsetRole>)[datasetSlug] as DatatsetRole;
    }
    return null;
  }, [datasetSlug, user]);

  const canRead = useMemo(() => {
    return userDatasetRole !== undefined;
  }, [userDatasetRole]);

  const canWrite = useMemo(() => {
    return userDatasetRole && userDatasetRole !== 'reader';
  }, [userDatasetRole]);

  const canAdmin = useMemo(() => {
    return userDatasetRole && userDatasetRole === 'admin';
  }, [userDatasetRole]);

  return { canRead, canWrite, canAdmin };
}
