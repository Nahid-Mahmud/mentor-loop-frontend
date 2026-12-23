/**
 * Moves focus to the page content. Use it in the `finalFocus` of a dialog whose own button
 * disappears after the change, or the focus is lost. Returns false, so the dialog does not
 * move the focus again.
 */
export function focusPage(id: "content" | "dashboard-content") {
  document.getElementById(id)?.focus({ preventScroll: true });
  return false;
}
