import { Outlet, createRootRouteWithContext } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

import { MainErrorFallback } from "@/components/errors/main";
import type { RouterContext } from "@/types/router";

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
  errorComponent: MainErrorFallback,
});

function RootLayout() {
  return (
    <>
      <Outlet />
      {import.meta.env.DEV && <TanStackRouterDevtools />}
    </>
  );
}
