import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CourseForm } from "@/components/courses/course-form";
import { requireRole } from "@/lib/auth/session";
import { categories } from "@/lib/mock/categories";
import { courses } from "@/lib/mock/courses";
import { meetingLinks } from "@/lib/mock/meeting-links";
import type { CourseValues } from "@/lib/validations/course";

export const metadata: Metadata = { title: "Edit course" };

export default async function EditCoursePage({
  params,
}: PageProps<"/dashboard/instructor/courses/[id]/edit">) {
  const [{ id }, user] = await Promise.all([
    params,
    requireRole("instructor"),
  ]);
  const course = courses.find(
    (course) => course.id === id && course.instructor.id === user.id
  );
  if (!course) notFound();

  const { schedule } = course;

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        Edit course
      </h1>
      <CourseForm
        categories={categories}
        course={{
          id,
          values: {
            title: course.title,
            description: course.description,
            outcomes: course.outcomes,
            category: course.category,
            level: course.level,
            price: course.price,
            totalSeats: course.totalSeats,
            platform: schedule.platform,
            startDate: schedule.startDate,
            days: schedule.days as CourseValues["days"],
            startTime: schedule.startTime,
            sessionMinutes: schedule.sessionMinutes,
            sessionCount: schedule.sessionCount,
            meetingLink: meetingLinks[id] ?? "",
          },
        }}
      />
    </>
  );
}
