import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(5).max(40),
  message: z.string().trim().min(10).max(2000),
  website: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
