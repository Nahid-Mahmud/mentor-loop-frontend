"use server";

import { updateTag } from "next/cache";

import type { PublicTag } from "@/lib/api/tags";
import { getSession } from "@/lib/auth/session";

/** Makes the public pages load this data again. Call it after a change to the data. */
export async function refreshPublicData(tags: PublicTag[]) {
  // Anyone can send a request to this function, and guests cannot change any data.
  if (!(await getSession())) return;
  for (const tag of tags) updateTag(tag);
}
