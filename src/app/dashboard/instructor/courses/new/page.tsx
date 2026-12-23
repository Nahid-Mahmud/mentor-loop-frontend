import type { Metadata } from "next";

import { CourseForm } from "@/components/courses/course-form";
import { requireRole } from "@/lib/auth/session";
import { categories } from "@/lib/mock/categories";

export const metadata: Metadata = { title: "New course" };

export default async function NewCoursePage() {
  await requireRole("instructor");

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        New course
      </h1>
      <CourseForm categories={categories} />
    </>
  );
}
