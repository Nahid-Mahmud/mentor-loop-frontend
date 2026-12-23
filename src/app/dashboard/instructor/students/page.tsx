import type { Metadata } from "next";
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
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { requireRole } from "@/lib/auth/session";
import { formatDate } from "@/lib/format";
import { courses } from "@/lib/mock/courses";
import { enrollments } from "@/lib/mock/enrollments";
import { users } from "@/lib/mock/users";

export const metadata: Metadata = { title: "Your students" };

const studentsPage = "/dashboard/instructor/students";
const PAGE_SIZE = 10;

export default async function InstructorStudentsPage({
  searchParams,
}: PageProps<"/dashboard/instructor/students">) {
  const [params, user] = await Promise.all([
    searchParams,
    requireRole("instructor"),
  ]);

  const ownCourses = courses.filter(
    (course) => course.instructor.id === user.id
  );
  // Anyone can type anything in the URL, so a course that is not theirs is ignored.
  const selectedCourse = ownCourses.find(({ id }) => id === params.course);

  const rows = enrollments
    .flatMap((enrollment) => {
      const course = (selectedCourse ? [selectedCourse] : ownCourses).find(
        ({ id }) => id === enrollment.courseId
      );
      const student = users.find(({ id }) => id === enrollment.studentId);
      return course && student ? [{ enrollment, course, student }] : [];
    })
    .toSorted((a, b) =>
      b.enrollment.enrolledAt.localeCompare(a.enrollment.enrolledAt)
    );

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  // Keep the page number between 1 and the last page.
  const page = Math.min(
    Math.max(1, Math.trunc(Number(params.page)) || 1),
    pageCount
  );
  const visibleRows = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const paidIds = visibleRows
    .filter(({ enrollment }) => enrollment.status === "paid")
    .map(({ enrollment }) => enrollment.id);

  // The link to another page, with the course filter kept.
  function pageHref(pageNumber: number) {
    const query = new URLSearchParams();
    if (selectedCourse) query.set("course", selectedCourse.id);
    if (pageNumber > 1) query.set("page", String(pageNumber));
    return query.size > 0 ? `${studentsPage}?${query}` : studentsPage;
  }

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        Students
      </h1>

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

      {rows.length === 0 ? (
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
              <LinkButton href="/dashboard/instructor/courses" variant="outline">
                Go to courses
              </LinkButton>
            )}
          </EmptyContent>
        </Empty>
      ) : (
        <CompleteEnrollmentsGroup
          // A new key clears the selection when the course filter or the page changes.
          key={pageHref(page)}
          paidIds={paidIds}
          heading={`${rows.length} ${rows.length === 1 ? "enrollment" : "enrollments"}`}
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
              {visibleRows.map(({ enrollment, course, student }) => (
                // The fixed height keeps rows equal, with or without a button.
                <TableRow key={enrollment.id} className="h-14 pointer-coarse:h-17">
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

      <PageLinks page={page} pageCount={pageCount} pageHref={pageHref} />
    </>
  );
}
