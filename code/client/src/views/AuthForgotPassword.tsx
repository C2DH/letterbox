import { FC } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';

import { ResetPasswordForm } from '~/components/auth/form/ResetPasswordForm';

export const AuthResetPassword: FC = () => {
  const navigate = useNavigate();
  return (
    <>
      <Helmet>
        <title>Reset your password</title>
      </Helmet>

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
