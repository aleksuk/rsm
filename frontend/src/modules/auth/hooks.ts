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
  verifyEmail,
} from "./api";
import type { User } from "./types";

export const authKeys = {
  me: ["auth", "me"] as const,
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

/** Log out, clear the `me` cache, and return to the login page. */
export function useLogout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: authKeys.me });
      navigate(authLinks.login);
    },
  });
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

/** Confirm an email address from a verification key. */
export function useVerifyEmail() {
  return useMutation({
    mutationFn: verifyEmail,
    onSuccess: () => console.log("[useVerifyEmail] onSuccess"),
    onError: (err) => console.log("[useVerifyEmail] onError", err),
    onSettled: () => console.log("[useVerifyEmail] onSettled"),
  });
}
