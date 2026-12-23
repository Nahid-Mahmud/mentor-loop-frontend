/** True for a path on this site. "//example.com" and "/\example.com" lead to another site. */
export function isSafePath(path: string) {
  const site = "http://site.invalid";
  return (
    path.startsWith("/") &&
    URL.canParse(path, site) &&
    new URL(path, site).origin === site
  );
}
