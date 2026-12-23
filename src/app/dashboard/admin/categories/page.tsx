import type { Metadata } from "next";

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
import { requireRole } from "@/lib/auth/session";
import { categories } from "@/lib/mock/categories";
import { courses } from "@/lib/mock/courses";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Categories" };

export default async function AdminCategoriesPage() {
  await requireRole("admin");

  const rows = categories.map((category) => ({
    ...category,
    courseCount: courses.filter((course) => course.category === category.id)
      .length,
  }));

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
          Categories
        </h1>
        <CategoryDialog />
      </div>

      {rows.length === 0 ? (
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
              {rows.map(({ id, name, topics, tint, courseCount }) => (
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
