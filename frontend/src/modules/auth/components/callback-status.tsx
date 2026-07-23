import { Link } from "@tanstack/react-router";

import { authLinks } from "@/modules/auth/routes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";

export type CallbackStatusKind = "pending" | "error";

/** Reports the outcome of an OAuth redirect (see the route loader; success redirects away). */
export function CallbackStatus({
  status,
  className,
}: {
  status: CallbackStatusKind;
  className?: string;
}) {
  const isError = status === "error";

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">
            {isError ? "Couldn't sign you in" : "Signing you in"}
          </h1>
          <p className="text-sm text-balance text-muted-foreground">
            {isError
              ? "Something went wrong completing your sign-in."
              : "Please wait while we finish signing you in…"}
          </p>
        </div>
        {isError && (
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
