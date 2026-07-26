import { createFileRoute } from "@tanstack/react-router";

import { AuthLayout } from "@/components/layouts/auth-layout";
import { SignupForm } from "@/features/auth/components/signup-form";
import { SignupIllustration } from "@/features/auth/components/illustrations/signup-illustration";
import { redirectIfAuthenticated } from "@/features/auth/route-guards";

export const Route = createFileRoute("/auth/signup")({
  beforeLoad: redirectIfAuthenticated,
  component: SignupPage,
});

function SignupPage() {
  return (
    <AuthLayout image={SignupIllustration}>
      <SignupForm />
    </AuthLayout>
  );
}
