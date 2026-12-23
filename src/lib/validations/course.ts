import { z } from "zod";

import { levels, platforms, weekdays } from "@/config/courses";
import { htmlToText } from "@/lib/format";

const linkError =
  "Enter a full link that starts with https://, or leave this empty.";

/** An empty field gets the same message as a number that is too small. */
function wholeNumber(max: number, error: string) {
  return z
    .int(error)
    .min(1, error)
    .max(max, `Enter ${max.toLocaleString("en-US")} or less.`);
}

// Only https: other kinds of links, such as "javascript:", can run code when clicked.
const meetingLinkField = z.union(
  [
    z.literal(""),
    z.url({
      protocol: /^https$/,
      hostname: z.regexes.domain,
      error: linkError,
    }),
  ],
  linkError
);

/** Used by the meeting link dialog. The backend checks the same rules again. */
export const meetingLinkSchema = z
  .object({
    meetingLink: meetingLinkField,
    /** Replaces the links of every session, not only the open one. */
    applyToAll: z.boolean(),
  })
  // Without this, an empty field would remove every link of the course at once.
  .refine(({ meetingLink, applyToAll }) => meetingLink || !applyToAll, {
    path: ["meetingLink"],
    error: "Enter the link to use for all sessions.",
  });

export type MeetingLinkValues = z.infer<typeof meetingLinkSchema>;

/** Used by the course form. The backend checks the same rules again. The fields are in the same order as the form. */
export const courseSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, "Enter a title.")
      .max(100, "Use 100 characters or fewer."),
    description: z
      .string()
      .refine((html) => htmlToText(html) !== "", "Describe the course."),
    outcomes: z
      .string()
      .refine((html) => htmlToText(html) !== "", "Enter at least one outcome."),
    platform: z.enum(platforms),
    days: z.array(z.enum(weekdays)).min(1, "Choose at least one day."),
    startDate: z.iso.date("Choose a start date."),
    startTime: z
      .string()
      .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Choose a start time."),
    sessionMinutes: wholeNumber(
      1440,
      "Enter a whole number of minutes, 1 or more."
    ),
    sessionCount: wholeNumber(
      365,
      "Enter a whole number of sessions, 1 or more."
    ),
    meetingLink: meetingLinkField,
    // Admins can change the categories, so the server also checks that this one exists.
    category: z.string("Choose a category.").min(1, "Choose a category."),
    level: z.enum(levels, "Choose a level."),
    price: wholeNumber(100_000, "Enter a whole number of dollars, 1 or more."),
    totalSeats: wholeNumber(1000, "Enter a whole number of seats, 1 or more."),
  })
  // Runs after every field above is valid.
  .refine(
    ({ startDate, days }) => {
      const sundayFirst = new Date(startDate).getUTCDay();
      return days.includes(weekdays[(sundayFirst + 6) % 7]);
    },
    {
      path: ["startDate"],
      error: "The first session must be on one of the days you chose.",
    }
  );

export type CourseValues = z.infer<typeof courseSchema>;
