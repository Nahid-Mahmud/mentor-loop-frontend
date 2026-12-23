"use client";

import { CategoryDialog } from "@/components/dashboard/category-dialog";
import { DataTable } from "@/components/dashboard/data-table";
import { DeleteCategoryButton } from "@/components/dashboard/delete-category-button";
import { Badge } from "@/components/ui/badge";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { QueryStatus } from "@/components/shared/query-status";
import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { useGetCategoriesQuery } from "@/redux/features/category/category.api";

/** Every category, with buttons to edit and delete it. */
export function AdminCategories() {
  const query = useGetCategoriesQuery();
  if (!query.data) {
    return (
      <QueryStatus query={query}>
        <TableSkeleton />
      </QueryStatus>
    );
  }
  const categories = query.data.data;

  return (
    <>
      {categories.length === 0 ? (
        <Empty className="border py-16">
          <EmptyHeader>
            <EmptyTitle>
              <h2 className="text-lg font-semibold">No categories yet</h2>
            </EmptyTitle>
            <EmptyDescription>
              Add a category so instructors can create courses.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="flex flex-col gap-3">
          <DataTable>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Topics</TableHead>
                <TableHead className="text-right">Courses</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.map(({ id, name, topics, tint, courseCount }) => (
                <TableRow key={id}>
                  <TableCell>
                    <Badge className={cn("rounded-sm", tint)}>{name}</Badge>
                  </TableCell>
                  <TableCell>{topics}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {courseCount}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <CategoryDialog category={{ id, name, topics }} />
                      <DeleteCategoryButton
                        category={{ id, name }}
                        disabled={courseCount > 0}
                        reasonId="category-delete-rule"
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </DataTable>
          <p
            id="category-delete-rule"
            className="text-sm text-muted-foreground"
          >
            You can only delete a category that has no courses.
          </p>
        </div>
      )}
    </>
  );
}
