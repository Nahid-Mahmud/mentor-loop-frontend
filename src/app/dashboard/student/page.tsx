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

export const metadata: Metadata = { title: "Student dashboard" };

export default async function StudentDashboardPage() {
  const user = await requireRole("student");

  const ownEnrollments = enrollments.filter(
    (enrollment) => enrollment.studentId === user.id
  );
  const completedCount = ownEnrollments.filter(
    ({ status }) => status === "completed"
  ).length;
  const paidCount = ownEnrollments.filter(
    ({ status }) => status === "paid"
  ).length;
  const totalSpent = payments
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
        {/* A pending enrollment is not counted until it is paid. */}
        <StatCard label="Enrolled courses" value={paidCount + completedCount} />
        <StatCard label="Completed courses" value={completedCount} />
        <StatCard label="Total spent" value={formatPrice(totalSpent)} />
      </div>

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">Latest enrollments</h2>
          {latestEnrollments.length > 0 && (
            <LinkButton href="/dashboard/student/enrollments" variant="outline">
              View all enrollments
            </LinkButton>
          )}
        </div>
        {latestEnrollments.length === 0 ? (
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
                    {courses.find(({ id }) => id === enrollment.courseId)
                      ?.title ?? "Course no longer available"}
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
