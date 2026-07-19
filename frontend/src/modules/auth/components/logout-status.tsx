import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";

import { useLogout } from "@/modules/auth/hooks";
import { authLinks } from "@/modules/auth/routes";
import { cn } from "@/lib/utils";
import { FieldDescription, FieldGroup } from "@/components/ui/field";

export function LogoutStatus({ className }: { className?: string }) {
  const logoutMutation = useLogout();
  const started = useRef(false);

  useEffect(() => {
    // Guard against StrictMode's double-invoke firing the mutation twice.
    if (started.current) return;
    started.current = true;
    logoutMutation.mutate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">
            {logoutMutation.isError ? "Couldn't log you out" : "Logging out"}
          </h1>
          <p className="text-sm text-balance text-muted-foreground">
            {logoutMutation.isError
              ? "Something went wrong ending your session."
              : "Please wait while we end your session…"}
          </p>
        </div>
        {logoutMutation.isError && (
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
