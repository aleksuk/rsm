import { apiFetch, ApiError } from "@/lib/api";

import { AUTH_BASE } from "./base";

/** End the session. */
export async function logout(): Promise<void> {
  try {
    await apiFetch(`${AUTH_BASE}/auth/session`, { method: "DELETE" });
  } catch (error) {
    // allauth returns 401 (the now-unauthenticated session) after a successful
    // logout — that's the success case here, not a failure.
    if (error instanceof ApiError && error.status === 401) {
      return;
    }
    throw error;
  }
}
