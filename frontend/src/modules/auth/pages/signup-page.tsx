import { AuthLayout } from "@/modules/auth/components/auth-layout";
import { SignupForm } from "@/modules/auth/components/signup-form";
import { SignupIllustration } from "@/modules/auth/components/illustrations/signup-illustration";

export function SignupPage() {
  return (
    <AuthLayout image={SignupIllustration}>
      <SignupForm />
    </AuthLayout>
  );
}
