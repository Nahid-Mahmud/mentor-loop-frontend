"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { publicNav } from "@/config/site";
import { cn } from "@/lib/utils";

type NavLinksProps = {
  className?: string;
  /** Runs when a link is clicked. The mobile menu uses it to close itself. */
  onNavigate?: () => void;
};

export function NavLinks({ className, onNavigate }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className={cn("flex gap-1", className)}>
      {publicNav.map(({ href, label }) => {
        // Also match pages below the link, such as /courses/react-basics.
        const isActive = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "inline-flex h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:h-11",
              isActive
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
