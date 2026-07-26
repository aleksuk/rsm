import { createFileRoute } from "@tanstack/react-router";

import { logoutLoader } from "@/modules/auth/route-guards";
import { LogoutPage } from "@/modules/auth/pages/logout-page";

export const Route = createFileRoute("/auth/logout")({
  loader: logoutLoader,
  pendingComponent: () => <LogoutPage status="pending" />,
  component: RouteComponent,
});

function RouteComponent() {
  const { status } = Route.useLoaderData();
  return <LogoutPage status={status} />;
}
