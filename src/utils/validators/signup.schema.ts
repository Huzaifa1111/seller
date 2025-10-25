import { z } from 'zod';
import { messages } from '@/config/messages';
import {
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateIsAgreed,
} from '@/utils/validators/common-rules';

// form zod validation schema
export const signUpSchema = z.object({
  email: validateEmail,
  password: validatePassword,
  confirmPassword: validateConfirmPassword,
  isAgreed: validateIsAgreed,
}).refine((data) => data.password === data.confirmPassword, {
  message: messages.passwordsDidNotMatch,
  path: ["confirmPassword"]
});

// generate form types from zod validation schema
export type SignUpSchema = z.infer<typeof signUpSchema>;
