import { Link } from "@tanstack/react-router";

import { authLinks } from "@/modules/auth/routes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";

export type VerifyEmailStatusKind = "pending" | "success" | "error";

/** Reports the outcome of consuming an email-verification key (see the route loader). */
export function VerifyEmailStatus({
  status,
  className,
}: {
  status: VerifyEmailStatusKind;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">
            {status === "success"
              ? "Email verified"
              : status === "error"
                ? "Verification failed"
                : "Verifying your email"}
          </h1>
          <p className="text-sm text-balance text-muted-foreground">
            {status === "success"
              ? "Your email address has been confirmed."
              : status === "error"
                ? "This link may be invalid or already used."
                : "Please wait while we confirm your email…"}
          </p>
        </div>
        {status !== "pending" && (
          <Button
            render={<Link {...authLinks.login} />}
            nativeButton={false}
            variant="outline"
            size="sm"
            className="w-full"
          >
            Continue to sign in
          </Button>
        )}
      </FieldGroup>
    </div>
  );
}
