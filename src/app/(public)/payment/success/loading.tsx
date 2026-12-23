import { Container } from "@/components/layout/container";
import { Skeleton } from "@/components/ui/skeleton";

/** The cancel page uses this too. */
export default function PaymentLoading() {
  return (
    <Container className="max-w-2xl py-12 lg:py-16">
      <p role="status" className="sr-only">
        Loading payment status
      </p>
      <Skeleton className="h-64 rounded-xl" />
    </Container>
  );
}
