import { CourseCard } from "@/components/courses/course-card";
import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/shared/link-button";
import { getCategories, getFirstCourses } from "@/lib/api/public";
import { findHeroCourse } from "@/lib/courses/hero-course";

export async function FeaturedCourses() {
  const [courses, categories] = await Promise.all([
    getFirstCourses(),
    getCategories(),
  ]);
  // Six courses that still have seats, without the one that the hero shows.
  const heroCourse = findHeroCourse(courses);
  const featuredCourses = courses
    .filter(
      (course) =>
        course !== heroCourse && course.seatsTaken < course.totalSeats
    )
    .slice(0, 6);
  if (featuredCourses.length === 0) return null;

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
              <CourseCard course={course} categories={categories} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
