import { Suspense } from "react";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NavLinks } from "@/components/layout/nav-links";
import { UserMenu } from "@/components/layout/user-menu";
import { LinkButton } from "@/components/shared/link-button";
import { siteConfig } from "@/config/site";
import { getSession } from "@/lib/auth/session";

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

        {/* NavLinks reads the URL, which is not known yet when Next.js prepares the page for a new course. */}
        <Suspense>
          <NavLinks className="hidden md:flex" />
        </Suspense>

        <div className="ml-auto flex items-center gap-2">
          {/* Only this part waits for the session cookie. The rest of the page stays static. */}
          <Suspense>
            <NavbarActions />
          </Suspense>
        </div>
      </Container>
    </header>
  );
}

async function NavbarActions() {
  const user = await getSession();

  return (
    <>
      {user ? (
        <UserMenu user={user} />
      ) : (
        <div className="hidden items-center gap-2 md:flex">
          <LinkButton href="/login" variant="ghost">
            Log in
          </LinkButton>
          <LinkButton href="/register" variant="outline">
            Sign up
          </LinkButton>
        </div>
      )}
      <MobileNav isLoggedIn={!!user} />
    </>
  );
}
