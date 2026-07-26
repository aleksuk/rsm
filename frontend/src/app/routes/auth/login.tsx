import { createFileRoute } from "@tanstack/react-router";

import { AuthLayout } from "@/components/layouts/auth-layout";
import { LoginForm } from "@/features/auth/components/login-form";
import { LoginIllustration } from "@/features/auth/components/illustrations/login-illustration";
import { redirectIfAuthenticated } from "@/features/auth/route-guards";

export const Route = createFileRoute("/auth/login")({
  beforeLoad: redirectIfAuthenticated,
  component: LoginPage,
});

function LoginPage() {
  return (
    <AuthLayout image={LoginIllustration}>
      <LoginForm />
    </AuthLayout>
  );
}
