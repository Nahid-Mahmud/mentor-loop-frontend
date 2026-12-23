"use server";

import { revalidatePath } from "next/cache";

import { getSession } from "@/lib/auth/session";
import { courses } from "@/lib/mock/courses";
import { enrollments } from "@/lib/mock/enrollments";

/** Marks a paid enrollment in the instructor's own course as completed. Returns an error message if it cannot. */
export async function completeEnrollment(id: string) {
  // Anyone can send a request to this function, so it repeats the checks the page makes.
  const user = await getSession();
  if (user?.role !== "instructor") {
    return { error: "Log in as an instructor to update a student." };
  }

  const enrollment = enrollments.find((enrollment) => enrollment.id === id);
  const course = courses.find(({ id }) => id === enrollment?.courseId);
  if (!enrollment || course?.instructor.id !== user.id) {
    return { error: "This enrollment no longer exists." };
  }
  if (enrollment.status !== "paid") {
    return { error: "Only a paid enrollment can be marked as completed." };
  }

  enrollment.status = "completed";
  revalidatePath("/dashboard", "layout");
}
