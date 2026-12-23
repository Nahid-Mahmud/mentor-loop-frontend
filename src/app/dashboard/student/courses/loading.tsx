import { Skeleton } from "@/components/ui/skeleton";

export default function StudentCoursesLoading() {
  return (
    <>
      <Skeleton className="h-8 w-40 md:h-9" />
      <div role="status" className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <span className="sr-only">Loading</span>
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} className="h-66 rounded-xl" />
        ))}
      </div>
    </>
  );
}
