# Project notes

Shared conventions and architecture facts for this repo. Keep this concise and
factual — it's loaded automatically as context.

## Frontend (`frontend/`)

- **Stack:** React 19 (React Compiler) + Vite + TanStack Router (file-based
  routing; `src/app/routeTree.gen.ts` is generated — do not hand-edit). UI is
  shadcn/ui on the `@base-ui/react` port + Tailwind v4. Path alias `@/` →
  `frontend/src/`.
- **Server communication:** use **TanStack Query** (`@tanstack/react-query`). The
  shared client lives in `src/lib/query-client.ts`; the low-level fetch wrapper is
  `src/lib/api.ts` (`apiFetch`, `ensureCsrf`, `ApiError`, `ApiSchemaError`).
  `apiFetch` attaches cookies, acquires + sends the CSRF token for unsafe methods
  on its own, throws `ApiError` on any non-2xx, and optionally validates the
  response against a schema. **Don't call `ensureCsrf` before a mutation** — it's
  automatic; it stays exported only for non-`fetch` flows (`startProviderLogin`).
- **Forms:** use **TanStack Form** (`@tanstack/react-form`). Server errors are
  shown as a single form-level banner (`getFormError`), not mapped onto
  individual fields — client-side Zod validation owns per-field errors.
  `onSubmit` awaits the mutation and swallows the error; the banner is what
  surfaces it, so the `catch` block has nothing else to do.
- **Mutation hooks only touch the cache; they don't navigate.** `useLogin`,
  `useSignup`, etc. (`src/features/auth/api/*.ts`) call `queryClient.setQueryData`
  in `onSuccess` and stop there. Navigation happens in the component, sequenced
  after `await mutation.mutateAsync(...)` succeeds — so the effect is visible
  where it happens, and the hook stays reusable outside of one specific
  post-login destination. Router **loaders** (`route-guards.ts`) are the
  exception: `throw redirect(...)` there is the idiomatic mechanism, not the
  same smell, since a loader isn't a hook shared across call sites.
- **Validation:** use **Zod Mini** — `import { z } from "zod/mini"`. Schemas are
  the single source of truth and are passed directly to TanStack Form validators
  (Zod v4 implements Standard Schema, so no adapter is needed). The same schemas
  go to `apiFetch`'s `schema` option to check responses at the boundary; validate
  only the fields you consume, since `z.object` strips unknown keys and a schema
  that over-specifies turns harmless backend additions into runtime failures.

### Project structure

Modeled on [bulletproof-react](https://github.com/alan2207/bulletproof-react)'s
`apps/react-vite/src`: code flows in one direction, **shared → features → app**.
`eslint.config.js`'s `import/no-restricted-paths` enforces this (plus no
cross-feature imports) — a violation is a lint error, not just a convention.

