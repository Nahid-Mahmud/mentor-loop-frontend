import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Enter a full email address, such as name@example.com."),
  password: z.string().min(1, "Enter your password."),
});

export type LoginValues = z.infer<typeof loginSchema>;
