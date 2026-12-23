import { Skeleton } from "@/components/ui/skeleton";

/** Takes the place of a DataTable while its rows load. */
export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div role="status" className="overflow-hidden rounded-xl border">
      <span className="sr-only">Loading</span>
      <div className="h-10 bg-muted" />
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex items-center gap-4 border-t px-4 py-4">
          <Skeleton className="h-5 flex-1" />
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-5 w-16" />
        </div>
      ))}
    </div>
  );
}
