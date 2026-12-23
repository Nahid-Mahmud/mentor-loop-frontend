"use client";

import Form from "next/form";
import Link from "next/link";

import { ReviewItem } from "@/components/courses/review-item";
import { LinkButton } from "@/components/shared/link-button";
import { PageLinks } from "@/components/shared/page-links";
import { QueryStatus } from "@/components/shared/query-status";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetMyCoursesQuery } from "@/redux/features/course/course.api";
import { useGetReviewsOfCoursesQuery } from "@/redux/features/review/review.api";

const reviewsPage = "/dashboard/instructor/reviews";
const PAGE_SIZE = 10;

type InstructorReviewsProps = {
  /** From the URL, so it can be anything. */
  courseId: string;
  page: number;
};

/** The reviews that students wrote about the instructor's own courses. */
export function InstructorReviews({ courseId, page }: InstructorReviewsProps) {
  const coursesQuery = useGetMyCoursesQuery();
  const ownCourses = coursesQuery.data?.data ?? [];
  // Anyone can type anything in the URL, so a course that is not theirs is ignored.
  const selectedCourse = ownCourses.find(({ id }) => id === courseId);

  const reviewsQuery = useGetReviewsOfCoursesQuery(
    ownCourses.map(({ id }) => id),
    { skip: !coursesQuery.data }
  );
  const query = coursesQuery.data ? reviewsQuery : coursesQuery;

  const reviews = reviewsQuery.data?.filter(
    (review) => !selectedCourse || review.courseId === selectedCourse.id
  );
  const total = reviews?.length ?? 0;
  const average =
    (reviews ?? []).reduce((sum, { rating }) => sum + rating, 0) / total;

  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  // The page comes from the URL, so it can be higher than the last page.
  const currentPage = Math.min(page, pageCount);
  const pageStart = (currentPage - 1) * PAGE_SIZE;

  // The link to another page, with the course filter kept.
  function pageHref(pageNumber: number) {
    const query = new URLSearchParams();
    if (selectedCourse) query.set("course", selectedCourse.id);
    if (pageNumber > 1) query.set("page", String(pageNumber));
    return query.size > 0 ? `${reviewsPage}?${query}` : reviewsPage;
  }

  return (
    <>
      {ownCourses.length > 0 && (
        <Form
          action={reviewsPage}
          // A new key resets the field when the URL changes, for example after "Clear" or Back.
          key={selectedCourse?.id}
          className="flex flex-wrap items-end gap-4"
        >
          <Field className="w-full sm:w-80">
            <FieldLabel htmlFor="reviews-course">Course</FieldLabel>
            <NativeSelect
              id="reviews-course"
              name="course"
              defaultValue={selectedCourse?.id ?? ""}
              className="w-full [&_select]:h-10 pointer-coarse:[&_select]:h-11"
            >
              <NativeSelectOption value="">All courses</NativeSelectOption>
              {ownCourses.map(({ id, title }) => (
                <NativeSelectOption key={id} value={id}>
                  {title}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Field>
          <div className="flex gap-2">
            <Button
              type="submit"
              className="h-10 px-4 hover:bg-primary-deep pointer-coarse:h-11"
            >
              Apply
            </Button>
            {selectedCourse && (
              <LinkButton href={reviewsPage} variant="ghost">
                Clear
              </LinkButton>
            )}
          </div>
        </Form>
      )}

      {!reviews ? (
        <QueryStatus query={query}>
          <Skeleton className="h-96" />
        </QueryStatus>
      ) : total === 0 ? (
        <Empty className="border py-16">
          <EmptyHeader>
            <EmptyTitle>
              <h2 className="text-lg font-semibold">
                {selectedCourse
                  ? "No reviews of this course yet"
                  : "No reviews yet"}
              </h2>
            </EmptyTitle>
            <EmptyDescription>
              Students can review a course after they pay for it.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            {selectedCourse ? (
              <LinkButton href={reviewsPage} variant="outline">
                Show all courses
              </LinkButton>
            ) : (
              <LinkButton
                href="/dashboard/instructor/courses"
                variant="outline"
              >
                Go to courses
              </LinkButton>
            )}
          </EmptyContent>
        </Empty>
      ) : (
        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold tabular-nums">
            {`${average.toFixed(1)} out of 5, from ${total} ${total === 1 ? "review" : "reviews"}`}
          </h2>
          <ul className="divide-y border-y">
            {reviews
              .slice(pageStart, pageStart + PAGE_SIZE)
              .map((review) => (
                <ReviewItem key={review.id} review={review}>
                  <p className="text-sm text-muted-foreground">
                    Course:{" "}
                    <Link
                      href={`/dashboard/instructor/courses/${review.courseId}`}
                      className="rounded-sm font-medium text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      {
                        ownCourses.find(({ id }) => id === review.courseId)
                          ?.title
                      }
                    </Link>
                  </p>
                </ReviewItem>
              ))}
          </ul>
          <PageLinks
            page={currentPage}
            pageCount={pageCount}
            pageHref={pageHref}
          />
        </section>
      )}
    </>
  );
}
