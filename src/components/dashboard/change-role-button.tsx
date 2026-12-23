"use client";

import { useState, useTransition } from "react";
import { LoaderCircleIcon } from "lucide-react";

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
import { Field, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { toast } from "@/components/ui/toast";
import { changeRole } from "@/lib/users/actions";
import type { Role, User } from "@/types";

type ChangeRoleButtonProps = {
  user: Pick<User, "id" | "name" | "role">;
  disabled: boolean;
  /** The id of the text that says why the button is disabled. */
  reasonId: string;
};

export function ChangeRoleButton({
  user,
  disabled,
  reasonId,
}: ChangeRoleButtonProps) {
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState(user.role);
  const [isPending, startTransition] = useTransition();

  function handleSave() {
    startTransition(async () => {
      try {
        const result = await changeRole(user.id, role);
        if (result?.error) {
          toast.add({ title: result.error, type: "error" });
          return;
        }
        setOpen(false);
        toast.add({ title: `The role of ${user.name} is now ${role}.`, type: "success" });
      } catch {
        toast.add({
          title: "The role was not changed. Check your connection and try again.",
          type: "error",
        });
      }
    });
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (isPending) return;
        // Starts with the current role each time, without a choice from a closed dialog.
        if (nextOpen) setRole(user.role);
        setOpen(nextOpen);
      }}
    >
      <DialogTrigger
        disabled={disabled}
        aria-label={`Change role of ${user.name}`}
        aria-describedby={disabled ? reasonId : undefined}
        render={
          <Button variant="outline" className="px-3 pointer-coarse:h-11" />
        }
      >
        Change role
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Change role</DialogTitle>
          <DialogDescription>
            {user.name} will see only the dashboard for the new role. Their
            courses and enrollments are kept.
          </DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="user-role">Role</FieldLabel>
          <NativeSelect
            id="user-role"
            value={role}
            onChange={(event) => setRole(event.target.value as Role)}
            className="w-full [&_select]:h-10 pointer-coarse:[&_select]:h-11"
          >
            <NativeSelectOption value="student">Student</NativeSelectOption>
            <NativeSelectOption value="instructor">Instructor</NativeSelectOption>
            <NativeSelectOption value="admin">Admin</NativeSelectOption>
          </NativeSelect>
        </Field>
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
            disabled={isPending || role === user.role}
            onClick={handleSave}
            className="h-10 px-4 hover:bg-primary-deep pointer-coarse:h-11"
          >
            {isPending && (
              <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
            )}
            {isPending ? "Saving" : "Save role"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
