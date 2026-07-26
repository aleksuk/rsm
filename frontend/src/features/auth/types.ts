import { z } from "zod/mini";

/**
 * The authenticated user as returned by allauth. `z.object` strips unknown keys,
 * so the extra fields allauth sends (`display`, `has_usable_password`, …) are
 * dropped rather than rejected.
 */
export const userSchema = z.object({
  id: z.number(),
  email: z.string(),
});

/** Derived from `userSchema` so the domain type and the wire check can't drift. */
export type User = z.infer<typeof userSchema>;

/**
 * allauth's authentication response envelope (`{ status, data, meta }`); only the
 * user is consumed. Passed to `apiFetch` so the shape is checked at the boundary
 * instead of asserted with `!`.
 */
export const authResponseSchema = z.object({
  data: z.object({ user: userSchema }),
});
