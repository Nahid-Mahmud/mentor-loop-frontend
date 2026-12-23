"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircleIcon } from "lucide-react";
import { useForm } from "react-hook-form";

import { QueryStatus } from "@/components/shared/query-status";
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
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { profileSchema, type ProfileValues } from "@/lib/validations/profile";
import { getErrorMessage } from "@/redux/errors";
import {
  useGetMyProfileQuery,
  useUpdateMyProfileMutation,
} from "@/redux/features/instructor/instructor.api";

/** The instructor's own profile, which students see on the Instructors page. */
export function Profile() {
  const query = useGetMyProfileQuery();
  if (!query.data) {
    return (
      <QueryStatus query={query}>
        <Skeleton className="h-80 max-w-2xl rounded-xl" />
      </QueryStatus>
    );
  }
  const { expertise, bio } = query.data.data;
  return <ProfileForm savedValues={{ expertise, bio }} />;
}

function ProfileForm({ savedValues }: { savedValues: ProfileValues }) {
  const [updateProfile] = useUpdateMyProfileMutation();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: savedValues,
  });

  async function handleSave(values: ProfileValues) {
    try {
      await updateProfile(values).unwrap();
      toast.add({ title: "Your profile was saved.", type: "success" });
    } catch (error) {
      setError("root", {
        message: getErrorMessage(
          error,
          "Your profile was not saved. Check your connection and try again."
        ),
      });
    }
  }

  return (
    <Card className="max-w-2xl">
      <CardContent>
        <form noValidate onSubmit={handleSubmit(handleSave)}>
          <FieldGroup>
            <Field data-invalid={!!errors.expertise}>
              <FieldLabel htmlFor="profile-expertise">Expertise</FieldLabel>
              <Input
                id="profile-expertise"
                aria-invalid={!!errors.expertise}
                aria-describedby={
                  errors.expertise
                    ? "profile-expertise-error"
                    : "profile-expertise-help"
                }
                className="h-10 pointer-coarse:h-11"
                {...register("expertise")}
              />
              {errors.expertise ? (
                <FieldError
                  id="profile-expertise-error"
                  errors={[errors.expertise]}
                />
              ) : (
                <FieldDescription id="profile-expertise-help">
                  A few words, such as &quot;Data analysis with Python&quot;.
                </FieldDescription>
              )}
            </Field>
            <Field data-invalid={!!errors.bio}>
              <FieldLabel htmlFor="profile-bio">Bio</FieldLabel>
              <Textarea
                id="profile-bio"
                aria-invalid={!!errors.bio}
                aria-describedby={
                  errors.bio ? "profile-bio-error" : "profile-bio-help"
                }
                className="min-h-28"
                {...register("bio")}
              />
              {errors.bio ? (
                <FieldError id="profile-bio-error" errors={[errors.bio]} />
              ) : (
                <FieldDescription id="profile-bio-help">
                  Students see this on the Instructors page and on your courses.
                  Up to 500 characters.
                </FieldDescription>
              )}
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
              {isSubmitting ? "Saving" : "Save profile"}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
