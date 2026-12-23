"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircleIcon } from "lucide-react";
import { useForm } from "react-hook-form";

import { GoogleButton } from "@/components/auth/google-button";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { login } from "@/lib/auth/actions";
import { loginSchema, type LoginValues } from "@/lib/validations/auth";

// These emails belong to users in src/lib/mock/users.ts.
const demoLogins = [
  { label: "Student", email: "student@example.com" },
  { label: "Instructor", email: "instructor@example.com" },
  { label: "Admin", email: "admin@example.com" },
];

export function LoginForm() {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  function logIn(email: string) {
    setMessage("");
    // Set by proxy.ts when a guest opens a private page. The server checks that it is safe.
    const redirectTo = new URLSearchParams(window.location.search).get(
      "redirect"
    );

    startTransition(async () => {
      // A successful login redirects, so a result means that it failed.
      const result = await login(email, redirectTo);
      if (result) {
        setError("email", { message: result.error }, { shouldFocus: true });
      }
    });
  }

  return (
    // method="post" keeps the password out of the URL if someone submits before JavaScript loads.
    <form method="post" noValidate onSubmit={handleSubmit(({ email }) => logIn(email))}>
      {/* The ids start with the form's name because Next.js keeps the previous page hidden in the DOM. */}
      <FieldGroup>
        <GoogleButton
          disabled={isPending}
          onClick={() => setMessage("Google login is not connected yet.")}
        />
        <FieldSeparator>or</FieldSeparator>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="login-email">Email</FieldLabel>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email && "login-email-error"}
            className="h-10 pointer-coarse:h-11"
            {...register("email")}
          />
          <FieldError id="login-email-error" errors={[errors.email]} />
        </Field>
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="login-password">Password</FieldLabel>
          <PasswordInput
            id="login-password"
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            aria-describedby={errors.password && "login-password-error"}
            {...register("password")}
          />
          <FieldError id="login-password-error" errors={[errors.password]} />
        </Field>
        <Link
          href="/forgot-password"
          className="inline-flex items-center self-start rounded-sm text-sm font-medium text-primary underline underline-offset-4 outline-none hover:text-primary-deep focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:min-h-11"
        >
          Forgot password?
        </Link>
        <Button
          type="submit"
          disabled={isPending}
          className="h-10 w-full hover:bg-primary-deep pointer-coarse:h-11"
        >
          {isPending && <LoaderCircleIcon className="animate-spin" />}
          {isPending ? "Logging in" : "Log in"}
        </Button>
        {/* Always on the page, so screen readers announce the text when it changes. */}
        <p role="status" className="min-h-5 text-sm">
          {message}
        </p>
        <div
          role="group"
          aria-labelledby="login-demo-label"
          className="flex flex-col gap-2"
        >
          <p id="login-demo-label" className="text-sm text-muted-foreground">
            Try a demo account
          </p>
          <div className="grid grid-cols-3 gap-2">
            {demoLogins.map(({ label, email }) => (
              <Button
                key={email}
                type="button"
                variant="outline"
                disabled={isPending}
                onClick={() => logIn(email)}
                className="h-10 pointer-coarse:h-11"
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
      </FieldGroup>
    </form>
  );
}
