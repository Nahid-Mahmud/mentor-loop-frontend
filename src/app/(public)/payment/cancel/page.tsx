import type { Metadata } from "next";

import { PaymentCancel } from "@/components/courses/payment-result";
import { Container } from "@/components/layout/container";
import { requireRole } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Payment status" };

export default async function PaymentCancelPage({
  searchParams,
}: PageProps<"/payment/cancel">) {
  const [{ enrollment }] = await Promise.all([
    searchParams,
    requireRole("student"),
  ]);

  return (
    <Container className="max-w-2xl py-12 lg:py-16">
      <PaymentCancel enrollmentId={String(enrollment)} />
    </Container>
  );
}
