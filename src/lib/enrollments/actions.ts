"use server";

import { revalidatePath } from "next/cache";

import { getSession } from "@/lib/auth/session";
import { courses } from "@/lib/mock/courses";
import { enrollments } from "@/lib/mock/enrollments";
import { payments } from "@/lib/mock/payments";

/**
 * Marks paid enrollments in the instructor's own courses as completed.
 * If one of them cannot change, none do, and it returns an error message.
 */
export async function completeEnrollments(ids: string[]) {
  // Anyone can send a request to this function, so it repeats the checks the page makes.
  const user = await getSession();
  if (user?.role !== "instructor") {
    return { error: "Log in as an instructor to update a student." };
  }
  if (!Array.isArray(ids) || ids.length === 0) {
    return { error: "Select at least one student." };
  }

  const selected = enrollments.filter(({ id }) => ids.includes(id));
  const ownCourseIds = courses
    .filter((course) => course.instructor.id === user.id)
    .map(({ id }) => id);
  if (
    selected.length !== new Set(ids).size ||
    selected.some(({ courseId }) => !ownCourseIds.includes(courseId))
  ) {
    return { error: "This enrollment no longer exists." };
  }
  if (selected.some(({ status }) => status !== "paid")) {
    return { error: "Only a paid enrollment can be marked as completed." };
  }

  for (const enrollment of selected) enrollment.status = "completed";
  revalidatePath("/dashboard", "layout");
}

/** Cancels one of the student's own unpaid enrollments. Returns an error message if it cannot. */
export async function cancelEnrollment(id: string) {
  // Anyone can send a request to this function, so it repeats the checks the page makes.
  const user = await getSession();
  if (user?.role !== "student") {
    return { error: "Log in as a student to cancel an enrollment." };
  }

  const enrollment = enrollments.find(
    (enrollment) => enrollment.id === id && enrollment.studentId === user.id
  );
  if (!enrollment) return { error: "This enrollment no longer exists." };
  if (enrollment.status !== "pending") {
    return { error: "Only an enrollment that is not paid can be cancelled." };
  }

  enrollment.status = "cancelled";
  const payment = payments.find(({ enrollmentId }) => enrollmentId === id);
  if (payment) payment.status = "failed";
  // A pending enrollment holds a seat, so cancelling it frees the seat.
  const course = courses.find(({ id }) => id === enrollment.courseId);
  if (course) course.seatsTaken -= 1;

  // The seats left also appear on public pages, so every page is refreshed.
  revalidatePath("/", "layout");
}
