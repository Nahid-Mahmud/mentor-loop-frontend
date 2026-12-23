import type { Metadata } from "next";

import { requireRole } from "@/lib/auth/session";

import { InstructorCourse } from "./instructor-course";

export const metadata: Metadata = { title: "Course sessions" };

export default async function InstructorCoursePage({
  params,
}: PageProps<"/dashboard/instructor/courses/[id]">) {
  const [{ id }] = await Promise.all([params, requireRole("instructor")]);
  return <InstructorCourse courseId={id} />;
}
