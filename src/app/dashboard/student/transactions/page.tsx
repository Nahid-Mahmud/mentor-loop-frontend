import type { Metadata } from "next";

import { requireRole } from "@/lib/auth/session";
import { toPageNumber } from "@/lib/page-number";

import { Transactions } from "./transactions";

export const metadata: Metadata = { title: "Transaction history" };

export default async function StudentTransactionsPage({
  searchParams,
}: PageProps<"/dashboard/student/transactions">) {
  const [params] = await Promise.all([searchParams, requireRole("student")]);

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        Transaction history
      </h1>
      <Transactions page={toPageNumber(params.page)} />
    </>
  );
}
