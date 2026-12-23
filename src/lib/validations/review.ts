import { z } from "zod";

/** Used by the review form. The backend checks the same rules again. */
export const reviewSchema = z.object({
  rating: z
    .int("Choose a rating.")
    .min(1, "Choose a rating.")
    .max(5, "Choose a rating."),
  comment: z
    .string()
    .trim()
    .min(10, "Write at least 10 characters.")
    .max(500, "Use 500 characters or fewer."),
});

export type ReviewValues = z.infer<typeof reviewSchema>;
