import { useForm } from "@tanstack/react-form";
import { Link } from "@tanstack/react-router";

import { useRequestPasswordReset } from "@/modules/auth/hooks";
import { forgotPasswordSchema } from "@/modules/auth/schemas";
import { authLinks } from "@/modules/auth/routes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ForgotPasswordForm({ className }: { className?: string }) {
  const resetMutation = useRequestPasswordReset();

  const form = useForm({
    defaultValues: { email: "" },
    validators: { onSubmit: forgotPasswordSchema },
    onSubmit: async ({ value }) => {
      await resetMutation.mutateAsync(value);
    },
  });

  if (resetMutation.isSuccess) {
    return (
      <div className={cn("flex flex-col gap-6 text-center", className)}>
        <div className="flex flex-col items-center gap-1">
          <h1 className="text-2xl font-bold">Check your email</h1>
          <p className="text-sm text-balance text-muted-foreground">
            If an account exists for that address, we&apos;ve sent a link to reset your password.
          </p>
        </div>
        <Button
          render={<Link {...authLinks.login} />}
          nativeButton={false}
          variant="outline"
          size="sm"
          className="w-full"
        >
          Back to sign in
        </Button>
      </div>
    );
  }

  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        void form.handleSubmit();
      }}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Forgot your password?</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Enter your email below and we&apos;ll send you a reset link
          </p>
        </div>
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
        <Field>
          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending…" : "Send reset link"}
              </Button>
            )}
          </form.Subscribe>
          <FieldDescription className="text-center">
            Remember your password?{" "}
            <Link {...authLinks.login} className="underline underline-offset-4">
              Sign in
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
