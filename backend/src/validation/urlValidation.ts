import {z} from 'zod';

export const createUrlSchema = z.object({
  longUrl: z.string({error: "URL is required"}).url("Invalid URL format").trim(),
  customCode: z.string().min(3, 'Custom code must be at least 3 characters long').max(10, 'Custom code must be at most 10 characters long').regex(/^[a-zA-Z0-9]+$/, 'Custom code can only contain letters and numbers').trim().optional(),
})

export type CreateUrlInput = z.output<typeof createUrlSchema>;