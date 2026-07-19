import { AuthLayout } from "@/modules/auth/components/auth-layout";
import { VerifyEmailStatus } from "@/modules/auth/components/verify-email-status";
import { VerifyEmailIllustration } from "@/modules/auth/components/illustrations/verify-email-illustration";

export function VerifyEmailPage({ verifyKey }: { verifyKey: string }) {
  return (
    <AuthLayout image={VerifyEmailIllustration}>
      <VerifyEmailStatus verifyKey={verifyKey} />
    </AuthLayout>
  );
}
