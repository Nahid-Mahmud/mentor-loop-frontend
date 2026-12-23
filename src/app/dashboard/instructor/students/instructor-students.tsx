"use client";

import Form from "next/form";

import { CompleteEnrollmentButton } from "@/components/dashboard/complete-enrollment-button";
import { CompleteEnrollmentsGroup } from "@/components/dashboard/complete-enrollments-group";
import { DataTable } from "@/components/dashboard/data-table";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { LinkButton } from "@/components/shared/link-button";
import { PageLinks } from "@/components/shared/page-links";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import { QueryStatus } from "@/components/shared/query-status";
import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { useGetMyCoursesQuery } from "@/redux/features/course/course.api";
import { useGetCourseEnrollmentsQuery } from "@/redux/features/instructor/instructor.api";

const studentsPage = "/dashboard/instructor/students";
const PAGE_SIZE = 10;

type InstructorStudentsProps = {
  /** From the URL, so it can be anything. */
  courseId: string;
  page: number;
};

/** One page of the enrollments in the instructor's own courses. */
export function InstructorStudents({
  courseId,
  page,
}: InstructorStudentsProps) {
  const coursesQuery = useGetMyCoursesQuery();
  const ownCourses = coursesQuery.data?.data ?? [];
  // Anyone can type anything in the URL, so a course that is not theirs is ignored.
  const selectedCourse = ownCourses.find(({ id }) => id === courseId);

  const enrollmentsQuery = useGetCourseEnrollmentsQuery(
    { course: selectedCourse?.id, page, limit: PAGE_SIZE },
    // Without the courses, it does not know yet if the course in the URL is valid.
    { skip: !coursesQuery.data }
  );
  const query = coursesQuery.data ? enrollmentsQuery : coursesQuery;
  const enrollments = enrollmentsQuery.currentData;
  const paidIds =
    enrollments?.data
      .filter(({ status }) => status === "paid")
      .map(({ id }) => id) ?? [];

  // The link to another page, with the course filter kept.
  function pageHref(pageNumber: number) {
    const query = new URLSearchParams();
    if (selectedCourse) query.set("course", selectedCourse.id);
    if (pageNumber > 1) query.set("page", String(pageNumber));
    return query.size > 0 ? `${studentsPage}?${query}` : studentsPage;
  }

  return (
    <>
      {ownCourses.length > 0 && (
        <Form
          action={studentsPage}
          // A new key resets the field when the URL changes, for example after "Clear" or Back.
          key={selectedCourse?.id}
          className="flex flex-wrap items-end gap-4"
        >
          <Field className="w-full sm:w-80">
            <FieldLabel htmlFor="students-course">Course</FieldLabel>
            <NativeSelect
              id="students-course"
              name="course"
              defaultValue={selectedCourse?.id ?? ""}
              className="w-full [&_select]:h-10 pointer-coarse:[&_select]:h-11"
            >
              <NativeSelectOption value="">All courses</NativeSelectOption>
              {ownCourses.map(({ id, title }) => (
                <NativeSelectOption key={id} value={id}>
                  {title}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Field>
          <div className="flex gap-2">
            <Button
              type="submit"
              className="h-10 px-4 hover:bg-primary-deep pointer-coarse:h-11"
            >
              Apply
            </Button>
            {selectedCourse && (
              <LinkButton href={studentsPage} variant="ghost">
                Clear
              </LinkButton>
            )}
          </div>
        </Form>
      )}

      {!enrollments ? (
        <QueryStatus query={query}>
          <TableSkeleton rows={PAGE_SIZE} />
        </QueryStatus>
      ) : enrollments.meta.total === 0 ? (
        <Empty className="border py-16">
          <EmptyHeader>
            <EmptyTitle>
              <h2 className="text-lg font-semibold">
                {selectedCourse
                  ? "No students in this course yet"
                  : "No students yet"}
              </h2>
            </EmptyTitle>
            <EmptyDescription>
              Students appear here when they enroll.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            {selectedCourse ? (
              <LinkButton href={studentsPage} variant="outline">
                Show all courses
              </LinkButton>
            ) : (
              <LinkButton
                href="/dashboard/instructor/courses"
                variant="outline"
              >
                Go to courses
              </LinkButton>
            )}
          </EmptyContent>
        </Empty>
      ) : (
        <CompleteEnrollmentsGroup
          // A new key clears the selection when the course filter or the page changes.
          key={pageHref(enrollments.meta.page)}
          paidIds={paidIds}
          heading={`${enrollments.meta.total} ${enrollments.meta.total === 1 ? "enrollment" : "enrollments"}`}
        >
          <DataTable>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  {paidIds.length > 0 ? (
                    <Checkbox
                      parent
                      aria-label="Select all paid enrollments on this page"
                      // With only some rows selected, it shows a dash instead of the check.
                      className="bg-background data-indeterminate:before:absolute data-indeterminate:before:h-0.5 data-indeterminate:before:w-2 data-indeterminate:before:bg-primary data-indeterminate:[&_svg]:hidden"
                    />
                  ) : (
                    <span className="sr-only">Select</span>
                  )}
                </TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Enrolled</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {enrollments.data.map(({ course, student, ...enrollment }) => (
                // The fixed height keeps rows equal, with or without a button.
                <TableRow
                  key={enrollment.id}
                  className="h-14 pointer-coarse:h-17"
                >
                  <TableCell>
                    {enrollment.status === "paid" && (
                      <Checkbox
                        value={enrollment.id}
                        aria-label={`Select ${student.name}, ${course.title}`}
                      />
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>{course.title}</TableCell>
                  <TableCell className="tabular-nums">
                    {formatDate(enrollment.enrolledAt)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={enrollment.status} />
                  </TableCell>
                  <TableCell>
                    {enrollment.status === "paid" && (
                      <CompleteEnrollmentButton
                        enrollmentId={enrollment.id}
                        studentName={student.name}
                        courseTitle={course.title}
                      />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </DataTable>
        </CompleteEnrollmentsGroup>
      )}

      {enrollments && (
        <PageLinks
          page={enrollments.meta.page}
          pageCount={enrollments.meta.totalPages}
          pageHref={pageHref}
        />
      )}
    </>
  );
}
