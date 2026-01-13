import { z } from "zod";

export const checkoutSchema = z.object({
  customer_first_name: z.string().min(1, "First name is required").max(255),
  customer_last_name: z.string().min(1, "Last name is required").max(255),
  customer_address: z.string().min(1, "Address is required").max(255),
  customer_postcode: z.string().min(1, "Postcode is required").max(6),
  customer_city: z.string().min(1, "City is required").max(255),
  customer_email: z.string().email("Invalid email").min(1, "Email is required").max(255),
  customer_phone: z.string().max(255).optional().or(z.literal("")),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;