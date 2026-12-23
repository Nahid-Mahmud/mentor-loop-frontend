import type { Metadata } from "next";

import { CourseForm } from "@/components/courses/course-form";
import { getCategories } from "@/lib/api/public";
import { requireRole } from "@/lib/auth/session";

export const metadata: Metadata = { title: "New course" };

export default async function NewCoursePage() {
  const [categories] = await Promise.all([
    getCategories(),
    requireRole("instructor"),
  ]);

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        New course
      </h1>
      <CourseForm categories={categories} />
    </>
  );
}
