"use client";

import { useState } from "react";
import { LoaderCircleIcon } from "lucide-react";

import { LinkButton } from "@/components/shared/link-button";
import { QueryStatus } from "@/components/shared/query-status";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { formatPrice, getScheduleRows } from "@/lib/format";
import { getErrorMessage, getErrorStatus } from "@/redux/errors";
import {
  useCheckoutEnrollmentMutation,
  useCreateEnrollmentMutation,
  useGetEnrollmentByCourseQuery,
} from "@/redux/features/enrollment/enrollment.api";
import type { Course } from "@/types";

/** The course to pay for, with a button that opens the Stripe page. */
export function Checkout({ course }: { course: Course }) {
  const query = useGetEnrollmentByCourseQuery(course.id);
  const [createEnrollment, { isLoading: isEnrolling }] =
    useCreateEnrollmentMutation();
  const [checkoutEnrollment, { isLoading: isOpening }] =
    useCheckoutEnrollmentMutation();
  const [error, setError] = useState("");
  const isPending = isEnrolling || isOpening;

  async function handlePay() {
    setError("");
    try {
      // Takes a seat, or returns the unpaid enrollment that already holds one.
      const enrollment = await createEnrollment({
        courseId: course.id,
      }).unwrap();
      const checkout = await checkoutEnrollment(enrollment.data.id).unwrap();
      window.location.assign(checkout.data.url);
    } catch (error) {
      setError(
        getErrorMessage(
          error,
          "The payment page did not open. Check your connection and try again."
        )
      );
    }
  }

  // 404 means not enrolled. After a cancellation, the old enrollment is still in `data`.
  const isNotEnrolled = getErrorStatus(query.error) === 404;
  if (!query.data && !isNotEnrolled) {
    return (
      <QueryStatus query={query}>
        <Skeleton className="h-96 rounded-xl" />
      </QueryStatus>
    );
  }

  const enrollment = isNotEnrolled ? undefined : query.data?.data;
  const isEnrolled = !!enrollment && enrollment.status !== "pending";
  // A pending enrollment already holds a seat, so it can be paid even when the course is full.
  // While the button works, the last seat can be the one that this student just took.
  const isFull =
    !enrollment && !isPending && course.seatsTaken >= course.totalSeats;

  if (isEnrolled || isFull) {
    return (
      <Empty className="border py-16">
        <EmptyHeader>
          <EmptyTitle>
            <h2 className="text-lg font-semibold">
              {isEnrolled ? "You are already enrolled" : "This course is full"}
            </h2>
          </EmptyTitle>
          <EmptyDescription>
            {isEnrolled
              ? `You already paid for "${course.title}".`
              : `"${course.title}" has no seats left.`}
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          {isEnrolled ? (
            <LinkButton href={`/dashboard/student/courses/${course.id}`}>
              Go to your course
            </LinkButton>
          ) : (
            <LinkButton href="/courses">Browse courses</LinkButton>
          )}
        </EmptyContent>
      </Empty>
    );
  }

  // The price can change after a student enrolls. They pay the price they enrolled at.
  const amount = enrollment?.payment?.amount ?? course.price;

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="text-lg font-semibold">{course.title}</h2>
        </CardTitle>
        <CardDescription>
          {course.level} level, taught by {course.instructor.name}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <dl className="divide-y border-y">
          {getScheduleRows(course.schedule).map(({ label, value }) => (
            <div key={label} className="grid grid-cols-[7rem_1fr] gap-4 py-3">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium tabular-nums">{value}</dd>
            </div>
          ))}
          <div className="grid grid-cols-[7rem_1fr] items-baseline gap-4 py-3">
            <dt className="text-muted-foreground">Total</dt>
            <dd className="text-lg font-semibold tabular-nums">
              {formatPrice(amount)}
            </dd>
          </div>
        </dl>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-muted-foreground">
          <li>You get the meeting link after your payment is confirmed.</li>
          <li>
            If you cancel the payment, you keep your seat and can pay later from
            My courses.
          </li>
          <li>You can cancel an enrollment only before you pay for it.</li>
          <li>This is a demo, so no real money is charged.</li>
        </ul>
      </CardContent>
      <CardFooter>
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              disabled={isPending}
              onClick={handlePay}
              className="h-10 px-4 tabular-nums hover:bg-primary-deep pointer-coarse:h-11"
            >
              {isPending && (
                <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
              )}
              {isPending ? "Opening payment" : `Pay ${formatPrice(amount)}`}
            </Button>
            <LinkButton href={`/courses/${course.id}`} variant="outline">
              Back to course
            </LinkButton>
          </div>
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        </div>
      </CardFooter>
    </Card>
  );
}
