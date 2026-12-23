/** Lets keyboard users jump past the menu. It is hidden until it has focus. */
export function SkipLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      className="sr-only rounded-lg bg-background px-4 py-3 text-sm font-medium text-primary outline-none focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:ring-3 focus:ring-ring/50"
    >
      Skip to content
    </a>
  );
}
