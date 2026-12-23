"use client";

import { useTransition } from "react";
import { LoaderCircleIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { completeEnrollments } from "@/lib/enrollments/actions";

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
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    startTransition(async () => {
      try {
        const result = await completeEnrollments([enrollmentId]);
        if (result?.error) {
          toast.add({ title: result.error, type: "error" });
          return;
        }
        // This button disappears, so focus moves to the page content.
        document.getElementById("dashboard-content")?.focus();
        toast.add({
          title: `${studentName} completed "${courseTitle}".`,
          type: "success",
        });
      } catch {
        toast.add({
          title: "The status was not changed. Check your connection and try again.",
          type: "error",
        });
      }
    });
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
