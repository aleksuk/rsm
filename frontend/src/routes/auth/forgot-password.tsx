import { createFileRoute } from "@tanstack/react-router";

import { redirectIfAuthenticated } from "@/modules/auth/route-guards";
import { ForgotPasswordPage } from "@/modules/auth/pages/forgot-password-page";

export const Route = createFileRoute("/auth/forgot-password")({
  beforeLoad: redirectIfAuthenticated,
  component: ForgotPasswordPage,
});
