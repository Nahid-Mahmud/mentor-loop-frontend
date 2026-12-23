import { LinkButton } from "@/components/shared/link-button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export default function EditCourseNotFound() {
  return (
    <Empty className="border py-16">
      <EmptyHeader>
        <EmptyTitle>
          <h1 className="text-lg font-semibold">Course not found</h1>
        </EmptyTitle>
        <EmptyDescription>
          The course was deleted, or it belongs to another instructor.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <LinkButton href="/dashboard/instructor/courses" variant="outline">
          Go to your courses
        </LinkButton>
      </EmptyContent>
    </Empty>
  );
}
