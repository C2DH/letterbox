import { type FC } from 'react';
import { FaUser } from 'react-icons/fa';

import { UserFragmentFragment } from '~/core/graphql';

export const UserCard: FC<{ user: UserFragmentFragment; className?: string }> = ({ user, className }) => {
  return (
    <div className={`user-card d-flex align-items-center ${className || ''}`}>
      <span className="user-avatar bg-light rounded">
        {user.image ? (
          <img className="avatar" src={user.image} alt={user.name} />
        ) : (
          <span className="text-body">
            <FaUser className="p-1" size={'1.5em'} title={user.name} />
          </span>
        )}
      </span>
      <span className="lh-sm ms-2 d-flex flex-column">
        <h6 className="m-0 fs-6 lh-1 text-start">{user.name}</h6>
        <span className="text-muted fst-italic" style={{ fontSize: '0.75em', lineHeight: '0.75em' }}>
          {user.email}
        </span>
      </span>
    </div>
  );
};
