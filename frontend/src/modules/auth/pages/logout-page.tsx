import { AuthLayout } from "@/modules/auth/components/auth-layout";
import { LogoutStatus } from "@/modules/auth/components/logout-status";

export function LogoutPage() {
  return (
    <AuthLayout>
      <LogoutStatus />
    </AuthLayout>
  );
}
