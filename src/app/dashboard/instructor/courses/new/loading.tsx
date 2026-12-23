import { Skeleton } from "@/components/ui/skeleton";

/** The edit page uses this too. */
export default function CourseFormLoading() {
  return (
    <>
      <Skeleton className="h-8 w-44 md:h-9" />
      <div
        role="status"
        className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]"
      >
        <span className="sr-only">Loading</span>
        <Skeleton className="h-[700px] rounded-xl" />
        <Skeleton className="h-[430px] rounded-xl" />
      </div>
    </>
  );
}
