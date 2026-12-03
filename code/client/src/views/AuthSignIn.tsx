import { FC } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, useSearchParams } from 'react-router-dom';

import SignInForm from '~/components/auth/SignInForm';

export const AuthSignIn: FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const callbackUrl = searchParams.get('url') ?? '/';

  return (
    <>
      <Helmet>
        <title>Sign-in</title>
      </Helmet>

      <div className="container">
        <div className="row justify-content-md-center">
          <div className="col-4">
            <h1>Sign-in</h1>
            <SignInForm onSuccess={() => navigate(callbackUrl)} />
          </div>
        </div>
      </div>
    </>
  );
};
