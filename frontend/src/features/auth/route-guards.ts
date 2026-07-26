/**
 * TanStack Router lifecycle functions for the auth module.
 *
 * These are deliberately *not* hooks: they run outside React (in `beforeLoad` /
 * `loader`), can't call hooks, and signal navigation by throwing `redirect()`.
 * Component-facing hooks live alongside each operation under `api/`.
 */

import { redirect } from "@tanstack/react-router";

import { ApiError } from "@/lib/api";
import { authLinks, dashboardLinks } from "@/config/links";
import type { RouterContext } from "@/types/router";

import { getMe, meQueryOptions } from "./api/get-me";
import { logout } from "./api/logout";
import { verifyEmailQueryOptions } from "./api/verify-email";
import type { User } from "./types";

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

/** Route `beforeLoad` guard: bounce an anonymous visitor to sign in. */
export async function requireAuth({ context }: { context: RouterContext }) {
  try {
    await context.queryClient.ensureQueryData(meQueryOptions());
  } catch (error) {
    if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
      throw redirect({ to: authLinks.login.to });
    }
    throw error;
  }
}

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
  context.queryClient.setQueryData(meQueryOptions().queryKey, user);
  throw redirect({ to: dashboardLinks.root.to });
}

/** Route `loader`: end the session, clear the `me` cache, and return to sign in. */
export async function logoutLoader({ context }: { context: RouterContext }) {
  try {
    await logout();
  } catch {
    return { status: "error" as const };
  }
  context.queryClient.removeQueries({ queryKey: meQueryOptions().queryKey });
  throw redirect({ to: authLinks.login.to });
}
