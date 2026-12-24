"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircleIcon } from "lucide-react";
import { useForm } from "react-hook-form";

import { UserAvatar } from "@/components/shared/user-avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import {
  accountSchema,
  photoSchema,
  type AccountValues,
} from "@/lib/validations/profile";
import { getErrorMessage } from "@/redux/errors";
import { useUpdateMeMutation } from "@/redux/features/user/user.api";
import type { User } from "@/types";

/** The photo and name, which every role has. */
export function AccountForm({ user }: { user: User }) {
  const router = useRouter();
  const [updateMe, { data: saved }] = useUpdateMeMutation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  /** A local URL of the chosen photo, until it is saved. */
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<AccountValues>({
    resolver: zodResolver(accountSchema),
    defaultValues: { name: user.name },
  });

  // The browser keeps the photo in memory until its local URL is revoked.
  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // Without this, choosing the same file again would not fire a change.
    event.target.value = "";
    if (!file) return;

    // A refused file is not kept, so the name can still be saved.
    const { error } = photoSchema.safeParse(file);
    if (error) {
      setError("photo", { message: error.issues[0].message });
      return;
    }
    clearErrors("photo");
    setValue("photo", file);
    setPreviewUrl(URL.createObjectURL(file));
  }

  async function handleSave(values: AccountValues) {
    try {
      const { data } = await updateMe(values).unwrap();
      reset({ name: data.name });
      setPreviewUrl(null);
      toast.add({ title: "Your photo and name were saved.", type: "success" });
      // The sidebar gets the user from the server.
      router.refresh();
    } catch (error) {
      setError("root", {
        message: getErrorMessage(
          error,
          "Your changes were not saved. Check your connection and try again."
        ),
      });
    }
  }

  const photoUrl = previewUrl ?? saved?.data?.photoUrl ?? user?.photoUrl;

  return (
    <Card className="max-w-2xl">
      <CardContent>
        <form noValidate onSubmit={handleSubmit(handleSave)}>
          <FieldGroup>
            <div className="flex items-center gap-4">
              <UserAvatar user={{ name: user.name, photoUrl }} size="xl" />
              <div className="flex flex-col items-start gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp"
                  aria-label="Photo"
                  hidden
                  onChange={handlePhotoChange}
                />
                <Button
                  type="button"
                  variant="outline"
                  disabled={isSubmitting}
                  aria-describedby={
                    errors.photo ? "profile-photo-error" : "profile-photo-help"
                  }
                  className="h-10 px-4 pointer-coarse:h-11"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {photoUrl ? "Change photo" : "Choose photo"}
                </Button>
                {errors.photo ? (
                  <FieldError
                    id="profile-photo-error"
                    errors={[errors.photo]}
                  />
                ) : (
                  <FieldDescription id="profile-photo-help">
                    JPG, PNG or WebP, up to 4 MB. Everyone can see it.
                  </FieldDescription>
                )}
              </div>
            </div>
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor="profile-name">Name</FieldLabel>
              <Input
                id="profile-name"
                autoComplete="name"
                aria-invalid={!!errors.name}
                aria-describedby={
                  errors.name ? "profile-name-error" : undefined
                }
                className="h-10 pointer-coarse:h-11"
                {...register("name")}
              />
              <FieldError id="profile-name-error" errors={[errors.name]} />
            </Field>
            <FieldError errors={[errors.root]} />
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-10 self-start px-4 hover:bg-primary-deep pointer-coarse:h-11"
            >
              {isSubmitting && (
                <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
              )}
              {isSubmitting ? "Saving" : "Save photo and name"}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
