import { AuthLayout } from "@/modules/auth/components/auth-layout";
import { ResetPasswordForm } from "@/modules/auth/components/reset-password-form";
import { ResetPasswordIllustration } from "@/modules/auth/components/illustrations/reset-password-illustration";

export function ResetPasswordPage({ resetKey }: { resetKey: string }) {
  return (
    <AuthLayout image={ResetPasswordIllustration}>
      <ResetPasswordForm resetKey={resetKey} />
    </AuthLayout>
  );
}
