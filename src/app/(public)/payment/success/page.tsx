import type { Metadata } from "next";

import { PaymentSuccess } from "@/components/courses/payment-result";
import { Container } from "@/components/layout/container";
import { requireRole } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Payment status" };

export default async function PaymentSuccessPage({
  searchParams,
}: PageProps<"/payment/success">) {
  const [{ enrollment }] = await Promise.all([
    searchParams,
    requireRole("student"),
  ]);

  return (
    <Container className="max-w-2xl py-12 lg:py-16">
      <PaymentSuccess enrollmentId={String(enrollment)} />
    </Container>
  );
}
