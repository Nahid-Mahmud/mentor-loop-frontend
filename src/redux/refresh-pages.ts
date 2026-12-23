import { refreshPublicData } from "@/lib/api/refresh";
import type { PublicTag } from "@/lib/api/tags";

/**
 * Updates the public pages after a change. RTK Query updates only its own cache, but the
 * server keeps the data of the public pages. Use it in `onQueryStarted`.
 */
export async function refreshPages(
  queryFulfilled: Promise<unknown>,
  tags: PublicTag[]
) {
  try {
    await queryFulfilled;
    await refreshPublicData(tags);
  } catch {
    // The change failed, and the caller shows the error. Or only the refresh failed, and then
    // the public pages update by themselves after a minute.
  }
}
