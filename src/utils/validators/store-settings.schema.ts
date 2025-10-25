import { z } from 'zod';

// form zod validation schema
export const StoreSettingFormSchema = z.object({
  storeName: z.string().min(1, { message: 'Store Name Required' }),
  // storeEmail: z.string().optional(),
  storeLink: z.string()
    .regex(new RegExp(/(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})/g), {
      message: "Invalid URL",
    }),
  storeAddress: z.string().min(1, { message: 'Store Address Required' }),
  verifyType: z.string().min(1, { message: 'Select Verification Type' }),
  storeCountryId: z.number({ required_error: "Select Store Country" }),
  // verificationCode: z.string({ required_error: "Enter Verification Code" }).optional()
})

// generate form types from zod validation schema
export type StoreSettingsTypes = z.infer<typeof StoreSettingFormSchema>;

export const defaultValues = {
  storeName: '',
  storeEmail: '',
  storeLink: '',
  storeAddress: '',
  verifyType: '',
  storeCountryId: 0,
  verificationCode: ''
};
