import type { Metadata } from "next";

import { LinkButton } from "@/components/shared/link-button";
import { requireRole } from "@/lib/auth/session";

import { InstructorCourses } from "./instructor-courses";

export const metadata: Metadata = { title: "Your courses" };

export default async function InstructorCoursesPage() {
  await requireRole("instructor");

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
          Courses
        </h1>
        <LinkButton href="/dashboard/instructor/courses/new">
            New course
          </LinkButton>
      </div>
      <InstructorCourses />
    </>
  );
}
