import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function StudentEnrollmentsLoading() {
  return (
    <>
      <Skeleton className="h-8 w-40 md:h-9" />
      <TableSkeleton rows={10} />
    </>
  );
}
