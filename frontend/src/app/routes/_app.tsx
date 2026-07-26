import { Outlet, createFileRoute } from "@tanstack/react-router";

import { DashboardLayout } from "@/components/layouts/dashboard-layout";
import { AppSidebar } from "@/features/dashboard/components/app-sidebar";
import { requireAuth } from "@/features/auth/route-guards";

/** Pathless layout: gates every dashboard screen behind `requireAuth` and wraps it in the sidebar shell. */
export const Route = createFileRoute("/_app")({
  beforeLoad: requireAuth,
  component: AppLayout,
});

function AppLayout() {
  return (
    <DashboardLayout sidebar={<AppSidebar />}>
      <Outlet />
    </DashboardLayout>
  );
}
