import { z } from "zod";

/** Used by the instructor's profile form. The backend checks the same rules again. */
export const profileSchema = z.object({
  expertise: z
    .string()
    .trim()
    .min(1, "Enter your expertise.")
    .max(60, "Use 60 characters or fewer."),
  bio: z
    .string()
    .trim()
    .min(1, "Enter a short bio.")
    .max(500, "Use 500 characters or fewer."),
});

export type ProfileValues = z.infer<typeof profileSchema>;
