import { z } from "zod/mini";

/** Login form schema — single source of truth for shape + client validation. */
export const loginSchema = z.object({
  email: z.string().check(z.email("Enter a valid email")),
  password: z.string().check(z.minLength(1, "Password is required")),
});

export type LoginInput = z.infer<typeof loginSchema>;

/** Signup API schema — the exact payload sent to the backend. */
export const signupSchema = z.object({
  email: z.string().check(z.email("Enter a valid email")),
  password: z.string().check(z.minLength(8, "Must be at least 8 characters")),
});

export type SignupInput = z.infer<typeof signupSchema>;

/**
 * Signup form schema: the API fields plus the UI-only `confirmPassword` and the
 * cross-field equality rule. `confirmPassword` is deliberately kept out of
 * `signupSchema`/`SignupInput` so it never reaches the backend; the field rules
 * are reused from `signupSchema.shape` so there's a single source of truth.
 */
export const signupFormSchema = z
  .object({
    ...signupSchema.shape,
    confirmPassword: z.string(),
  })
  .check((ctx) => {
    if (ctx.value.password !== ctx.value.confirmPassword) {
      ctx.issues.push({
        code: "custom",
        message: "Passwords do not match",
        path: ["confirmPassword"],
        input: ctx.value.confirmPassword,
      });
    }
  });

export type SignupFormValues = z.infer<typeof signupFormSchema>;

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
