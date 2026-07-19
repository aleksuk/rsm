import { AuthLayout } from "@/modules/auth/components/auth-layout";
import { LoginForm } from "@/modules/auth/components/login-form";
import { LoginIllustration } from "@/modules/auth/components/illustrations/login-illustration";

export function LoginPage() {
  return (
    <AuthLayout image={LoginIllustration}>
      <LoginForm />
    </AuthLayout>
  );
}
