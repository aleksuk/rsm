import { createFileRoute } from "@tanstack/react-router";

import { CallbackPage } from "@/modules/auth/pages/callback-page";

export const Route = createFileRoute("/auth/callback")({
  component: CallbackPage,
});
