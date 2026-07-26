import { createFileRoute } from "@tanstack/react-router";

import { AuthLayout } from "@/components/layouts/auth-layout";
import { VerifyEmailStatus } from "@/features/auth/components/verify-email-status";
import { VerifyEmailIllustration } from "@/features/auth/components/illustrations/verify-email-illustration";
import { verifyEmailLoader } from "@/features/auth/route-guards";

export const Route = createFileRoute("/auth/verify-email/$key")({
  loader: verifyEmailLoader,
  pendingComponent: () => (
    <AuthLayout image={VerifyEmailIllustration}>
      <VerifyEmailStatus status="pending" />
    </AuthLayout>
  ),
  component: RouteComponent,
});

function RouteComponent() {
  const { status } = Route.useLoaderData();
  return (
    <AuthLayout image={VerifyEmailIllustration}>
      <VerifyEmailStatus status={status} />
    </AuthLayout>
  );
}
