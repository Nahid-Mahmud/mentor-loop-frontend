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
import { useDeleteCategoryMutation } from "@/redux/features/category/category.api";
import type { Category } from "@/types";

type DeleteCategoryButtonProps = {
  category: Pick<Category, "id" | "name">;
  disabled: boolean;
  /** The id of the text that says why the button is disabled. */
  reasonId: string;
};

export function DeleteCategoryButton({
  category,
  disabled,
  reasonId,
}: DeleteCategoryButtonProps) {
  const [open, setOpen] = useState(false);
  const [deleteCategory, { isLoading: isPending, isSuccess }] =
    useDeleteCategoryMutation();

  async function handleDelete() {
    try {
      await deleteCategory(category.id).unwrap();
      toast.add({ title: `"${category.name}" was deleted.`, type: "success" });
    } catch (error) {
      toast.add({
        title: getErrorMessage(
          error,
          "The category was not deleted. Check your connection and try again."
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
        aria-label={`Delete ${category.name}`}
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
          <AlertDialogTitle>Delete this category?</AlertDialogTitle>
          <AlertDialogDescription>
            &quot;{category.name}&quot; will be removed from the home page and the
            course filters. You cannot undo this.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={isPending}
            className="h-10 px-4 pointer-coarse:h-11"
          >
            Keep category
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={isPending}
            onClick={handleDelete}
            className="h-10 bg-destructive px-4 text-white hover:bg-destructive/90 pointer-coarse:h-11"
          >
            {isPending && (
              <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
            )}
            {isPending ? "Deleting" : "Delete category"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
