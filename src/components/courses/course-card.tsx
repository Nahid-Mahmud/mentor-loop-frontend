import { LinkButton } from "@/components/shared/link-button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDate, formatPrice, formatSeatsLeft } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Category, Course } from "@/types";

type CourseCardProps = {
  course: Course;
  /** Every category, to find the one of this course. */
  categories: Category[];
};

export function CourseCard({ course, categories }: CourseCardProps) {
  const category = categories.find(({ id }) => id === course.category);

  return (
    <Card className="relative h-full pt-0 transition-shadow hover:ring-input">
      <p className={cn("px-4 py-3 text-xs font-medium", category?.tint)}>
        {category?.name}
      </p>
      <CardHeader>
        <CardTitle>
          <h3 className="line-clamp-2 text-lg font-semibold">{course.title}</h3>
        </CardTitle>
        <CardDescription>
          <p>Taught by {course.instructor.name}</p>
          <p>{course.level} level</p>
          <p>
            Live on {course.schedule.platform}, starts{" "}
            {formatDate(course.schedule.startDate)}
          </p>
        </CardDescription>
      </CardHeader>
      {/* mt-auto lines up the price and seats across a row of cards. */}
      <CardFooter className="mt-auto flex-col items-stretch gap-4 tabular-nums">
        <div className="flex items-center justify-between">
          <span className="text-base font-semibold">
            {formatPrice(course.price)}
          </span>
          <span>{formatSeatsLeft(course)}</span>
        </div>
        {/* after:inset-0 stretches the link over the whole card. The button must not
            move when pressed, or the link shrinks back and the click is lost. */}
        <LinkButton
          href={`/courses/${course.id}`}
          variant="outline"
          aria-label={`View details: ${course.title}`}
          className="after:absolute after:inset-0 active:translate-none!"
        >
          View details
        </LinkButton>
      </CardFooter>
    </Card>
  );
}
