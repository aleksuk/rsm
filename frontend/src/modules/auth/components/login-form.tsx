import { useForm } from "@tanstack/react-form";
import { Link } from "@tanstack/react-router";

import { loginSchema, useLogin } from "@/modules/auth/api/login";
import { getFormError, getServerErrorMap } from "@/modules/auth/utils";
import { authLinks } from "@/modules/auth/routes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { GoogleLoginButton } from "@/modules/auth/components/google-login-button";
import { FormError } from "@/components/ui/form-error";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function LoginForm({ className }: { className?: string }) {
  const loginMutation = useLogin();

  const form = useForm({
    defaultValues: { email: "", password: "" },
    validators: {
      onSubmit: loginSchema,
    },
    onSubmit: async ({ value, formApi }) => {
      try {
        await loginMutation.mutateAsync(value);
      } catch (error) {
        formApi.setErrorMap({ onSubmit: getServerErrorMap(error) });
      }
    },
  });

  const formError = getFormError(loginMutation.error, ["email", "password"]);

  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        // Clear stale server errors so they don't block re-submission.
        form.setErrorMap({ onSubmit: { fields: {} } });
        void form.handleSubmit();
      }}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Enter your email below to login to your account
          </p>
        </div>
        {formError && <FormError>{formError}</FormError>}
        <form.Field name="email">
          {(field) => {
            const showError = field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={showError}>
                <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="email"
                  placeholder="m@example.com"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  aria-invalid={showError}
                />
                <FieldError errors={showError ? field.state.meta.errors : undefined} />
              </Field>
            );
          }}
        </form.Field>
        <form.Field name="password">
          {(field) => {
            const showError = field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={showError}>
                <div className="flex items-center">
                  <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                  <Link
                    {...authLinks.forgotPassword}
                    className="ml-auto text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
                <Input
                  id={field.name}
                  name={field.name}
                  type="password"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  aria-invalid={showError}
                />
                <FieldError errors={showError ? field.state.meta.errors : undefined} />
              </Field>
            );
          }}
        </form.Field>
        <Field>
          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Logging in…" : "Login"}
              </Button>
            )}
          </form.Subscribe>
        </Field>
        <FieldSeparator>Or continue with</FieldSeparator>
        <Field>
          <GoogleLoginButton label="Login with Google" />
          <FieldDescription className="text-center">
            Don&apos;t have an account?{" "}
            <Link {...authLinks.signup} className="underline underline-offset-4">
              Sign up
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
