import ResetPasswordForm from './components/reset-password-form';
import AuthWrapper from '../shared/auth/auth-wrapper';

export default function ResetPasswordPage() {
  return (
    <>
      <AuthWrapper title="Reset Password">
        <ResetPasswordForm />
      </AuthWrapper>
    </>
  );
}
