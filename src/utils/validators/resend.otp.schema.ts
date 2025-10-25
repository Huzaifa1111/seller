import { z } from 'zod';

// form zod validation schema
export const verifyOtpSchema = z.object({
  email: z.string().email(),
  otp: z.string()
});

// generate form types from zod validation schema
export type VerifyOtpSchema = z.infer<typeof verifyOtpSchema>;
