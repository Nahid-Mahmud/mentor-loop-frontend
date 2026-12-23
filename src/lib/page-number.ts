/** Reads a page number from the URL. Anyone can type anything there, so other values become 1. */
export function toPageNumber(value: string | string[] | undefined) {
  return Math.max(1, Math.trunc(Number(value)) || 1);
}
