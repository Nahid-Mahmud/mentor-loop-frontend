import { UserIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/shared/link-button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getFirstCourses } from "@/lib/api/public";
import { findHeroCourse } from "@/lib/courses/hero-course";
import { formatPrice, formatSeatsLeft } from "@/lib/format";
import type { Course } from "@/types";

export async function Hero() {
  const course = findHeroCourse(await getFirstCourses());

  return (
    <section>
      <Container className="grid items-center gap-12 py-16 md:grid-cols-2 md:gap-8 lg:grid-cols-[1fr_440px] lg:gap-16 lg:py-24">
        <div className="flex flex-col items-start gap-6">
          <h1 className="max-w-[14ch] text-4xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance lg:text-5xl">
            Small courses with a fixed number of seats
          </h1>
          <p className="max-w-[48ch] text-base leading-relaxed text-pretty text-muted-foreground">
            Every course is taught live on Zoom or Google Meet by a named
            instructor, and stops enrolling when the last seat is taken. See the
            price, schedule and seats left before you enroll.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <LinkButton href="/courses" className="h-11 px-5">
              Browse courses
            </LinkButton>
            <LinkButton
              href="/instructors"
              variant="outline"
              className="h-11 px-5"
            >
              Meet the instructors
            </LinkButton>
          </div>
        </div>

        {course && <SeatChart course={course} />}
      </Container>
    </section>
  );
}

/** Shows a real course, with one box per seat. */
function SeatChart({ course }: { course: Course }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="text-lg font-semibold">{course.title}</h2>
        </CardTitle>
        <CardDescription>
          {course.level} course with {course.instructor.name}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {/* One box per seat: a person means taken, an empty teal box means open. */}
        <div
          role="img"
          aria-label={`${course.seatsTaken} of ${course.totalSeats} seats taken`}
          className="grid grid-cols-5 gap-2"
        >
          {Array.from({ length: course.totalSeats }, (_, index) =>
            index < course.seatsTaken ? (
              <span
                key={index}
                className="flex h-10 items-center justify-center rounded-t-xl rounded-b-sm border bg-muted text-muted-foreground"
              >
                <UserIcon className="size-4" />
              </span>
            ) : (
              <span
                key={index}
                className="h-10 rounded-t-xl rounded-b-sm border border-primary bg-accent"
              />
            )
          )}
        </div>
        <div className="flex gap-6 text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-t-xl rounded-b-sm border bg-muted">
              <UserIcon className="size-3" />
            </span>
            Taken
          </span>
          <span className="flex items-center gap-2">
            <span className="size-6 rounded-t-xl rounded-b-sm border border-primary bg-accent" />
            Open
          </span>
        </div>
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-4">
        <div className="flex justify-between text-base font-medium tabular-nums">
          <span>{formatSeatsLeft(course)}</span>
          <span>{formatPrice(course.price)}</span>
        </div>
        <LinkButton
          href={`/courses/${course.id}`}
          variant="outline"
          aria-label={`View details: ${course.title}`}
        >
          View details
        </LinkButton>
      </CardFooter>
    </Card>
  );
}
