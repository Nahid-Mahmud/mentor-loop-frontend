import type { Metadata } from "next";

import { DataTable } from "@/components/dashboard/data-table";
import { StatCard } from "@/components/dashboard/stat-card";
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
import { requireRole } from "@/lib/auth/session";
import { formatDate, formatPrice } from "@/lib/format";
import { courses } from "@/lib/mock/courses";
import { enrollments } from "@/lib/mock/enrollments";
import { payments } from "@/lib/mock/payments";
import { users } from "@/lib/mock/users";

export const metadata: Metadata = { title: "Instructor dashboard" };

export default async function InstructorDashboardPage() {
  const user = await requireRole("instructor");

  const ownCourses = courses.filter(
    (course) => course.instructor.id === user.id
  );
  const ownEnrollments = enrollments.filter((enrollment) =>
    ownCourses.some((course) => course.id === enrollment.courseId)
  );

  // A student in two courses counts once.
  const studentIds = new Set(
    ownEnrollments
      .filter(({ status }) => status === "paid" || status === "completed")
      .map((enrollment) => enrollment.studentId)
  );
  const revenue = payments
    .filter(
      (payment) =>
        payment.status === "paid" &&
        ownEnrollments.some(({ id }) => id === payment.enrollmentId)
    )
    .reduce((total, payment) => total + payment.amount, 0);

  const latestEnrollments = ownEnrollments
    .toSorted((a, b) => b.enrolledAt.localeCompare(a.enrolledAt))
    .slice(0, 5);

  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
          Overview
        </h1>
        <p className="text-muted-foreground">Welcome, {user.name}.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Courses" value={ownCourses.length} />
        <StatCard label="Paid students" value={studentIds.size} />
        <StatCard label="Revenue" value={formatPrice(revenue)} />
      </div>

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">Latest enrollments</h2>
          {latestEnrollments.length > 0 && (
            <LinkButton href="/dashboard/instructor/students" variant="outline">
              View all students
            </LinkButton>
          )}
        </div>
        {latestEnrollments.length === 0 ? (
          <Empty className="border py-16">
            <EmptyHeader>
              <EmptyTitle>No enrollments yet</EmptyTitle>
              <EmptyDescription>
                {ownCourses.length === 0
                  ? "Create a course so students can enroll."
                  : "Students appear here when they enroll in your courses."}
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <LinkButton href="/dashboard/instructor/courses" variant="outline">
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
                    {users.find(({ id }) => id === enrollment.studentId)?.name}
                  </TableCell>
                  <TableCell>
                    {
                      ownCourses.find(({ id }) => id === enrollment.courseId)
                        ?.title
                    }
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
