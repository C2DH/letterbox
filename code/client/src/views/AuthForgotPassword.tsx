import { FC } from 'react';
import { useNavigate } from 'react-router-dom';

import { ResetPasswordForm } from '~/components/auth/ResetPasswordForm';

export const AuthResetPassword: FC = () => {
  const navigate = useNavigate();
  return (
    <>
        <title>Reset your password</title>

      <div className="container">
        <div className="row justify-content-md-center">
          <div className="col-4">
            <h1>Reset your password</h1>
            <ResetPasswordForm onSuccess={() => navigate('/auth/sign-in')} />
          </div>
        </div>
      </div>
    </>
  );
};
