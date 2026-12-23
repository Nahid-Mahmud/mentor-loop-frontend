"use client";

import { useRouter, useSearchParams } from "next/navigation";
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
import { LinkButton } from "@/components/shared/link-button";
import { toast } from "@/components/ui/toast";
import {
  resetPasswordSchema,
  type ResetPasswordValues,
} from "@/lib/validations/auth";
import { getErrorMessage } from "@/redux/errors";
import { useResetPasswordMutation } from "@/redux/features/auth/auth.api";

/** The emailed link has the token. This reads it from the URL, so it needs Suspense around it. */
export function ResetPasswordForm() {
  const router = useRouter();
  const token = useSearchParams().get("token");
  const [resetPassword] = useResetPasswordMutation();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  if (!token) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p>This link has no reset code. Ask for a new link.</p>
        <LinkButton href="/forgot-password">Get a new link</LinkButton>
      </div>
    );
  }

  async function onSubmit(values: ResetPasswordValues) {
    try {
      const { message } = await resetPassword({
        ...values,
        token: token ?? "",
      }).unwrap();
      // Next.js can keep this page in memory, so the password must not stay in the form.
      reset();
      toast.add({ title: message, type: "success" });
      router.push("/login");
    } catch (error) {
      setError("root", {
        message: getErrorMessage(
          error,
          "Your password was not changed. Check your connection and try again."
        ),
      });
    }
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
        <FieldError errors={[errors.root]} />
        {errors.root && (
          <LinkButton href="/forgot-password" variant="outline">
            Get a new link
          </LinkButton>
        )}
      </FieldGroup>
    </form>
  );
}
