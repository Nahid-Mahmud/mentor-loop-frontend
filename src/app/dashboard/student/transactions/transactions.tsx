"use client";

import { DataTable } from "@/components/dashboard/data-table";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { LinkButton } from "@/components/shared/link-button";
import { PageLinks } from "@/components/shared/page-links";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate, formatPrice } from "@/lib/format";
import { QueryStatus } from "@/components/shared/query-status";
import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { useGetMyPaymentsQuery } from "@/redux/features/payment/payment.api";

const transactionsPage = "/dashboard/student/transactions";
const PAGE_SIZE = 10;

/** One page of the student's payments. */
export function Transactions({ page }: { page: number }) {
  const query = useGetMyPaymentsQuery({ page, limit: PAGE_SIZE });
  if (!query.currentData) {
    return (
      <QueryStatus query={query}>
        <TableSkeleton rows={PAGE_SIZE} />
      </QueryStatus>
    );
  }
  const { data: payments, meta } = query.currentData;

  return (
    <>
      {payments.length === 0 ? (
        <Empty className="border py-16">
          <EmptyHeader>
            <EmptyTitle>
              <h2 className="text-lg font-semibold">No transactions yet</h2>
            </EmptyTitle>
            <EmptyDescription>
              Your payments appear here when you enroll in a course.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <LinkButton href="/courses">Browse courses</LinkButton>
          </EmptyContent>
        </Empty>
      ) : (
        <DataTable>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction ID</TableHead>
              <TableHead>Course</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payments.map(({ course, ...payment }) => (
              <TableRow key={payment.id}>
                <TableCell className="tabular-nums">
                  {payment.transactionId ?? (
                    <span className="text-muted-foreground">None</span>
                  )}
                </TableCell>
                <TableCell className="font-medium">
                  {course?.title ?? (
                    <span className="font-normal text-muted-foreground">
                      Course no longer available
                    </span>
                  )}
                </TableCell>
                <TableCell className="tabular-nums">
                  {formatDate(payment.createdAt)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatPrice(payment.amount)}
                </TableCell>
                <TableCell>
                  <StatusBadge status={payment.status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </DataTable>
      )}

      <PageLinks
        page={meta.page}
        pageCount={meta.totalPages}
        pageHref={(pageNumber) =>
          pageNumber > 1
            ? `${transactionsPage}?page=${pageNumber}`
            : transactionsPage
        }
      />
    </>
  );
}
