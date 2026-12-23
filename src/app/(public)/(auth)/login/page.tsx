import type { Metadata } from "next";
import Link from "next/link";

import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to MentorLoop to enroll in courses and see your enrollments.",
};

export default function LoginPage() {
  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
          Log in
        </h1>
        <p className="text-muted-foreground">
          Enroll in courses and check your enrollments.
        </p>
      </div>
      <LoginForm />
      <p className="text-sm text-muted-foreground">
        New to MentorLoop?{" "}
        <Link
          href="/register"
          className="rounded-sm font-medium text-primary underline underline-offset-4 outline-none hover:text-primary-deep focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Create an account
        </Link>
      </p>
    </>
  );
}
