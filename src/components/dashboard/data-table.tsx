import type { ComponentProps } from "react";

import { Table } from "@/components/ui/table";
import { cn } from "@/lib/utils";

/** The shadcn table with the border, header color and padding every dashboard table uses. */
export function DataTable({ className, ...props }: ComponentProps<"table">) {
  return (
    <div className="overflow-hidden rounded-xl border">
      <Table
        className={cn(
          "[&_td]:px-4 [&_td]:py-3 [&_th]:px-4 [&_th]:text-muted-foreground [&_thead]:bg-muted",
          className
        )}
        {...props}
      />
    </div>
  );
}
