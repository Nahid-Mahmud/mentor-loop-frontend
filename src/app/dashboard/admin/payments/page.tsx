import type { Metadata } from "next";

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
import { requireRole } from "@/lib/auth/session";
import { formatDate, formatPrice } from "@/lib/format";
import { courses } from "@/lib/mock/courses";
import { enrollments } from "@/lib/mock/enrollments";
import { payments } from "@/lib/mock/payments";
import { users } from "@/lib/mock/users";

export const metadata: Metadata = { title: "Payments" };

const paymentsPage = "/dashboard/admin/payments";
const PAGE_SIZE = 20;

export default async function AdminPaymentsPage({
  searchParams,
}: PageProps<"/dashboard/admin/payments">) {
  const [params] = await Promise.all([searchParams, requireRole("admin")]);

  const pageCount = Math.max(1, Math.ceil(payments.length / PAGE_SIZE));
  // Keep the page number between 1 and the last page.
  const page = Math.min(
    Math.max(1, Math.trunc(Number(params.page)) || 1),
    pageCount
  );
  const rows = payments
    .toSorted((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
    .map((payment) => {
      const enrollment = enrollments.find(
        ({ id }) => id === payment.enrollmentId
      );
      return {
        payment,
        student: users.find(({ id }) => id === enrollment?.studentId),
        // Missing when the instructor deleted the course after its students cancelled.
        course: courses.find(({ id }) => id === enrollment?.courseId),
      };
    });

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        Payments
      </h1>

      {payments.length === 0 ? (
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
            {payments.length} {payments.length === 1 ? "payment" : "payments"}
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
              {rows.map(({ payment, student, course }) => (
                <TableRow key={payment.id}>
                  <TableCell className="tabular-nums">
                    {payment.transactionId ?? (
                      <span className="text-muted-foreground">None</span>
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{student?.name}</TableCell>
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
        page={page}
        pageCount={pageCount}
        pageHref={(pageNumber) =>
          pageNumber > 1 ? `${paymentsPage}?page=${pageNumber}` : paymentsPage
        }
      />
    </>
  );
}
