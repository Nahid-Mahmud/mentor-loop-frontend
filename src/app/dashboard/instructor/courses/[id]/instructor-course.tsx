"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";

import { DataTable } from "@/components/dashboard/data-table";
import { MeetingLinkDialog } from "@/components/dashboard/meeting-link-dialog";
import { LinkButton } from "@/components/shared/link-button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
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
import { formatSessionDate, formatSessionTime } from "@/lib/format";
import { QueryStatus } from "@/components/shared/query-status";
import { getErrorStatus } from "@/redux/errors";
import { useGetMyCourseQuery } from "@/redux/features/course/course.api";

import InstructorCourseLoading from "./loading";

const linkStyle =
  "rounded-sm font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center";

/** One of the instructor's own courses, with its sessions and meeting links. */
export function InstructorCourse({ courseId }: { courseId: string }) {
  const query = useGetMyCourseQuery(courseId);
  // The course does not exist, or it belongs to another instructor.
  if (getErrorStatus(query.error) === 404) notFound();

  const course = query.data?.data;
  if (!course) {
    return (
      <QueryStatus query={query}>
        <InstructorCourseLoading />
      </QueryStatus>
    );
  }

  const sessions = getSessions(course.schedule);
  const nextSession = findNextSession(sessions);
  const courseLink = course.meetingLink;
  const dialogCourse = { id: course.id, title: course.title };

  return (
    <>
      <div className="flex flex-col items-start gap-3">
        <Link
          href="/dashboard/instructor/courses"
          className="inline-flex items-center gap-2 rounded-lg text-sm font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:min-h-11"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          Courses
        </Link>
        <div className="flex w-full flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance md:text-3xl">
            {course.title}
          </h1>
          <div className="flex flex-wrap gap-2">
            <LinkButton href={`/courses/${course.id}`} variant="outline">
              View public page
            </LinkButton>
            <LinkButton
              href={`/dashboard/instructor/courses/${course.id}/edit`}
              variant="outline"
            >
              Edit course
            </LinkButton>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          {sessions.length} sessions on {course.schedule.platform},{" "}
          {course.seatsTaken} of {course.totalSeats} seats taken
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            <h2 className="text-lg font-semibold">Course link</h2>
          </CardTitle>
          <CardDescription>
            Used for every session without its own link. Only you and students
            who paid can see meeting links.
          </CardDescription>
          <CardAction className="flex items-center gap-3">
            {courseLink && (
              <a
                href={courseLink}
                target="_blank"
                rel="noreferrer"
                aria-label="Open the course link in a new tab"
                className={linkStyle}
              >
                Open
              </a>
            )}
            <MeetingLinkDialog
              course={dialogCourse}
              meetingLink={courseLink}
              help="Used for every session without its own link. To remove it, leave this empty."
            />
          </CardAction>
        </CardHeader>
      </Card>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Sessions</h2>
        <DataTable>
          <TableHeader>
            <TableRow>
              <TableHead>Session</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Meeting link</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sessions.map((session) => {
              const meetingLink = getMeetingLink(course, session.number);
              const hasOwnLink = !!course.sessionLinks[session.number];

              return (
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
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <MeetingLinkDialog
                        course={dialogCourse}
                        session={{
                          number: session.number,
                          date: formatSessionDate(session.startsAt),
                        }}
                        meetingLink={meetingLink}
                        help={
                          courseLink
                            ? "Changes this session only. To use the course link, leave this empty."
                            : "Changes this session only. To remove the link, leave this empty."
                        }
                      />
                      {meetingLink && (
                        <a
                          href={meetingLink}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open the meeting for session ${session.number} in a new tab`}
                          className={linkStyle}
                        >
                          Open
                        </a>
                      )}
                      {meetingLink && (
                        <span className="text-muted-foreground">
                          {hasOwnLink ? "Own link" : "Course link"}
                        </span>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </DataTable>
      </section>
    </>
  );
}
