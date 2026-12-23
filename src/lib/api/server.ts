import "server-only";

import type { ApiResponse } from "@/redux/types";

/** The backend answered with an error. A page can check the status, for example for a 404. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Calls the backend from the server. Browser code uses the RTK Query hooks instead.
 * Next.js does not know who the user is, so a private request must pass their cookies.
 */
export async function apiFetch<T extends ApiResponse<unknown>>(
  path: string,
  { cookies }: { cookies?: string } = {},
): Promise<T> {
  const response = await fetch(`${process.env.BACKEND_URL}${path}`, {
    headers: cookies ? { Cookie: cookies } : undefined,
    credentials: "include",
  });
  const body = await response.json().catch(() => null);
  if (!response.ok || !body) {
    throw new ApiError(body?.message ?? `The backend sent no JSON for ${path}.`, response.status);
  }
  return body;
}
