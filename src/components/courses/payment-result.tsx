import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/shared/link-button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { requireRole } from "@/lib/auth/session";
import { formatPrice } from "@/lib/format";
import { courses } from "@/lib/mock/courses";
import { enrollments } from "@/lib/mock/enrollments";
import { payments } from "@/lib/mock/payments";

type PaymentResultProps = {
  /** From the URL, so it can be anything. */
  enrollmentId: string | string[] | undefined;
  /** The heading and button to show when the enrollment is not paid. */
  pendingTitle: string;
  payLabel: string;
};

/**
 * The content of the payment success and cancel pages.
 * Anyone can open either URL, so it shows the saved status and not what the URL says.
 */
export async function PaymentResult({
  enrollmentId,
  pendingTitle,
  payLabel,
}: PaymentResultProps) {
  const user = await requireRole("student");
  const enrollment = enrollments.find(
    ({ id, studentId }) => id === enrollmentId && studentId === user.id
  );
  const course = courses.find(({ id }) => id === enrollment?.courseId);
  const payment = payments.find(
    (payment) => payment.enrollmentId === enrollment?.id
  );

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
    <Container className="max-w-2xl py-12 lg:py-16">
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
    </Container>
  );
}
