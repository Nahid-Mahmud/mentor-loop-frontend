import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatPrice, formatSeatsLeft } from "@/lib/format";
import { categories } from "@/lib/mock/categories";
import { cn } from "@/lib/utils";
import type { Course } from "@/types";

export function CourseCard({ course }: { course: Course }) {
  const category = categories.find(({ id }) => id === course.category);

  return (
    <Card className="h-full pt-0">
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
        </CardDescription>
      </CardHeader>
      {/* mt-auto lines up the price and seats across a row of cards. */}
      <CardFooter className="mt-auto justify-between tabular-nums">
        <span className="text-base font-semibold">
          {formatPrice(course.price)}
        </span>
        <span>{formatSeatsLeft(course)}</span>
      </CardFooter>
    </Card>
  );
}
