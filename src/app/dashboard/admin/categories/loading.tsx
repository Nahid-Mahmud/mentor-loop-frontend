import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminCategoriesLoading() {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Skeleton className="h-8 w-36 md:h-9" />
        <Skeleton className="h-10 w-32" />
      </div>
      <TableSkeleton />
    </>
  );
}
