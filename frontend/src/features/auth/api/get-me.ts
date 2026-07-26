import { queryOptions, useQuery } from "@tanstack/react-query";

import { apiFetch } from "@/lib/api";
import { authResponseSchema, type User } from "@/features/auth/types";

import { AUTH_BASE } from "./base";

/** Fetch the currently authenticated user. Throws ApiError(401) if anonymous. */
export async function getMe(): Promise<User> {
  const res = await apiFetch(`${AUTH_BASE}/auth/session`, { schema: authResponseSchema });
  return res.data.user;
}

/** Shared query options for the current user (used by hooks and route guards). */
export const meQueryOptions = () =>
  queryOptions<User>({
    queryKey: ["auth", "me"],
    queryFn: getMe,
  });

/** Retrieve the current user. */
export function useMe() {
  return useQuery(meQueryOptions());
}
