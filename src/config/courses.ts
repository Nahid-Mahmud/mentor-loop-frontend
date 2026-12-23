import type { CourseLevel, CourseSchedule } from "@/types";

export const levels = [
  "Beginner",
  "Intermediate",
  "Advanced",
] as const satisfies CourseLevel[];

export const platforms = [
  "Zoom",
  "Google Meet",
] as const satisfies CourseSchedule["platform"][];

export const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;
