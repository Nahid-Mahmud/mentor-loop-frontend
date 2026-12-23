import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { users } from "@/lib/mock/users";
import type { Role, User } from "@/types";

/**
 * Holds the user's id as plain text, so anyone can change it to become another user.
 * Replace it with the real JWT session before deploying.
 */
export const SESSION_COOKIE = "mock_session";

/** The logged-in user, or null for a guest. */
export async function getSession(): Promise<User | null> {
  const userId = (await cookies()).get(SESSION_COOKIE)?.value;
  return users.find((user) => user.id === userId && !user.isBlocked) ?? null;
}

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
