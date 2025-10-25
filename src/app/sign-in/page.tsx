import SignInForm from './components/sign-in-form';
import AuthWrapper from '../shared/auth/auth-wrapper';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Sign In'),
};

const SignIn = () => {
  return (
    <AuthWrapper title="Sign In" isSignIn isSocialLoginActive={true}>
      <SignInForm />
    </AuthWrapper>
  );
};

export default SignIn;
