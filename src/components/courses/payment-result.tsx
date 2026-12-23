"use client";

import { useEffect } from "react";

import { LinkButton } from "@/components/shared/link-button";
import { QueryStatus } from "@/components/shared/query-status";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { formatPrice } from "@/lib/format";
import { getErrorStatus } from "@/redux/errors";
import {
  useConfirmPaymentMutation,
  useGetMyEnrollmentQuery,
  type OwnEnrollment,
} from "@/redux/features/enrollment/enrollment.api";

// Anyone can open the success and cancel pages, so both show the saved status and not what
// the URL says. The id also comes from the URL, so it can be anything.

/** For the page after a payment. It asks the backend to check with Stripe first. */
export function PaymentSuccess({ enrollmentId }: { enrollmentId: string }) {
  const [confirmPayment, { data, error, isLoading }] =
    useConfirmPaymentMutation();

  // A second call is safe, because the backend changes only a payment that is still pending.
  useEffect(() => {
    confirmPayment(enrollmentId);
  }, [confirmPayment, enrollmentId]);

  if (!data && getErrorStatus(error) !== 404) {
    return (
      <QueryStatus
        query={{
          error,
          isFetching: isLoading,
          refetch: () => confirmPayment(enrollmentId),
        }}
      >
        <Skeleton className="h-64 rounded-xl" />
      </QueryStatus>
    );
  }
  return (
    <PaymentResult
      enrollment={data?.data}
      pendingTitle="Payment not confirmed"
      payLabel="Pay now"
    />
  );
}

/** For the page after the student leaves Stripe without paying. */
export function PaymentCancel({ enrollmentId }: { enrollmentId: string }) {
  const query = useGetMyEnrollmentQuery(enrollmentId);

  if (!query.data && getErrorStatus(query.error) !== 404) {
    return (
      <QueryStatus query={query}>
        <Skeleton className="h-64 rounded-xl" />
      </QueryStatus>
    );
  }
  return (
    <PaymentResult
      enrollment={query.data?.data}
      pendingTitle="Payment cancelled"
      payLabel="Try again"
    />
  );
}

type PaymentResultProps = {
  /** Leave it out when the student has no such enrollment. */
  enrollment?: OwnEnrollment;
  /** The heading and button to show when the enrollment is not paid. */
  pendingTitle: string;
  payLabel: string;
};

function PaymentResult({
  enrollment,
  pendingTitle,
  payLabel,
}: PaymentResultProps) {
  const course = enrollment?.course;
  const payment = enrollment?.payment;

  let title = "Payment not found";
  let description = "The link may be wrong. Check your transactions instead.";
  if (enrollment && course && payment) {
    if (enrollment.status === "pending") {
      title = pendingTitle;
      description = `You have a seat in "${course.title}", but it is not paid yet. Pay ${formatPrice(payment.amount)} to get the meeting link.`;
    } else if (enrollment.status === "cancelled") {
      title = "This enrollment was cancelled";
      description = `You no longer have a seat in "${course.title}".`;
    } else {
      title = "Payment confirmed";
      description = `You paid ${formatPrice(payment.amount)} for "${course.title}". Your transaction ID is ${payment.transactionId}.`;
    }
  }
  const canPay = course && enrollment?.status === "pending";
  const hasCourse = course && enrollment && enrollment.status !== "cancelled";

  return (
    <Empty className="border py-16">
      <EmptyHeader>
        <EmptyTitle>
          <h1 className="text-lg font-semibold">{title}</h1>
        </EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="flex-row flex-wrap justify-center">
        {canPay && (
          <LinkButton href={`/checkout/${course.id}`}>{payLabel}</LinkButton>
        )}
        <LinkButton
          href={
            hasCourse
              ? `/dashboard/student/courses/${course.id}`
              : "/dashboard/student/transactions"
          }
          variant={canPay ? "outline" : "default"}
        >
          {hasCourse ? "Go to your course" : "View transactions"}
        </LinkButton>
      </EmptyContent>
    </Empty>
  );
}
