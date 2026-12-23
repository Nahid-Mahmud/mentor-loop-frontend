"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircleIcon } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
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
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { focusPage } from "@/lib/focus-page";
import { reviewSchema, type ReviewValues } from "@/lib/validations/review";
import { getErrorMessage } from "@/redux/errors";
import { useSaveReviewMutation } from "@/redux/features/review/review.api";

type ReviewFormDialogProps = {
  courseId: string;
  /** The student's review, to edit it. Leave it out to write a new one. */
  review?: ReviewValues;
};

export function ReviewFormDialog({ courseId, review }: ReviewFormDialogProps) {
  const [open, setOpen] = useState(false);
  const [saveReview, { isLoading: isPending, isSuccess }] =
    useSaveReviewMutation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReviewValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: review ?? { comment: "" },
  });

  async function handleSave(values: ReviewValues) {
    try {
      await saveReview({ courseId, data: values }).unwrap();
      setOpen(false);
      toast.add({ title: "Your review was saved.", type: "success" });
    } catch (error) {
      // The dialog stays open, so the student does not lose the text.
      toast.add({
        title: getErrorMessage(
          error,
          "The review was not saved. Check your connection and try again."
        ),
        type: "error",
      });
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (isPending) return;
        // Starts with the saved review each time, without text from a closed dialog.
        if (nextOpen) reset(review ?? { comment: "" });
        setOpen(nextOpen);
      }}
    >
      <DialogTrigger
        render={
          <Button
            variant="outline"
            aria-label={review && "Edit your review"}
            className="h-10 px-4 pointer-coarse:h-11"
          />
        }
      >
        {review ? "Edit" : "Write a review"}
      </DialogTrigger>
      <DialogContent
        // "Write a review" disappears after the first review, so focus moves to the page content.
        finalFocus={() => !!review || !isSuccess || focusPage("content")}
      >
        <form
          noValidate
          onSubmit={handleSubmit(handleSave)}
          className="flex flex-col gap-4"
        >
          <DialogHeader>
            <DialogTitle>
              {review ? "Edit your review" : "Write a review"}
            </DialogTitle>
            <DialogDescription>
              Everyone who opens this course can see your name and review.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field data-invalid={!!errors.rating}>
              <FieldLabel htmlFor="review-rating">Rating</FieldLabel>
              <NativeSelect
                id="review-rating"
                aria-invalid={!!errors.rating}
                aria-describedby={errors.rating && "review-rating-error"}
                className="w-full [&_select]:h-10 pointer-coarse:[&_select]:h-11"
                {...register("rating", { valueAsNumber: true })}
              >
                <NativeSelectOption value="">Choose a rating</NativeSelectOption>
                <NativeSelectOption value="5">5, very good</NativeSelectOption>
                <NativeSelectOption value="4">4, good</NativeSelectOption>
                <NativeSelectOption value="3">3, fair</NativeSelectOption>
                <NativeSelectOption value="2">2, poor</NativeSelectOption>
                <NativeSelectOption value="1">1, very poor</NativeSelectOption>
              </NativeSelect>
              <FieldError id="review-rating-error" errors={[errors.rating]} />
            </Field>
            <Field data-invalid={!!errors.comment}>
              <FieldLabel htmlFor="review-comment">Review</FieldLabel>
              <Textarea
                id="review-comment"
                aria-invalid={!!errors.comment}
                aria-describedby={
                  errors.comment ? "review-comment-error" : "review-comment-help"
                }
                className="max-h-60 min-h-28"
                {...register("comment")}
              />
              {errors.comment ? (
                <FieldError
                  id="review-comment-error"
                  errors={[errors.comment]}
                />
              ) : (
                <FieldDescription id="review-comment-help">
                  From 10 to 500 characters.
                </FieldDescription>
              )}
            </Field>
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
              {isPending ? "Saving" : "Save review"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
