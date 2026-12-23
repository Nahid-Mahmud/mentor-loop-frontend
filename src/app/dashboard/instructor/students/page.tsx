import type { Metadata } from "next";

import { requireRole } from "@/lib/auth/session";
import { toPageNumber } from "@/lib/page-number";

import { InstructorStudents } from "./instructor-students";

export const metadata: Metadata = { title: "Your students" };

export default async function InstructorStudentsPage({
  searchParams,
}: PageProps<"/dashboard/instructor/students">) {
  const [params] = await Promise.all([searchParams, requireRole("instructor")]);

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        Students
      </h1>
      <InstructorStudents
        courseId={typeof params.course === "string" ? params.course : ""}
        page={toPageNumber(params.page)}
      />
    </>
  );
}
