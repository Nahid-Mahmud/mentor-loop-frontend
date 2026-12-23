import type { Metadata } from "next";
import Link from "next/link";

import { DataTable } from "@/components/dashboard/data-table";
import { DeleteCourseButton } from "@/components/dashboard/delete-course-button";
import { LinkButton } from "@/components/shared/link-button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { requireRole } from "@/lib/auth/session";
import { formatDate, formatPrice } from "@/lib/format";
import { courses } from "@/lib/mock/courses";
import { meetingLinks } from "@/lib/mock/meeting-links";

export const metadata: Metadata = { title: "Your courses" };

const linkStyle =
  "rounded-sm font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center";

export default async function InstructorCoursesPage() {
  const user = await requireRole("instructor");
  const ownCourses = courses
    .filter((course) => course.instructor.id === user.id)
    .toSorted((a, b) =>
      a.schedule.startDate.localeCompare(b.schedule.startDate)
    );

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
          Courses
        </h1>
        {ownCourses.length > 0 && (
          <LinkButton href="/dashboard/instructor/courses/new">
            New course
          </LinkButton>
        )}
      </div>

      {ownCourses.length === 0 ? (
        <Empty className="border py-16">
          <EmptyHeader>
            <EmptyTitle>
              <h2 className="text-lg font-semibold">No courses yet</h2>
            </EmptyTitle>
            <EmptyDescription>
              Create your first course so students can find it and enroll.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <LinkButton href="/dashboard/instructor/courses/new">
              Create course
            </LinkButton>
          </EmptyContent>
        </Empty>
      ) : (
        <div className="flex flex-col gap-3">
          <DataTable>
            <TableHeader>
              <TableRow>
                <TableHead>Course</TableHead>
                <TableHead>Starts</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Seats taken</TableHead>
                <TableHead>Meeting link</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ownCourses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell>
                    <Link href={`/courses/${course.id}`} className={linkStyle}>
                      {course.title}
                    </Link>
                  </TableCell>
                  <TableCell className="tabular-nums">
                    {formatDate(course.schedule.startDate)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatPrice(course.price)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    <Link
                      href={`/dashboard/instructor/students?course=${course.id}`}
                      aria-label={`${course.seatsTaken} of ${course.totalSeats} seats taken, see students in ${course.title}`}
                      className={linkStyle}
                    >
                      {course.seatsTaken} of {course.totalSeats}
                    </Link>
                  </TableCell>
                  <TableCell>
                    {meetingLinks[course.id] ? (
                      <a
                        href={meetingLinks[course.id]}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open the meeting for ${course.title} in a new tab`}
                        className={linkStyle}
                      >
                        Open
                      </a>
                    ) : (
                      <span className="text-muted-foreground">
                        Not added yet
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <LinkButton
                        href={`/dashboard/instructor/courses/${course.id}/edit`}
                        variant="outline"
                        aria-label={`Edit ${course.title}`}
                        className="h-8 px-3"
                      >
                        Edit
                      </LinkButton>
                      <DeleteCourseButton
                        course={{ id: course.id, title: course.title }}
                        disabled={course.seatsTaken > 0}
                        reasonId="delete-rule"
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </DataTable>
          <p id="delete-rule" className="text-sm text-muted-foreground">
            You can delete a course only when it has no enrolled students.
          </p>
        </div>
      )}
    </>
  );
}
