import { CourseCard } from "@/components/courses/course-card";
import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/shared/link-button";
import { courses } from "@/lib/mock/courses";

export function FeaturedCourses() {
  // Six courses that still have seats. The first open course is skipped because the hero shows it.
  const featuredCourses = courses
    .filter((course) => course.seatsTaken < course.totalSeats)
    .slice(1, 7);

  return (
    <section>
      <Container className="flex flex-col gap-8 pb-16 lg:pb-24">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
            Courses with open seats
          </h2>
          <LinkButton href="/courses" variant="outline">
            View all courses
          </LinkButton>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCourses.map((course) => (
            <li key={course.id}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
