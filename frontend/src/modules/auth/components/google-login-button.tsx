import { useGoogleLogin } from "@/modules/auth/hooks";
import { GoogleButton } from "@/modules/auth/components/google-button";

/** Container: wires the Google social-login flow to the presentational button. */
export function GoogleLoginButton({ label }: { label: string }) {
  const googleLogin = useGoogleLogin();
  return <GoogleButton label={label} onClick={googleLogin} />;
}
