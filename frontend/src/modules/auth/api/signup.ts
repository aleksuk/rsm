import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { z } from "zod/mini";

import { dashboardLinks } from "@/modules/dashboard/routes";
import { apiFetch } from "@/lib/api";
import { authResponseSchema, type User } from "@/modules/auth/types";

import { AUTH_BASE } from "./base";
import { meQueryOptions } from "./get-me";

/** Signup API schema — the exact payload sent to the backend. */
export const signupSchema = z.object({
  email: z.string().check(z.email("Enter a valid email")),
  password: z.string().check(z.minLength(8, "Must be at least 8 characters")),
});

export type SignupInput = z.infer<typeof signupSchema>;

/**
 * Signup form schema: the API fields plus the UI-only `confirmPassword` and the
 * cross-field equality rule. `confirmPassword` is deliberately kept out of
 * `signupSchema`/`SignupInput` so it never reaches the backend; the field rules
 * are reused from `signupSchema.shape` so there's a single source of truth.
 */
export const signupFormSchema = z
  .object({
    ...signupSchema.shape,
    confirmPassword: z.string(),
  })
  .check((ctx) => {
    if (ctx.value.password !== ctx.value.confirmPassword) {
      ctx.issues.push({
        code: "custom",
        message: "Passwords do not match",
        path: ["confirmPassword"],
        input: ctx.value.confirmPassword,
      });
    }
  });

export type SignupFormValues = z.infer<typeof signupFormSchema>;

/** Register a new account. With optional verification the user is logged in. */
export async function signup(input: SignupInput): Promise<User> {
  const res = await apiFetch(`${AUTH_BASE}/auth/signup`, {
    method: "POST",
    json: input,
    schema: authResponseSchema,
  });
  return res.data.user;
}

/** Sign up, seed the `me` cache, and navigate to the dashboard. */
export function useSignup() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: signup,
    onSuccess: (user) => {
      queryClient.setQueryData(meQueryOptions().queryKey, user);
      navigate(dashboardLinks.root);
    },
  });
}
