import { z } from "zod";

/** Used by the category dialog. The backend checks the same rules again. */
export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter a name.")
    .max(40, "Use 40 characters or fewer."),
  topics: z
    .string()
    .trim()
    .min(1, "Enter a few topics.")
    .max(80, "Use 80 characters or fewer."),
});

export type CategoryValues = z.infer<typeof categorySchema>;
