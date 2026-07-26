import { ensureCsrf, getCsrfToken } from "@/lib/api";

import { AUTH_BASE } from "./base";

/**
 * Start a social login via the provider redirect flow. This must be a top-level
 * browser navigation (not fetch), so we build and submit a real form POST.
 * allauth redirects to the provider, then back to `callbackPath` on this origin.
 */
export async function startProviderLogin(provider: string, callbackPath: string): Promise<void> {
  // The only place `ensureCsrf` is called by hand: `apiFetch` primes the token
  // for its own unsafe requests, but this POST bypasses fetch entirely.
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
