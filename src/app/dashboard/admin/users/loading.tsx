import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminUsersLoading() {
  return (
    <>
      <Skeleton className="h-8 w-24 md:h-9" />
      <Skeleton className="h-16 sm:w-96" />
      <TableSkeleton rows={10} />
    </>
  );
}
