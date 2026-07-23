import { apiFetch, ensureCsrf, getCsrfToken, ApiError } from "@/lib/api";

import type { ForgotPasswordInput, LoginInput, ResetPasswordInput, SignupInput } from "./schemas";
import type { User } from "./types";

/** allauth headless browser-client base path (proxied to Django in dev). */
const AUTH_BASE = "/_allauth/browser/v1";

/** Shape of allauth's authentication responses (`{ status, data, meta }`). */
type AllauthAuthResponse = {
  data?: { user?: User };
};

/** Shape of allauth's error responses (`{ status, errors: [...] }`). */
type AllauthErrorBody = {
  errors?: Array<{ message?: string; code?: string; param?: string }>;
};

/** Human-readable message for an allauth error response, for form display. */
export function getAuthErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    const errors = (error.data as AllauthErrorBody | null)?.errors;
    if (errors?.length && errors[0].message) {
      return errors[0].message;
    }
  }
  return "Something went wrong. Please try again.";
}

/** Authenticate with email + password; sets the session cookie on success. */
export async function login(input: LoginInput): Promise<User> {
  await ensureCsrf();
  const res = await apiFetch<AllauthAuthResponse>(`${AUTH_BASE}/auth/login`, {
    method: "POST",
    json: input,
  });
  return res.data!.user!;
}

/** Register a new account. With optional verification the user is logged in. */
export async function signup(input: SignupInput): Promise<User> {
  await ensureCsrf();
  const res = await apiFetch<AllauthAuthResponse>(`${AUTH_BASE}/auth/signup`, {
    method: "POST",
    json: input,
  });
  return res.data!.user!;
}

/** Fetch the currently authenticated user. Throws ApiError(401) if anonymous. */
export async function getMe(): Promise<User> {
  const res = await apiFetch<AllauthAuthResponse>(`${AUTH_BASE}/auth/session`);
  return res.data!.user!;
}

/** End the session. */
export async function logout(): Promise<void> {
  await ensureCsrf();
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

/** Request a password-reset email (always 200 — no account enumeration). */
export async function requestPasswordReset(input: ForgotPasswordInput): Promise<void> {
  await ensureCsrf();
  await apiFetch(`${AUTH_BASE}/auth/password/request`, {
    method: "POST",
    json: input,
  });
}

/** Set a new password using the key from the reset email. */
export async function resetPassword(input: ResetPasswordInput & { key: string }): Promise<void> {
  await ensureCsrf();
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

/** Confirm an email address using the key from the verification email. */
export async function verifyEmail(key: string): Promise<void> {
  await ensureCsrf();
  await apiFetch(`${AUTH_BASE}/auth/email/verify`, {
    method: "POST",
    json: { key },
  });
}

/**
 * Start a social login via the provider redirect flow. This must be a top-level
 * browser navigation (not fetch), so we build and submit a real form POST.
 * allauth redirects to the provider, then back to `callbackPath` on this origin.
 */
export async function startProviderLogin(provider: string, callbackPath: string): Promise<void> {
  await ensureCsrf();

  const csrfToken = getCsrfToken();
  if (!csrfToken) {
    throw new Error("Cannot start provider login: missing CSRF token.");
  }

  const form = document.createElement("form");
  form.method = "POST";
  form.action = `${AUTH_BASE}/auth/provider/redirect`;
  form.style.display = "none";

  const fields: Record<string, string> = {
    provider,
    process: "login",
    callback_url: window.location.origin + callbackPath,
    csrfmiddlewaretoken: csrfToken,
  };

  for (const [name, value] of Object.entries(fields)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }

  document.body.appendChild(form);
  form.submit();
  form.remove();
}
