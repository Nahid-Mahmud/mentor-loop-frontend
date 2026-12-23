import Link from "next/link";

import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/shared/link-button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getInstructors } from "@/lib/api/public";
import { getInitials } from "@/lib/format";

const MAX_INSTRUCTORS = 6;

export async function Instructors() {
  const instructors = (await getInstructors()).slice(0, MAX_INSTRUCTORS);
  if (instructors.length === 0) return null;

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
          {instructors.map(({ id, name, expertise, courses }) => {
            const count = courses.length;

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
