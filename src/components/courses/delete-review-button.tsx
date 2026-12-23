"use client";

import { useState, useTransition } from "react";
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
import { deleteReview } from "@/lib/reviews/actions";

export function DeleteReviewButton({ reviewId }: { reviewId: string }) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      try {
        const result = await deleteReview(reviewId);
        if (result?.error) {
          toast.add({ title: result.error, type: "error" });
        } else {
          // The Delete button disappears with the review, so focus moves to the page content.
          document.getElementById("content")?.focus({ preventScroll: true });
          toast.add({ title: "Your review was deleted.", type: "success" });
        }
      } catch {
        toast.add({
          title:
            "The review was not deleted. Check your connection and try again.",
          type: "error",
        });
      }
      setOpen(false);
    });
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isPending) setOpen(nextOpen);
      }}
    >
      <AlertDialogTrigger
        aria-label="Delete your review"
        render={
          <Button variant="ghost" className="h-10 px-4 pointer-coarse:h-11" />
        }
      >
        Delete
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete your review?</AlertDialogTitle>
          <AlertDialogDescription>
            You cannot undo this, but you can write a new review.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={isPending}
            className="h-10 px-4 pointer-coarse:h-11"
          >
            Keep review
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={isPending}
            onClick={handleDelete}
            className="h-10 bg-destructive px-4 text-white hover:bg-destructive/90 pointer-coarse:h-11"
          >
            {isPending && (
              <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
            )}
            {isPending ? "Deleting" : "Delete review"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
