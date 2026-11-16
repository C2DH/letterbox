import cx from 'classnames';
import { omit } from 'lodash';
import type { InputHTMLAttributes, ReactNode } from 'react';
import type { FieldError, UseFormRegisterReturn } from 'react-hook-form';
import { getErrorData } from '../utils/error';

export type FormInputProp = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: ReactNode;
  register: UseFormRegisterReturn;
  error?: FieldError;
};

export function Input(props: FormInputProp) {
  return (
    <div className="mb-3">
      <label htmlFor={props.id} className="form-label">
        {props.label}
      </label>
      <input
        className={cx('form-control', props.error && 'is-invalid')}
        {...omit(props, ['label', 'register', 'error'])}
        {...props.register}
      />
      {props.error && <div className="invalid-feedback">{getErrorData(props.error).message}</div>}
    </div>
  );
}
