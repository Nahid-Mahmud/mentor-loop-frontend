"use client";

import { useState, useTransition } from "react";
import { LoaderCircleIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cancelPayment, payForCourse } from "@/lib/enrollments/actions";

type CheckoutButtonsProps = {
  courseId: string;
  /** Includes the amount, such as "Pay $120". */
  payLabel: string;
};

export function CheckoutButtons({ courseId, payLabel }: CheckoutButtonsProps) {
  const [isPending, startTransition] = useTransition();
  const [clicked, setClicked] = useState<"pay" | "cancel">();
  const [error, setError] = useState("");

  function handleClick(button: "pay" | "cancel") {
    setClicked(button);
    setError("");
    startTransition(async () => {
      // Both actions redirect when they succeed, so a result means that they failed.
      const action = button === "pay" ? payForCourse : cancelPayment;
      const result = await action(courseId);
      if (result) setError(result.error);
    });
  }

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button
          disabled={isPending}
          onClick={() => handleClick("pay")}
          className="h-10 px-4 tabular-nums hover:bg-primary-deep pointer-coarse:h-11"
        >
          {isPending && clicked === "pay" && (
            <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
          )}
          {isPending && clicked === "pay" ? "Paying" : payLabel}
        </Button>
        <Button
          variant="outline"
          disabled={isPending}
          onClick={() => handleClick("cancel")}
          className="h-10 px-4 pointer-coarse:h-11"
        >
          {isPending && clicked === "cancel" && (
            <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
          )}
          {isPending && clicked === "cancel" ? "Cancelling" : "Cancel payment"}
        </Button>
      </div>
      <p role="alert" className="text-sm text-destructive">
        {error}
      </p>
    </div>
  );
}
