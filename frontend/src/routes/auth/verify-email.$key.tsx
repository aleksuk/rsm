import { createFileRoute } from "@tanstack/react-router";

import { verifyEmailLoader } from "@/modules/auth/route-guards";
import { VerifyEmailPage } from "@/modules/auth/pages/verify-email-page";

export const Route = createFileRoute("/auth/verify-email/$key")({
  loader: verifyEmailLoader,
  pendingComponent: () => <VerifyEmailPage status="pending" />,
  component: RouteComponent,
});

function RouteComponent() {
  const { status } = Route.useLoaderData();
  return <VerifyEmailPage status={status} />;
}
