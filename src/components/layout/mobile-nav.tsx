"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuIcon } from "lucide-react";

import { NavLinks } from "@/components/layout/nav-links";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="md:hidden" />}
      >
        <MenuIcon />
        <span className="sr-only">Open menu</span>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <NavLinks className="flex-col px-1" onNavigate={closeMenu} />
        <SheetFooter>
          <Link
            href="/login"
            onClick={closeMenu}
            className={buttonVariants({ variant: "ghost" })}
          >
            Log in
          </Link>
          <Link
            href="/register"
            onClick={closeMenu}
            className={buttonVariants({ variant: "outline" })}
          >
            Sign up
          </Link>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
