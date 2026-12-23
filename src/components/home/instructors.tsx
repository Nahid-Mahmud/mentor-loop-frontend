import Link from "next/link";

import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/shared/link-button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getInitials } from "@/lib/format";
import { courses } from "@/lib/mock/courses";
import { instructors } from "@/lib/mock/instructors";

export function Instructors() {
  return (
    <section>
      <Container className="flex flex-col gap-8 py-16 lg:py-24">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
            Know who teaches you
          </h2>
          <LinkButton href="/instructors" variant="outline">
            View all instructors
          </LinkButton>
        </div>
        <ul className="divide-y border-y">
          {instructors.map(({ id, name, expertise }) => {
            const count = courses.filter(
              (course) => course.instructor.id === id
            ).length;

            return (
              <li
                key={id}
                className="relative flex items-center gap-4 py-4 transition-colors hover:bg-muted has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
              >
                <Avatar size="lg" aria-hidden="true">
                  <AvatarFallback>{getInitials(name)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 sm:grid sm:grid-cols-2 sm:items-center sm:gap-4">
                  <h3 className="text-lg font-semibold">
                    {/* after:inset-0 stretches the link over the whole row. */}
                    <Link
                      href={`/instructors#${id}`}
                      className="outline-none after:absolute after:inset-0"
                    >
                      {name}
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground">{expertise}</p>
                </div>
                <p className="text-sm tabular-nums">
                  {count} {count === 1 ? "course" : "courses"}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
