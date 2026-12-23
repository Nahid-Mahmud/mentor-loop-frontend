import { enrollments } from "@/lib/mock/enrollments";

/**
 * The student's enrollment in a course, unless it was cancelled.
 * A student can have only one, so this decides whether they can enroll.
 */
export function findActiveEnrollment(studentId: string, courseId: string) {
  return enrollments.find(
    (enrollment) =>
      enrollment.studentId === studentId &&
      enrollment.courseId === courseId &&
      enrollment.status !== "cancelled"
  );
}
