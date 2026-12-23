"use client";

import { EnrollmentsChart } from "@/components/dashboard/enrollments-chart";
import { StatCard, StatCardSkeletons } from "@/components/dashboard/stat-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatMonth, formatPrice } from "@/lib/format";
import { QueryStatus } from "@/components/shared/query-status";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetAdminStatsQuery } from "@/redux/features/stats/stats.api";

/** The numbers of the whole site, with a chart of the last months. */
export function AdminOverview() {
  const query = useGetAdminStatsQuery();
  if (!query.data) {
    return (
      <QueryStatus query={query}>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCardSkeletons count={4} />
        </div>
        <Skeleton className="h-96 rounded-xl" />
      </QueryStatus>
    );
  }
  const stats = query.data.data;
  const enrollmentsPerMonth = stats.enrollmentsPerMonth.map(
    ({ month, enrollments }) => ({ month: formatMonth(month), enrollments })
  );

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Users" value={stats.users} />
        <StatCard label="Courses" value={stats.courses} />
        <StatCard label="Enrollments" value={stats.enrollments} />
        <StatCard label="Revenue" value={formatPrice(stats.revenue)} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            <h2 className="text-lg font-semibold">Enrollments per month</h2>
          </CardTitle>
          <CardDescription>
            The last {enrollmentsPerMonth.length} months, with every enrollment
            status.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <EnrollmentsChart data={enrollmentsPerMonth} />
        </CardContent>
      </Card>
    </>
  );
}
