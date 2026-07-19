/**
 * Thin fetch wrapper for the Django backend.
 *
 * Auth is session + CSRF cookie based (not JWT), so every request sends cookies
 * (`credentials: "include"`) and mutating requests attach the CSRF token from the
 * `csrftoken` cookie as the `X-CSRFToken` header. In dev, Vite proxies `/api` to
 * Django so the browser stays same-origin and the cookies apply.
 */

/** Error thrown for any non-2xx response, carrying the parsed body for callers. */
export class ApiError extends Error {
  readonly status: number;
  readonly data: unknown;

  constructor(status: number, data: unknown) {
    super(`Request failed with status ${status}`);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS", "TRACE"]);

function getCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

type ApiFetchOptions = Omit<RequestInit, "body"> & {
  /** Plain object serialized to a JSON body (sets Content-Type automatically). */
  json?: unknown;
};

export async function apiFetch<T>(path: string, options: ApiFetchOptions = {}): Promise<T> {
  const { json, headers, method = "GET", ...rest } = options;
  const requestHeaders = new Headers(headers);

  if (json !== undefined) {
    requestHeaders.set("Content-Type", "application/json");
  }

  if (!SAFE_METHODS.has(method.toUpperCase())) {
    const csrfToken = getCookie("csrftoken");
    if (csrfToken) {
      requestHeaders.set("X-CSRFToken", csrfToken);
    }
  }

  console.log("[apiFetch] before fetch", path);
  const response = await fetch(path, {
    ...rest,
    method,
    headers: requestHeaders,
    credentials: "include",
    body: json !== undefined ? JSON.stringify(json) : undefined,
  });
  console.log("[apiFetch] after fetch", path, response.status);

  // 204 No Content (e.g. logout) has no body to parse.
  const data = response.status === 204 ? null : await response.json().catch(() => null);
  console.log("[apiFetch] after json", path, data);

  if (!response.ok) {
    throw new ApiError(response.status, data);
  }

  return data as T;
}

/** Ensures a `csrftoken` cookie exists before a mutation that needs it. */
export async function ensureCsrf(): Promise<void> {
  if (getCookie("csrftoken")) {
    return;
  }
  await apiFetch("/api/auth/csrf/");
}

/** Current CSRF token from the cookie, if set (e.g. for a form-POST redirect). */
export function getCsrfToken(): string | null {
  return getCookie("csrftoken");
}
