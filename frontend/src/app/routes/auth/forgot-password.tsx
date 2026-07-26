import { createFileRoute } from "@tanstack/react-router";

import { AuthLayout } from "@/components/layouts/auth-layout";
import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";
import { ForgotPasswordIllustration } from "@/features/auth/components/illustrations/forgot-password-illustration";
import { redirectIfAuthenticated } from "@/features/auth/route-guards";

export const Route = createFileRoute("/auth/forgot-password")({
  beforeLoad: redirectIfAuthenticated,
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  return (
    <AuthLayout image={ForgotPasswordIllustration}>
      <ForgotPasswordForm />
    </AuthLayout>
  );
}
