import { z } from "zod/mini";

/** Current user, sourced from allauth's `data.user` in the session/auth responses. */
export type User = {
  id: number;
  email: string;
};

/** Login form schema — single source of truth for shape + client validation. */
export const loginSchema = z.object({
  email: z.string().check(z.email("Enter a valid email")),
  password: z.string().check(z.minLength(1, "Password is required")),
});

export type LoginInput = z.infer<typeof loginSchema>;

/** Signup schema. Confirm-password equality is validated at the form field level. */
export const signupSchema = z.object({
  email: z.string().check(z.email("Enter a valid email")),
  password: z.string().check(z.minLength(8, "Must be at least 8 characters")),
});

export type SignupInput = z.infer<typeof signupSchema>;

/** Forgot-password (request a reset link) schema. */
export const forgotPasswordSchema = z.object({
  email: z.string().check(z.email("Enter a valid email")),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

/** Reset-password (set a new password from an emailed key) schema. */
export const resetPasswordSchema = z.object({
  password: z.string().check(z.minLength(8, "Must be at least 8 characters")),
});

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
