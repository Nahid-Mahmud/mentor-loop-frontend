"use server";

import { getSession } from "@/lib/auth/session";
import { cleanHtml } from "@/lib/clean-html";

/** Returns text from the course editor as the public course page shows it. */
export async function previewHtml(html: string) {
  const user = await getSession();
  if (user?.role !== "instructor") {
    return { error: "Log in as an instructor to see the preview." };
  }
  return { html: cleanHtml(html) };
}
