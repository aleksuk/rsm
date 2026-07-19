import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";

import { useVerifyEmail } from "@/modules/auth/hooks";
import { authLinks } from "@/modules/auth/routes";
import { cn } from "@/lib/utils";
import { FieldDescription, FieldGroup } from "@/components/ui/field";

/** Consumes an email-verification key on mount, then reports the outcome. */
export function VerifyEmailStatus({
  verifyKey,
  className,
}: {
  verifyKey: string;
  className?: string;
}) {
  const verify = useVerifyEmail();
  const started = useRef(false);

  console.log("[VerifyEmailStatus] render", verify.status);

  useEffect(() => {
    // Guard against StrictMode's double-invoke consuming the key twice.
    if (started.current) {
      return;
    }
    started.current = true;
    verify.mutate(verifyKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [verifyKey]);

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">
            {verify.isSuccess
              ? "Email verified"
              : verify.isError
                ? "Verification failed"
                : "Verifying your email"}
          </h1>
          <p className="text-sm text-balance text-muted-foreground">
            {verify.isSuccess
              ? "Your email address has been confirmed."
              : verify.isError
                ? "This link may be invalid or already used."
                : "Please wait while we confirm your email…"}
          </p>
        </div>
        {!verify.isPending && (
          <FieldDescription className="text-center">
            <Link {...authLinks.login} className="underline underline-offset-4">
              Continue to sign in
            </Link>
          </FieldDescription>
        )}
      </FieldGroup>
    </div>
  );
}
