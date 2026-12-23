import Link from "next/link";

import { Container } from "@/components/layout/container";
import { siteConfig } from "@/config/site";

/** A plain frame for the login and register pages, without the full navbar and footer. */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <header className="border-b">
        <Container className="flex h-16 items-center">
          <Link
            href="/"
            className="inline-flex h-11 items-center rounded-lg text-lg font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {siteConfig.name}
          </Link>
        </Container>
      </header>
      <main className="mx-auto flex w-full max-w-[432px] flex-1 flex-col gap-8 px-4 py-12 lg:py-16">
        {children}
      </main>
    </>
  );
}
