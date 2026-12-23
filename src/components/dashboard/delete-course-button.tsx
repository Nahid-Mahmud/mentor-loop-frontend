"use client";

import { useState } from "react";
import { LoaderCircleIcon } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { focusPage } from "@/lib/focus-page";
import { getErrorMessage } from "@/redux/errors";
import { useDeleteCourseMutation } from "@/redux/features/course/course.api";
import type { Course } from "@/types";

type DeleteCourseButtonProps = {
  course: Pick<Course, "id" | "title">;
  disabled: boolean;
  /** The id of the text that says why the button is disabled. */
  reasonId: string;
};

export function DeleteCourseButton({
  course,
  disabled,
  reasonId,
}: DeleteCourseButtonProps) {
  const [open, setOpen] = useState(false);
  const [deleteCourse, { isLoading: isPending, isSuccess }] =
    useDeleteCourseMutation();

  async function handleDelete() {
    try {
      await deleteCourse(course.id).unwrap();
      toast.add({ title: `"${course.title}" was deleted.`, type: "success" });
    } catch (error) {
      toast.add({
        title: getErrorMessage(
          error,
          "The course was not deleted. Check your connection and try again."
        ),
        type: "error",
      });
    }
    setOpen(false);
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isPending) setOpen(nextOpen);
      }}
    >
      <AlertDialogTrigger
        disabled={disabled}
        aria-label={`Delete ${course.title}`}
        aria-describedby={disabled ? reasonId : undefined}
        render={
          <Button variant="ghost" className="px-3 pointer-coarse:h-11" />
        }
      >
        Delete
      </AlertDialogTrigger>
      <AlertDialogContent
        // This button disappears after the change, so focus moves to the page content.
        finalFocus={() => !isSuccess || focusPage("dashboard-content")}
      >
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this course?</AlertDialogTitle>
          <AlertDialogDescription>
            &quot;{course.title}&quot; and its public page will be removed. You
            cannot undo this.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={isPending}
            className="h-10 px-4 pointer-coarse:h-11"
          >
            Keep course
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={isPending}
            onClick={handleDelete}
            className="h-10 bg-destructive px-4 text-white hover:bg-destructive/90 pointer-coarse:h-11"
          >
            {isPending && (
              <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
            )}
            {isPending ? "Deleting" : "Delete course"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
