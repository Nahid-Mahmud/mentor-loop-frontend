"use client";

import { LoaderCircleIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { focusPage } from "@/lib/focus-page";
import { getErrorMessage } from "@/redux/errors";
import { useCompleteEnrollmentsMutation } from "@/redux/features/instructor/instructor.api";

type CompleteEnrollmentButtonProps = {
  enrollmentId: string;
  studentName: string;
  courseTitle: string;
};

export function CompleteEnrollmentButton({
  enrollmentId,
  studentName,
  courseTitle,
}: CompleteEnrollmentButtonProps) {
  const [completeEnrollments, { isLoading: isPending }] =
    useCompleteEnrollmentsMutation();

  async function handleClick() {
    try {
      await completeEnrollments({ ids: [enrollmentId] }).unwrap();
      // This button disappears, so focus moves to the page content.
      focusPage("dashboard-content");
      toast.add({
        title: `${studentName} completed "${courseTitle}".`,
        type: "success",
      });
    } catch (error) {
      toast.add({
        title: getErrorMessage(
          error,
          "The status was not changed. Check your connection and try again."
        ),
        type: "error",
      });
    }
  }

  return (
    <Button
      variant="outline"
      disabled={isPending}
      onClick={handleClick}
      aria-label={`Mark completed: ${studentName}, ${courseTitle}`}
      className="px-3 pointer-coarse:h-11"
    >
      {isPending && (
        <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
      )}
      {isPending ? "Saving" : "Mark completed"}
    </Button>
  );
}
