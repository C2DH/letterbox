import { Loader } from '@ouestware/loaders';
import { Modal, useModal } from '@ouestware/modals';
import { useNotifications } from '@ouestware/notifications';
import { Tooltip } from '@ouestware/tooltip';
import { FC, useMemo } from 'react';
import { RiDoorOpenFill, RiLockPasswordFill, RiUserFill } from 'react-icons/ri';

import { ChangePasswordForm } from './form/ChangePasswordForm';
import { signOut, useSession } from '~/core/auth';

export const UserMenu: FC = () => {
  const { notify } = useNotifications();
  const { openModal, closeModal } = useModal();
  const { data, isPending } = useSession();

  const userLogo = useMemo(() => {
    if (isPending) return <Loader />;
    if (data && data.user) {
      if (data.user.image) return <img src={data.user.image} className="avatar" alt="Avatar" />;
      return <RiUserFill />;
    }
    return null;
  }, [isPending, data]);

  return (
    <>
      {data?.user && (
        <Tooltip className="tooltip user-menu" attachment={['bottom', 'right']} targetAttachment={['top', 'right']}>
          <button className="btn" title={data.user.name}>
            {userLogo}
          </button>
          <ul className="user-menu">
            <li>
              <button
                className="btn btn-primary me-2"
                onClick={() => {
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
                  await signOut();
                  notify({ type: 'success', text: 'Successfully logged out' });
                }}
                type="button"
              >
                <RiDoorOpenFill className="me-2" /> Sign-out
              </button>
            </li>
          </ul>
        </Tooltip>
      )}
    </>
  );
};
