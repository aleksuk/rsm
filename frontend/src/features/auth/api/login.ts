import { useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod/mini";

import { apiFetch } from "@/lib/api";
import { authResponseSchema, type User } from "@/features/auth/types";

import { AUTH_BASE } from "./base";
import { meQueryOptions } from "./get-me";

/** Login form schema — single source of truth for shape + client validation. */
export const loginSchema = z.object({
  email: z.string().check(z.email("Enter a valid email")),
  password: z.string().check(z.minLength(1, "Password is required")),
});

export type LoginInput = z.infer<typeof loginSchema>;

/** Authenticate with email + password; sets the session cookie on success. */
export async function login(input: LoginInput): Promise<User> {
  const res = await apiFetch(`${AUTH_BASE}/auth/login`, {
    method: "POST",
    json: input,
    schema: authResponseSchema,
  });
  return res.data.user;
}

/** Log in and seed the `me` cache. Navigation is the caller's concern. */
export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,
    onSuccess: (user) => {
      queryClient.setQueryData(meQueryOptions().queryKey, user);
    },
  });
}
