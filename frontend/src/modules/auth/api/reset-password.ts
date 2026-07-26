import { useMutation } from "@tanstack/react-query";
import { z } from "zod/mini";

import { apiFetch, ApiError } from "@/lib/api";

import { AUTH_BASE } from "./base";

/** Reset-password (set a new password from an emailed key) schema. */
export const resetPasswordSchema = z.object({
  password: z.string().check(z.minLength(8, "Must be at least 8 characters")),
});

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

/** Set a new password using the key from the reset email. */
export async function resetPassword(input: ResetPasswordInput & { key: string }): Promise<void> {
  try {
    await apiFetch(`${AUTH_BASE}/auth/password/reset`, {
      method: "POST",
      json: input,
    });
  } catch (error) {
    // On success allauth may log the user straight in and return 401 for the
    // (now consumed) reset flow; treat that as done.
    if (error instanceof ApiError && error.status === 401) {
      return;
    }
    throw error;
  }
}

/** Set a new password from a reset key. Navigation is the caller's concern. */
export function useResetPassword() {
  return useMutation({ mutationFn: resetPassword });
}
