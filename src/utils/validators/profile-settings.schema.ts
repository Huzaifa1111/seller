import { z } from 'zod';
import { messages } from '@/config/messages';
import { fileSchema, validateEmail } from '@/utils/validators/common-rules';

// form zod validation schema
export const profileFormSchema = z.object({
  firstName: z.string().min(1, { message: messages.firstNameRequired }),
  mobile: z.string().min(1, { message: messages.phoneNumberIsRequired }),
  lastName: z.string().min(1, { message: messages.lastNameRequired }),
  // fullName: z.string().min(1, { message: messages.fullNameRequired }),
  // website: z.string().optional(),
  // email: validateEmail,
  // role: z.string({ required_error: messages.roleIsRequired }),
  country: z.number({ required_error: messages.countryIsRequired }),
  // description: z.string().optional(),
  // avatar: fileSchema.optional(),
});

// generate form types from zod validation schema
export type ProfileFormTypes = z.infer<typeof profileFormSchema>;

export const defaultValues = {
  firstName: '',
  lastName: '',
  mobile: "",
  // website: undefined,
  email: "",
  // role: 'Seller',
  // avatar: undefined,
  country: 0,
  // description: '',
};
