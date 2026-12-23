"use client";

import { useTransition } from "react";
import Link from "next/link";
import { LayoutDashboardIcon, LogOutIcon } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
import { logout } from "@/lib/auth/actions";
import { getInitials } from "@/lib/format";
import type { User } from "@/types";

type UserMenuProps = {
  user: User;
  /** Shows the name next to the avatar and fills the width. The dashboard sidebar uses it. */
  showName?: boolean;
};

export function UserMenu({ user, showName = false }: UserMenuProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        disabled={isPending}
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
        <Avatar>
          <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
        </Avatar>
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
            onClick={() => startTransition(() => logout())}
          >
            <LogOutIcon />
            Log out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
