"use client";

import { StarIcon } from "lucide-react";

import { DeleteReviewButton } from "@/components/courses/delete-review-button";
import { ReviewFormDialog } from "@/components/courses/review-form-dialog";
import { QueryStatus } from "@/components/shared/query-status";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, getInitials } from "@/lib/format";
import { useGetEnrollmentByCourseQuery } from "@/redux/features/enrollment/enrollment.api";
import { useGetCourseReviewsQuery } from "@/redux/features/review/review.api";
import type { User } from "@/types";

type CourseReviewsProps = {
  courseId: string;
  /** The logged-in user, or null for a guest. */
  user: Pick<User, "id" | "role"> | null;
};

/** The reviews of a course, with the student's own review first. */
export function CourseReviews({ courseId, user }: CourseReviewsProps) {
  const query = useGetCourseReviewsQuery(courseId);
  // Fails with status 404 when the student is not enrolled.
  const { data: enrollment, isError } = useGetEnrollmentByCourseQuery(
    courseId,
    { skip: user?.role !== "student" }
  );

  if (!query.data) {
    return (
      <QueryStatus query={query}>
        <Skeleton className="h-40" />
      </QueryStatus>
    );
  }

  // The backend sends the newest first, and sorting keeps that order.
  const reviews = query.data.data.toSorted(
    (a, b) =>
      Number(b.student.id === user?.id) - Number(a.student.id === user?.id)
  );
  const average =
    reviews.reduce((total, { rating }) => total + rating, 0) / reviews.length;

  const status = isError ? undefined : enrollment?.data.status;
  const canReview =
    (status === "paid" || status === "completed") &&
    !reviews.some(({ student }) => student.id === user?.id);

  return (
    <>
      <p className="text-sm text-muted-foreground tabular-nums">
        {reviews.length === 0
          ? "No reviews yet. Students can write one after they pay for the course."
          : `${average.toFixed(1)} out of 5, from ${reviews.length} ${reviews.length === 1 ? "review" : "reviews"}`}
      </p>

      {canReview && (
        <div>
          <ReviewFormDialog courseId={courseId} />
        </div>
      )}

      {reviews.length > 0 && (
        <ul className="divide-y border-y">
          {reviews.map((review) => {
            const { id, name } = review.student;
            const isOwn = id === user?.id;

            return (
              <li key={review.id} className="flex flex-col gap-3 py-5">
                <div className="flex items-center gap-3">
                  <Avatar aria-hidden="true">
                    <AvatarFallback>{getInitials(name)}</AvatarFallback>
                  </Avatar>
                  <div className="text-sm">
                    <p className="font-medium">
                      {name}
                      {isOwn && " (you)"}
                    </p>
                    <p className="flex flex-wrap items-center gap-x-2 text-muted-foreground tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <StarIcon
                          className="size-3.5 fill-current text-primary"
                          aria-hidden="true"
                        />
                        {review.rating} out of 5
                      </span>
                      <span>{formatDate(review.createdAt)}</span>
                    </p>
                  </div>
                </div>
                {/* Keeps the line breaks the student typed. */}
                <p className="max-w-[65ch] leading-relaxed text-pretty wrap-anywhere whitespace-pre-line">
                  {review.comment}
                </p>
                {isOwn && (
                  <div className="flex gap-2">
                    <ReviewFormDialog
                      courseId={courseId}
                      review={{ rating: review.rating, comment: review.comment }}
                    />
                    <DeleteReviewButton reviewId={review.id} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
