import { Skeleton } from "@/components/ui/skeleton";

export default function InstructorReviewsLoading() {
  return (
    <>
      <Skeleton className="h-8 w-40 md:h-9" />
      <Skeleton className="h-16 sm:w-96" />
      <Skeleton className="h-96" />
    </>
  );
}
