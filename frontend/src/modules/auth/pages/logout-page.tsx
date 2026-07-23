import { AuthLayout } from "@/modules/auth/components/auth-layout";
import { LogoutStatus, type LogoutStatusKind } from "@/modules/auth/components/logout-status";

export function LogoutPage({ status }: { status: LogoutStatusKind }) {
  return (
    <AuthLayout>
      <LogoutStatus status={status} />
    </AuthLayout>
  );
}
