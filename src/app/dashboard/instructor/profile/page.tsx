import type { Metadata } from "next";

import { requireRole } from "@/lib/auth/session";

import { Profile } from "./profile-form";

export const metadata: Metadata = { title: "Profile" };

export default async function InstructorProfilePage() {
  await requireRole("instructor");

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        Profile
      </h1>
      <Profile />
    </>
  );
}
