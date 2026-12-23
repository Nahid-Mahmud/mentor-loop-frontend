import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Enter a full email address, such as name@example.com."),
  password: z.string().min(1, "Enter your password."),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    name: z.string().trim().min(1, "Enter your name."),
    email: z.email("Enter a full email address, such as name@example.com."),
    password: z.string().min(8, "Use at least 8 characters."),
    confirmPassword: z.string().min(1, "Enter your password again."),
    // No "admin" here: nobody can sign up as an admin.
    role: z.enum(["student", "instructor"]),
  })
  // Runs after every field above is valid.
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    error: "The passwords do not match. Type the same password in both fields.",
  });

export type RegisterValues = z.infer<typeof registerSchema>;

export const forgotPasswordSchema = z.object({
  email: z.email("Enter a full email address, such as name@example.com."),
});

export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
