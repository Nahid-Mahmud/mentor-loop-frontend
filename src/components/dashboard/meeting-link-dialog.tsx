"use client";

import { useState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircleIcon } from "lucide-react";
import { Controller, useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { saveMeetingLink } from "@/lib/courses/actions";
import {
  meetingLinkSchema,
  type MeetingLinkValues,
} from "@/lib/validations/course";
import type { Course } from "@/types";

type MeetingLinkDialogProps = {
  course: Pick<Course, "id" | "title">;
  /** The session to change, with its date as text. Leave it out to change the course link. */
  session?: { number: number; date: string };
  /** The link in use now, or an empty string when there is none yet. */
  meetingLink: string;
  /** Says what the link is for and what happens when the field is empty. */
  help: string;
};

/** Changes the link of one session, or the course link that the other sessions use. */
export function MeetingLinkDialog({
  course,
  session,
  meetingLink,
  help,
}: MeetingLinkDialogProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MeetingLinkValues>({
    resolver: zodResolver(meetingLinkSchema),
    defaultValues: { meetingLink, applyToAll: false },
  });
  const applyToAll = useWatch({ control, name: "applyToAll" });

  // The page has one dialog per session, so each input needs its own id.
  const inputId = `meeting-link-${session?.number ?? "course"}`;
  const linkName = session
    ? `link for session ${session.number}`
    : "course link";

  function handleSave(values: MeetingLinkValues) {
    startTransition(async () => {
      try {
        const result = await saveMeetingLink(
          course.id,
          values,
          session?.number
        );
        if (result?.error) {
          // The dialog stays open, so the instructor does not lose the link.
          toast.add({ title: result.error, type: "error" });
          return;
        }
        setOpen(false);
        toast.add({
          title: values.applyToAll
            ? "The link was saved for all sessions."
            : values.meetingLink
              ? "The meeting link was saved."
              : "The meeting link was removed.",
          type: "success",
        });
      } catch {
        toast.add({
          title:
            "The meeting link was not saved. Check your connection and try again.",
          type: "error",
        });
      }
    });
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (isPending) return;
        // Starts with the saved link each time, without text from a closed dialog.
        if (nextOpen) reset({ meetingLink, applyToAll: false });
        setOpen(nextOpen);
      }}
    >
      <DialogTrigger
        aria-label={`${meetingLink ? "Edit" : "Add"} ${linkName}`}
        render={
          <Button
            variant="outline"
            className="px-3 pointer-coarse:h-11"
          />
        }
      >
        {meetingLink ? "Edit link" : "Add link"}
      </DialogTrigger>
      <DialogContent>
        <form
          noValidate
          onSubmit={handleSubmit(handleSave)}
          className="flex flex-col gap-4"
        >
          <DialogHeader>
            <DialogTitle>
              {meetingLink ? "Edit" : "Add"} {linkName}
            </DialogTitle>
            <DialogDescription>{session?.date ?? course.title}</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field data-invalid={!!errors.meetingLink}>
              <FieldLabel htmlFor={inputId}>Meeting link</FieldLabel>
              <Input
                id={inputId}
                type="url"
                placeholder="https://"
                aria-invalid={!!errors.meetingLink}
                aria-describedby={
                  errors.meetingLink ? `${inputId}-error` : `${inputId}-help`
                }
                className="h-10 pointer-coarse:h-11"
                {...register("meetingLink")}
              />
              {errors.meetingLink ? (
                <FieldError
                  id={`${inputId}-error`}
                  errors={[errors.meetingLink]}
                />
              ) : (
                <FieldDescription id={`${inputId}-help`}>
                  {applyToAll
                    ? "Replaces the link of every session, including sessions with their own link."
                    : help}
                </FieldDescription>
              )}
            </Field>
            {session && (
              <Controller
                control={control}
                name="applyToAll"
                render={({ field }) => (
                  <Field
                    orientation="horizontal"
                    className="pointer-coarse:min-h-11"
                  >
                    <Checkbox
                      id={`${inputId}-all`}
                      ref={field.ref}
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                    <FieldLabel htmlFor={`${inputId}-all`}>
                      Apply to all sessions
                    </FieldLabel>
                  </Field>
                )}
              />
            )}
          </FieldGroup>
          <DialogFooter>
            <DialogClose
              disabled={isPending}
              render={
                <Button
                  variant="outline"
                  className="h-10 px-4 pointer-coarse:h-11"
                />
              }
            >
              Cancel
            </DialogClose>
            <Button
              type="submit"
              disabled={isPending}
              className="h-10 px-4 hover:bg-primary-deep pointer-coarse:h-11"
            >
              {isPending && (
                <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
              )}
              {isPending ? "Saving" : "Save link"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
