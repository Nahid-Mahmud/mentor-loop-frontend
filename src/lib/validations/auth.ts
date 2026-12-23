import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Enter a full email address, such as name@example.com."),
  password: z.string().min(1, "Enter your password."),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  name: z.string().trim().min(1, "Enter your name."),
  email: z.email("Enter a full email address, such as name@example.com."),
  password: z.string().min(8, "Use at least 8 characters."),
  // No "admin" here: nobody can sign up as an admin.
  role: z.enum(["student", "instructor"]),
});

export type RegisterValues = z.infer<typeof registerSchema>;
