"use client";

import { useState } from "react";
import { MenuIcon, XIcon } from "lucide-react";

import { NavLinks } from "@/components/layout/nav-links";
import { LinkButton } from "@/components/shared/link-button";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function MobileNav({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="size-10 md:hidden pointer-coarse:size-11"
          />
        }
      >
        <MenuIcon />
        <span className="sr-only">Open menu</span>
      </SheetTrigger>
      <SheetContent showCloseButton={false}>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        {/* Replaces the built-in close button, which is too small to tap easily. */}
        <SheetClose
          render={
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 size-10 pointer-coarse:size-11"
            />
          }
        >
          <XIcon />
          <span className="sr-only">Close menu</span>
        </SheetClose>
        <NavLinks className="flex-col px-1" onNavigate={closeMenu} />
        {!isLoggedIn && (
          <SheetFooter>
            <LinkButton href="/login" variant="ghost" onClick={closeMenu}>
              Log in
            </LinkButton>
            <LinkButton href="/register" variant="outline" onClick={closeMenu}>
              Sign up
            </LinkButton>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
