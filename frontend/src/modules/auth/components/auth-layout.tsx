import type { ComponentType, ReactNode, SVGProps } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Briefcase01Icon } from "@hugeicons/core-free-icons";
import { Link } from "@tanstack/react-router";

import { dashboardLinks } from "@/modules/dashboard/routes";
import { cn } from "@/lib/utils";

/**
 * Branded auth shell: logo header + centered content slot. With `image` it renders
 * a two-column split (image on lg); without one, a single centered column — the
 * lighter variant for transient/status screens (callback, logout).
 */
export function AuthLayout({
  image: Image,
  children,
}: {
  image?: ComponentType<SVGProps<SVGSVGElement>>;
  children: ReactNode;
}) {
  return (
    <div className={cn("grid min-h-svh", Image && "lg:grid-cols-2")}>
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link {...dashboardLinks.root} className="flex items-center gap-2 font-medium">
            <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <HugeiconsIcon icon={Briefcase01Icon} size={16} />
            </div>
            Acme Inc.
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">{children}</div>
        </div>
      </div>
      {Image && (
        <div className="relative hidden bg-muted lg:block">
          <Image className="absolute inset-0 h-full w-full" />
        </div>
      )}
    </div>
  );
}
