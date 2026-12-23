import { LinkButton } from "@/components/shared/link-button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export default function StudentCourseNotFound() {
  return (
    <Empty className="border py-16">
      <EmptyHeader>
        <EmptyTitle>
          <h1 className="text-lg font-semibold">Course not found</h1>
        </EmptyTitle>
        <EmptyDescription>
          You are not enrolled in this course, or it was removed.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <LinkButton href="/dashboard/student/courses" variant="outline">
          Go to my courses
        </LinkButton>
      </EmptyContent>
    </Empty>
  );
}
