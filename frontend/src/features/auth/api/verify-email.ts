import { queryOptions } from "@tanstack/react-query";

import { apiFetch } from "@/lib/api";

import { AUTH_BASE } from "./base";

/** Confirm an email address using the key from the verification email. */
export async function verifyEmail(key: string): Promise<void> {
  await apiFetch(`${AUTH_BASE}/auth/email/verify`, {
    method: "POST",
    json: { key },
  });
}

/**
 * Query options for confirming an email address from a verification key.
 *
 * Modeled as a query (not a mutation) and keyed by the key itself, with an
 * infinite `staleTime`, so that route loader re-runs (revalidation, back/forward
 * navigation, StrictMode) reuse the cached outcome instead of re-submitting a
 * single-use, non-idempotent key.
 */
export const verifyEmailQueryOptions = (key: string) =>
  queryOptions({
    queryKey: ["auth", "verifyEmail", key],
    // React Query requires a defined value; `verifyEmail` itself has nothing to return.
    queryFn: () => verifyEmail(key).then(() => true),
    staleTime: Infinity,
    retry: false,
  });
