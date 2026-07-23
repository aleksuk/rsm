import { linkOptions } from "@tanstack/react-router";

/** Reusable, type-checked navigation targets for the auth feature. */
export const authLinks = {
  login: linkOptions({ to: "/auth/login" }),
  signup: linkOptions({ to: "/auth/signup" }),
  forgotPassword: linkOptions({ to: "/auth/forgot-password" }),
  logout: linkOptions({ to: "/auth/logout" }),
  callback: linkOptions({ to: "/auth/callback" }),
};
