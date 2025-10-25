'use client';
import { SubmitHandler } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Password } from '@/components/ui/password';
import { useMedia } from '@/hooks/use-media';
import { Form } from '@/components/ui/form';
import toast, { Toaster } from 'react-hot-toast';
import { Loader } from 'rizzui';
import { forgetPassword1, ForgetPassword1 } from '@/utils/validators/forget-password-1';
import { useRouter, useSearchParams } from 'next/navigation';
import { useResetPasswordMutation } from '@/services/auth';
import { appRoutes } from '@/config/routes';
const initialValues: ForgetPassword1 = {
  password: '',
  confirmPassword: '',
};

export default function ResetPasswordForm() {
  const params = useSearchParams();
  const router = useRouter();
  let token = params?.get('code')
  let user = params?.get('user')

  const [resetPassword, result] = useResetPasswordMutation();
  const isMedium = useMedia('(max-width: 1200px)', false);
  const onSubmit: SubmitHandler<ForgetPassword1> = async (data) => {
    try {
      let payload: any = {
        password: data?.password,
        confirmPassword: data?.confirmPassword,
        code: token,
        user
      }
      const res: any = await resetPassword(payload).unwrap();
      if (res?.data?.message === "Password reset successfully" || res?.data?.statusCode === 200) {
        toast.success(res?.data?.message)
        router.push(appRoutes?.signIn)
      }
    } catch (error: any) {
      toast.error(error?.data?.message ?? "something went wrong!!!");
    }
  };

  return (
    <>
      <Form<ForgetPassword1>
        validationSchema={forgetPassword1}
        onSubmit={onSubmit}
        useFormProps={{
          mode: 'onChange',
          defaultValues: initialValues,
        }}
      >
        {({ register, formState: { errors } }) => (
          <div className="space-y-5">
            <Password
              label="Password"
              placeholder="Enter your password"
              size={isMedium ? 'lg' : 'xl'}
              rounded="pill"
              color="info"
              className="[&>label>span]:font-medium"
              {...register('password')}
              error={errors.password?.message}
            />
            <Password
              label="Confirm Password"
              placeholder="Confirm password"
              size={isMedium ? 'lg' : 'xl'}
              rounded="pill"
              color="info"
              className="[&>label>span]:font-medium"
              {...register('confirmPassword')}
              error={errors.password?.message}
            />
            <Button
              className="w-full border-2 border-primary-light text-base font-bold"
              type="submit"
              size={isMedium ? 'lg' : 'xl'}
              color="info"
              rounded="pill"
              disabled={result?.isLoading}
            >
              {
                result?.isLoading ? <Loader /> : "Reset Password"
              }
            </Button>
          </div>
        )}
      </Form>
      <Toaster />
    </>
  );
}
