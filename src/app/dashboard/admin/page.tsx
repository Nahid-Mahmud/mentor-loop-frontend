import type { Metadata } from "next";

import { requireRole } from "@/lib/auth/session";

import { AdminOverview } from "./admin-overview";

export const metadata: Metadata = { title: "Admin dashboard" };

export default async function AdminDashboardPage() {
  const user = await requireRole("admin");

  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
          Overview
        </h1>
        <p className="text-muted-foreground">Welcome, {user.name}.</p>
      </div>
      <AdminOverview />
    </>
  );
}
