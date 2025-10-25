import { z } from 'zod';
import { messages } from '@/config/messages';

// form zod validation schema
export const createProductRequestSchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }),
  referenceLink: z
    .string()
    .regex(
      new RegExp(
        /(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})/g
      ),
      {
        message: 'Invalid URL',
      }
    ),
  message: z.string().min(1, { message: 'Message is required' }),
  productType: z.string().min(1, { message: 'product Type is required' }),
  qty: z.string().optional(),
  variationsId: z.string().optional(),
  variationQty: z.string().optional(),
});

// generate form types from zod validation schema
export type CreateSnippetInput = z.infer<typeof createProductRequestSchema>;
