import type { Metadata } from "next";

import { EnrollmentsChart } from "@/components/dashboard/enrollments-chart";
import { StatCard } from "@/components/dashboard/stat-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { requireRole } from "@/lib/auth/session";
import { formatMonth, formatPrice } from "@/lib/format";
import { courses } from "@/lib/mock/courses";
import { enrollments } from "@/lib/mock/enrollments";
import { payments } from "@/lib/mock/payments";
import { users } from "@/lib/mock/users";

export const metadata: Metadata = { title: "Admin dashboard" };

const MONTH_COUNT = 6;

export default async function AdminDashboardPage() {
  const user = await requireRole("admin");

  const revenue = payments
    .filter(({ status }) => status === "paid")
    .reduce((total, payment) => total + payment.amount, 0);

  // The last 6 months, oldest first. A month without enrollments shows as zero.
  const today = new Date();
  const enrollmentsPerMonth = Array.from({ length: MONTH_COUNT }, (_, index) => {
    const month = new Date(
      Date.UTC(
        today.getUTCFullYear(),
        today.getUTCMonth() - (MONTH_COUNT - 1 - index)
      )
    )
      .toISOString()
      .slice(0, 7);
    return {
      month: formatMonth(month),
      enrollments: enrollments.filter(({ enrolledAt }) =>
        enrolledAt.startsWith(month)
      ).length,
    };
  });

  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
          Overview
        </h1>
        <p className="text-muted-foreground">Welcome, {user.name}.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Users" value={users.length} />
        <StatCard label="Courses" value={courses.length} />
        <StatCard label="Enrollments" value={enrollments.length} />
        <StatCard label="Revenue" value={formatPrice(revenue)} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            <h2 className="text-lg font-semibold">Enrollments per month</h2>
          </CardTitle>
          <CardDescription>
            The last {MONTH_COUNT} months, with every enrollment status.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <EnrollmentsChart data={enrollmentsPerMonth} />
        </CardContent>
      </Card>
    </>
  );
}
