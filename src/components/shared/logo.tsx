import { siteConfig } from "@/config/site";

/**
 * The logo mark and the site name. The mark is one line that draws an M with a loop in it.
 * `src/app/icon.svg` has the same drawing for the browser tab, so change both together.
 */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight">
      <svg viewBox="0 0 32 32" className="size-7 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="8" className="fill-primary" />
        <path
          d="M6.5 23.2V11.5A3.6 3.6 0 0 1 12.8 9.1L19.6 16.8A4.6 4.6 0 1 1 12.4 16.8L19.2 9.1A3.6 3.6 0 0 1 25.5 11.5V23.2"
          className="fill-none stroke-primary-foreground"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {siteConfig.name}
    </span>
  );
}
