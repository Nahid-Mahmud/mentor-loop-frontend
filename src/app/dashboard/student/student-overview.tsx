"use client";

import { DataTable } from "@/components/dashboard/data-table";
import { StatCard, StatCardSkeletons } from "@/components/dashboard/stat-card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { LinkButton } from "@/components/shared/link-button";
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
import {
  useGetEnrollmentSummaryQuery,
  useGetMyEnrollmentsQuery,
} from "@/redux/features/enrollment/enrollment.api";

/** The numbers and the latest enrollments of the student. */
export function StudentOverview() {
  const summaryQuery = useGetEnrollmentSummaryQuery();
  const enrollmentsQuery = useGetMyEnrollmentsQuery();
  const summary = summaryQuery.data?.data;
  // The backend sends the newest first.
  const latestEnrollments = enrollmentsQuery.data?.data.slice(0, 5) ?? [];

  return (
    <>
      {summary ? (
        <div className="grid gap-4 sm:grid-cols-3">
          {/* A pending enrollment is not counted until it is paid. */}
          <StatCard label="Enrolled courses" value={summary.enrolledCourses} />
          <StatCard
            label="Completed courses"
            value={summary.completedCourses}
          />
          <StatCard
            label="Total spent"
            value={formatPrice(summary.totalSpent)}
          />
        </div>
      ) : (
        <QueryStatus query={summaryQuery}>
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCardSkeletons count={3} />
          </div>
        </QueryStatus>
      )}

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">Latest enrollments</h2>
          {latestEnrollments.length > 0 && (
            <LinkButton href="/dashboard/student/courses" variant="outline">
              View my courses
            </LinkButton>
          )}
        </div>
        {!enrollmentsQuery.data ? (
          <QueryStatus query={enrollmentsQuery}>
            <TableSkeleton />
          </QueryStatus>
        ) : latestEnrollments.length === 0 ? (
          <Empty className="border py-16">
            <EmptyHeader>
              <EmptyTitle>No enrollments yet</EmptyTitle>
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
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {latestEnrollments.map((enrollment) => (
                <TableRow key={enrollment.id}>
                  <TableCell className="font-medium">
                    {enrollment.course?.title ?? "Course no longer available"}
                  </TableCell>
                  <TableCell className="tabular-nums">
                    {formatDate(enrollment.enrolledAt)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={enrollment.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </DataTable>
        )}
      </section>
    </>
  );
}
