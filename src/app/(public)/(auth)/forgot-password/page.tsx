import type { Metadata } from "next";
import Link from "next/link";

import { ForgotPasswordForm } from "./forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Ask for a link to reset your MentorLoop password.",
};

export default function ForgotPasswordPage() {
  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
          Forgot your password?
        </h1>
        <p className="text-muted-foreground">
          Enter the email address you signed up with, and we will send you a
          link to set a new password.
        </p>
      </div>
      <ForgotPasswordForm />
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
