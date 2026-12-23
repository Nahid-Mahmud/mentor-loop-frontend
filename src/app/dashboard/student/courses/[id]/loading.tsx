import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function StudentCourseLoading() {
  return (
    <>
      <div className="flex flex-col gap-3">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-8 w-80 max-w-full md:h-9" />
        <Skeleton className="h-5 w-56" />
      </div>
      <div className="grid items-start gap-8 xl:grid-cols-[1fr_360px]">
        <Skeleton className="h-52 rounded-xl xl:col-start-2" />
        <div className="flex flex-col gap-4 xl:col-start-1 xl:row-start-1">
          <Skeleton className="h-7 w-44" />
          <TableSkeleton rows={8} />
        </div>
      </div>
    </>
  );
}
