"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircleIcon } from "lucide-react";
import { Controller, useForm } from "react-hook-form";

import { GoogleButton } from "@/components/auth/google-button";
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
import { registerSchema, type RegisterValues } from "@/lib/validations/auth";

const roles = [
  { value: "student", label: "Learn as a student" },
  { value: "instructor", label: "Teach as an instructor" },
] as const;

export function RegisterForm() {
  const [message, setMessage] = useState("");
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", role: "student" },
  });

  async function onSubmit() {
    setMessage("");
    // Replace this delay with the register request when the backend exists.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setMessage(
      "Your details look right, but sign-up is not connected yet. No account was created."
    );
  }

  return (
    // method="post" keeps the password out of the URL if someone submits before JavaScript loads.
    <form method="post" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <GoogleButton
          disabled={isSubmitting}
          onClick={() => setMessage("Google sign-up is not connected yet.")}
        />
        <FieldSeparator>or</FieldSeparator>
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
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input
            id="name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name && "name-error"}
            className="h-10 pointer-coarse:h-11"
            {...register("name")}
          />
          <FieldError id="name-error" errors={[errors.name]} />
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email && "email-error"}
            className="h-10 pointer-coarse:h-11"
            {...register("email")}
          />
          <FieldError id="email-error" errors={[errors.email]} />
        </Field>
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : "password-help"}
            className="h-10 pointer-coarse:h-11"
            {...register("password")}
          />
          {errors.password ? (
            <FieldError id="password-error" errors={[errors.password]} />
          ) : (
            <FieldDescription id="password-help">
              At least 8 characters.
            </FieldDescription>
          )}
        </Field>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-10 w-full hover:bg-primary-deep pointer-coarse:h-11"
        >
          {isSubmitting && <LoaderCircleIcon className="animate-spin" />}
          {isSubmitting ? "Creating account" : "Create account"}
        </Button>
        {/* Always on the page, so screen readers announce the text when it changes. */}
        <p role="status" className="min-h-5 text-sm">
          {message}
        </p>
      </FieldGroup>
    </form>
  );
}
