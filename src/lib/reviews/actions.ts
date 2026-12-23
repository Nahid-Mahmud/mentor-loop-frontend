"use server";

import { revalidatePath } from "next/cache";

import { getSession } from "@/lib/auth/session";
import { findActiveEnrollment } from "@/lib/enrollments/active-enrollment";
import { reviews } from "@/lib/mock/reviews";
import { reviewSchema, type ReviewValues } from "@/lib/validations/review";

/**
 * Saves the student's review of a course. A student has one review per course,
 * so this updates the review if there is one. Returns an error message if it cannot.
 */
export async function saveReview(courseId: string, values: ReviewValues) {
  // Anyone can send a request to this function, so it repeats the checks the page makes.
  const user = await getSession();
  if (user?.role !== "student") {
    return { error: "Log in as a student to write a review." };
  }

  const parsed = reviewSchema.safeParse(values);
  if (!parsed.success) {
    return { error: "Some details are not valid. Check the form and try again." };
  }

  const enrollment = findActiveEnrollment(user.id, courseId);
  if (!enrollment || enrollment.status === "pending") {
    return { error: "Only students who paid for this course can review it." };
  }

  const review = reviews.find(
    (review) => review.studentId === user.id && review.courseId === courseId
  );
  if (review) {
    Object.assign(review, parsed.data);
  } else {
    reviews.push({
      ...parsed.data,
      id: crypto.randomUUID(),
      studentId: user.id,
      courseId,
      createdAt: new Date().toISOString().slice(0, 10),
    });
  }
  revalidatePath(`/courses/${courseId}`);
}

/** Deletes one of the student's own reviews. Returns an error message if it cannot. */
export async function deleteReview(id: string) {
  // Anyone can send a request to this function, so it repeats the checks the page makes.
  const user = await getSession();
  if (user?.role !== "student") {
    return { error: "Log in as a student to delete a review." };
  }

  const index = reviews.findIndex(
    (review) => review.id === id && review.studentId === user.id
  );
  if (index === -1) return { error: "This review no longer exists." };

  const [{ courseId }] = reviews.splice(index, 1);
  revalidatePath(`/courses/${courseId}`);
}
