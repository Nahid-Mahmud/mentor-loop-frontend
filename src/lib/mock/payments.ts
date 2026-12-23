import { courses } from "@/lib/mock/courses";
import { enrollments } from "@/lib/mock/enrollments";
import type { EnrollmentStatus, Payment, PaymentStatus } from "@/types";

const paymentStatus: Record<EnrollmentStatus, PaymentStatus> = {
  pending: "pending",
  paid: "paid",
  completed: "paid",
  cancelled: "failed",
};

/** One payment per enrollment. */
export const payments: Payment[] = enrollments.map((enrollment, index) => {
  const status = paymentStatus[enrollment.status];
  return {
    id: `payment-${index + 1}`,
    enrollmentId: enrollment.id,
    transactionId: status === "paid" ? `TXN-${100001 + index}` : null,
    amount: courses.find(({ id }) => id === enrollment.courseId)?.price ?? 0,
    status,
    createdAt: enrollment.enrolledAt,
  };
});
