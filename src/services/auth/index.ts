import { apiRoutes } from '@/consts/api-routes';

import { baseAPI } from '@/services/base-api';
const { auth } = apiRoutes;

export const authAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (body) => ({
        url: auth?.login,
        method: 'POST',
        body,
      }),
    }),

    registerUser: builder.mutation({
      query: (body) => ({
        url: auth?.register,
        method: 'POST',
        body,
      }),
    }),

    verifyUserAccount: builder.mutation({
      query: (body) => ({
        url: auth?.verify_user_account,
        method: 'POST',
        body,
      }),
    }),

    forgotPassword: builder.mutation({
      query: (user: string) => ({
        url: auth?.forget_password,
        method: 'POST',
        body: user,
      }),
    }),

    resendOtp: builder.mutation({
      query: (body) => ({
        url: auth?.resend_otp,
        method: 'POST',
        body: body,
      }),
    }),

    resetPassword: builder.mutation({
      query: (user: string) => ({
        url: auth?.reset_password,
        method: 'POST',
        body: user,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useResetPasswordMutation,
  useForgotPasswordMutation,
  useResendOtpMutation,
  useRegisterUserMutation,
  useVerifyUserAccountMutation,
} = authAPI;
