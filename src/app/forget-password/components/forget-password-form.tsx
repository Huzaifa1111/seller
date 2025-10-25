'use client';

import { Text } from '@/components/ui/text';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SubmitHandler } from 'react-hook-form';
import { Form } from '@/components/ui/form';
import { useState } from 'react';
import { appRoutes } from '@/config/routes';
import Link from 'next/link';
import toast, { Toaster } from 'react-hot-toast';
import { useMedia } from '@/hooks/use-media';
import {
  forgetPasswordSchema,
  ForgetPasswordSchema,
} from '@/utils/validators/forget-password.schema';
import { useRouter } from 'next/navigation';
import { useForgotPasswordMutation } from '@/services/auth';

const initialValues = {
  email: '',
};

export default function ForgetPasswordForm() {
  const router = useRouter();
  const isMedium = useMedia('(max-width: 1200px)', false);
  const [reset, setReset] = useState({});

  const [forgetPassword, result] = useForgotPasswordMutation();

  const onSubmit: SubmitHandler<ForgetPasswordSchema> = async (data: any) => {
    try {
      const res = await forgetPassword(data)?.unwrap();
      toast.success(res?.message);
      router.push(appRoutes?.signIn);
      setReset(initialValues);
    } catch (error: any) {
      toast.error(error?.data?.message);
    }
  };

  return (
    <>
      <Form<ForgetPasswordSchema>
        validationSchema={forgetPasswordSchema}
        resetValues={reset}
        onSubmit={onSubmit}
        useFormProps={{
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
              error={errors.email?.message as string}
            />
            <Button
              className="w-full border-2 border-primary-light text-base font-medium"
              type="submit"
              size={isMedium ? 'lg' : 'xl'}
              color="info"
              rounded="pill"
              disabled={result?.isLoading}
            >
              Reset Password
            </Button>
          </div>
        )}
      </Form>
      <Text className="mt-5 text-center text-[15px] leading-loose text-gray-500 lg:text-start xl:mt-7 xl:text-base">
        Don’t want to reset?{' '}
        <Link
          href={'/'}
          className="font-semibold text-gray-700 transition-colors hover:text-blue"
        >
          Sign In
        </Link>
      </Text>
      <Toaster />
    </>
  );
}
