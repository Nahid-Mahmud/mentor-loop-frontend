"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";

import { CourseReviews } from "@/components/courses/course-reviews";
import { DataTable } from "@/components/dashboard/data-table";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { LinkButton } from "@/components/shared/link-button";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  findNextSession,
  getMeetingLink,
  getSessions,
  sessionLabels,
} from "@/lib/courses/sessions";
import { formatSessionDate, formatSessionTime, wrapTables } from "@/lib/format";
import { cn } from "@/lib/utils";
import { QueryStatus } from "@/components/shared/query-status";
import { getErrorStatus } from "@/redux/errors";
import { useGetEnrollmentByCourseQuery } from "@/redux/features/enrollment/enrollment.api";
import type { User } from "@/types";

import StudentCourseLoading from "./loading";

type StudentCourseProps = {
  courseId: string;
  /** The logged-in student. */
  user: Pick<User, "id" | "role">;
};

/** One of the student's courses, with its sessions, the meeting link and the reviews. */
export function StudentCourse({ courseId, user }: StudentCourseProps) {
  const query = useGetEnrollmentByCourseQuery(courseId);
  // The student is not enrolled in this course.
  if (getErrorStatus(query.error) === 404) notFound();

  const enrollment = query.data?.data;
  if (!enrollment?.course) {
    return (
      <QueryStatus query={query}>
        <StudentCourseLoading />
      </QueryStatus>
    );
  }

  const { course } = enrollment;
  const { schedule } = course;
  const sessions = getSessions(schedule);
  const nextSession = findNextSession(sessions);
  // The backend sends the link only for a paid enrollment.
  const meetingLink = getMeetingLink(enrollment, nextSession?.number);

  return (
    <>
      <div className="flex flex-col items-start gap-3">
        <Link
          href="/dashboard/student/courses"
          className="inline-flex items-center gap-2 rounded-lg text-sm font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:min-h-11"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          My courses
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance md:text-3xl">
            {course.title}
          </h1>
          <StatusBadge status={enrollment.status} />
        </div>
        <p className="text-sm text-muted-foreground">
          {course.level} level, taught by {course.instructor.name}
        </p>
      </div>

      {/* The session card comes first on small screens. From 1280px it is the right column. */}
      <div className="grid gap-8 xl:grid-cols-[1fr_360px]">
        <aside aria-label="Next step" className="xl:col-start-2">
          <Card className="xl:sticky xl:top-24">
            {enrollment.status === "completed" ? (
              <>
                <CardHeader>
                  <CardTitle>
                    <h2 className="text-lg font-semibold">Course completed</h2>
                  </CardTitle>
                  <CardDescription>
                    Tell other students what you thought of it.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <a
                    href="#reviews"
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "h-11 w-full"
                    )}
                  >
                    Review course
                  </a>
                </CardContent>
              </>
            ) : (
              <>
                <CardHeader>
                  <CardTitle>
                    <h2 className="text-lg font-semibold">
                      {!nextSession
                        ? "All sessions are finished"
                        : nextSession.status === "live"
                          ? "Live now"
                          : "Next session"}
                    </h2>
                  </CardTitle>
                  <CardDescription>
                    {nextSession
                      ? `Session ${nextSession.number} of ${sessions.length}, on ${schedule.platform}`
                      : "Your instructor will mark the course as completed."}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  {nextSession && (
                    <div className="tabular-nums">
                      <p className="text-base font-medium">
                        {formatSessionDate(nextSession.startsAt)}
                      </p>
                      <p>{formatSessionTime(nextSession)}</p>
                    </div>
                  )}
                  {enrollment.status === "pending" ? (
                    <>
                      <LinkButton
                        href={`/checkout/${course.id}`}
                        className="h-11 w-full"
                      >
                        Pay now
                      </LinkButton>
                      <p className="text-muted-foreground">
                        You get the meeting link after your payment is
                        confirmed.
                      </p>
                    </>
                  ) : meetingLink ? (
                    <LinkButton
                      href={meetingLink}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Join session, opens in a new tab"
                      className="h-11 w-full"
                    >
                      Join session
                    </LinkButton>
                  ) : (
                    <p className="text-muted-foreground">
                      Meeting link not added yet
                    </p>
                  )}
                </CardContent>
              </>
            )}
          </Card>
        </aside>

        {/* min-w-0 lets the table scroll in its own box on a phone. */}
        <div className="flex min-w-0 flex-col gap-10 xl:col-start-1 xl:row-start-1">
          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold">Session schedule</h2>
            <DataTable>
              <TableHeader>
                <TableRow>
                  <TableHead>Session</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sessions.map((session) => (
                  <TableRow key={session.number}>
                    <TableCell className="tabular-nums">
                      {session.number}
                    </TableCell>
                    <TableCell className="font-medium tabular-nums">
                      {formatSessionDate(session.startsAt)}
                    </TableCell>
                    <TableCell className="tabular-nums">
                      {formatSessionTime(session)}
                    </TableCell>
                    <TableCell>
                      {session === nextSession ? (
                        <Badge className="bg-accent text-accent-foreground">
                          {sessionLabels[session.status]}
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground">
                          {sessionLabels[session.status]}
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </DataTable>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold">About this course</h2>
            {/* The backend cleaned this HTML before saving it. */}
            <div
              className="prose"
              dangerouslySetInnerHTML={{
                __html: wrapTables(course.description),
              }}
            />
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold">What you will learn</h2>
            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: wrapTables(course.outcomes) }}
            />
          </section>

          {/* scroll-mt keeps the heading below the sticky header when "Review course" opens #reviews. */}
          <section id="reviews" className="flex scroll-mt-24 flex-col gap-4">
            <h2 className="text-lg font-semibold">Reviews</h2>
            <CourseReviews courseId={course.id} user={user} />
          </section>
        </div>
      </div>
    </>
  );
}
