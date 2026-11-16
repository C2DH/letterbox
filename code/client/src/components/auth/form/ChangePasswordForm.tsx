import { Spinner } from '@ouestware/loaders';
import cx from 'classnames';
import { type FC, useState } from 'react';
import { useForm } from 'react-hook-form';

import * as authClient from '../../../core/auth';
import { Input } from '../../Input';

export const ChangePasswordForm: FC<{ className?: string; onSuccess?: () => void }> = ({ className, onSuccess }) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<{ type: string; content: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{
    currentPassword: string;
    newPassword: string;
    passwordConfirmation: string;
  }>();

  return (
    <form
      className={className}
      onSubmit={handleSubmit(async (data) => {
        setMessage(null);
        await authClient.changePassword(
          {
            newPassword: data.newPassword,
            currentPassword: data.currentPassword,
            // revoke all other sessions the user is signed into
            revokeOtherSessions: true,
          },
          {
            onRequest: () => setLoading(true),
            onResponse: () => setLoading(false),
            onSuccess: () => {
              setMessage({ type: 'success', content: 'Your password has been changed' });
              if (onSuccess) onSuccess();
            },
            onError: (ctx) => {
              setMessage({ type: 'danger', content: ctx.error.message });
            },
          },
        );
      })}
    >
      {message && <p className={cx('text-center', `text-${message.type}`)}>{message.content}</p>}
      <Input
        id="currentPassword"
        type="password"
        label="Current password"
        register={register('currentPassword', {
          required: true,
        })}
        error={errors.currentPassword}
      />
      <Input
        id="newPassword"
        type="password"
        label="New password"
        register={register('newPassword', {
          required: true,
          minLength: { value: 8, message: 'Field must be at least 8 characters' },
        })}
        error={errors.newPassword}
      />
      <Input
        id="passwordConfirmation"
        type="password"
        label="Password confirmation"
        register={register('passwordConfirmation', {
          required: true,
          validate: (value, formValues) =>
            value !== formValues.newPassword ? 'Password and confirmation are not the same' : undefined,
        })}
        error={errors.passwordConfirmation}
      />
      <div className="mb-3 d-flex justify-content-end">
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading && <Spinner className="spinner-border-sm" />} Change password
        </button>
      </div>
    </form>
  );
};
