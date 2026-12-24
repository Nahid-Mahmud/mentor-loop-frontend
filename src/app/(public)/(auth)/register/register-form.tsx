"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircleIcon } from "lucide-react";
import { Controller, useForm, useWatch } from "react-hook-form";

import { Captcha } from "@/components/auth/capthca";
import { GoogleButton } from "@/components/auth/google-button";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "@/components/ui/toast";
import { captchaMissingMessage } from "@/config/captcha";
import { useCaptcha } from "@/hooks/use-capthca";
import { registerSchema, type RegisterValues } from "@/lib/validations/auth";
import { getErrorMessage, getErrorStatus } from "@/redux/errors";
import { useRegisterMutation } from "@/redux/features/auth/auth.api";

const roles = [
  { value: "student", label: "Learn as a student" },
  { value: "instructor", label: "Teach as an instructor" },
] as const;

export function RegisterForm() {
  const router = useRouter();
  const [createAccount] = useRegisterMutation();
  const {
    control,
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "student",
    },
  });

  const role = useWatch({ control, name: "role" });

  const {
    ref: captchaRef,
    token: captchaToken,
    setToken: setCaptchaToken,
    reset: resetCaptcha,
    isReady: isCaptchaReady,
  } = useCaptcha();

  async function onSubmit(values: RegisterValues) {
    if (!isCaptchaReady) {
      setError("root", { message: captchaMissingMessage });
      return;
    }
    try {
      const { message } = await createAccount({
        ...values,
        captchaToken: captchaToken ?? undefined,
      }).unwrap();
      // Next.js can keep this page in memory, so the password must not stay in the form.
      reset();
      toast.add({ title: message, type: "success" });
      router.push("/login");
    } catch (error) {
      const isEmailTaken = getErrorStatus(error) === 409;
      setError(
        isEmailTaken ? "email" : "root",
        {
          message: getErrorMessage(
            error,
            "The account was not created. Check your connection and try again."
          ),
        },
        { shouldFocus: isEmailTaken }
      );
    } finally {
      // Google accepts each token once, so the next try needs a new one.
      resetCaptcha();
    }
  }

  return (
    // method="post" keeps the password out of the URL if someone submits before JavaScript loads.
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)}>
      {/* The ids start with the form's name because Next.js keeps the previous page hidden in the DOM. */}
      <FieldGroup>
        {/* Instructors sign up with the form only. */}
        {role !== "instructor" && (
          <>
            <GoogleButton role={role} disabled={isSubmitting} />
            <FieldSeparator>or</FieldSeparator>
          </>
        )}
        <FieldSet>
          <FieldLegend id="role-label" variant="label">
            I want to
          </FieldLegend>
          {/* The radio group is not a native input, so Controller connects it to the form. */}
          <Controller
            control={control}
            name="role"
            render={({ field }) => (
              <RadioGroup
                aria-labelledby="role-label"
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
              >
                {roles.map(({ value, label }) => (
                  <FieldLabel key={value}>
                    <Field
                      orientation="horizontal"
                      className="pointer-coarse:min-h-11"
                    >
                      <RadioGroupItem value={value} />
                      {label}
                    </Field>
                  </FieldLabel>
                ))}
              </RadioGroup>
            )}
          />
        </FieldSet>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor="register-name">Name</FieldLabel>
          <Input
            id="register-name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name && "register-name-error"}
            className="h-10 pointer-coarse:h-11"
            {...register("name")}
          />
          <FieldError id="register-name-error" errors={[errors.name]} />
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="register-email">Email</FieldLabel>
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email && "register-email-error"}
            className="h-10 pointer-coarse:h-11"
            {...register("email")}
          />
          <FieldError id="register-email-error" errors={[errors.email]} />
        </Field>
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="register-password">Password</FieldLabel>
          <PasswordInput
            id="register-password"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            aria-describedby={
              errors.password
                ? "register-password-error"
                : "register-password-help"
            }
            // After a failed submit, changing the password checks the confirm field again.
            {...register("password", { deps: "confirmPassword" })}
          />
          {errors.password ? (
            <FieldError
              id="register-password-error"
              errors={[errors.password]}
            />
          ) : (
            <FieldDescription id="register-password-help">
              At least 8 characters.
            </FieldDescription>
          )}
        </Field>
        <Field data-invalid={!!errors.confirmPassword}>
          <FieldLabel htmlFor="register-confirm">Confirm password</FieldLabel>
          <PasswordInput
            id="register-confirm"
            label="confirm password"
            autoComplete="new-password"
            aria-invalid={!!errors.confirmPassword}
            aria-describedby={
              errors.confirmPassword && "register-confirm-error"
            }
            {...register("confirmPassword")}
          />
          <FieldError
            id="register-confirm-error"
            errors={[errors.confirmPassword]}
          />
        </Field>
        <Captcha ref={captchaRef} onChange={setCaptchaToken} />
        <Button
          type="submit"
          disabled={isSubmitting || !isCaptchaReady}
          className="h-10 w-full hover:bg-primary-deep pointer-coarse:h-11"
        >
          {isSubmitting && <LoaderCircleIcon className="animate-spin" />}
          {isSubmitting ? "Creating account" : "Create account"}
        </Button>
        <FieldError errors={[errors.root]} />
      </FieldGroup>
    </form>
  );
}
