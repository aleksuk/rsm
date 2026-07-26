import { useForm } from "@tanstack/react-form";
import { Link } from "@tanstack/react-router";

import { resetPasswordSchema, useResetPassword } from "@/modules/auth/api/reset-password";
import { getFormError, getServerErrorMap } from "@/modules/auth/utils";
import { authLinks } from "@/modules/auth/routes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/form-error";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ResetPasswordForm({
  resetKey,
  className,
}: {
  resetKey: string;
  className?: string;
}) {
  const resetMutation = useResetPassword();

  const form = useForm({
    defaultValues: { password: "" },
    validators: { onSubmit: resetPasswordSchema },
    onSubmit: async ({ value, formApi }) => {
      try {
        await resetMutation.mutateAsync({ key: resetKey, password: value.password });
      } catch (error) {
        formApi.setErrorMap({ onSubmit: getServerErrorMap(error) });
      }
    },
  });

  const formError = getFormError(resetMutation.error, ["password"]);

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
          <h1 className="text-2xl font-bold">Set a new password</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Choose a new password for your account
          </p>
        </div>
        {formError && <FormError>{formError}</FormError>}
        <form.Field name="password">
          {(field) => {
            const showError = field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={showError}>
                <FieldLabel htmlFor={field.name}>New password</FieldLabel>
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
        <Field>
          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Saving…" : "Reset password"}
              </Button>
            )}
          </form.Subscribe>
          <Button
            render={<Link {...authLinks.login} />}
            nativeButton={false}
            variant="outline"
            size="sm"
            className="w-full"
          >
            Back to sign in
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
