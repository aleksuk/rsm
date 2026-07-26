import { createFileRoute } from "@tanstack/react-router";

import { AuthLayout } from "@/components/layouts/auth-layout";
import { CallbackStatus } from "@/features/auth/components/callback-status";
import { callbackLoader } from "@/features/auth/route-guards";

export const Route = createFileRoute("/auth/callback")({
  loader: callbackLoader,
  pendingComponent: () => (
    <AuthLayout>
      <CallbackStatus status="pending" />
    </AuthLayout>
  ),
  component: RouteComponent,
});

function RouteComponent() {
  const { status } = Route.useLoaderData();
  return (
    <AuthLayout>
      <CallbackStatus status={status} />
    </AuthLayout>
  );
}
