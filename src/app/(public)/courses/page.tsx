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
import { PageLinks } from "@/components/shared/page-links";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { levels } from "@/config/courses";
import { getCategories, searchCourses } from "@/lib/api/public";
import { toPageNumber } from "@/lib/page-number";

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
  const [params, categories] = await Promise.all([
    searchParams,
    getCategories(),
  ]);

  // Anyone can type anything in the URL, so values we do not know are ignored.
  const filters: Filters = {
    search: typeof params.search === "string" ? params.search.trim() : "",
    category: categories.find(({ id }) => id === params.category)?.id ?? "",
    level: levels.find((level) => level === params.level) ?? "",
    sort: sortOptions.find(({ value }) => value === params.sort)?.value ?? "",
  };

  const { data: courses, meta } = await searchCourses({
    search: filters.search,
    category: filters.category,
    level: filters.level || undefined,
    sort: filters.sort || undefined,
    page: toPageNumber(params.page),
    limit: PAGE_SIZE,
  });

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
      <CourseFilters filters={filters} categories={categories} />

      {meta.total === 0 ? (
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
            {meta.total} {meta.total === 1 ? "course" : "courses"}
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <li key={course.id}>
                <CourseCard course={course} categories={categories} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <PageLinks
        page={meta.page}
        pageCount={meta.totalPages}
        pageHref={pageHref}
      />
    </>
  );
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
