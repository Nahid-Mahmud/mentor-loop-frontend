import type { Metadata } from "next";
import Link from "next/link";

import { CancelEnrollmentButton } from "@/components/dashboard/cancel-enrollment-button";
import { DataTable } from "@/components/dashboard/data-table";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { LinkButton } from "@/components/shared/link-button";
import { PageLinks } from "@/components/shared/page-links";
import { buttonVariants } from "@/components/ui/button";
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
import { meetingLinks } from "@/lib/mock/meeting-links";
import { payments } from "@/lib/mock/payments";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Your enrollments" };

const enrollmentsPage = "/dashboard/student/enrollments";
const PAGE_SIZE = 10;

export default async function StudentEnrollmentsPage({
  searchParams,
}: PageProps<"/dashboard/student/enrollments">) {
  const [params, user] = await Promise.all([
    searchParams,
    requireRole("student"),
  ]);

  const rows = enrollments
    .filter((enrollment) => enrollment.studentId === user.id)
    .toSorted((a, b) => b.enrolledAt.localeCompare(a.enrolledAt))
    .map((enrollment) => ({
      enrollment,
      // Missing when the instructor deleted the course after this student cancelled.
      course: courses.find(({ id }) => id === enrollment.courseId),
      payment: payments.find(
        ({ enrollmentId }) => enrollmentId === enrollment.id
      ),
      // The link is private, so only paid students get it.
      meetingLink:
        enrollment.status === "paid"
          ? meetingLinks[enrollment.courseId]
          : undefined,
    }));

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
        Enrollments
      </h1>

      {rows.length === 0 ? (
        <Empty className="border py-16">
          <EmptyHeader>
            <EmptyTitle>
              <h2 className="text-lg font-semibold">No enrollments yet</h2>
            </EmptyTitle>
            <EmptyDescription>
              Courses appear here when you enroll in them.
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
              <TableHead>Course</TableHead>
              <TableHead>Enrolled</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Enrollment</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visibleRows.map(({ enrollment, course, payment, meetingLink }) => (
              // The fixed height keeps rows equal, with or without a button.
              <TableRow key={enrollment.id} className="h-14 pointer-coarse:h-17">
                <TableCell>
                  {course ? (
                    <Link
                      href={`/courses/${course.id}`}
                      className="rounded-sm font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center"
                    >
                      {course.title}
                    </Link>
                  ) : (
                    <span className="text-muted-foreground">
                      Course no longer available
                    </span>
                  )}
                </TableCell>
                <TableCell className="tabular-nums">
                  {formatDate(enrollment.enrolledAt)}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {payment && formatPrice(payment.amount)}
                </TableCell>
                <TableCell>
                  {payment && <StatusBadge status={payment.status} />}
                </TableCell>
                <TableCell>
                  <StatusBadge status={enrollment.status} />
                </TableCell>
                <TableCell>
                  {course && enrollment.status === "pending" && (
                    <div className="flex gap-2">
                      <LinkButton
                        href={`/checkout/${course.id}`}
                        aria-label={`Pay now for ${course.title}`}
                        className="h-8 px-3"
                      >
                        Pay now
                      </LinkButton>
                      <CancelEnrollmentButton
                        enrollmentId={enrollment.id}
                        courseTitle={course.title}
                      />
                    </div>
                  )}
                  {course &&
                    enrollment.status === "paid" &&
                    (meetingLink ? (
                      <LinkButton
                        href={meetingLink}
                        target="_blank"
                        rel="noreferrer"
                        variant="outline"
                        aria-label={`Join session for ${course.title}, opens in a new tab`}
                        className="h-8 px-3"
                      >
                        Join session
                      </LinkButton>
                    ) : (
                      <span className="text-muted-foreground">
                        Meeting link not added yet
                      </span>
                    ))}
                  {course && enrollment.status === "completed" && (
                    // A plain link, because next/link shows the loading page first and then
                    // does not scroll to the reviews.
                    <a
                      href={`/courses/${course.id}#reviews`}
                      aria-label={`Review ${course.title}`}
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "h-8 px-3 pointer-coarse:h-11"
                      )}
                    >
                      Review course
                    </a>
                  )}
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
            ? `${enrollmentsPage}?page=${pageNumber}`
            : enrollmentsPage
        }
      />
    </>
  );
}
