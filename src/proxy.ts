import { NextResponse, type NextRequest } from "next/server";

const privatePaths = ["/dashboard", "/checkout", "/payment"];

/**
 * Keeps users logged in and sends guests from private pages to the login page.
 * This only checks that the cookie exists. Each private page checks the user and role itself.
 */
export async function proxy(request: NextRequest) {
  if (request.cookies.has("access_token")) return NextResponse.next();

  // The access token lasts a day and the refresh token a month. A page cannot set cookies,
  // so the new access token must come from here.
  if (request.cookies.has("refresh_token")) {
    const newCookies = await refreshSession(request);
    if (newCookies.length > 0) return continueWith(request, newCookies);
  }

  const { pathname, search } = request.nextUrl;
  const isPrivate = privatePaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );
  if (!isPrivate) return NextResponse.next();

  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("redirect", pathname + search);
  return NextResponse.redirect(loginUrl);
}

/** Returns the `Set-Cookie` headers with the new tokens, or none if the session ended. */
async function refreshSession(request: NextRequest) {
  try {
    const response = await fetch(
      `${process.env.BACKEND_URL}/auth/refresh-token`,
      {
        method: "POST",
        headers: { Cookie: request.headers.get("cookie") ?? "" },
      }
    );
    return response.ok ? response.headers.getSetCookie() : [];
  } catch {
    // Without the backend, public pages can still open.
    return [];
  }
}

/** Gives the new cookies to the page that opens now, and to the browser for later. */
function continueWith(request: NextRequest, newCookies: string[]) {
  for (const cookie of newCookies) {
    const [pair] = cookie.split(";");
    const separator = pair.indexOf("=");
    request.cookies.set(pair.slice(0, separator), pair.slice(separator + 1));
  }

  const response = NextResponse.next({ request: { headers: request.headers } });
  for (const cookie of newCookies) {
    response.headers.append("Set-Cookie", cookie);
  }
  return response;
}

export const config = {
  // Every page, but not the API and files such as images, scripts and icons.
  matcher: ["/((?!api/|_next/|.*\\.[^/]+$).*)"],
};
