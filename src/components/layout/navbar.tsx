import Link from "next/link";

import { Container } from "@/components/layout/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NavLinks } from "@/components/layout/nav-links";
import { LinkButton } from "@/components/shared/link-button";
import { siteConfig } from "@/config/site";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <Container className="flex h-16 items-center gap-8">
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-lg text-lg font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {siteConfig.name}
        </Link>

        <NavLinks className="hidden md:flex" />

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <LinkButton href="/login" variant="ghost">
              Log in
            </LinkButton>
            <LinkButton href="/register" variant="outline">
              Sign up
            </LinkButton>
          </div>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
