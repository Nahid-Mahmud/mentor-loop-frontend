import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function InstructorDashboardLoading() {
  return (
    <>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-40 md:h-9" />
        <Skeleton className="h-6 w-64 max-w-full" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Skeleton className="h-[89px] rounded-xl" />
        <Skeleton className="h-[89px] rounded-xl" />
        <Skeleton className="h-[89px] rounded-xl" />
      </div>
      <div className="flex flex-col gap-4">
        <Skeleton className="h-7 w-44" />
        <TableSkeleton />
      </div>
    </>
  );
}
