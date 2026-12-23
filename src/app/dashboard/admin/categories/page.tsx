import type { Metadata } from "next";

import { CategoryDialog } from "@/components/dashboard/category-dialog";
import { requireRole } from "@/lib/auth/session";

import { AdminCategories } from "./admin-categories";

export const metadata: Metadata = { title: "Categories" };

export default async function AdminCategoriesPage() {
  await requireRole("admin");

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
          Categories
        </h1>
        <CategoryDialog />
      </div>
      <AdminCategories />
    </>
  );
}
