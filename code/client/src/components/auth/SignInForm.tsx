import { Spinner } from '@ouestware/loaders';
import { Modal, useModal } from '@ouestware/modals';
import { isEmail } from '@ouestware/type-utils';
import { type FC, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import * as authClient from '../../core/auth';
import { Input } from '../Input';
import { ErrorInline } from '../error';
import { ReSendVerificationEmail } from './ReSendVericiationEmail';
import { RequestResetPasswordForm } from './RequestResetPasswordForm';
import SignUpForm from './SignUpForm';

const SignInForm: FC<{ className?: string; onSuccess?: () => void }> = ({ className, onSuccess }) => {
  const navigate = useNavigate();
  const { openModal } = useModal();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<{
    password: string;
    email: string;
    dontRememberMe?: boolean | undefined;
  }>();

  return (
    <form
      className={className}
      onSubmit={handleSubmit(async (data) => {
        setError(null);
        await authClient.signIn.email(data, {
          onRequest: () => setLoading(true),
          onResponse: () => setLoading(false),
          onSuccess: () => {
            if (onSuccess) onSuccess();
            else navigate('/');
          },
          onError: (ctx) => {
            setError(ctx.error.message);
          },
        });
      })}
    >
      {error && (
        <>
          <ErrorInline className="my-3 p-1 bg-danger-subtle" message={error}>
            {error === 'Email not verified' && <ReSendVerificationEmail email={getValues().email} />}
          </ErrorInline>
        </>
      )}
      <Input
        id="email"
        type="string"
        label="Email address"
        register={register('email', {
          required: true,
          validate: (value) => (!isEmail(value) ? 'Must be valid email adress' : undefined),
        })}
        error={errors.email}
      />
      <Input
        id="password"
        type="Password"
        label="Password"
        register={register('password', {
          required: true,
          minLength: { value: 8, message: 'Field must be at least 8 characters' },
        })}
        error={errors.password}
      />
      <div className="mb-3">
        <input id="dontRememberMe" type="checkbox" className="form-check-input" {...register('dontRememberMe')} />
        <label htmlFor="dontRememberMe" className="form-label ms-2">
          Don't remember me
        </label>
      </div>
      <div className="mb-3 d-flex justify-content-end">
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading && <Spinner className="spinner-border-sm" />} Sign In
        </button>
      </div>
      <div className="d-flex justify-content-center">
        <button
          className="btn btn-link"
          onClick={() => {
            openModal(
              <Modal title="Forgot password">
                <RequestResetPasswordForm onSuccess={onSuccess} />
              </Modal>,
            );
          }}
        >
          Forgot your password?
        </button>
        <button
          className="btn btn-link"
          onClick={() => {
            openModal(
              <Modal title="Sign-up">
                <SignUpForm onSuccess={onSuccess} />
              </Modal>,
            );
          }}
        >
          No account?
        </button>
      </div>
    </form>
  );
};

export default SignInForm;
