import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/shared/link-button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export default function CourseNotFound() {
  return (
    <Container className="py-12 lg:py-16">
      <Empty className="border py-16">
        <EmptyHeader>
          <EmptyTitle>
            <h1 className="text-lg font-semibold">Course not found</h1>
          </EmptyTitle>
          <EmptyDescription>
            The link may be wrong, or the course was removed.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <LinkButton href="/courses" variant="outline">
            Browse courses
          </LinkButton>
        </EmptyContent>
      </Empty>
    </Container>
  );
}
