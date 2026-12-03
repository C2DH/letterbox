import { Spinner } from '@ouestware/loaders';
import { Modal, useModal } from '@ouestware/modals';
import { isEmail } from '@ouestware/type-utils';
import { omit } from 'lodash';
import { type FC, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

import * as authClient from '../../core/auth';
import { Input } from '../Input';
import { ErrorInline } from '../error';
import SignInForm from './SignInForm';

const SignUpForm: FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { openModal } = useModal();
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<{ type: string; content: string } | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<{
    password: string;
    passwordConfirmation: string;
    email: string;
    name: string;
    imageFile: File[];
    image: string | undefined;
  }>();

  // eslint-disable-next-line react-hooks/incompatible-library
  const imageFile = watch('imageFile');
  const image = watch('image');
  useEffect(() => {
    if (imageFile && imageFile.length === 1) {
      const reader = new FileReader();
      reader.readAsDataURL(imageFile[0]);
      reader.addEventListener('load', () => {
        if (typeof reader.result === 'string') setValue('image', reader.result);
      });
    }
  }, [imageFile, setValue]);

  return (
    <>
      {message && message.type === 'error' && (
        <ErrorInline className="my-3 p-1 bg-danger-subtle" message={message.content} />
      )}
      {message?.type === 'success' ? (
        <>
          <p className="text-center">{message.content}</p>
          <div className="mb-3  d-flex justify-content-center">
            <button className="btn btn-primary" onClick={onSuccess}>
              Close
            </button>
          </div>
        </>
      ) : (
        <form
          onSubmit={handleSubmit(async (data) => {
            setMessage(null);
            await authClient.signUp.email(omit(data, 'imageFile'), {
              onRequest: () => setLoading(true),
              onResponse: () => setLoading(false),
              onSuccess: () => {
                setMessage({
                  type: 'success',
                  content:
                    'An email has been sent to you to verify your account. Please check your inbox and click the confirmation link to activate your account.',
                });
              },
              onError: (ctx) => {
                setMessage({ type: 'error', content: ctx.error.message });
              },
            });
          })}
        >
          <Input
            id="name"
            type="text"
            label="Name"
            register={register('name', { required: true })}
            error={errors.name}
          />
          <Input
            id="email"
            type="email"
            label="Email"
            register={register('email', {
              required: true,
              validate: (value) => (!isEmail(value) ? 'Must be valid email adress' : undefined),
            })}
            error={errors.email}
          />
          <Input
            id="password"
            type="password"
            label="Password"
            register={register('password', {
              required: true,
              minLength: { value: 8, message: 'Field must be at least 8 characters' },
            })}
            error={errors.password}
          />
          <Input
            id="passwordConfirmation"
            type="password"
            label="Password confirmation"
            register={register('passwordConfirmation', {
              validate: (value, formValues) =>
                value !== formValues.password ? 'Password and confirmation are not the same' : undefined,
            })}
            error={errors.passwordConfirmation}
          />
          <Input
            id="file"
            type="file"
            label={image ? <img className="avatar" src={image} /> : 'Image'}
            register={register('imageFile')}
            error={errors.image}
          />

          <div className="mb-3  d-flex justify-content-end">
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading && <Spinner className="spinner-border-sm" />} Sign Up
            </button>
          </div>

          <div className="d-flex justify-content-center">
            <button
              className="btn btnlink"
              onClick={() => {
                openModal(
                  <Modal title="Sign-in">
                    <SignInForm onSuccess={onSuccess} />
                  </Modal>,
                );
              }}
            >
              Already have an account?
            </button>
          </div>
        </form>
      )}
    </>
  );
};

export default SignUpForm;
