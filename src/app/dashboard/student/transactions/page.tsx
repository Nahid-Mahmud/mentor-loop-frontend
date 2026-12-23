import type { Metadata } from "next";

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
import { requireRole } from "@/lib/auth/session";
import { formatDate, formatPrice } from "@/lib/format";
import { courses } from "@/lib/mock/courses";
import { enrollments } from "@/lib/mock/enrollments";
import { payments } from "@/lib/mock/payments";

export const metadata: Metadata = { title: "Transaction history" };

const transactionsPage = "/dashboard/student/transactions";
const PAGE_SIZE = 10;

export default async function StudentTransactionsPage({
  searchParams,
}: PageProps<"/dashboard/student/transactions">) {
  const [params, user] = await Promise.all([
    searchParams,
    requireRole("student"),
  ]);

  const rows = payments
    .flatMap((payment) => {
      const enrollment = enrollments.find(
        ({ id }) => id === payment.enrollmentId
      );
      if (enrollment?.studentId !== user.id) return [];
      return {
        payment,
        // Missing when the instructor deleted the course after this student cancelled.
        course: courses.find(({ id }) => id === enrollment.courseId),
      };
    })
    .toSorted((a, b) => b.payment.createdAt.localeCompare(a.payment.createdAt));

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  // Keep the page number between 1 and the last page.
  const page = Math.min(
    Math.max(1, Math.trunc(Number(params.page)) || 1),
    pageCount
  );
  const visibleRows = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        Transaction history
      </h1>

      {rows.length === 0 ? (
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
            {visibleRows.map(({ payment, course }) => (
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
        page={page}
        pageCount={pageCount}
        pageHref={(pageNumber) =>
          pageNumber > 1
            ? `${transactionsPage}?page=${pageNumber}`
            : transactionsPage
        }
      />
    </>
  );
}
