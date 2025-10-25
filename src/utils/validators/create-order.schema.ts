import { z } from 'zod';

export const productFormSchema = z.object({
  title: z.string().min(1, { message: `Required field!` }),
  description: z.string().min(1, { message: `Required field!` }),
  categories: z.array(z.object({})).min(1, { message: `Required field!` }),
  sku: z.string().min(1, { message: `Required field!` }),
  isPremium: z.boolean(),
  featuredImage: z.array(z.object({})).min(1, { message: `Required field!` }),
  imagesGallery: z.array(z.object({})),
  type: z.string().min(1, { message: `Required field!` }),
  stock: z.coerce.number().min(1, { message: `Required field!` }),
  price: z.coerce.number().min(1, { message: `Required field!` }),
  salePrice: z.coerce.number(),
  variations: z.array(z.object({})),
  brand: z.object({}),
  tags: z.array(z.string()).min(1, { message: `Required field!` }),
  status: z.string().min(1, { message: `Required field!` }),
});

export type CreateProductInput = z.infer<typeof productFormSchema>;