- `src/app/` — the app layer. `provider.tsx` (theming + React Query),
  `router-instance.ts` (the `createRouter` call + TanStack's `Register` module
  augmentation — split from `router.tsx`'s `AppRouter` component so the file
  doesn't mix a component export with a plain one), `index.tsx` (`<App/>`), and
  `routes/` (file-based routes; this is also where cross-feature composition
  happens, e.g. the dashboard layout route importing `AppSidebar`). `main.tsx`
  is just `createRoot(...).render(<App/>)`.
- `src/features/<feature>/` — sliced by operation, not by layer. Each
  `api/<verb>-<resource>.ts` file owns one backend operation end-to-end: its Zod
  input schema, the fetcher, and its hook, colocated — not spread across a
  schemas/api/hooks file per *kind*. Query-returning operations also export a
  `<name>QueryOptions` factory next to the fetcher (e.g. `api/get-me.ts`), so
  non-hook callers (route loaders) can import just that, without the file
  needing to be "hook-free." Reuse a `queryOptions().queryKey` at call sites
  instead of a separate key constant (see `getMe`'s callers in
  `route-guards.ts`).
  - `types.ts` — cross-operation shared types only (`User`, response-envelope
    schemas like `authResponseSchema`).
  - `utils.ts` — cross-cutting helpers with no single owning operation (here,
    the server-error-to-form-error mapping used by every form).
  - `route-guards.ts` — router lifecycle functions (`beforeLoad`/`loader`).
    These run outside React, can't call hooks, and navigate by throwing
    `redirect()`, so they're kept out of any hook-bearing file on principle,
    even though nothing stops a loader from importing a non-hook export out of
    a file that also exports a hook.
  - `components/` — presentational + container components. No `pages/` layer:
    a page is route-specific composition, which belongs in `app/routes/` (the
    one place allowed to reach across features), not inside the feature.
  - See `src/features/auth/` for the reference layout.
- `src/components/`, `src/hooks/`, `src/lib/`, `src/config/`, `src/types/`,
  `src/utils/` — the shared tier. Features and the app layer may import from
  these; these may not import from features or the app layer (lint-enforced).
  `src/components/layouts/` holds cross-feature layout shells (e.g.
  `auth-layout.tsx`, `dashboard-layout.tsx`) — they take feature components as
  props/children rather than importing them, so the shared tier never reaches
  into a feature. `src/config/links.ts` holds every `linkOptions()` — kept as
  one shared module (not one per feature) specifically so components can link
  across feature boundaries (the dashboard's user menu linking to
  `authLinks.logout`) without violating the import rule.

**Deliberate divergences from bulletproof-react** (don't "fix" these):

- `config/links.ts` uses TanStack Router's `linkOptions()`, not hand-built path
  strings — checked against the generated route tree at compile time.
- Per-feature `types.ts` with Zod schemas, not a global `types/api.ts` — schemas
  validate at the `apiFetch` boundary, which is strictly better than the
  hand-maintained type bulletproof-react uses as a backend-codegen stand-in.
  `src/types/` holds only genuinely app-wide types (`router.ts`'s
  `RouterContext`).
- No `import/order` lint rule — enabling it flagged import ordering across every
  shadcn-generated `components/ui/*` file, unrelated to this layering, and would
  fight the shadcn CLI's own output on every future `npx shadcn add`.
- No `stores/` (no global client state; TanStack Query owns server state), no
  `components/seo/` (React 19 hoists `<title>`/`<meta>` natively), no
  `testing/` yet.

## Backend auth (django-allauth headless)

- **Session + CSRF cookies, not JWT.** No `Authorization` header/token.
- Auth is **django-allauth headless** (`HEADLESS_ONLY = True`), mounted at
  `/_allauth/` and called by the frontend under `/_allauth/browser/v1`. The local
  `authentication/` app contributes only `/api/auth/csrf/` (GET, seeds the
  `csrftoken` cookie via `CsrfCookieApi` — Django won't set it on an arbitrary
  GET). `/accounts/` is `allauth.urls`, which under `HEADLESS_ONLY` serves no HTML
  pages, only the provider OAuth callback routes the redirect flow needs.
- Endpoints in use (one per file under `src/features/auth/api/`): `auth/login`,
  `auth/signup`, `auth/session` (GET = current user, DELETE = logout),
  `auth/password/request`, `auth/password/reset`, `auth/email/verify`,
  `auth/provider/redirect`. Each calls `apiFetch` directly with
  `` `${AUTH_BASE}/...` `` — `AUTH_BASE` (`api/base.ts`) is the only shared piece;
  there's no per-feature fetch wrapper, since at 7 call sites one wasn't earning
  its keep over a plain constant.
- Responses use allauth's `{status, data, meta}` envelope; the user lives at
  `data.user`. **allauth signals success with 401 in two places** — after logout
  (`api/logout.ts`), and after a password reset that consumes the session
  (`api/reset-password.ts`) — so both are treated as success, not failures.
- Email verification is `optional`, so signup logs the user straight in.
- Error bodies are normalized into the app's standard shape
  (`{message, extra.fields}`) by `common/allauth_error_middleware.py`, so
  `src/features/auth/utils.ts`'s `getFormError` works against one format.
- Every request must send cookies (`credentials: "include"`); mutating requests
  send the `csrftoken` cookie value as the `X-CSRFToken` header. `apiFetch`
  handles both automatically.

## Local dev

- CORS is not configured on the backend. The Vite dev server proxies `/api`,
  `/_allauth`, and `/accounts` to Django (`vite.config.ts`, target
  `http://localhost:8000`) so the browser stays same-origin and cookies apply.
  Change the proxy target if Django runs elsewhere.
- Run backend: `python manage.py runserver`. Run frontend: `npm run dev` in
  `frontend/`.
