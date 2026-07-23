import { AuthLayout } from "@/modules/auth/components/auth-layout";
import { CallbackStatus, type CallbackStatusKind } from "@/modules/auth/components/callback-status";

export function CallbackPage({ status }: { status: CallbackStatusKind }) {
  return (
    <AuthLayout>
      <CallbackStatus status={status} />
    </AuthLayout>
  );
}
