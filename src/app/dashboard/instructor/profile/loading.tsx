import { Skeleton } from "@/components/ui/skeleton";

export default function ProfileLoading() {
  return (
    <>
      <Skeleton className="h-8 w-28 md:h-9" />
      <div role="status">
        <span className="sr-only">Loading</span>
        <Skeleton className="h-80 max-w-2xl rounded-xl" />
      </div>
    </>
  );
}
