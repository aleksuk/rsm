import { AuthLayout } from "@/modules/auth/components/auth-layout";
import { ForgotPasswordForm } from "@/modules/auth/components/forgot-password-form";
import { ForgotPasswordIllustration } from "@/modules/auth/components/illustrations/forgot-password-illustration";

export function ForgotPasswordPage() {
  return (
    <AuthLayout image={ForgotPasswordIllustration}>
      <ForgotPasswordForm />
    </AuthLayout>
  );
}
