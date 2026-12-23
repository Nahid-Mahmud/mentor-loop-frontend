import type { Metadata } from "next";

import { requireRole } from "@/lib/auth/session";

import { StudentCourse } from "./student-course";

export const metadata: Metadata = { title: "Course schedule" };

export default async function StudentCoursePage({
  params,
}: PageProps<"/dashboard/student/courses/[id]">) {
  const [{ id }] = await Promise.all([params, requireRole("student")]);
  return <StudentCourse courseId={id} />;
}
