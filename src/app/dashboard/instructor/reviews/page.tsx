import type { Metadata } from "next";

import { requireRole } from "@/lib/auth/session";
import { toPageNumber } from "@/lib/page-number";

import { InstructorReviews } from "./instructor-reviews";

export const metadata: Metadata = { title: "My reviews" };

export default async function InstructorReviewsPage({
  searchParams,
}: PageProps<"/dashboard/instructor/reviews">) {
  const [params] = await Promise.all([searchParams, requireRole("instructor")]);

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        My reviews
      </h1>
      <InstructorReviews
        courseId={typeof params.course === "string" ? params.course : ""}
        page={toPageNumber(params.page)}
      />
    </>
  );
}
