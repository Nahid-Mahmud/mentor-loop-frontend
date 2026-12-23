import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { getInstructors } from "@/lib/api/public";
import { formatPrice, formatSeatsLeft, getInitials } from "@/lib/format";

export const metadata: Metadata = {
  title: "Instructors",
  description: "Meet the MentorLoop instructors and see the courses they teach.",
};

export default async function InstructorsPage() {
  const instructors = await getInstructors();

  return (
    <Container className="flex flex-col gap-8 py-12 lg:py-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
          Instructors
        </h1>
        <p className="text-muted-foreground">
          Each course is led by one named instructor. Read about them before you
          enroll.
        </p>
      </div>

      {instructors.length === 0 && (
        <Empty className="border py-16">
          <EmptyHeader>
            <EmptyTitle>
              <h2 className="text-lg font-semibold">No instructors yet</h2>
            </EmptyTitle>
            <EmptyDescription>
              Instructors appear here when they fill in their profile.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}

      <div className="divide-y border-y empty:hidden">
        {instructors.map(({ id, name, expertise, bio, courses }) => {
          return (
            // The id lets other pages link here, such as /instructors#mei-lin-tan.
            // scroll-mt keeps the name clear of the sticky navbar.
            <section
              key={id}
              id={id}
              className="grid scroll-mt-20 gap-6 py-8 lg:grid-cols-2 lg:gap-16 lg:py-12"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <Avatar size="lg" aria-hidden="true">
                    <AvatarFallback>{getInitials(name)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="text-lg font-semibold">{name}</h2>
                    <p className="text-sm text-muted-foreground">{expertise}</p>
                  </div>
                </div>
                <p className="max-w-[60ch] leading-relaxed text-pretty">{bio}</p>
              </div>

              {courses.length === 0 ? (
                <p className="text-sm text-muted-foreground">No courses yet.</p>
              ) : (
                <ul className="divide-y">
                  {courses.map((course) => (
                    <li
                      key={course.id}
                      className="flex justify-between gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <div>
                        <h3 className="font-medium">
                          <Link
                            href={`/courses/${course.id}`}
                            className="rounded-sm text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                          >
                            {course.title}
                          </Link>
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {course.level} level
                        </p>
                      </div>
                      <div className="shrink-0 text-right tabular-nums">
                        <p className="font-medium">
                          {formatPrice(course.price)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatSeatsLeft(course)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </Container>
  );
}
