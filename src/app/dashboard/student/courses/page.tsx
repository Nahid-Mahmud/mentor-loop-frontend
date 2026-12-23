import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";

import { CancelEnrollmentButton } from "@/components/dashboard/cancel-enrollment-button";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { LinkButton } from "@/components/shared/link-button";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { requireRole } from "@/lib/auth/session";
import { findNextSession, getSessions } from "@/lib/courses/sessions";
import { formatSessionDate, formatSessionTime } from "@/lib/format";
import { categories } from "@/lib/mock/categories";
import { courses } from "@/lib/mock/courses";
import { enrollments } from "@/lib/mock/enrollments";
import { getMeetingLink } from "@/lib/mock/meeting-links";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "My courses" };

// Unpaid courses come first because they need an action. Finished ones go last.
const statusOrder = { pending: 0, paid: 1, completed: 2 };

export default async function StudentCoursesPage() {
  const user = await requireRole("student");
  // getSessions reads the current time, so this part must not be prerendered.
  await io();

  const ownCourses = enrollments
    .flatMap(({ id, studentId, courseId, status }) => {
      const course = courses.find((course) => course.id === courseId);
      // A cancelled enrollment appears only in the transaction history.
      if (studentId !== user.id || status === "cancelled" || !course) return [];
      const nextSession = findNextSession(getSessions(course.schedule));
      return {
        enrollmentId: id,
        status,
        course,
        nextSession,
        // The link is private, so only paid students get it.
        meetingLink:
          status === "paid"
            ? getMeetingLink(courseId, nextSession?.number)
            : undefined,
      };
    })
    .toSorted(
      (a, b) =>
        statusOrder[a.status] - statusOrder[b.status] ||
        // A course with no sessions left goes after the others.
        (a.nextSession?.startsAt.getTime() ?? Number.MAX_SAFE_INTEGER) -
          (b.nextSession?.startsAt.getTime() ?? Number.MAX_SAFE_INTEGER)
    );

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        My courses
      </h1>

      {ownCourses.length === 0 ? (
        <Empty className="border py-16">
          <EmptyHeader>
            <EmptyTitle>
              <h2 className="text-lg font-semibold">No courses yet</h2>
            </EmptyTitle>
            <EmptyDescription>
              Courses appear here when you enroll in them.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <LinkButton href="/courses">Browse courses</LinkButton>
          </EmptyContent>
        </Empty>
      ) : (
        <ul className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {ownCourses.map(
            ({ enrollmentId, status, course, nextSession, meetingLink }) => {
              const category = categories.find(
                ({ id }) => id === course.category
              );

              return (
                <li key={enrollmentId}>
                  <Card className="relative h-full pt-0 transition-shadow hover:ring-input">
                    <p
                      className={cn(
                        "px-4 py-3 text-xs font-medium",
                        category?.tint
                      )}
                    >
                      {category?.name}
                    </p>
                    <CardHeader>
                      <CardTitle>
                        <h2 className="text-lg font-semibold">
                          {/* after:inset-0 stretches the link over the whole card. */}
                          <Link
                            href={`/dashboard/student/courses/${course.id}`}
                            className="rounded-sm text-primary outline-none after:absolute after:inset-0 hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                          >
                            {course.title}
                          </Link>
                        </h2>
                      </CardTitle>
                      <CardDescription>
                        Taught by {course.instructor.name}
                      </CardDescription>
                      <CardAction>
                        <StatusBadge status={status} />
                      </CardAction>
                    </CardHeader>
                    <CardContent>
                      {status === "completed" ? (
                        <p className="text-muted-foreground">
                          You completed this course.
                        </p>
                      ) : nextSession ? (
                        <>
                          <p className="text-muted-foreground">
                            {nextSession.status === "live"
                              ? "Live now"
                              : "Next session"}
                          </p>
                          <p className="font-medium tabular-nums">
                            {formatSessionDate(nextSession.startsAt)}
                          </p>
                          <p className="tabular-nums">
                            {formatSessionTime(nextSession)}
                          </p>
                        </>
                      ) : (
                        <p className="text-muted-foreground">
                          All sessions are finished.
                        </p>
                      )}
                    </CardContent>
                    {/* relative keeps the buttons above the stretched link. */}
                    <CardFooter className="relative mt-auto min-h-18 gap-2">
                      {status === "pending" && (
                        <>
                          <LinkButton
                            href={`/checkout/${course.id}`}
                            variant="outline"
                            aria-label={`Pay now for ${course.title}`}
                          >
                            Pay now
                          </LinkButton>
                          <CancelEnrollmentButton
                            enrollmentId={enrollmentId}
                            courseTitle={course.title}
                          />
                        </>
                      )}
                      {status === "paid" &&
                        (meetingLink ? (
                          <LinkButton
                            href={meetingLink}
                            target="_blank"
                            rel="noreferrer"
                            variant="outline"
                            aria-label={`Join session for ${course.title}, opens in a new tab`}
                          >
                            Join session
                          </LinkButton>
                        ) : (
                          <p className="text-muted-foreground">
                            Meeting link not added yet
                          </p>
                        ))}
                      {status === "completed" && (
                        // A plain link, because next/link shows the loading page first and then
                        // does not scroll to the reviews.
                        <a
                          href={`/courses/${course.id}#reviews`}
                          aria-label={`Review ${course.title}`}
                          className={cn(
                            buttonVariants({ variant: "outline" }),
                            "h-10 px-4 pointer-coarse:h-11"
                          )}
                        >
                          Review course
                        </a>
                      )}
                    </CardFooter>
                  </Card>
                </li>
              );
            }
          )}
        </ul>
      )}
    </>
  );
}
