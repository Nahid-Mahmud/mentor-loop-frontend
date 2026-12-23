"use client";

import { useState, useTransition, type ReactNode } from "react";
import { CheckboxGroup } from "@base-ui/react/checkbox-group";
import { LoaderCircleIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { completeEnrollments } from "@/lib/enrollments/actions";

type CompleteEnrollmentsGroupProps = {
  /** The enrollments that have a checkbox. */
  paidIds: string[];
  heading: string;
  /** A table with one checkbox per paid enrollment, whose value is the enrollment id. */
  children: ReactNode;
};

export function CompleteEnrollmentsGroup({
  paidIds,
  heading,
  children,
}: CompleteEnrollmentsGroupProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();

  // A checked row can be completed with its own button, and then it is no longer paid.
  const selectedIds = checkedIds.filter((id) => paidIds.includes(id));
  const count = selectedIds.length;

  function handleClick() {
    startTransition(async () => {
      try {
        const result = await completeEnrollments(selectedIds);
        if (result?.error) {
          toast.add({ title: result.error, type: "error" });
          return;
        }
        setCheckedIds([]);
        // This button becomes disabled, so focus moves to the page content.
        document.getElementById("dashboard-content")?.focus();
        toast.add({
          title: `${count} ${count === 1 ? "enrollment" : "enrollments"} marked as completed.`,
          type: "success",
        });
      } catch {
        toast.add({
          title: "The statuses were not changed. Check your connection and try again.",
          type: "error",
        });
      }
    });
  }

  return (
    <CheckboxGroup
      value={selectedIds}
      onValueChange={setCheckedIds}
      allValues={paidIds}
      disabled={isPending}
      aria-labelledby="enrollments-heading"
      className="flex flex-col gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="enrollments-heading"
          className="text-sm text-muted-foreground tabular-nums"
        >
          {heading}
        </h2>
        {paidIds.length > 0 && (
          <Button
            variant="outline"
            disabled={isPending || count === 0}
            onClick={handleClick}
            className="h-10 px-4 tabular-nums pointer-coarse:h-11"
          >
            {isPending && (
              <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
            )}
            {isPending
              ? "Saving"
              : count > 0
                ? `Mark ${count} completed`
                : "Mark completed"}
          </Button>
        )}
      </div>
      {children}
    </CheckboxGroup>
  );
}
