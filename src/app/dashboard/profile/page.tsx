import type { Metadata } from "next";

import { requireUser } from "@/lib/auth/session";

import { AccountForm } from "./account-form";
import { Profile } from "./profile-form";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const user = await requireUser();

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        Profile
      </h1>
      <AccountForm user={user} />
      {user.role === "instructor" && <Profile />}
    </>
  );
}
