import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, CheckIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/shared/link-button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  formatDate,
  formatDays,
  formatPrice,
  formatSeatsLeft,
  formatTime,
  getInitials,
} from "@/lib/format";
import { categories } from "@/lib/mock/categories";
import { courses } from "@/lib/mock/courses";
import { instructors } from "@/lib/mock/instructors";
import { cn } from "@/lib/utils";

// Builds one static page per course.
export function generateStaticParams() {
  return courses.map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/courses/[id]">): Promise<Metadata> {
  const { id } = await params;
  const course = courses.find((course) => course.id === id);
  if (!course) return { title: "Course not found" };
  return { title: course.title, description: course.description };
}

export default async function CoursePage({
  params,
}: PageProps<"/courses/[id]">) {
  const { id } = await params;
  const course = courses.find((course) => course.id === id);
  if (!course) notFound();

  const { schedule } = course;
  const category = categories.find(({ id }) => id === course.category);
  const instructor = instructors.find(({ id }) => id === course.instructor.id);
  const isFull = course.seatsTaken >= course.totalSeats;

  const scheduleRows = [
    { label: "Platform", value: schedule.platform },
    { label: "Starts", value: formatDate(schedule.startDate) },
    {
      label: "Every week",
      value: `${formatDays(schedule.days)}, ${formatTime(schedule.startTime)} UTC`,
    },
    {
      label: "Length",
      value: `${schedule.sessionCount} sessions, ${schedule.sessionMinutes} minutes each`,
    },
  ];

  return (
    // On mobile the enroll card follows the description. From 1024px it is the right column.
    <Container className="grid gap-x-16 gap-y-10 py-12 lg:grid-cols-[1fr_360px] lg:grid-rows-[auto_1fr] lg:py-16">
      <div className="flex flex-col items-start gap-4">
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 rounded-lg text-sm font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:min-h-11"
        >
          <ArrowLeftIcon className="size-4" aria-hidden="true" />
          All courses
        </Link>
        <Badge className={cn("rounded-sm", category?.tint)}>
          {category?.name}
        </Badge>
        <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance md:text-3xl">
          {course.title}
        </h1>
        <p className="text-sm text-muted-foreground">
          {course.level} level, taught by {course.instructor.name}
        </p>
        <p className="max-w-[65ch] leading-relaxed text-pretty">
          {course.description}
        </p>
      </div>

      <aside
        aria-label="Enrollment"
        className="lg:col-start-2 lg:row-span-2 lg:row-start-1"
      >
        <Card className="lg:sticky lg:top-24">
          <CardHeader>
            <CardTitle>
              <p className="text-2xl font-semibold tabular-nums">
                {formatPrice(course.price)}
              </p>
            </CardTitle>
            <CardDescription className="tabular-nums">
              {isFull
                ? "This course has no seats left."
                : formatSeatsLeft(course)}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {isFull ? (
              <Button disabled className="h-11 w-full">
                Full
              </Button>
            ) : (
              // Students log in before they enroll. Change this to checkout when login exists.
              <LinkButton href="/login" className="h-11 w-full">
                Enroll
              </LinkButton>
            )}
            <p className="text-muted-foreground">
              Live on {schedule.platform}, starts{" "}
              {formatDate(schedule.startDate)}
            </p>
          </CardContent>
        </Card>
      </aside>

      <div className="flex flex-col gap-10">
        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold">Live sessions</h2>
          <dl className="divide-y border-y text-sm">
            {scheduleRows.map(({ label, value }) => (
              <div key={label} className="grid grid-cols-[7rem_1fr] gap-4 py-3">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="font-medium tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-muted-foreground">
            You get the meeting link after your payment is confirmed.
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold">What you will learn</h2>
          <ul className="flex flex-col gap-3">
            {course.outcomes.map((outcome) => (
              <li key={outcome} className="flex gap-3">
                <CheckIcon
                  className="mt-1 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                {outcome}
              </li>
            ))}
          </ul>
        </section>

        {instructor && (
          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold">Your instructor</h2>
            <div className="flex items-center gap-4">
              <Avatar size="lg" aria-hidden="true">
                <AvatarFallback>{getInitials(instructor.name)}</AvatarFallback>
              </Avatar>
              <div>
                <Link
                  href={`/instructors#${instructor.id}`}
                  className="rounded-sm font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {instructor.name}
                </Link>
                <p className="text-sm text-muted-foreground">
                  {instructor.expertise}
                </p>
              </div>
            </div>
            <p className="max-w-[65ch] leading-relaxed text-pretty">
              {instructor.bio}
            </p>
          </section>
        )}
      </div>
    </Container>
  );
}
