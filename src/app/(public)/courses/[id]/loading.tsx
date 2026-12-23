import { Container } from "@/components/layout/container";
import { Skeleton } from "@/components/ui/skeleton";

/** Shown right after a click on a course, in the same layout as the course page. */
export default function CourseLoading() {
  return (
    <Container className="grid gap-x-16 gap-y-10 py-12 lg:grid-cols-[1fr_360px] lg:grid-rows-[auto_1fr] lg:py-16">
      <p role="status" className="sr-only">
        Loading course
      </p>
      <div className="flex flex-col gap-4">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-9 w-4/5" />
        <Skeleton className="h-5 w-3/5" />
      </div>
      <Skeleton className="h-44 rounded-xl lg:col-start-2 lg:row-span-2 lg:row-start-1" />
      <div className="flex flex-col gap-4">
        <Skeleton className="h-7 w-44" />
        <Skeleton className="h-14" />
        <Skeleton className="mt-6 h-64" />
      </div>
    </Container>
  );
}
