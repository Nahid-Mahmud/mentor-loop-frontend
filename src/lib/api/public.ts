import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { ApiError, apiFetch } from "@/lib/api/server";
import type { PublicTag } from "@/lib/api/tags";
import { addTints } from "@/lib/categories/tints";
import type {
  CourseDetails,
  CourseQuery,
} from "@/redux/features/course/course.api";
import type { InstructorWithCourses } from "@/redux/features/instructor/instructor.api";
import type { ApiResponse, PaginatedResponse } from "@/redux/types";
import type { ApiCategory, Course } from "@/types";

// The data of the public pages. It is the same for everyone, so the server keeps it for a
// minute. A change in a dashboard updates it at once, see lib/api/refresh.ts.

const tag: (...tags: PublicTag[]) => void = cacheTag;

export async function getCategories() {
  "use cache";
  cacheLife("minutes");
  tag("categories");

  const { data } = await apiFetch<ApiResponse<ApiCategory[]>>("/categories");
  return addTints(data);
}

/** The oldest courses, for the home page and for the course pages that are built early. */
export async function getFirstCourses() {
  "use cache";
  cacheLife("minutes");
  tag("courses");

  const { data } =
    await apiFetch<PaginatedResponse<Course>>("/courses?limit=20");
  return data;
}

/** One course with the instructor's profile, or null when it does not exist. */
export async function getCourse(id: string) {
  "use cache";
  cacheLife("minutes");
  tag("courses");

  try {
    const { data } = await apiFetch<ApiResponse<CourseDetails>>(
      `/courses/${encodeURIComponent(id)}`
    );
    return data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export async function getInstructors() {
  "use cache";
  cacheLife("minutes");
  tag("instructors");

  const { data } =
    await apiFetch<ApiResponse<InstructorWithCourses[]>>("/instructors");
  return data;
}

/** One page of the courses that match. Not cached, because every search text is different. */
export async function searchCourses(query: CourseQuery) {
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(query)) {
    if (value) params.set(name, String(value));
  }
  return apiFetch<PaginatedResponse<Course>>(`/courses?${params}`);
}
