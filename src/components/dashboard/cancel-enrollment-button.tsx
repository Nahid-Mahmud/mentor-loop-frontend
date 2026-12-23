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
import { useCancelEnrollmentMutation } from "@/redux/features/enrollment/enrollment.api";

type CancelEnrollmentButtonProps = {
  enrollmentId: string;
  courseTitle: string;
};

export function CancelEnrollmentButton({
  enrollmentId,
  courseTitle,
}: CancelEnrollmentButtonProps) {
  const [open, setOpen] = useState(false);
  const [cancelEnrollment, { isLoading: isPending, isSuccess }] =
    useCancelEnrollmentMutation();

  async function handleCancel() {
    try {
      await cancelEnrollment(enrollmentId).unwrap();
      toast.add({ title: `Your enrollment in "${courseTitle}" was cancelled.`, type: "success" });
    } catch (error) {
      toast.add({
        title: getErrorMessage(
          error,
          "The enrollment was not cancelled. Check your connection and try again."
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
        aria-label={`Cancel enrollment in ${courseTitle}`}
        render={
          <Button variant="ghost" className="px-3 pointer-coarse:h-11" />
        }
      >
        Cancel
      </AlertDialogTrigger>
      <AlertDialogContent
        // This button disappears after the change, so focus moves to the page content.
        finalFocus={() => !isSuccess || focusPage("dashboard-content")}
      >
        <AlertDialogHeader>
          <AlertDialogTitle>Cancel this enrollment?</AlertDialogTitle>
          <AlertDialogDescription>
            You lose your seat in &quot;{courseTitle}&quot;. You can enroll again
            if seats are left.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={isPending}
            className="h-10 px-4 pointer-coarse:h-11"
          >
            Keep enrollment
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={isPending}
            onClick={handleCancel}
            className="h-10 bg-destructive px-4 text-white hover:bg-destructive/90 pointer-coarse:h-11"
          >
            {isPending && (
              <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
            )}
            {isPending ? "Cancelling" : "Cancel enrollment"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
