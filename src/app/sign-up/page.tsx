import SignUpForm from './components/sign-up-form';
import { metaObject } from '@/config/site.config';
import AuthWrapper from '../shared/auth/auth-wrapper';

export const metadata = {
  ...metaObject('Sign Up'),
};

export default function SignUpPage() {
  return (
    <AuthWrapper title="Sign Up For A New Account!" isSocialLoginActive={false}>
      <SignUpForm />
    </AuthWrapper>
  );
}
