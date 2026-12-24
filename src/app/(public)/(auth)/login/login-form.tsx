"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircleIcon } from "lucide-react";
import { useForm } from "react-hook-form";

import { GoogleButton } from "@/components/auth/google-button";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { isSafePath } from "@/lib/auth/safe-path";
import { loginSchema, type LoginValues } from "@/lib/validations/auth";
import { getErrorMessage } from "@/redux/errors";
import { useLoginMutation } from "@/redux/features/auth/auth.api";
import { useCaptcha } from "@/hooks/use-capthca";
import { captchaMissingMessage } from "@/config/captcha";
import { Captcha } from "@/components/auth/capthca";

// The backend creates these users with "pnpm db:seed".
const demoPassword = process.env.NEXT_PUBLIC_DEMO_PASSWORD;
const demoLogins = [
  { label: "Student", email: "student@example.com" },
  { label: "Instructor", email: "instructor@example.com" },
  { label: "Admin", email: "admin@example.com" },
];

/** The backend adds one of these codes to the URL when a Google login fails. */
const googleErrors: Record<string, string> = {
  cancelled: "You cancelled the Google login.",
  blocked: "This account is blocked, so you cannot log in.",
  google_failed: "The Google login did not work. Try again.",
  google_unavailable: "Google login is not available right now.",
};

export function LoginForm() {
  const [login, { isLoading, isSuccess }] = useLoginMutation();
  // After a login, the form stays disabled until the next page opens.
  const isPending = isLoading || isSuccess;
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const {
    ref: captchaRef,
    token: captchaToken,
    setToken: setCaptchaToken,
    reset: resetCaptcha,
    isReady: isCaptchaReady,
  } = useCaptcha();

  async function logIn(values: LoginValues) {
    if (!isCaptchaReady) {
      setError("root", { message: captchaMissingMessage });
      return;
    }
    try {
      const { data } = await login({ ...values, captchaToken: captchaToken ?? undefined }).unwrap();
      // Set by proxy.ts when a guest opens a private page.
      const redirectTo = new URLSearchParams(window.location.search).get("redirect");
      // A full page load, so nothing that was loaded for a guest stays in memory.
      window.location.assign(redirectTo && isSafePath(redirectTo) ? redirectTo : `/dashboard/${data.user.role}`);
    } catch (error) {
      setError("root", {
        message: getErrorMessage(error, "You are not logged in. Check your connection and try again."),
      });
    } finally {
      resetCaptcha();
    }
  }

  return (
    // method="post" keeps the password out of the URL if someone submits before JavaScript loads.
    <form method="post" noValidate onSubmit={handleSubmit(logIn)}>
      {/* The ids start with the form's name because Next.js keeps the previous page hidden in the DOM. */}
      <FieldGroup>
        <GoogleButton disabled={isPending} />
        <Suspense>
          <GoogleError />
        </Suspense>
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
        <Captcha ref={captchaRef} onChange={setCaptchaToken} />
        <Button
          type="submit"
          disabled={isPending || !isCaptchaReady}
          className="h-10 w-full hover:bg-primary-deep pointer-coarse:h-11"
        >
          {isPending && <LoaderCircleIcon className="animate-spin" />}
          {isPending ? "Logging in" : "Log in"}
        </Button>
        <FieldError errors={[errors.root]} />
        {demoPassword && (
          <div role="group" aria-labelledby="login-demo-label" className="flex flex-col gap-2">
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
                  onClick={() => logIn({ email, password: demoPassword })}
                  className="h-10 pointer-coarse:h-11"
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>
        )}
      </FieldGroup>
    </form>
  );
}

/** Says why a Google login failed. It reads the URL, so it needs Suspense around it. */
function GoogleError() {
  const code = useSearchParams().get("error");
  const message = code && googleErrors[code];
  return message ? <FieldError>{message}</FieldError> : null;
}
