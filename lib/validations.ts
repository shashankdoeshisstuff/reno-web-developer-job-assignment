import { z } from 'zod';

export const schoolFormSchema = z.object({
  name: z.string().min(1, 'School name is required'),
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  contact: z.string()
    .min(10, 'Contact number must be at least 10 digits')
    .max(15, 'Contact number must be at most 15 digits')
    .regex(/^\d+$/, 'Contact number must contain only digits'),
  email_id: z.string().email('Invalid email address'),
});

export type SchoolFormData = z.infer<typeof schoolFormSchema>;