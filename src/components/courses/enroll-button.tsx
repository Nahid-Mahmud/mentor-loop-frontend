"use client";

import { LinkButton } from "@/components/shared/link-button";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getErrorStatus } from "@/redux/errors";
import { useGetEnrollmentByCourseQuery } from "@/redux/features/enrollment/enrollment.api";
import type { Role } from "@/types";

type EnrollButtonProps = {
  courseId: string;
  isFull: boolean;
  /** Leave it out for a guest. */
  role?: Role;
};

/** The next step for this visitor: enroll, pay, or see the enrollment they have. */
export function EnrollButton({ courseId, isFull, role }: EnrollButtonProps) {
  const query = useGetEnrollmentByCourseQuery(courseId, {
    skip: role !== "student",
  });

  if (role && role !== "student") {
    return (
      <>
        <Button disabled className="h-11 w-full">
          Enroll
        </Button>
        <p>Only student accounts can enroll.</p>
      </>
    );
  }
  if (query.isLoading) return <Skeleton className="h-11 w-full" />;

  // 404 means not enrolled. After a cancellation, the old enrollment is still in `data`.
  const enrollment =
    getErrorStatus(query.error) === 404 ? undefined : query.data?.data;
  if (enrollment?.status === "pending") {
    return (
      <>
        <LinkButton href={`/checkout/${courseId}`} className="h-11 w-full">
          Pay now
        </LinkButton>
        <p>Your enrollment is waiting for payment.</p>
      </>
    );
  }
  if (enrollment) {
    return (
      <>
        <LinkButton
          href={`/dashboard/student/courses/${courseId}`}
          className="h-11 w-full"
        >
          Go to your course
        </LinkButton>
        <p>You are enrolled in this course.</p>
      </>
    );
  }

  if (isFull) {
    return (
      <Button disabled className="h-11 w-full">
        Full
      </Button>
    );
  }
  return (
    // proxy.ts sends guests to the login page, and login brings them back to checkout.
    <LinkButton href={`/checkout/${courseId}`} className="h-11 w-full">
      Enroll
    </LinkButton>
  );
}
