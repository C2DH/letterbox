import { KeywordsFacet, KeywordsFilter } from '@ouestware/facets';
import { AutocompleteData, InputKeywordsProps, useFacetsContext, useInputKeywords } from '@ouestware/facets-client';
import { FC, useMemo } from 'react';
import { RiPriceTagLine } from 'react-icons/ri';
import AsyncSelect from 'react-select/async';

import { ItemValue, TAGS_FACET } from '../../core/consts';
import { getKeywordsFilter } from '../../utils/filters';
import { REACT_SELECT_BASE_PROPS } from '../../utils/react-select';
import { OperatorToggle } from './OperatorToggle';

export const TagsFacet: FC = () => {
  const { state, autocomplete, setFilter } = useFacetsContext();
  const tagsFilter = state.filters?.[TAGS_FACET.id] as KeywordsFilter | undefined;
  const fnAutocomplete = useMemo(() => {
    return autocomplete
      ? (inputValue: string) =>
          autocomplete(TAGS_FACET as KeywordsFacet, state, inputValue) as Promise<AutocompleteData<ItemValue>>
      : undefined;
  }, [autocomplete, state]);
  const inputKeywordsProps = useMemo<InputKeywordsProps<ItemValue>>(
    () => ({
      isMulti: true,
      values: tagsFilter?.values,
      onChange: (values) => setFilter(TAGS_FACET.id, getKeywordsFilter(values || [], tagsFilter?.operator)),
      autocomplete: fnAutocomplete,
      valueToOption: ({ value, label }) => ({
        label: label || value,
        value,
      }),
    }),
    [fnAutocomplete, setFilter, tagsFilter],
  );
  const { selectProps } = useInputKeywords<ItemValue>(inputKeywordsProps);

  return (
    <>
      <h2 className="fs-3 with-icon fw-semibold">
        <RiPriceTagLine /> Tags
      </h2>
      <div className="d-flex flex-row align-items-stretch gap-2">
        <div className="flex-grow-1" style={{ minWidth: 0 }}>
          <AsyncSelect
            {...selectProps}
            {...REACT_SELECT_BASE_PROPS}
            placeholder="Search for tags and filter"
            noOptionsMessage={() => 'Start typing'}
          />
        </div>
        {!!tagsFilter?.values.length && (
          <OperatorToggle
            operator={tagsFilter.operator}
            onChange={(operator) => setFilter(TAGS_FACET.id, getKeywordsFilter(tagsFilter.values, operator))}
          />
        )}
      </div>
    </>
  );
};
