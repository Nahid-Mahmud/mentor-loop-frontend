import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CheckoutButtons } from "@/components/courses/checkout-buttons";
import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/shared/link-button";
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
import { requireRole } from "@/lib/auth/session";
import { findActiveEnrollment } from "@/lib/enrollments/active-enrollment";
import { formatPrice, getScheduleRows } from "@/lib/format";
import { courses } from "@/lib/mock/courses";
import { payments } from "@/lib/mock/payments";

export const metadata: Metadata = { title: "Checkout" };

export default async function CheckoutPage({
  params,
}: PageProps<"/checkout/[courseId]">) {
  const [{ courseId }, user] = await Promise.all([
    params,
    requireRole("student"),
  ]);
  const course = courses.find(({ id }) => id === courseId);
  if (!course) notFound();

  const enrollment = findActiveEnrollment(user.id, course.id);
  const isEnrolled = !!enrollment && enrollment.status !== "pending";
  // A pending enrollment already holds a seat, so it can be paid even when the course is full.
  const isFull = !enrollment && course.seatsTaken >= course.totalSeats;

  // The price can change after a student enrolls. They pay the price they enrolled at.
  const amount =
    payments.find(({ enrollmentId }) => enrollmentId === enrollment?.id)
      ?.amount ?? course.price;

  return (
    <Container className="flex max-w-2xl flex-col gap-6 py-12 lg:py-16">
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        Checkout
      </h1>

      {isEnrolled || isFull ? (
        <Empty className="border py-16">
          <EmptyHeader>
            <EmptyTitle>
              <h2 className="text-lg font-semibold">
                {isEnrolled
                  ? "You are already enrolled"
                  : "This course is full"}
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
      ) : (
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
                If you cancel the payment, you keep your seat and can pay later
                from My courses.
              </li>
              <li>You can cancel an enrollment only before you pay for it.</li>
              <li>This is a demo, so no real money is charged.</li>
            </ul>
          </CardContent>
          <CardFooter>
            <CheckoutButtons
              courseId={course.id}
              payLabel={`Pay ${formatPrice(amount)}`}
            />
          </CardFooter>
        </Card>
      )}
    </Container>
  );
}
