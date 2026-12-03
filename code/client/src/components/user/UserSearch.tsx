import { useLazyQuery } from '@apollo/client/react';
import { CSSProperties, FC, useCallback } from 'react';
import { OptionProps, Props, SingleValueProps } from 'react-select';
import Select from 'react-select/async';

import { UserCard } from './UserCard';
import { User } from '~/core/graphql';
import { getUsersList } from '~/core/graphql/queries/users';
import { REACT_SELECT_BASE_PROPS } from '~/utils/react-select';

const UserOption: FC<OptionProps<User, false>> = (props) => {
  const { getStyles, innerProps } = props;
  return (
    <div {...innerProps} style={getStyles('option', props) as CSSProperties}>
      <UserCard user={props.data} />
    </div>
  );
};
const UserSingleValue: FC<SingleValueProps<User, false>> = (props) => {
  const { getStyles, innerProps } = props;
  return (
    <div {...innerProps} style={{ ...(getStyles('singleValue', props) as CSSProperties), cursor: 'pointer' }}>
      <UserCard user={props.data} />
    </div>
  );
};

export const UserSearch: FC<{ className?: string; notInDataset?: string; onChange: (user: User | null) => void }> = ({
  className,
  notInDataset,
  onChange,
}) => {
  const [search] = useLazyQuery(getUsersList);

  const autocomplete = useCallback(
    async (input: string) => {
      const resp = await search({
        context: { api: 'core' },
        variables: { search: input, notInDataset },
      });
      return resp.data?.result || [];
    },
    [search, notInDataset],
  );

  return (
    <Select<User>
      {...(REACT_SELECT_BASE_PROPS as Props<User>)}
      className={className}
      isMulti={false}
      placeholder="Search for exiting users..."
      loadOptions={autocomplete}
      menuPortalTarget={document.body}
      onChange={onChange}
      components={{
        Option: UserOption,
        SingleValue: UserSingleValue,
      }}
    />
  );
};
