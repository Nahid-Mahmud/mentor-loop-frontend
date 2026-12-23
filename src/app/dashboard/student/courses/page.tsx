import type { Metadata } from "next";

import { requireRole } from "@/lib/auth/session";

import { StudentCourses } from "./student-courses";

export const metadata: Metadata = { title: "My courses" };

export default async function StudentCoursesPage() {
  await requireRole("student");

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        My courses
      </h1>
      <StudentCourses />
    </>
  );
}
