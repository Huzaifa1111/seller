'use client';
import toast, { Toaster } from 'react-hot-toast';
import Link from 'next/link';
import { SubmitHandler } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Password } from '@/components/ui/password';
import { Checkbox } from '@/components/ui/checkbox';
import { useMedia } from '@/hooks/use-media';
import { Form } from '@/components/ui/form';
import { Text } from '@/components/ui/text';
import { loginSchema, LoginSchema } from '@/utils/validators/login.schema';
import { appRoutes, sellerRoutes } from '@/config/routes';
import { Loader } from '@/components/ui/loader';
import { useLoginMutation } from '@/services/auth/index';
import { useRouter } from 'next/navigation';
import useAuth from '@/hooks/useAuth';

const initialValues: LoginSchema = {
  email: '',
  password: '',
  rememberMe: true,
};

export default function SignInForm() {
  const router = useRouter();
  const isMedium = useMedia('(max-width: 1200px)', false);

  const [loginUser, result] = useLoginMutation();
  const { login } = useAuth();
  const onSubmit: SubmitHandler<LoginSchema> = async (data) => {
    try {
      const response: any = await loginUser(data)?.unwrap();
      login(response);
      if (response?.data?.user)
        router.push(sellerRoutes?.dashboard);
    } catch (error: any) {
      toast.error(error?.data?.message ?? "something went wrong, please try again");
    }
  };

  return (
    <>
      <Form<LoginSchema>
        validationSchema={loginSchema}
        onSubmit={onSubmit}
        useFormProps={{
          mode: 'onChange',
          defaultValues: initialValues,
        }}
      >
        {({ register, formState: { errors } }) => (
          <div className="space-y-5">
            <Input
              type="email"
              size={isMedium ? 'lg' : 'xl'}
              label="Email"
              placeholder="Enter your email"
              rounded="pill"
              color="info"
              className="[&>label>span]:font-medium"
              {...register('email')}
              error={errors.email?.message}
            />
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
            <div className="flex items-center justify-between pb-2">
              <Checkbox
                {...register('rememberMe')}
                label="Remember Me"
                color="info"
                variant="flat"
                className="[&>label>span]:font-medium"
              />
              <Link
                href={appRoutes.forgetPassword}
                className="h-auto p-0 text-sm font-semibold text-blue underline transition-colors hover:text-gray-900 hover:no-underline"
              >
                Forget Password?
              </Link>
            </div>

            <Button
              className="w-full border-2 border-primary-light text-base font-bold"
              type="submit"
              size={isMedium ? 'lg' : 'xl'}
              color="info"
              rounded="pill"
              disabled={result?.isLoading ? true : false}
            >
              {result?.isLoading ? (
                <Loader className="justify-center  " size="lg" />
              ) : (
                'Sign In'
              )}
            </Button>
          </div>
        )}
      </Form>
      <Text className="mt-5 text-center text-[15px] leading-loose text-gray-500 lg:text-start xl:mt-7 xl:text-base">
        Don’t have an account?{' '}
        <Link
          href={'/sign-up'}
          className="font-semibold text-gray-700 transition-colors hover:text-blue"
        >
          Create Account
        </Link>
      </Text>
      <Toaster />
    </>
  );
}
