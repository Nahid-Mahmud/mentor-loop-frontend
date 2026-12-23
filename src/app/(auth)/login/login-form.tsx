"use client";

import { useState } from "react";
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
import { loginSchema, type LoginValues } from "@/lib/validations/auth";

export function LoginForm() {
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit() {
    setMessage("");
    // Replace this delay with the login request when the backend exists.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setMessage("Your details look right, but login is not connected yet.");
  }

  return (
    // method="post" keeps the password out of the URL if someone submits before JavaScript loads.
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)}>
      {/* The ids start with the form's name because Next.js keeps the previous page hidden in the DOM. */}
      <FieldGroup>
        <GoogleButton
          disabled={isSubmitting}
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
          disabled={isSubmitting}
          className="h-10 w-full hover:bg-primary-deep pointer-coarse:h-11"
        >
          {isSubmitting && <LoaderCircleIcon className="animate-spin" />}
          {isSubmitting ? "Logging in" : "Log in"}
        </Button>
        {/* Always on the page, so screen readers announce the text when it changes. */}
        <p role="status" className="min-h-5 text-sm">
          {message}
        </p>
      </FieldGroup>
    </form>
  );
}
