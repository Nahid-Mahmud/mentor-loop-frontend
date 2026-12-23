import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import { Skeleton } from "@/components/ui/skeleton";

import { ResetPasswordForm } from "./reset-password-form";

export const metadata: Metadata = {
  title: "Set a new password",
  description: "Set a new password for your MentorLoop account.",
};

// The emailed link has a token, such as /reset-password?token=abc.
export default function ResetPasswordPage() {
  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
          Set a new password
        </h1>
        <p className="text-muted-foreground">
          You will use it the next time you log in.
        </p>
      </div>
      <Suspense fallback={<Skeleton className="h-60" />}>
        <ResetPasswordForm />
      </Suspense>
      <p className="text-sm">
        <Link
          href="/login"
          className="rounded-sm font-medium text-primary underline underline-offset-4 outline-none hover:text-primary-deep focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Back to log in
        </Link>
      </p>
    </>
  );
}
