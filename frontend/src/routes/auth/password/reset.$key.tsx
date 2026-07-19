import { createFileRoute } from "@tanstack/react-router";

import { ResetPasswordPage } from "@/modules/auth/pages/reset-password-page";

export const Route = createFileRoute("/auth/password/reset/$key")({
  component: RouteComponent,
});

function RouteComponent() {
  const { key } = Route.useParams();
  return <ResetPasswordPage resetKey={key} />;
}
