import { Loader } from '@ouestware/loaders';
import { Modal, useModal } from '@ouestware/modals';
import { useNotifications } from '@ouestware/notifications';
import { Tooltip } from '@ouestware/tooltip';
import { FC, useMemo } from 'react';
import { RiDoorOpenFill, RiLockPasswordFill, RiLoginBoxLine, RiUserLine } from 'react-icons/ri';

import { ChangePasswordForm } from './form/ChangePasswordForm';
import SignInForm from './form/SignInForm';
import { signOut, useSession } from '~/core/auth';

// Styled like the sidebar navigation links:
const LINK_CLASSNAME = 'btn btn-link link-dark text-decoration-none fw-light fs-3 p-0 with-icon';

export const UserMenu: FC = () => {
  const { notify } = useNotifications();
  const { openModal, closeModal } = useModal();
  const { data, isPending } = useSession();

  const userLogo = useMemo(() => {
    if (isPending) return <Loader />;
    if (data && data.user) {
      if (data.user.image) return <img src={data.user.image} className="avatar" alt="Avatar" />;
      return <RiUserLine />;
    }
    return null;
  }, [isPending, data]);

  if (data === null)
    return (
      <button
        type="button"
        className={LINK_CLASSNAME}
        onClick={() => {
          openModal(
            <Modal title="Login">
              <SignInForm onSuccess={closeModal} />
            </Modal>,
          );
        }}
      >
        <RiLoginBoxLine /> Login
      </button>
    );

  if (!data?.user) return null;

  return (
    <Tooltip className="tooltip user-menu" attachment={['top', 'left']} targetAttachment={['bottom', 'left']}>
      <button type="button" className={LINK_CLASSNAME} title={data.user.name}>
        {userLogo} {data.user.name}
      </button>
      {({ closeTooltip }: { closeTooltip: () => void }) => (
        // The tooltip is rendered through a React portal, so clicks bubble up to the Tooltip's own onClick
        // (which toggles it back open). Stopping propagation here prevents that:
        <ul className="user-menu" onClick={(e) => e.stopPropagation()}>
          <li>
            <button
              className="btn btn-primary me-2"
              onClick={() => {
                closeTooltip();
                openModal(
                  <Modal title="Change password">
                    <ChangePasswordForm onSuccess={closeModal} />
                  </Modal>,
                );
              }}
            >
              <RiLockPasswordFill className="me-2" /> Change password
            </button>
          </li>
          <li>
            <button
              className="btn btn-link"
              onClick={async () => {
                closeTooltip();
                await signOut();
                notify({ type: 'success', text: 'Successfully logged out' });
              }}
              type="button"
            >
              <RiDoorOpenFill className="me-2" /> Sign-out
            </button>
          </li>
        </ul>
      )}
    </Tooltip>
  );
};
