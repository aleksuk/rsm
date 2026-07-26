import { useForm } from "@tanstack/react-form";
import { Link } from "@tanstack/react-router";

import { signupFormSchema, useSignup } from "@/modules/auth/api/signup";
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

export function SignupForm({ className }: { className?: string }) {
  const signupMutation = useSignup();

  const form = useForm({
    defaultValues: { email: "", password: "", confirmPassword: "" },
    validators: {
      onSubmit: signupFormSchema,
    },
    onSubmit: async ({ value, formApi }) => {
      try {
        await signupMutation.mutateAsync({
          email: value.email,
          password: value.password,
        });
      } catch (error) {
        formApi.setErrorMap({ onSubmit: getServerErrorMap(error) });
      }
    },
  });

  const formError = getFormError(signupMutation.error, ["email", "password", "confirmPassword"]);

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
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Fill in the form below to create your account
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
                <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="password"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  aria-invalid={showError}
                />
                <FieldDescription>Must be at least 8 characters long.</FieldDescription>
                <FieldError errors={showError ? field.state.meta.errors : undefined} />
              </Field>
            );
          }}
        </form.Field>
        <form.Field name="confirmPassword">
          {(field) => {
            const showError = field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={showError}>
                <FieldLabel htmlFor={field.name}>Confirm Password</FieldLabel>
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
                {isSubmitting ? "Creating account…" : "Create Account"}
              </Button>
            )}
          </form.Subscribe>
        </Field>
        <FieldSeparator>Or continue with</FieldSeparator>
        <Field>
          <GoogleLoginButton label="Sign up with Google" />
          <FieldDescription className="px-6 text-center">
            Already have an account? <Link {...authLinks.login}>Sign in</Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
