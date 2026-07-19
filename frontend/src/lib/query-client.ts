import { QueryClient } from "@tanstack/react-query";

/** Shared React Query client for the app. */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Auth queries shouldn't retry a 401/403 into a loop.
      retry: false,
      staleTime: 60 * 1000,
    },
  },
});
