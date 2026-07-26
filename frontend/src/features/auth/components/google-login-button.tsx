import { startProviderLogin } from "@/features/auth/api/start-provider-login";
import { authLinks } from "@/config/links";
import { GoogleButton } from "@/features/auth/components/google-button";

/** Container: wires the Google social-login flow to the presentational button. */
export function GoogleLoginButton({ label }: { label: string }) {
  return (
    <GoogleButton
      label={label}
      onClick={() => void startProviderLogin("google", authLinks.callback.to)}
    />
  );
}
