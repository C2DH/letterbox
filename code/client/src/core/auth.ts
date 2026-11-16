import { createAuthClient } from 'better-auth/react';

export const { useSession, signUp, signIn, signOut, changePassword, requestPasswordReset, resetPassword } =
  createAuthClient({
    baseURL: window.location.origin, // the base url of your auth server
  });

export function useUser() {
  const { data: session } = useSession();

  if (session && session.user) {
    return {
      user: session.user,
      isAdmin: 'role' in session.user ? session.user.role === 'admin' : false,
    };
  }

  return {
    user: null,
    isAdmin: false,
  };
}
