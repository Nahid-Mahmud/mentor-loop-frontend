"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircleIcon } from "lucide-react";
import { useForm } from "react-hook-form";

import { Captcha } from "@/components/auth/capthca";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { captchaMissingMessage } from "@/config/captcha";
import { useCaptcha } from "@/hooks/use-capthca";
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from "@/lib/validations/auth";
import { getErrorMessage } from "@/redux/errors";
import { useForgetPasswordMutation } from "@/redux/features/auth/auth.api";

export function ForgotPasswordForm() {
  const [message, setMessage] = useState("");
  const [sendResetLink] = useForgetPasswordMutation();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const {
    ref: captchaRef,
    token: captchaToken,
    setToken: setCaptchaToken,
    reset: resetCaptcha,
    isReady: isCaptchaReady,
  } = useCaptcha();

  async function onSubmit(values: ForgotPasswordValues) {
    setMessage("");
    if (!isCaptchaReady) {
      setError("root", { message: captchaMissingMessage });
      return;
    }
    try {
      // The backend sends the same message for every address, so nobody can use this form to
      // find out who has an account.
      const { message } = await sendResetLink({
        ...values,
        captchaToken: captchaToken ?? undefined,
      }).unwrap();
      setMessage(message);
    } catch (error) {
      setError("root", {
        message: getErrorMessage(
          error,
          "No email was sent. Check your connection and try again."
        ),
      });
    } finally {
      // Google accepts each token once, so the next try needs a new one.
      resetCaptcha();
    }
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)}>
      {/* The ids start with the form's name because Next.js keeps the previous page hidden in the DOM. */}
      <FieldGroup>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="forgot-email">Email</FieldLabel>
          <Input
            id="forgot-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email && "forgot-email-error"}
            className="h-10 pointer-coarse:h-11"
            {...register("email")}
          />
          <FieldError id="forgot-email-error" errors={[errors.email]} />
        </Field>
        <Captcha ref={captchaRef} onChange={setCaptchaToken} />
        <Button
          type="submit"
          disabled={isSubmitting || !isCaptchaReady}
          className="h-10 w-full hover:bg-primary-deep pointer-coarse:h-11"
        >
          {isSubmitting && <LoaderCircleIcon className="animate-spin" />}
          {isSubmitting ? "Sending link" : "Send reset link"}
        </Button>
        <FieldError errors={[errors.root]} />
        {/* Always on the page, so screen readers announce the text when it changes. */}
        <p role="status" className="min-h-5 text-sm">
          {message}
        </p>
      </FieldGroup>
    </form>
  );
}
