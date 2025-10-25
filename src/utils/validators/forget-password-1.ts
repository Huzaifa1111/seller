import { z } from 'zod';

// form zod validation schema
export const forgetPassword1 = z.object({
  password: z.string().min(1),
  confirmPassword: z.string().min(1)
});

// generate form types from zod validation schema
export type ForgetPassword1 = z.infer<typeof forgetPassword1>;
