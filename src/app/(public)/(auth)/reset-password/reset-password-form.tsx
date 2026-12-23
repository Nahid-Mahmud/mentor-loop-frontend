"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircleIcon } from "lucide-react";
import { useForm } from "react-hook-form";

import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  resetPasswordSchema,
  type ResetPasswordValues,
} from "@/lib/validations/auth";

export function ResetPasswordForm() {
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  async function onSubmit() {
    setMessage("");
    // Replace this delay with the reset request when the backend exists.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setMessage(
      "Password reset is not connected yet. Your password was not changed."
    );
  }

  return (
    // method="post" keeps the password out of the URL if someone submits before JavaScript loads.
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)}>
      {/* The ids start with the form's name because Next.js keeps the previous page hidden in the DOM. */}
      <FieldGroup>
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="reset-password">New password</FieldLabel>
          <PasswordInput
            id="reset-password"
            label="new password"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            aria-describedby={
              errors.password ? "reset-password-error" : "reset-password-help"
            }
            // After a failed submit, changing the password checks the confirm field again.
            {...register("password", { deps: "confirmPassword" })}
          />
          {errors.password ? (
            <FieldError id="reset-password-error" errors={[errors.password]} />
          ) : (
            <FieldDescription id="reset-password-help">
              At least 8 characters.
            </FieldDescription>
          )}
        </Field>
        <Field data-invalid={!!errors.confirmPassword}>
          <FieldLabel htmlFor="reset-confirm">Confirm new password</FieldLabel>
          <PasswordInput
            id="reset-confirm"
            label="confirm new password"
            autoComplete="new-password"
            aria-invalid={!!errors.confirmPassword}
            aria-describedby={errors.confirmPassword && "reset-confirm-error"}
            {...register("confirmPassword")}
          />
          <FieldError
            id="reset-confirm-error"
            errors={[errors.confirmPassword]}
          />
        </Field>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-10 w-full hover:bg-primary-deep pointer-coarse:h-11"
        >
          {isSubmitting && <LoaderCircleIcon className="animate-spin" />}
          {isSubmitting ? "Saving password" : "Save new password"}
        </Button>
        {/* Always on the page, so screen readers announce the text when it changes. */}
        <p role="status" className="min-h-5 text-sm">
          {message}
        </p>
      </FieldGroup>
    </form>
  );
}
