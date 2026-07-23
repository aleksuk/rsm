import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { redirect, useNavigate } from "@tanstack/react-router";

import { ApiError } from "@/lib/api";
import { authLinks } from "@/modules/auth/routes";
import { dashboardLinks } from "@/modules/dashboard/routes";
import type { RouterContext } from "@/routes/__root";

import {
  getMe,
  login,
  logout,
  requestPasswordReset,
  resetPassword,
  signup,
  startProviderLogin,
  verifyEmail,
} from "./api";
import type { User } from "./types";

export const authKeys = {
  me: ["auth", "me"] as const,
  verifyEmail: (key: string) => ["auth", "verifyEmail", key] as const,
};

/** Shared query options for the current user (used by hooks and route guards). */
export const meQueryOptions = () =>
  queryOptions<User>({
    queryKey: authKeys.me,
    queryFn: getMe,
  });

/** Retrieve the current user. */
export function useMe() {
  return useQuery(meQueryOptions());
}

/** Route `beforeLoad` guard: bounce an already-authenticated user to the dashboard. */
export async function redirectIfAuthenticated({ context }: { context: RouterContext }) {
  try {
    await context.queryClient.ensureQueryData(meQueryOptions());
  } catch (error) {
    if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
      return;
    }
    throw error;
  }
  throw redirect({ to: dashboardLinks.root.to });
}

/** Log in, seed the `me` cache, and navigate to the dashboard. */
export function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: login,
    onSuccess: (user) => {
      queryClient.setQueryData(authKeys.me, user);
      navigate(dashboardLinks.root);
    },
  });
}

/** Sign up, seed the `me` cache, and navigate to the dashboard. */
export function useSignup() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: signup,
    onSuccess: (user) => {
      queryClient.setQueryData(authKeys.me, user);
      navigate(dashboardLinks.root);
    },
  });
}

/** Start the Google social-login redirect flow (full-page POST to the provider). */
export function useGoogleLogin() {
  return () => void startProviderLogin("google", authLinks.callback.to);
}

/** Request a password-reset email. */
export function useRequestPasswordReset() {
  return useMutation({ mutationFn: requestPasswordReset });
}

/** Set a new password from a reset key, then return to login. */
export function useResetPassword() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: resetPassword,
    onSuccess: () => {
      navigate(authLinks.login);
    },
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
    queryKey: authKeys.verifyEmail(key),
    queryFn: () => verifyEmail(key),
    staleTime: Infinity,
    retry: false,
  });

/** Route `loader`: consume the email-verification key, reporting the outcome. */
export async function verifyEmailLoader({
  params,
  context,
}: {
  params: { key: string };
  context: RouterContext;
}) {
  try {
    await context.queryClient.ensureQueryData(verifyEmailQueryOptions(params.key));
    return { status: "success" as const };
  } catch {
    return { status: "error" as const };
  }
}

/** Route `loader`: refresh the session after a social redirect, then continue on. */
export async function callbackLoader({ context }: { context: RouterContext }) {
  let user: User;
  try {
    user = await getMe();
  } catch {
    return { status: "error" as const };
  }
  context.queryClient.setQueryData(authKeys.me, user);
  throw redirect({ to: dashboardLinks.root.to });
}

/** Route `loader`: end the session, clear the `me` cache, and return to sign in. */
export async function logoutLoader({ context }: { context: RouterContext }) {
  try {
    await logout();
  } catch {
    return { status: "error" as const };
  }
  context.queryClient.removeQueries({ queryKey: authKeys.me });
  throw redirect({ to: authLinks.login.to });
}
