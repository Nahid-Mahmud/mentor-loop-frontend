import { Container } from "@/components/layout/container";
import { Skeleton } from "@/components/ui/skeleton";

export default function CheckoutLoading() {
  return (
    <Container className="flex max-w-2xl flex-col gap-6 py-12 lg:py-16">
      <p role="status" className="sr-only">
        Loading checkout
      </p>
      <Skeleton className="h-8 w-40 md:h-9" />
      <Skeleton className="h-96 rounded-xl" />
    </Container>
  );
}
