import { AuthLayout } from "@/modules/auth/components/auth-layout";
import { CallbackStatus } from "@/modules/auth/components/callback-status";

export function CallbackPage() {
  return (
    <AuthLayout>
      <CallbackStatus />
    </AuthLayout>
  );
}
