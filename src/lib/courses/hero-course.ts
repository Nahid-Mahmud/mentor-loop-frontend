import type { Course } from "@/types";

// The hero draws one box per seat, and more boxes than this do not fit next to the text.
const MAX_SEATS = 30;

/** The course in the seat chart of the home page. Undefined when no course is small enough. */
export function findHeroCourse(courses: Course[]) {
  return courses.find(({ totalSeats }) => totalSeats <= MAX_SEATS);
}
