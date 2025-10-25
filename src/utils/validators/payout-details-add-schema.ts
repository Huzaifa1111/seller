import { z } from 'zod';
 

// form zod validation schema
export const PayoutDetailsAddSchema = z
  .object({
    password: z.string().min(1, { message: "Password is required" }),
    bankName: z.string().min(1, { message: "Bank Name is required"}) , 
    type: z.string().min(1, { message: "Type is required"}) , 
    accountHolderName: z.string().min(1, { message: "Bank Name is required"}),
    IBAN: z.string().min(14, { message: "Valid IBAN is required"}),
    accountNumber: z.string().optional()

  });
  



// generate form types from zod validation schema
export type PayoutDetailsSchemaTypes = z.infer<typeof PayoutDetailsAddSchema>;
