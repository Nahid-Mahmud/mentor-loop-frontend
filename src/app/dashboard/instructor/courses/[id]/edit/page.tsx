import type { Metadata } from "next";

import { getCategories } from "@/lib/api/public";
import { requireRole } from "@/lib/auth/session";

import { EditCourse } from "./edit-course";

export const metadata: Metadata = { title: "Edit course" };

export default async function EditCoursePage({
  params,
}: PageProps<"/dashboard/instructor/courses/[id]/edit">) {
  const [{ id }, categories] = await Promise.all([
    params,
    getCategories(),
    requireRole("instructor"),
  ]);

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        Edit course
      </h1>
      <EditCourse courseId={id} categories={categories} />
    </>
  );
}
