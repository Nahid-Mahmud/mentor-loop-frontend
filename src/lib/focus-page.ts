/**
 * Moves focus to the page content. Use it in the `finalFocus` of a dialog whose own button
 * disappears after the change, or the focus is lost. Returns false, so the dialog does not
 * move the focus again. Leave out the id in a component that public and dashboard pages share.
 */
export function focusPage(id?: "content" | "dashboard-content") {
  document
    .querySelector<HTMLElement>(id ? `#${id}` : "#content, #dashboard-content")
    ?.focus({ preventScroll: true });
  return false;
}
