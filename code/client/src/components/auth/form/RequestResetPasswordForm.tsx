import { Spinner } from '@ouestware/loaders';
import { isEmail } from '@ouestware/type-utils';
import cx from 'classnames';
import { type FC, useState } from 'react';
import { useForm } from 'react-hook-form';

import * as authClient from '../../../core/auth';
import { Input } from '../../Input';

export const RequestResetPasswordForm: FC<{ className?: string; onSuccess?: () => void }> = ({
  className,
  onSuccess,
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<{ type: string; content: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{
    email: string;
  }>();

  return (
    <form
      className={className}
      onSubmit={handleSubmit(async (data) => {
        setMessage(null);
        await authClient.requestPasswordReset(
          {
            email: data.email,
            redirectTo: '/auth/reset-password',
          },
          {
            onRequest: () => setLoading(true),
            onResponse: () => setLoading(false),
            onSuccess: () => {
              setMessage({
                type: 'success',
                content: 'An email has been sent, please check your mailbox',
              });
            },
            onError: (ctx) => {
              setMessage({ type: 'danger', content: ctx.error.message });
            },
          },
        );
      })}
    >
      {message && (
        <div>
          <p className={cx('text-center', message.type === 'error' && `text-${message.type}`)}>{message.content}</p>
          <div className="mb-3 d-flex justify-content-center">
            <button className="btn btn-primary" onClick={onSuccess}>
              Close
            </button>
          </div>
        </div>
      )}
      {!(message && message.type === 'success') && (
        <>
          <Input
            id="email"
            type="string"
            label="Your email"
            register={register('email', {
              required: true,
              validate: (value) => (!isEmail(value) ? 'Must be valid email adress' : undefined),
            })}
            error={errors.email}
          />
          <div className="mb-3 d-flex justify-content-end">
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading && <Spinner className="spinner-border-sm" />} Send email
            </button>
          </div>
        </>
      )}
    </form>
  );
};
