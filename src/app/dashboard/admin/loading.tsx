import { Skeleton } from "@/components/ui/skeleton";

export default function AdminDashboardLoading() {
  return (
    <>
      <p role="status" className="sr-only">
        Loading
      </p>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-40 md:h-9" />
        <Skeleton className="h-6 w-64 max-w-full" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Skeleton className="h-[89px] rounded-xl" />
        <Skeleton className="h-[89px] rounded-xl" />
        <Skeleton className="h-[89px] rounded-xl" />
        <Skeleton className="h-[89px] rounded-xl" />
      </div>
      <Skeleton className="h-96 rounded-xl" />
    </>
  );
}
