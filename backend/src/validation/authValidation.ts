import {z} from 'zod';

export const loginSchema = z.object({
  email: z.string({ error: 'Email is required' }).email('Invalid email address').trim(),
  password: z.string({error: 'Password is required'}).min(2, 'Password is required')
})

export const registerSchema = z.object({
  email: z.string({error: "Email is required"}).email('Invalid email address').trim(),
  password: z.string({error: "Password is required"}).min(8, "Password must be 8 characters long")
})

export type RegisterInput = z.output<typeof registerSchema>

export type LoginInput = z.output<typeof loginSchema>