import { createFileRoute } from "@tanstack/react-router";

import { redirectIfAuthenticated } from "@/modules/auth/route-guards";
import { SignupPage } from "@/modules/auth/pages/signup-page";

export const Route = createFileRoute("/auth/signup")({
  beforeLoad: redirectIfAuthenticated,
  component: SignupPage,
});
