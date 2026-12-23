import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function InstructorCoursesLoading() {
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-8 w-32 md:h-9" />
        <Skeleton className="h-10 w-28" />
      </div>
      <TableSkeleton rows={3} />
    </>
  );
}
