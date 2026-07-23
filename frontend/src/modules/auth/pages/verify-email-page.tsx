import { AuthLayout } from "@/modules/auth/components/auth-layout";
import {
  VerifyEmailStatus,
  type VerifyEmailStatusKind,
} from "@/modules/auth/components/verify-email-status";
import { VerifyEmailIllustration } from "@/modules/auth/components/illustrations/verify-email-illustration";

export function VerifyEmailPage({ status }: { status: VerifyEmailStatusKind }) {
  return (
    <AuthLayout image={VerifyEmailIllustration}>
      <VerifyEmailStatus status={status} />
    </AuthLayout>
  );
}
