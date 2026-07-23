import { createFileRoute } from "@tanstack/react-router";

import { callbackLoader } from "@/modules/auth/hooks";
import { CallbackPage } from "@/modules/auth/pages/callback-page";

export const Route = createFileRoute("/auth/callback")({
  loader: callbackLoader,
  pendingComponent: () => <CallbackPage status="pending" />,
  component: RouteComponent,
});

function RouteComponent() {
  const { status } = Route.useLoaderData();
  return <CallbackPage status={status} />;
}
