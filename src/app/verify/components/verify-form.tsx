'use client';
import { PinCode } from '@/components/ui/pin-code';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { SubmitHandler } from 'react-hook-form';
import { useRouter, useSearchParams } from 'next/navigation';
import { routes } from '@/config/routes';
import toast, { Toaster } from 'react-hot-toast';
import { Loader } from '@/components/ui/loader';
import {
  useResendOtpMutation,
  useVerifyUserAccountMutation,
} from '@/services/auth';
import { useEffect, useState } from 'react';
import { VerifyOtpSchema } from '@/utils/validators/resend.otp.schema';

type FormValues = {
  otp: string;
};

export default function OtpForm() {
  const router = useRouter();
  const emailParam = useSearchParams()?.get('email') ?? '';
  const [isResendOTP, setIsResendOTP] = useState(false);
  const [counter, setCounter] = useState(59);

  const [verifyUserAccount, result] = useVerifyUserAccountMutation();

  const [resendOTP, { isLoading: isResendOTPLoading }] = useResendOtpMutation();

  const onSubmit: SubmitHandler<VerifyOtpSchema> = async (data) => {
    const payload = {
      code: data.otp,
      email: emailParam,
    };
    try {
      if (!payload.code || !payload.email) {
        toast.error('Please Enter OTP');
        return;
      }
      const res = await verifyUserAccount(payload)?.unwrap();
      if (res?.data?.error === false || res?.statusCode === 200) {
        toast.success(res?.message);
        router.push(routes?.signIn);
      }
    } catch (error: any) {
      // if (String(error?.data?.message).includes("expired")) {
      setIsResendOTP(true);
      // }
      toast.error(error?.data?.message ?? 'something went wrong!!!');
    }
  };

  const handleResendOTP = async () => {
    try {
      const res = await resendOTP({ email: emailParam })?.unwrap();
      toast.success(res?.message ?? 'OTP sent successfully');
      setIsResendOTP(false);
    } catch (error: any) {
      setIsResendOTP(true);
      toast.error(error?.data?.message ?? 'something went wrong!!!');
    }
  };

  return (
    <>
      <Form<VerifyOtpSchema> onSubmit={onSubmit}>
        {({ setValue }) => (
          <div className="space-y-10">
            <PinCode
              type="number"
              length={6}
              variant="outline"
              setValue={(value: any) => setValue('otp', String(value))}
              color="info"
              size="lg"
              className="lg:justify-start"
            />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Button
                className="w-full text-base font-medium"
                size="xl"
                color="info"
                rounded="pill"
                variant="outline"
                onClick={handleResendOTP}
                disabled={!isResendOTP}
              >
                RESEND OTP
              </Button>
              <Button
                type="submit"
                className="w-full text-base font-medium"
                size="xl"
                color="info"
                rounded="pill"
                disabled={result?.isLoading}
              >
                {result?.isLoading ? (
                  <Loader className="justify-center  " size="lg" />
                ) : (
                  'VERIFY OTP'
                )}
              </Button>
            </div>
          </div>
        )}
      </Form>
      <Toaster />
    </>
  );
}
