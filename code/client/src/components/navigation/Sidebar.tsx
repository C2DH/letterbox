import cx from 'classnames';
import { FC } from 'react';
import { Link } from 'react-router-dom';

import { ITEM_TYPES, ITEM_TYPE_LABELS_PLURAL, ItemType } from '../../core/consts';
import { EditionPanel } from '../edition/EditionPanel';
import { IndexationManagement } from '../edition/IndexationManagement';
import { ItemIcon } from '../items/ItemIcon';
import { UserMenu } from '../user/UserMenu';
import { useAuthz } from '~/core/auth';

export const Sidebar: FC<{ activeItemType?: ItemType }> = ({ activeItemType }) => {
  const checks = useAuthz('lux');

  return (
    <aside className="bg-transparent border-end d-flex flex-column">
      {/* Links to explore pages: */}
      <section className="border-bottom py-5 px-4 flex-shrink-0">
        <h3 className="text-muted fw-light text-dark">Explore by counting</h3>
        {ITEM_TYPES.map((itemType) => (
          <Link
            key={itemType}
            to={`/explore/${itemType}`}
            className={cx(
              'with-icon d-block link-dark link-underline-opacity-0 py-3 fs-3',
              itemType === activeItemType ? 'fw-medium' : 'fw-light',
            )}
          >
            <ItemIcon type={itemType} /> {ITEM_TYPE_LABELS_PLURAL[itemType]}
          </Link>
        ))}
      </section>

      {/* Filler: */}
      <section className="flex-grow-1 flex-shrink-1" />

      {/* Edit controls: */}
      {checks.canWrite && (
        <>
          <section className="flex-shrink-1 overflow-y-auto py-4 h-100 border-bottom">
            <EditionPanel />
          </section>

          <section className="flex-shrink-0 p-4 position-relative border-bottom">
            <IndexationManagement />
          </section>
        </>
      )}

      {/* User controls: */}
      <section className="user-panel flex-shrink-0 px-4 py-3">
        <UserMenu />
      </section>
    </aside>
  );
};
