import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function StudentTransactionsLoading() {
  return (
    <>
      <Skeleton className="h-8 w-64 md:h-9" />
      <TableSkeleton rows={10} />
    </>
  );
}
