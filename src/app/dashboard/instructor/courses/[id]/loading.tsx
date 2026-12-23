import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function InstructorCourseLoading() {
  return (
    <>
      <div className="flex flex-col gap-3">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-8 w-72 max-w-full md:h-9" />
        <Skeleton className="h-5 w-56" />
      </div>
      <Skeleton className="h-24 w-full rounded-xl" />
      <TableSkeleton rows={8} />
    </>
  );
}
