"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getSession } from "@/lib/auth/session";
import { findActiveEnrollment } from "@/lib/enrollments/active-enrollment";
import { courses } from "@/lib/mock/courses";
import { enrollments } from "@/lib/mock/enrollments";
import { payments } from "@/lib/mock/payments";
import type { Enrollment, Payment } from "@/types";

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

/**
 * Returns the student's unpaid enrollment and its payment, and creates them on the first try.
 * Returns an error message if the student cannot pay for this course.
 */
async function startPayment(
  courseId: string
): Promise<{ error: string } | { enrollment: Enrollment; payment: Payment }> {
  // Anyone can send a request to the actions below, so this repeats the checks the page makes.
  const user = await getSession();
  if (user?.role !== "student") {
    return { error: "Log in as a student to enroll in a course." };
  }
  const course = courses.find(({ id }) => id === courseId);
  if (!course) return { error: "This course no longer exists." };

  const existing = findActiveEnrollment(user.id, course.id);
  if (existing) {
    const payment = payments.find(
      ({ enrollmentId }) => enrollmentId === existing.id
    );
    if (existing.status !== "pending" || !payment) {
      return { error: "You are already enrolled in this course." };
    }
    return { enrollment: existing, payment };
  }

  if (course.seatsTaken >= course.totalSeats) {
    return { error: "This course has no seats left." };
  }

  const today = new Date().toISOString().slice(0, 10);
  const enrollment: Enrollment = {
    id: crypto.randomUUID(),
    studentId: user.id,
    courseId: course.id,
    status: "pending",
    enrolledAt: today,
  };
  const payment: Payment = {
    id: crypto.randomUUID(),
    enrollmentId: enrollment.id,
    transactionId: null,
    amount: course.price,
    status: "pending",
    createdAt: today,
  };
  enrollments.push(enrollment);
  payments.push(payment);
  // The seat is held while the payment is pending.
  course.seatsTaken += 1;
  return { enrollment, payment };
}

/**
 * Pays for a course and opens the success page. Returns an error message if it cannot.
 * There is no payment gateway yet, so every payment succeeds. Later, only the server may
 * mark a payment as paid, after it checks the payment with the gateway.
 */
export async function payForCourse(courseId: string) {
  const result = await startPayment(courseId);
  if ("error" in result) return result;

  const { enrollment, payment } = result;
  payment.status = "paid";
  // The mock payments use the same numbering, so every id is different.
  payment.transactionId = `TXN-${100001 + payments.indexOf(payment)}`;
  enrollment.status = "paid";

  // The seats left also appear on public pages, so every page is refreshed.
  revalidatePath("/", "layout");
  redirect(`/payment/success?enrollment=${enrollment.id}`);
}

/**
 * Leaves the enrollment pending, so the student can pay later, and opens the cancel page.
 * This is what happens when a student leaves a payment gateway without paying.
 */
export async function cancelPayment(courseId: string) {
  const result = await startPayment(courseId);
  if ("error" in result) return result;

  revalidatePath("/", "layout");
  redirect(`/payment/cancel?enrollment=${result.enrollment.id}`);
}
