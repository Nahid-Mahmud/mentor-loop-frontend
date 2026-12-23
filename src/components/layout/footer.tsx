import Link from "next/link";

import { Container } from "@/components/layout/container";
import { publicNav, siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t">
      <Container className="flex flex-col gap-8 py-12 md:flex-row md:justify-between">
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold tracking-tight">
            {siteConfig.name}
          </p>
          <p className="max-w-[48ch] text-sm text-muted-foreground">
            {siteConfig.description}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">
            {publicNav.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex h-10 items-center rounded-lg text-sm font-medium outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:h-11"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
