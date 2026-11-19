import { KeywordsOperator } from '@ouestware/facets';
import cx from 'classnames';
import { FC } from 'react';

const OPERATORS: { operator: KeywordsOperator; title: string }[] = [
  { operator: 'or', title: 'Match any of the selected values' },
  { operator: 'and', title: 'Match all the selected values' },
];

/**
 * Toggles how the selected values of a keywords filter are combined.
 */
export const OperatorToggle: FC<{
  operator?: KeywordsOperator;
  onChange: (operator: KeywordsOperator) => void;
}> = ({ operator = 'or', onChange }) => (
  <div className="btn-group btn-group-sm flex-shrink-0" role="group" aria-label="Combine selected values">
    {OPERATORS.map(({ operator: op, title }) => (
      <button
        key={op}
        type="button"
        className={cx('btn', operator === op ? 'btn-dark' : 'btn-outline-dark')}
        aria-pressed={operator === op}
        title={title}
        onClick={() => operator !== op && onChange(op)}
      >
        {op.toUpperCase()}
      </button>
    ))}
  </div>
);
