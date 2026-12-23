import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";

import { CourseReviews } from "@/components/courses/course-reviews";
import { EnrollButton } from "@/components/courses/enroll-button";
import { Container } from "@/components/layout/container";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  getCategories,
  getCourse,
  getFirstCourses,
  NO_COURSES_ID,
} from "@/lib/api/public";
import { getSession } from "@/lib/auth/session";
import { cleanHtml } from "@/lib/clean-html";
import {
  formatDate,
  formatPrice,
  formatSeatsLeft,
  getInitials,
  getScheduleRows,
  htmlToText,
} from "@/lib/format";
import { cn } from "@/lib/utils";

// Builds a static page for the first courses. The others are built on their first visit.
export async function generateStaticParams() {
  const courses = await getFirstCourses();
  // Next.js needs at least one id. This one shows the not-found page.
  if (courses.length === 0) return [{ id: NO_COURSES_ID }];
  return courses.map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/courses/[id]">): Promise<Metadata> {
  const { id } = await params;
  const course = await getCourse(id);
  if (!course) return { title: "Course not found" };
  return { title: course.title, description: htmlToText(course.description) };
}

export default async function CoursePage({
  params,
}: PageProps<"/courses/[id]">) {
  const { id } = await params;
  const [course, categories] = await Promise.all([
    getCourse(id),
    getCategories(),
  ]);
  if (!course) notFound();

  const { schedule, instructor } = course;
  const category = categories.find(({ id }) => id === course.category);
  return (
    // On mobile the enroll card follows the title. From 1024px it is the right column.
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
              {course.seatsTaken >= course.totalSeats
                ? "This course has no seats left."
                : formatSeatsLeft(course)}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {/* Only the button waits for the session cookie. The rest of the page stays static. */}
            <Suspense fallback={<Skeleton className="h-11 w-full" />}>
              <EnrollAction
                courseId={course.id}
                isFull={course.seatsTaken >= course.totalSeats}
              />
            </Suspense>
            <p className="text-muted-foreground">
              Live on {schedule.platform}, starts{" "}
              {formatDate(schedule.startDate)}
            </p>
          </CardContent>
        </Card>
      </aside>

      <div className="flex flex-col gap-10">
        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold">About this course</h2>
          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: cleanHtml(course.description) }}
          />
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold">Live sessions</h2>
          <dl className="divide-y border-y text-sm">
            {getScheduleRows(schedule).map(({ label, value }) => (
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
          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: cleanHtml(course.outcomes) }}
          />
        </section>

        {/* The profile is empty until the instructor fills it in. */}
        {instructor.bio && (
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

        {/* scroll-mt keeps the heading below the sticky navbar when a link opens #reviews. */}
        <section id="reviews" className="flex scroll-mt-24 flex-col gap-4">
          <h2 className="text-lg font-semibold">Reviews</h2>
          <Suspense fallback={<Skeleton className="h-40" />}>
            <Reviews courseId={course.id} />
          </Suspense>
        </section>
      </div>
    </Container>
  );
}

async function EnrollAction(props: { courseId: string; isFull: boolean }) {
  const user = await getSession();
  return <EnrollButton {...props} role={user?.role} />;
}

async function Reviews({ courseId }: { courseId: string }) {
  const user = await getSession();
  return (
    <CourseReviews
      courseId={courseId}
      user={user && { id: user.id, role: user.role }}
    />
  );
}
