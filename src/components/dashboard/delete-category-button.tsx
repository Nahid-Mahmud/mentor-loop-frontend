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
import { deleteCategory } from "@/lib/categories/actions";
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
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      try {
        const result = await deleteCategory(category.id);
        if (result?.error) {
          toast.add({ title: result.error, type: "error" });
        } else {
          // The Delete button disappears with its row, so focus moves to the page content.
          document.getElementById("dashboard-content")?.focus();
          toast.add({ title: `"${category.name}" was deleted.`, type: "success" });
        }
      } catch {
        toast.add({
          title: "The category was not deleted. Check your connection and try again.",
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
        disabled={disabled}
        aria-label={`Delete ${category.name}`}
        aria-describedby={disabled ? reasonId : undefined}
        render={
          <Button variant="ghost" className="px-3 pointer-coarse:h-11" />
        }
      >
        Delete
      </AlertDialogTrigger>
      <AlertDialogContent>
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
