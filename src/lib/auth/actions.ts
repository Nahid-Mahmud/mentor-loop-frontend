"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { SESSION_COOKIE } from "@/lib/auth/session";
import { users } from "@/lib/mock/users";

/** True for a path on this site. "//example.com" and "/\example.com" lead to another site. */
function isSafePath(path: string) {
  const site = "http://site.invalid";
  return (
    path.startsWith("/") &&
    URL.canParse(path, site) &&
    new URL(path, site).origin === site
  );
}

/** Logs in and redirects. Returns an error message if the user cannot log in. */
export async function login(email: string, redirectTo: string | null) {
  // Mock users have no passwords, so only the email is checked.
  const user = users.find((user) => user.email === email.toLowerCase());
  if (!user) return { error: "No account uses this email. Check the spelling." };
  if (user.isBlocked) {
    return { error: "This account is blocked, so you cannot log in." };
  }

  (await cookies()).set(SESSION_COOKIE, user.id, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  redirect(
    redirectTo && isSafePath(redirectTo)
      ? redirectTo
      : `/dashboard/${user.role}`
  );
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/");
}
