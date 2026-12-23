"use client";

import { notFound } from "next/navigation";

import { CourseForm } from "@/components/courses/course-form";
import { QueryStatus } from "@/components/shared/query-status";
import { Skeleton } from "@/components/ui/skeleton";
import type { CourseValues } from "@/lib/validations/course";
import { getErrorStatus } from "@/redux/errors";
import { useGetMyCourseQuery } from "@/redux/features/course/course.api";
import type { Category } from "@/types";

type EditCourseProps = {
  courseId: string;
  categories: Category[];
};

/** The course form, filled in with one of the instructor's own courses. */
export function EditCourse({ courseId, categories }: EditCourseProps) {
  const query = useGetMyCourseQuery(courseId);
  // The course does not exist, or it belongs to another instructor.
  if (getErrorStatus(query.error) === 404) notFound();

  const course = query.data?.data;
  if (!course) {
    return (
      <QueryStatus query={query}>
        <Skeleton className="h-[700px] rounded-xl" />
      </QueryStatus>
    );
  }
  const { schedule } = course;

  return (
    <CourseForm
      categories={categories}
      course={{
        id: course.id,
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
          meetingLink: course.meetingLink,
        },
      }}
    />
  );
}
