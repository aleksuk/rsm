import { createFileRoute } from "@tanstack/react-router";

import { VerifyEmailPage } from "@/modules/auth/pages/verify-email-page";

export const Route = createFileRoute("/auth/verify-email/$key")({
  component: RouteComponent,
});

function RouteComponent() {
  const { key } = Route.useParams();
  return <VerifyEmailPage verifyKey={key} />;
}
