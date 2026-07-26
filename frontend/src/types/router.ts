import type { QueryClient } from "@tanstack/react-query";

/** Context threaded through every route's `beforeLoad`/`loader` (see `app/router.tsx`). */
export interface RouterContext {
  queryClient: QueryClient;
}
