"use client";

import Link from "next/link";
import { CircleUserIcon, LayoutDashboardIcon, LogOutIcon } from "lucide-react";

import { UserAvatar } from "@/components/shared/user-avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/redux/errors";
import { useLogoutMutation } from "@/redux/features/auth/auth.api";
import type { User } from "@/types";

type UserMenuProps = {
  user: User;
  /** Shows the name next to the avatar and fills the width. The dashboard sidebar uses it. */
  showName?: boolean;
};

export function UserMenu({ user, showName = false }: UserMenuProps) {
  const [logout, { isLoading }] = useLogoutMutation();

  async function handleLogout() {
    try {
      await logout().unwrap();
      // A full page load, so nothing of this user stays in memory.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/");
    } catch (error) {
      toast.add({
        title: getErrorMessage(
          error,
          "You are still logged in. Check your connection and try again."
        ),
        type: "error",
      });
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        disabled={isLoading}
        render={
          <Button
            variant="ghost"
            size={showName ? "default" : "icon"}
            className={
              showName
                ? "h-12 w-full justify-start gap-2 px-2"
                : "size-10 rounded-full pointer-coarse:size-11"
            }
          />
        }
      >
        <UserAvatar user={user} />
        {showName && <span className="truncate">{user.name}</span>}
        <span className="sr-only">Open account menu</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <span className="block truncate text-sm text-foreground">
              {user.name}
            </span>
            <span className="block truncate font-normal">{user.email}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            className="h-10 pointer-coarse:h-11"
            render={<Link href={`/dashboard/${user.role}`} />}
          >
            <LayoutDashboardIcon />
            Dashboard
          </DropdownMenuItem>
          <DropdownMenuItem
            className="h-10 pointer-coarse:h-11"
            render={<Link href="/dashboard/profile" />}
          >
            <CircleUserIcon />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem
            className="h-10 pointer-coarse:h-11"
            onClick={handleLogout}
          >
            <LogOutIcon />
            Log out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
