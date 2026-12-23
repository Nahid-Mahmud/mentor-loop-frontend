import type { Metadata } from "next";

import { requireRole } from "@/lib/auth/session";

import { InstructorOverview } from "./instructor-overview";

export const metadata: Metadata = { title: "Instructor dashboard" };

export default async function InstructorDashboardPage() {
  const user = await requireRole("instructor");

  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
          Overview
        </h1>
        <p className="text-muted-foreground">Welcome, {user.name}.</p>
      </div>
      <InstructorOverview />
    </>
  );
}
