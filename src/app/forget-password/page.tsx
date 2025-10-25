import AuthWrapper from '../shared/auth/auth-wrapper';
import ForgetPasswordForm from './components/forget-password-form';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Forget Password'),
};
export default function ForgetPasswordPage() {
  return (
    <AuthWrapper title="Forgot your Password?">
      <ForgetPasswordForm />
    </AuthWrapper>
  );
}
