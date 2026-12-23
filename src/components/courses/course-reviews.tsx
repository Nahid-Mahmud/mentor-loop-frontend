import { StarIcon } from "lucide-react";

import { DeleteReviewButton } from "@/components/courses/delete-review-button";
import { ReviewFormDialog } from "@/components/courses/review-form-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getSession } from "@/lib/auth/session";
import { findActiveEnrollment } from "@/lib/enrollments/active-enrollment";
import { formatDate, getInitials } from "@/lib/format";
import { reviews } from "@/lib/mock/reviews";
import { users } from "@/lib/mock/users";

/** The reviews of a course, with the student's own review first. */
export async function CourseReviews({ courseId }: { courseId: string }) {
  const user = await getSession();

  const courseReviews = reviews
    .filter((review) => review.courseId === courseId)
    .toSorted(
      (a, b) =>
        Number(b.studentId === user?.id) - Number(a.studentId === user?.id) ||
        b.createdAt.localeCompare(a.createdAt)
    );
  const average =
    courseReviews.reduce((total, { rating }) => total + rating, 0) /
    courseReviews.length;

  const enrollment = user && findActiveEnrollment(user.id, courseId);
  const canReview =
    (enrollment?.status === "paid" || enrollment?.status === "completed") &&
    !courseReviews.some(({ studentId }) => studentId === user?.id);

  return (
    <>
      <p className="text-sm text-muted-foreground tabular-nums">
        {courseReviews.length === 0
          ? "No reviews yet. Students can write one after they pay for the course."
          : `${average.toFixed(1)} out of 5, from ${courseReviews.length} ${courseReviews.length === 1 ? "review" : "reviews"}`}
      </p>

      {canReview && (
        <div>
          <ReviewFormDialog courseId={courseId} />
        </div>
      )}

      {courseReviews.length > 0 && (
        <ul className="divide-y border-y">
          {courseReviews.map((review) => {
            const student = users.find(({ id }) => id === review.studentId);
            const isOwn = review.studentId === user?.id;
            const name = student?.name ?? "Former student";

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
