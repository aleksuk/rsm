import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";

import { authKeys } from "@/modules/auth/hooks";
import { authLinks } from "@/modules/auth/routes";
import { cn } from "@/lib/utils";
import { FieldDescription, FieldGroup } from "@/components/ui/field";

/** Refreshes the session after a social redirect, then routes on (or shows an error). */
export function CallbackStatus({ className }: { className?: string }) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const started = useRef(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    // Guard against StrictMode's double-invoke running the flow twice.
    if (started.current) return;
    started.current = true;
    void queryClient
      .invalidateQueries({ queryKey: authKeys.me })
      .then(() => navigate({ to: "/" }))
      .catch(() => setIsError(true));
  }, [queryClient, navigate]);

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
