import { DateFilter } from '@ouestware/facets';
import { describe, expect, test } from 'vitest';

import config from '../config';
import { DATE_FACET } from '../core/consts';
import { FilterTypes, KeywordsOperator } from '../core/graphql';
import { filtersStateToSearchFilters, getKeywordsFilter } from './filters';

const { minYear, maxYear } = config;

describe('filtersStateToSearchFilters, date bounds', () => {
  const toSearch = (min?: number, max?: number) =>
    filtersStateToSearchFilters({ filters: { [DATE_FACET.id]: { type: 'date', min, max } as DateFilter } }, 'message')
      .year;

  test('the full range sends no date filter', () => {
    expect(toSearch(minYear, maxYear)).toBeUndefined();
  });

  test('bounds outside the range send no date filter', () => {
    expect(toSearch(minYear - 10, maxYear + 10)).toBeUndefined();
  });

  test('only the bounds that narrow the range are sent', () => {
    expect(toSearch(1950, maxYear)).toMatchObject({ min: 1950, max: undefined });
    expect(toSearch(minYear, 1980)).toMatchObject({ min: undefined, max: 1980 });
    expect(toSearch(1950, 1980)).toMatchObject({ min: 1950, max: 1980 });
  });

  test('a single year at an extreme is still a filter', () => {
    expect(toSearch(maxYear, maxYear)).toMatchObject({ min: maxYear, max: undefined });
    expect(toSearch(minYear, minYear)).toMatchObject({ min: undefined, max: minYear });
  });
});

describe('filtersStateToSearchFilters, keywords operator', () => {
  test('no operator sends no operator', () => {
    const res = filtersStateToSearchFilters(
      { filters: { person: { type: 'keywords', values: ['p1', 'p2'] } } },
      'message',
    );
    expect(res.people).toEqual({ type: FilterTypes.Keywords, values: ['p1', 'p2'] });
  });

  test('"or" sends no operator', () => {
    const res = filtersStateToSearchFilters(
      { filters: { tags: { type: 'keywords', values: ['a', 'b'], operator: 'or' } } },
      'message',
    );
    expect(res.tags).toEqual({ type: FilterTypes.Keywords, values: ['a', 'b'] });
  });

  test('"and" is sent, for entities and tags', () => {
    const res = filtersStateToSearchFilters(
      {
        filters: {
          company: { type: 'keywords', values: ['c1', 'c2'], operator: 'and' },
          tags: { type: 'keywords', values: ['a', 'b'], operator: 'and' },
        },
      },
      'message',
    );
    expect(res.companies).toEqual({ type: FilterTypes.Keywords, values: ['c1', 'c2'], operator: KeywordsOperator.And });
    expect(res.tags).toEqual({ type: FilterTypes.Keywords, values: ['a', 'b'], operator: KeywordsOperator.And });
  });
});

describe('getKeywordsFilter', () => {
  test('only "and" is kept in the filter', () => {
    expect(getKeywordsFilter(['a'])).toEqual({ type: 'keywords', values: ['a'] });
    expect(getKeywordsFilter(['a'], 'or')).toEqual({ type: 'keywords', values: ['a'] });
    expect(getKeywordsFilter(['a'], 'and')).toEqual({ type: 'keywords', values: ['a'], operator: 'and' });
  });
});
