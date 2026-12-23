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
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  useGetCourseEnrollmentsQuery,
  useGetMyProfileQuery,
} from "@/redux/features/instructor/instructor.api";
import { useGetInstructorStatsQuery } from "@/redux/features/stats/stats.api";

/** The numbers and the latest enrollments of the instructor's own courses. */
export function InstructorOverview() {
  const statsQuery = useGetInstructorStatsQuery();
  const enrollmentsQuery = useGetCourseEnrollmentsQuery({ limit: 5 });
  const { data: profile } = useGetMyProfileQuery();
  const stats = statsQuery.data?.data;
  const latestEnrollments = enrollmentsQuery.data?.data ?? [];

  return (
    <>
      {profile && !profile.data.bio && (
        <Card>
          <CardHeader>
            <CardTitle>
              <h2 className="text-lg font-semibold">Fill in your profile</h2>
            </CardTitle>
            <CardDescription>
              Students do not see you on the Instructors page until you add your
              expertise and a short bio.
            </CardDescription>
            <CardAction>
              <LinkButton href="/dashboard/instructor/profile">
                Fill in profile
              </LinkButton>
            </CardAction>
          </CardHeader>
        </Card>
      )}

      {stats ? (
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Courses" value={stats.courses} />
          <StatCard label="Paid students" value={stats.paidStudents} />
          <StatCard label="Revenue" value={formatPrice(stats.revenue)} />
        </div>
      ) : (
        <QueryStatus query={statsQuery}>
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCardSkeletons count={3} />
          </div>
        </QueryStatus>
      )}

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">Latest enrollments</h2>
          {latestEnrollments.length > 0 && (
            <LinkButton href="/dashboard/instructor/students" variant="outline">
              View all students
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
                {stats?.courses === 0
                  ? "Create a course so students can enroll."
                  : "Students appear here when they enroll in your courses."}
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <LinkButton
                href="/dashboard/instructor/courses"
                variant="outline"
              >
                Go to courses
              </LinkButton>
            </EmptyContent>
          </Empty>
        ) : (
          <DataTable>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Enrolled</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {latestEnrollments.map((enrollment) => (
                <TableRow key={enrollment.id}>
                  <TableCell className="font-medium">
                    {enrollment.student.name}
                  </TableCell>
                  <TableCell>{enrollment.course.title}</TableCell>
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
