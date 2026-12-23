import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";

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
import { requireRole } from "@/lib/auth/session";
import { cleanHtml } from "@/lib/clean-html";
import {
  findNextSession,
  getSessions,
  type SessionStatus,
} from "@/lib/courses/sessions";
import { findActiveEnrollment } from "@/lib/enrollments/active-enrollment";
import { formatSessionDate, formatSessionTime } from "@/lib/format";
import { courses } from "@/lib/mock/courses";
import { meetingLinks } from "@/lib/mock/meeting-links";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Course schedule" };

const sessionLabels: Record<SessionStatus, string> = {
  finished: "Finished",
  live: "Live now",
  next: "Next",
  upcoming: "Upcoming",
};

export default async function StudentCoursePage({
  params,
}: PageProps<"/dashboard/student/courses/[id]">) {
  const [{ id }, user] = await Promise.all([params, requireRole("student")]);
  const course = courses.find((course) => course.id === id);
  const enrollment = findActiveEnrollment(user.id, id);
  if (!course || !enrollment) notFound();

  // getSessions reads the current time, so this part must not be prerendered.
  await io();
  const { schedule } = course;
  const sessions = getSessions(schedule);
  const nextSession = findNextSession(sessions);
  // The link is private, so only paid students get it.
  const meetingLink =
    enrollment.status === "paid" ? meetingLinks[course.id] : undefined;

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
                  {/* A plain link, because next/link shows the loading page first and then
                      does not scroll to the reviews. */}
                  <a
                    href={`/courses/${course.id}#reviews`}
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
            <div
              className="prose"
              dangerouslySetInnerHTML={{
                __html: cleanHtml(course.description),
              }}
            />
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold">What you will learn</h2>
            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: cleanHtml(course.outcomes) }}
            />
          </section>
        </div>
      </div>
    </>
  );
}
