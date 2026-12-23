import type { Metadata } from "next";

import { PaymentResult } from "@/components/courses/payment-result";

export const metadata: Metadata = { title: "Payment status" };

export default async function PaymentCancelPage({
  searchParams,
}: PageProps<"/payment/cancel">) {
  const { enrollment } = await searchParams;
  return (
    <PaymentResult
      enrollmentId={enrollment}
      pendingTitle="Payment cancelled"
      payLabel="Try again"
    />
  );
}
