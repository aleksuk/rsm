import { cn } from "@/lib/utils";

/**
 * Form-level error banner: a lightly-tinted destructive row shown at the top of
 * a form, distinct from the per-field `FieldError`. Presentational only — pass
 * the already-resolved message as children, e.g.
 * `{mutation.isError && <FormError>{getAuthErrorMessage(mutation.error)}</FormError>}`.
 */
export function FormError({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="alert"
      className={cn(
        "rounded-md border border-destructive/20 bg-destructive/10 px-3 py-2 text-sm text-destructive",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
