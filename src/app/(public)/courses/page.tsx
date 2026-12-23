import { Suspense } from "react";
import type { Metadata } from "next";

import { CourseCard } from "@/components/courses/course-card";
import {
  CourseFilters,
  sortOptions,
  type Filters,
} from "@/components/courses/course-filters";
import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/shared/link-button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { levels } from "@/config/courses";
import { htmlToText } from "@/lib/format";
import { categories } from "@/lib/mock/categories";
import { courses } from "@/lib/mock/courses";
import type { Course } from "@/types";

export const metadata: Metadata = {
  title: "Courses",
  description: "Search courses by topic, level, price and seats left.",
};

const PAGE_SIZE = 6;

export default function CoursesPage({ searchParams }: PageProps<"/courses">) {
  return (
    <Container className="flex flex-col gap-8 py-12 lg:py-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
          Courses
        </h1>
        <p className="text-muted-foreground">
          Every course has a named instructor and a fixed number of seats.
        </p>
      </div>
      <Suspense fallback={<CoursesSkeleton />}>
        <CourseResults searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}

async function CourseResults({
  searchParams,
}: Pick<PageProps<"/courses">, "searchParams">) {
  const params = await searchParams;

  // Anyone can type anything in the URL, so values we do not know are ignored.
  const filters: Filters = {
    search: typeof params.search === "string" ? params.search.trim() : "",
    category: categories.find(({ id }) => id === params.category)?.id ?? "",
    level: levels.find((level) => level === params.level) ?? "",
    sort: sortOptions.find(({ value }) => value === params.sort)?.value ?? "",
  };

  const results = filterCourses(filters);
  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  // Keep the page number between 1 and the last page.
  const page = Math.min(
    Math.max(1, Math.trunc(Number(params.page)) || 1),
    pageCount
  );
  const visibleCourses = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // The link to another page, with the current filters kept.
  function pageHref(pageNumber: number) {
    const query = new URLSearchParams();
    for (const [name, value] of Object.entries(filters)) {
      if (value) query.set(name, value);
    }
    if (pageNumber > 1) query.set("page", String(pageNumber));
    return query.size > 0 ? `/courses?${query}` : "/courses";
  }

  return (
    <>
      <CourseFilters filters={filters} />

      {results.length === 0 ? (
        <Empty className="border py-16">
          <EmptyHeader>
            <EmptyTitle>
              <h2 className="text-lg font-semibold">
                No courses match your search
              </h2>
            </EmptyTitle>
            <EmptyDescription>
              Try another word, or remove the filters to see every course.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <LinkButton href="/courses" variant="outline">
              Clear filters
            </LinkButton>
          </EmptyContent>
        </Empty>
      ) : (
        <section className="flex flex-col gap-4">
          <h2 className="text-sm text-muted-foreground tabular-nums">
            {results.length} {results.length === 1 ? "course" : "courses"}
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCourses.map((course) => (
              <li key={course.id}>
                <CourseCard course={course} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {pageCount > 1 && (
        <Pagination>
          <PaginationContent className="gap-2">
            {page > 1 && (
              <PaginationItem>
                <LinkButton href={pageHref(page - 1)} variant="ghost">
                  Previous
                </LinkButton>
              </PaginationItem>
            )}
            {Array.from({ length: pageCount }, (_, index) => index + 1).map(
              (pageNumber) => (
                <PaginationItem key={pageNumber}>
                  <LinkButton
                    href={pageHref(pageNumber)}
                    variant={pageNumber === page ? "outline" : "ghost"}
                    aria-label={`Page ${pageNumber}`}
                    aria-current={pageNumber === page ? "page" : undefined}
                    className="tabular-nums"
                  >
                    {pageNumber}
                  </LinkButton>
                </PaginationItem>
              )
            )}
            {page < pageCount && (
              <PaginationItem>
                <LinkButton href={pageHref(page + 1)} variant="ghost">
                  Next
                </LinkButton>
              </PaginationItem>
            )}
          </PaginationContent>
        </Pagination>
      )}
    </>
  );
}

function seatsLeft(course: Course) {
  return course.totalSeats - course.seatsTaken;
}

/** Returns the courses that match every filter, in the chosen order. */
function filterCourses({ search, category, level, sort }: Filters) {
  const word = search.toLowerCase();

  // filter() returns a new array, so sorting it does not change the mock data.
  const matches = courses.filter(
    (course) =>
      (!category || course.category === category) &&
      (!level || course.level === level) &&
      [
        course.title,
        htmlToText(course.description),
        course.instructor.name,
      ].some((text) => text.toLowerCase().includes(word))
  );

  if (sort === "price-asc") matches.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") matches.sort((a, b) => b.price - a.price);
  if (sort === "seats") matches.sort((a, b) => seatsLeft(b) - seatsLeft(a));

  return matches;
}

/** Shown while the filters and courses load. */
function CoursesSkeleton() {
  return (
    <>
      <p role="status" className="sr-only">
        Loading courses
      </p>
      <Skeleton className="h-72 sm:h-44 lg:h-16" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: PAGE_SIZE }, (_, index) => (
          <Skeleton key={index} className="h-52 rounded-xl" />
        ))}
      </div>
    </>
  );
}
