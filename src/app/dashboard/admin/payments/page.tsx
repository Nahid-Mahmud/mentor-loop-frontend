import type { Metadata } from "next";

import { requireRole } from "@/lib/auth/session";
import { toPageNumber } from "@/lib/page-number";

import { AdminPayments } from "./admin-payments";

export const metadata: Metadata = { title: "Payments" };

export default async function AdminPaymentsPage({
  searchParams,
}: PageProps<"/dashboard/admin/payments">) {
  const [params] = await Promise.all([searchParams, requireRole("admin")]);

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        Payments
      </h1>
      <AdminPayments page={toPageNumber(params.page)} />
    </>
  );
}
