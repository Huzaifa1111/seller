import { z } from 'zod';
import { messages } from '@/config/messages';
import {
  validatePassword,
  validateNewPassword,
  validateConfirmPassword,
} from '@/utils/validators/common-rules';

// form zod validation schema
export const passwordFormSchema = z
  .object({
    currentPassword: z.string().min(1, { message: "Current password is required" }),
    newPassword: validateNewPassword,
    confirmedPassword: validateConfirmPassword,
  })
  .refine((data) => data.newPassword === data.confirmedPassword, {
    message: messages.passwordsDidNotMatch,
    path: ['confirmedPassword'], // Correct path for the confirmedPassword field
  });



// generate form types from zod validation schema
export type PasswordFormTypes = z.infer<typeof passwordFormSchema>;

export const defaultValues = {
  currentPassword: '',
  newPassword: '',
  confirmedPassword: '',
};