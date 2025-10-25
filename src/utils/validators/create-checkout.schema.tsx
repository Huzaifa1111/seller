import { z } from 'zod';
import { messages } from '@/config/messages';

const addressSchema = z.object({
  customerName: z.string().min(1, { message: messages.customerNameIsRequired }),
  phoneNumber: z
    .string({
      required_error: messages.phoneNumberIsRequired,
    })
    .min(2, { message: messages.phoneNumberIsRequired }),
  country: z.string().min(1, { message: messages.countryIsRequired }),
  state: z.string().min(1, { message: messages.stateIsRequired }),
  city: z.string().min(1, { message: messages.cityIsRequired }),
  zip: z.string().min(1, { message: messages.zipCodeRequired }),
  street: z.string().min(1, { message: messages.streetIsRequired }),
});

// form zod validation schema
export const orderFormSchema = z.object({
  billingAddress: addressSchema,
  paymentMethod: z.string().min(1, { message: messages.paymentMethodIsRequired }),
  // cardPayment: z.object({
  //   cardNumber: z.string().min(1, { message: messages.cardNumberIsRequired }),
  //   expireMonth: z.string().min(1, { message: messages.cardExpireIsRequired }),
  //   cardCVC: z.string().min(1, { message: messages.cvcNumberIsRequired }),
  //   isSaveCard: z.boolean().optional(),
  // }),
  // .optional(),
  // sameShippingAddress: z.boolean(),
  // shippingAddress: z
  //   .object({
  //     customerName: z.string().optional(),
  //     phoneNumber: z.string().optional(),
  //     country: z.string().optional(),
  //     state: z.string().optional(),
  //     city: z.string().optional(),
  //     zip: z.string().optional(),
  //     street: z.string().optional(),
  //   })
  //   .optional(),
  // note: z.string().optional(),
  // shippingMethod: z.string().optional(),
  // shippingSpeed: z.string().optional(),
});

// generate form types from zod validation schema
export type CreateOrderInput = z.infer<typeof orderFormSchema>;
