import type { ErrorComponentProps } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

/**
 * Root-level fallback for uncaught render/loader errors, wired as `__root`'s
 * `errorComponent`. Deliberately minimal — this is the last line of defense,
 * not a place to render feature-specific UI.
 */
export function MainErrorFallback({ error, reset }: ErrorComponentProps) {
  return (
    <div className="flex h-svh flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-lg font-semibold">Something went wrong</h1>
      <p className="text-sm text-muted-foreground">{error.message}</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
