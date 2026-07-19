import { createFileRoute } from "@tanstack/react-router";

import { LogoutPage } from "@/modules/auth/pages/logout-page";

export const Route = createFileRoute("/auth/logout")({
  component: LogoutPage,
});
