import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminPaymentsLoading() {
  return (
    <>
      <Skeleton className="h-8 w-36 md:h-9" />
      <TableSkeleton rows={20} />
    </>
  );
}
