import { FC } from 'react';
import Select, { Props } from 'react-select';

import config from '~/config';
import { DatatsetRole } from '~/core/graphql';
import { REACT_SELECT_BASE_PROPS } from '~/utils/react-select';

const NO_ACCESS = { label: 'no access', value: '-' };
const ROLE_OPTIONS = [...config.datasetRoles.map((r) => ({ label: r, value: r })), NO_ACCESS];

export const SelectRole: FC<{
  className?: string;
  value?: DatatsetRole;
  onChange: (role: DatatsetRole | null) => void | Promise<void>;
}> = ({ className, value, onChange }) => {
  return (
    <Select<{ label: string; value: string }>
      {...(REACT_SELECT_BASE_PROPS as Props<{ label: string; value: string }>)}
      isMulti={false}
      className={className}
      value={ROLE_OPTIONS.find((o) => o.value === value) || NO_ACCESS}
      options={ROLE_OPTIONS}
      menuPortalTarget={document.body}
      onChange={(v) => onChange(!v?.value || v.value === NO_ACCESS.value ? null : (v?.value as DatatsetRole))}
    />
  );
};
