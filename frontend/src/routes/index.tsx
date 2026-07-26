import { createFileRoute, redirect } from "@tanstack/react-router";

import { ApiError } from "@/lib/api";
import { meQueryOptions } from "@/modules/auth/api/get-me";
import { authLinks } from "@/modules/auth/routes";
import { DashboardPage } from "@/modules/dashboard/pages/dashboard-page";

export const Route = createFileRoute("/")({
  beforeLoad: async ({ context }) => {
    try {
      await context.queryClient.ensureQueryData(meQueryOptions());
    } catch (error) {
      if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
        throw redirect({ to: authLinks.login.to });
      }
      throw error;
    }
  },
  component: DashboardPage,
});
