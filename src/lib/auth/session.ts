import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { ApiError, apiFetch } from "@/lib/api/server";
import type { ApiResponse } from "@/redux/types";
import type { Role, User } from "@/types";

/**
 * The logged-in user, or null for a guest. Asks the backend, so a block or a new role
 * applies at once. `cache` shares one request between all parts of a page.
 */
export const getSession = cache(async (): Promise<User | null> => {
  const cookieStore = await cookies();
  // proxy.ts already replaced an expired access token, if the user still has a session.
  if (!cookieStore.has("access_token")) return null;

  try {
    const { data } = await apiFetch<ApiResponse<User>>("/users/me", {
      cookies: cookieStore.toString(),
    });
    return data;
  } catch (error) {
    // 401: the session ended. 403: the account is blocked.
    if (
      error instanceof ApiError &&
      (error.status === 401 || error.status === 403)
    ) {
      return null;
    }
    throw error;
  }
});

/** Use in private pages. Guests go to the login page. */
export async function requireUser(): Promise<User> {
  const user = await getSession();
  if (!user) redirect("/login");
  return user;
}

/** Use in pages for one role. Users with another role go to their own dashboard. */
export async function requireRole(role: Role): Promise<User> {
  const user = await requireUser();
  if (user.role !== role) redirect(`/dashboard/${user.role}`);
  return user;
}
