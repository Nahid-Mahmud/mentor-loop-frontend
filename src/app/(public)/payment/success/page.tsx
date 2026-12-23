import type { Metadata } from "next";

import { PaymentResult } from "@/components/courses/payment-result";

export const metadata: Metadata = { title: "Payment status" };

export default async function PaymentSuccessPage({
  searchParams,
}: PageProps<"/payment/success">) {
  const { enrollment } = await searchParams;
  return (
    <PaymentResult
      enrollmentId={enrollment}
      pendingTitle="Payment not confirmed"
      payLabel="Pay now"
    />
  );
}
