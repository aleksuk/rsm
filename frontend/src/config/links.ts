import { linkOptions } from "@tanstack/react-router";

/**
 * Reusable, type-checked navigation targets, shared across features. Kept as one
 * module (rather than one `routes.ts` per feature) so components can link across
 * feature boundaries — e.g. the dashboard's user menu links to `authLinks.logout`
 * — without violating the unidirectional import rule (see `eslint.config.js`'s
 * `import/no-restricted-paths`), since this file lives in the shared tier.
 */
export const authLinks = {
  login: linkOptions({ to: "/auth/login" }),
  signup: linkOptions({ to: "/auth/signup" }),
  forgotPassword: linkOptions({ to: "/auth/forgot-password" }),
  logout: linkOptions({ to: "/auth/logout" }),
  callback: linkOptions({ to: "/auth/callback" }),
};

export const dashboardLinks = {
  root: linkOptions({ to: "/" }),
};
