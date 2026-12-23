import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { getCourse } from "@/lib/api/public";
import { requireRole } from "@/lib/auth/session";

import { Checkout } from "./checkout";

export const metadata: Metadata = { title: "Checkout" };

export default async function CheckoutPage({
  params,
}: PageProps<"/checkout/[courseId]">) {
  const [{ courseId }] = await Promise.all([params, requireRole("student")]);
  const course = await getCourse(courseId);
  if (!course) notFound();

  return (
    <Container className="flex max-w-2xl flex-col gap-6 py-12 lg:py-16">
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        Checkout
      </h1>
      <Checkout course={course} />
    </Container>
  );
}
