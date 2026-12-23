import type { ReactNode } from "react";
import { StarIcon } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatDate, getInitials } from "@/lib/format";
import type { ReviewWithStudent } from "@/redux/features/review/review.api";

type ReviewItemProps = {
  review: ReviewWithStudent;
  /** Shown after the student's name, such as "(you)". */
  nameNote?: string;
  /** Shown under the comment, such as buttons or the course title. */
  children?: ReactNode;
};

/** One review in a list: the student, the rating, the date and the comment. */
export function ReviewItem({ review, nameNote, children }: ReviewItemProps) {
  const { name } = review.student;

  return (
    <li className="flex flex-col gap-3 py-5">
      <div className="flex items-center gap-3">
        <Avatar aria-hidden="true">
          <AvatarFallback>{getInitials(name)}</AvatarFallback>
        </Avatar>
        <div className="text-sm">
          <p className="font-medium">
            {name}
            {nameNote && ` ${nameNote}`}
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
      {children}
    </li>
  );
}
