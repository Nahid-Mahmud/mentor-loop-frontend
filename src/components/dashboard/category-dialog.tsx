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
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import {
  categorySchema,
  type CategoryValues,
} from "@/lib/validations/category";
import { getErrorMessage, getErrorStatus } from "@/redux/errors";
import {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
} from "@/redux/features/category/category.api";
import type { Category } from "@/types";

type CategoryDialogProps = {
  /** The category to edit. Leave it out to add a new one. */
  category?: Pick<Category, "id" | "name" | "topics">;
};

export function CategoryDialog({ category }: CategoryDialogProps) {
  const [open, setOpen] = useState(false);
  const [createCategory, { isLoading: isCreating }] =
    useCreateCategoryMutation();
  const [updateCategory, { isLoading: isUpdating }] =
    useUpdateCategoryMutation();
  const isPending = isCreating || isUpdating;
  const savedValues = {
    name: category?.name ?? "",
    topics: category?.topics ?? "",
  };
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<CategoryValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: savedValues,
  });

  // The page has one dialog per category, so each input needs its own id.
  const formId = `category-${category?.id ?? "new"}`;

  async function handleSave(values: CategoryValues) {
    try {
      if (category) {
        await updateCategory({ id: category.id, data: values }).unwrap();
      } else {
        await createCategory(values).unwrap();
      }
      setOpen(false);
      toast.add({
        title: category
          ? "Your changes were saved."
          : `"${values.name}" was added.`,
        type: "success",
      });
    } catch (error) {
      // After an error the dialog stays open, so the admin does not lose the text.
      const message = getErrorMessage(
        error,
        "The category was not saved. Check your connection and try again."
      );
      // 409 means that another category uses this name.
      if (getErrorStatus(error) === 409) {
        setError("name", { message }, { shouldFocus: true });
      } else {
        toast.add({ title: message, type: "error" });
      }
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (isPending) return;
        // Starts with the saved values each time, without text from a closed dialog.
        if (nextOpen) reset(savedValues);
        setOpen(nextOpen);
      }}
    >
      <DialogTrigger
        aria-label={category && `Edit ${category.name}`}
        render={
          category ? (
            <Button variant="outline" className="px-3 pointer-coarse:h-11" />
          ) : (
            <Button className="h-10 px-4 hover:bg-primary-deep pointer-coarse:h-11" />
          )
        }
      >
        {category ? "Edit" : "Add category"}
      </DialogTrigger>
      <DialogContent>
        <form
          noValidate
          onSubmit={handleSubmit(handleSave)}
          className="flex flex-col gap-4"
        >
          <DialogHeader>
            <DialogTitle>
              {category ? "Edit category" : "Add category"}
            </DialogTitle>
            <DialogDescription>
              Instructors choose a category for each course, and students use it
              to find courses.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor={`${formId}-name`}>Name</FieldLabel>
              <Input
                id={`${formId}-name`}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name && `${formId}-name-error`}
                className="h-10 pointer-coarse:h-11"
                {...register("name")}
              />
              <FieldError id={`${formId}-name-error`} errors={[errors.name]} />
            </Field>
            <Field data-invalid={!!errors.topics}>
              <FieldLabel htmlFor={`${formId}-topics`}>Topics</FieldLabel>
              <Input
                id={`${formId}-topics`}
                aria-invalid={!!errors.topics}
                aria-describedby={
                  errors.topics
                    ? `${formId}-topics-error`
                    : `${formId}-topics-help`
                }
                className="h-10 pointer-coarse:h-11"
                {...register("topics")}
              />
              {errors.topics ? (
                <FieldError
                  id={`${formId}-topics-error`}
                  errors={[errors.topics]}
                />
              ) : (
                <FieldDescription id={`${formId}-topics-help`}>
                  Shown on the home page, such as &quot;SQL, Python and readable
                  charts&quot;.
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
              {isPending ? "Saving" : "Save category"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
