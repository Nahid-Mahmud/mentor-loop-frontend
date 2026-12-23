"use client";

import { DataTable } from "@/components/dashboard/data-table";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { PageLinks } from "@/components/shared/page-links";
import {
  Empty,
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
import { useGetPaymentsQuery } from "@/redux/features/payment/payment.api";

const paymentsPage = "/dashboard/admin/payments";
const PAGE_SIZE = 20;

/** One page of everyone's payments. */
export function AdminPayments({ page }: { page: number }) {
  const query = useGetPaymentsQuery({ page, limit: PAGE_SIZE });
  if (!query.currentData) {
    return (
      <QueryStatus query={query}>
        <TableSkeleton rows={10} />
      </QueryStatus>
    );
  }
  const { data: payments, meta } = query.currentData;

  return (
    <>
      {meta.total === 0 ? (
        <Empty className="border py-16">
          <EmptyHeader>
            <EmptyTitle>
              <h2 className="text-lg font-semibold">No payments yet</h2>
            </EmptyTitle>
            <EmptyDescription>
              Payments appear here when students enroll.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground tabular-nums">
            {meta.total} {meta.total === 1 ? "payment" : "payments"}
          </p>
          <DataTable>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Course</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map(({ student, course, ...payment }) => (
                <TableRow key={payment.id}>
                  <TableCell className="tabular-nums">
                    {payment.transactionId ?? (
                      <span className="text-muted-foreground">None</span>
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>
                    {course?.title ?? (
                      <span className="text-muted-foreground">
                        Course no longer available
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatPrice(payment.amount)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={payment.status} />
                  </TableCell>
                  <TableCell className="tabular-nums">
                    {formatDate(payment.createdAt)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </DataTable>
          <p className="text-sm text-muted-foreground">
            A payment gets a transaction ID when the student pays.
          </p>
        </div>
      )}

      <PageLinks
        page={meta.page}
        pageCount={meta.totalPages}
        pageHref={(pageNumber) =>
          pageNumber > 1 ? `${paymentsPage}?page=${pageNumber}` : paymentsPage
        }
      />
    </>
  );
}
