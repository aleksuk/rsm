import { createFileRoute } from "@tanstack/react-router";

import { redirectIfAuthenticated } from "@/modules/auth/route-guards";
import { LoginPage } from "@/modules/auth/pages/login-page";

export const Route = createFileRoute("/auth/login")({
  beforeLoad: redirectIfAuthenticated,
  component: LoginPage,
});
