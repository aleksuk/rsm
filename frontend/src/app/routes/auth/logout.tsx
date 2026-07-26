import { createFileRoute } from "@tanstack/react-router";

import { AuthLayout } from "@/components/layouts/auth-layout";
import { LogoutStatus } from "@/features/auth/components/logout-status";
import { logoutLoader } from "@/features/auth/route-guards";

export const Route = createFileRoute("/auth/logout")({
  loader: logoutLoader,
  pendingComponent: () => (
    <AuthLayout>
      <LogoutStatus status="pending" />
    </AuthLayout>
  ),
  component: RouteComponent,
});

function RouteComponent() {
  const { status } = Route.useLoaderData();
  return (
    <AuthLayout>
      <LogoutStatus status={status} />
    </AuthLayout>
  );
}
