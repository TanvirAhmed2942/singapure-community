"use client";

import { usePathname } from "next/navigation";

const pathToTitle: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/overview": "Overview",
  "/dashboard/driver-management": "Users",
  "/dashboard/passenger-management": "Passengers",
  "/dashboard/ride-management": "Ride Management",
  "/dashboard/payment-management": "Payment & Earning Management",
  "/dashboard/analytics": "Analytics & Reports",
  "/dashboard/legal": "Legal Documents",
  "/dashboard/notifications": "Notifications",
  "/dashboard/push-notifications": "Push Notifications",
  "/dashboard/settings": "Settings",
  "/dashboard/profile": "Profile",
};

function getTitle(pathname: string): string {
  if (pathToTitle[pathname]) return pathToTitle[pathname];
  // Dynamic segments e.g. /dashboard/legal/privacy -> Legal Documents or slug
  if (pathname.startsWith("/dashboard/legal/")) return "Legal Documents";
  return pathname.split("/").filter(Boolean).pop()?.replace(/-/g, " ") ?? "Overview";
}

export function DashboardPageTitle() {
  const pathname = usePathname();
  const title = getTitle(pathname);
  return (
    <h1 className="text-lg font-semibold text-zinc-900">
      {title}
    </h1>
  );
}
