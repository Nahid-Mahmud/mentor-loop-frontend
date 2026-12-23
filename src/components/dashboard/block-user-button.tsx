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
import { cn } from "@/lib/utils";
import { getErrorMessage } from "@/redux/errors";
import { useSetBlockedMutation } from "@/redux/features/user/user.api";
import type { User } from "@/types";

type BlockUserButtonProps = {
  user: Pick<User, "id" | "name" | "isBlocked">;
  disabled: boolean;
  /** The id of the text that says why the button is disabled. */
  reasonId: string;
};

/** Blocks an active user, or unblocks a blocked one. */
export function BlockUserButton({
  user,
  disabled,
  reasonId,
}: BlockUserButtonProps) {
  const [open, setOpen] = useState(false);
  const [setBlocked, { isLoading: isPending }] = useSetBlockedMutation();
  const label = user.isBlocked ? "Unblock" : "Block";

  async function handleConfirm() {
    try {
      await setBlocked({
        id: user.id,
        data: { isBlocked: !user.isBlocked },
      }).unwrap();
      toast.add({
        title: `${user.name} was ${user.isBlocked ? "unblocked" : "blocked"}.`,
        type: "success",
      });
    } catch (error) {
      toast.add({
        title: getErrorMessage(
          error,
          "The user was not changed. Check your connection and try again."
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
        aria-label={`${label} ${user.name}`}
        aria-describedby={disabled ? reasonId : undefined}
        render={
          <Button variant="ghost" className="px-3 pointer-coarse:h-11" />
        }
      >
        {label}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {label} {user.name}?
          </AlertDialogTitle>
          <AlertDialogDescription>
            {user.isBlocked
              ? "They can log in again."
              : "They are logged out and cannot log in until you unblock them."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={isPending}
            className="h-10 px-4 pointer-coarse:h-11"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={isPending}
            onClick={handleConfirm}
            className={cn(
              "h-10 px-4 pointer-coarse:h-11",
              user.isBlocked
                ? "hover:bg-primary-deep"
                : "bg-destructive text-white hover:bg-destructive/90"
            )}
          >
            {isPending && (
              <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
            )}
            {isPending ? "Saving" : `${label} user`}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
