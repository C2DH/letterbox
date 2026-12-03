import { Modal, useModal } from '@ouestware/modals';
import { Tooltip } from '@ouestware/tooltip';
import { FC } from 'react';
import { RiDoorOpenFill, RiLockPasswordFill, RiLoginBoxLine, RiUserSettingsFill } from 'react-icons/ri';
import { useNavigate } from 'react-router-dom';

import { ChangePasswordForm } from '../auth/ChangePasswordForm';
import SignInForm from '../auth/SignInForm';
import { UserList } from '../dataset/DatasetMembers';
import { UserCard } from './UserCard';
import { signOut, useAuth, useAuthz } from '~/core/auth';

// Styled like the sidebar navigation links:
const LINK_CLASSNAME = 'btn btn-link link-dark text-decoration-none fw-light fs-3 p-0 with-icon';

export const UserMenu: FC = () => {
  const { openModal, closeModal } = useModal();
  const user = useAuth();
  const checks = useAuthz('lux');
  const navigate = useNavigate();

  if (!user)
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

  return (
    <Tooltip className="tooltip user-menu" attachment={['top', 'left']} targetAttachment={['bottom', 'left']}>
      <button type="button" className={LINK_CLASSNAME} title={user.name}>
        <UserCard user={user} />
      </button>
      {({ closeTooltip }: { closeTooltip: () => void }) => (
        // The tooltip is rendered through a React portal, so clicks bubble up to the Tooltip's own onClick
        // (which toggles it back open). Stopping propagation here prevents that:
        <ul className="user-menu" onClick={(e) => e.stopPropagation()}>
          {checks.canAdmin && (
            <>
              <li>
                <button
                  className="btn me-2"
                  onClick={() => {
                    closeTooltip();
                    openModal(
                      <Modal title="Manage users">
                        <UserList datasetSlug="lux" />
                      </Modal>,
                    );
                  }}
                >
                  <RiUserSettingsFill className="me-2" /> Manage users
                </button>
              </li>
              <li>
                <hr className="divider" />
              </li>
            </>
          )}
          <li>
            <button
              className="btn me-2"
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
                navigate('/', { replace: true });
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
