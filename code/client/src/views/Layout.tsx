import { Modal, useModal } from '@ouestware/modals';
import { FC, PropsWithChildren } from 'react';

import { UserMenu } from '~/components/auth/UserMenu';
import SignInForm from '~/components/auth/form/SignInForm';
import SignUpForm from '~/components/auth/form/SignUpForm';
import { useSession } from '~/core/auth';

export const Layout: FC<PropsWithChildren> = ({ children }) => {
  const { data: session } = useSession();
  const { openModal, closeModal } = useModal();
  return (
    <>
      <header id="header" className="px-4">
        {session && <UserMenu />}
        {session === null && (
          <>
            <button
              className="btn btn-outline-primary me-2"
              onClick={() => {
                openModal(
                  <Modal title="Login">
                    <SignInForm onSuccess={closeModal} />
                  </Modal>,
                );
              }}
            >
              Login
            </button>
            <button
              className="btn btn-primary"
              onClick={() => {
                openModal(
                  <Modal title="Sign-up">
                    <SignUpForm onSuccess={closeModal} />
                  </Modal>,
                );
              }}
            >
              Sign-up
            </button>
          </>
        )}
      </header>
      <div id="main">{children}</div>
    </>
  );
};
