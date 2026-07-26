/**
 * Thin fetch wrapper for the Django backend.
 *
 * Auth is session + CSRF cookie based (not JWT), so every request sends cookies
 * (`credentials: "include"`) and mutating requests attach the CSRF token from the
 * `csrftoken` cookie as the `X-CSRFToken` header — fetching the token first if it
 * isn't set yet, so callers never have to prime it by hand. In dev, Vite proxies
 * `/api` to Django so the browser stays same-origin and the cookies apply.
 */

/**
 * Minimal structural form of the Standard Schema v1 contract, declared here so
 * `lib/` stays free of a validation-library dependency. Every Zod schema (v4
 * implements Standard Schema) satisfies it, so `zod/mini` schemas can be passed
 * straight to `apiFetch`.
 */
type StandardSchema<T> = {
  readonly "~standard": {
    readonly validate: (value: unknown) => StandardResult<T> | Promise<StandardResult<T>>;
  };
};

type StandardResult<T> =
  | { readonly value: T; readonly issues?: undefined }
  | { readonly value?: undefined; readonly issues: ReadonlyArray<StandardIssue> };

type StandardIssue = {
  readonly message: string;
  readonly path?: ReadonlyArray<PropertyKey | { readonly key: PropertyKey }>;
};

/** Endpoint that seeds the `csrftoken` cookie (`authentication.apis.CsrfCookieApi`). */
const CSRF_ENDPOINT = "/api/auth/csrf/";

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

/**
 * Thrown when a 2xx body doesn't match the schema the caller asked for — i.e. the
 * backend contract drifted. Deliberately *not* an `ApiError`, so the `instanceof
 * ApiError` checks that branch on HTTP status can't mistake it for a 401/403.
 */
export class ApiSchemaError extends Error {
  readonly issues: ReadonlyArray<StandardIssue>;
  readonly data: unknown;

  constructor(path: string, issues: ReadonlyArray<StandardIssue>, data: unknown) {
    super(`Unexpected response shape from ${path}: ${formatIssues(issues)}`);
    this.name = "ApiSchemaError";
    this.issues = issues;
    this.data = data;
  }
}

function formatIssues(issues: ReadonlyArray<StandardIssue>): string {
  return issues
    .map((issue) => {
      const path = (issue.path ?? [])
        .map((segment) => (typeof segment === "object" && segment !== null ? segment.key : segment))
        .join(".");
      return path ? `${path}: ${issue.message}` : issue.message;
    })
    .join("; ");
}

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS", "TRACE"]);

function getCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export type ApiFetchOptions<T> = Omit<RequestInit, "body"> & {
  /** Plain object serialized to a JSON body (sets Content-Type automatically). */
  json?: unknown;
  /**
   * Validates the response body at the boundary and narrows the return type.
   * Omit it to get today's unchecked cast to `T`.
   */
  schema?: StandardSchema<T>;
};

export async function apiFetch<T = unknown>(
  path: string,
  options: ApiFetchOptions<T> = {}
): Promise<T> {
  const { json, schema, headers, method = "GET", ...rest } = options;
  const requestHeaders = new Headers(headers);

  if (json !== undefined) {
    requestHeaders.set("Content-Type", "application/json");
  }

  if (!SAFE_METHODS.has(method.toUpperCase())) {
    // No recursion risk: the CSRF endpoint is a GET, so it takes the safe path.
    await ensureCsrf();
    const csrfToken = getCsrfToken();
    if (csrfToken) {
      requestHeaders.set("X-CSRFToken", csrfToken);
    }
  }

  const response = await fetch(path, {
    ...rest,
    method,
    headers: requestHeaders,
    credentials: "include",
    body: json !== undefined ? JSON.stringify(json) : undefined,
  });

  // 204 No Content (e.g. logout) has no body to parse.
  const data = response.status === 204 ? null : await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(response.status, data);
  }

  if (!schema) {
    return data as T;
  }

  const result = await schema["~standard"].validate(data);
  if (result.issues) {
    throw new ApiSchemaError(path, result.issues, data);
  }

  return result.value;
}

/** In-flight CSRF request, so concurrent mutations share one round-trip. */
let csrfRequest: Promise<unknown> | null = null;

/**
 * Ensures a `csrftoken` cookie exists. `apiFetch` calls this automatically for
 * unsafe methods; call it directly only when the token is needed outside a fetch
 * (e.g. a real form POST via `getCsrfToken`).
 */
export async function ensureCsrf(): Promise<void> {
  if (getCsrfToken()) {
    return;
  }
  csrfRequest ??= apiFetch(CSRF_ENDPOINT).finally(() => {
    csrfRequest = null;
  });
  await csrfRequest;
}

/** Current CSRF token from the cookie, if set (e.g. for a form-POST redirect). */
export function getCsrfToken(): string | null {
  return getCookie("csrftoken");
}
