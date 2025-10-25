import { z } from 'zod';
 

// form zod validation schema
export const WithdrawlReqSchema = z
  .object({
    password: z.string().min(1, { message: "Password is required" }),
  });
  



// generate form types from zod validation schema
export type WithdrawlReqSchemaTypes = z.infer<typeof WithdrawlReqSchema>;
