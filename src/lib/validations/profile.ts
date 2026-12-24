import { z } from "zod";

/** The backend checks the same rules again, and Vercel refuses requests over 4.5 MB. */
export const photoSchema = z
  .file()
  .mime(
    ["image/jpeg", "image/png", "image/webp"],
    "This file type does not work. Choose a JPG, PNG or WebP image."
  )
  .max(4 * 1024 * 1024, "This photo is over 4 MB. Choose a smaller one.");

/** Used by the photo and name form, which every role has. */
export const accountSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(100, "Use 100 characters or fewer."),
  photo: photoSchema.optional(),
});

export type AccountValues = z.infer<typeof accountSchema>;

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
