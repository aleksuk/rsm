import { createFileRoute } from "@tanstack/react-router";

import { AuthLayout } from "@/components/layouts/auth-layout";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";
import { ResetPasswordIllustration } from "@/features/auth/components/illustrations/reset-password-illustration";

export const Route = createFileRoute("/auth/password/reset/$key")({
  component: RouteComponent,
});

function RouteComponent() {
  const { key } = Route.useParams();
  return (
    <AuthLayout image={ResetPasswordIllustration}>
      <ResetPasswordForm resetKey={key} />
    </AuthLayout>
  );
}
