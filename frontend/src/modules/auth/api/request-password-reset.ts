import { useMutation } from "@tanstack/react-query";
import { z } from "zod/mini";

import { apiFetch } from "@/lib/api";

import { AUTH_BASE } from "./base";

/** Forgot-password (request a reset link) schema. */
export const forgotPasswordSchema = z.object({
  email: z.string().check(z.email("Enter a valid email")),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

/** Request a password-reset email (always 200 — no account enumeration). */
export async function requestPasswordReset(input: ForgotPasswordInput): Promise<void> {
  await apiFetch(`${AUTH_BASE}/auth/password/request`, {
    method: "POST",
    json: input,
  });
}

/** Request a password-reset email. */
export function useRequestPasswordReset() {
  return useMutation({ mutationFn: requestPasswordReset });
}
