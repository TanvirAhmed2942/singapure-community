"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  FileText,
  Tag,
  Settings,
  LogOut,
  Bell,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Overview", href: "/dashboard/overview", icon: LayoutDashboard },
  { title: "Users", href: "/dashboard/user-management", icon: Users },
  { title: "Content", href: "/dashboard/content-management", icon: FileText },
  { title: "Categories", href: "/dashboard/category-management", icon: Tag },
  { title: "Push Notifications", href: "/dashboard/push-notifications", icon: Bell },
  { title: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="min-w-[220px] border-r border-sidebar-border bg-white">
      <SidebarHeader className="flex justify-center px-4 pt-8 pb-6">
        <div className="flex items-center gap-1.5">
          <span
            className="text-2xl font-medium tracking-tight"
            style={{
              fontFamily: "ui-sans-serif, 'Segoe Script', 'Brush Script MT', cursive",
              color: "oklch(0.65 0.2 35)",
            }}
          >
            Seto
          </span>
          <span
            className="inline-flex size-4 shrink-0 rounded-sm opacity-90"
            style={{
              background: "linear-gradient(135deg, oklch(0.7 0.15 35), oklch(0.55 0.2 25))",
            }}
            aria-hidden
          />
        </div>
      </SidebarHeader>

      <SidebarContent className="flex flex-1 flex-col px-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="flex flex-col gap-0.5">
              {navItems.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href === "/dashboard/overview" &&
                    (pathname === "/dashboard" || pathname === "/dashboard/overview"));
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={cn(
                        "mx-0 rounded-lg px-3 py-2.5 text-sm transition-none",
                        isActive
                          ? "bg-linear-to-r from-[#EE757C] to-[#F3A886] text-white shadow-none data-[active=true]:text-white! [&_svg]:text-white!"
                          : "bg-transparent text-zinc-900 hover:bg-zinc-100 [&_svg]:text-zinc-600"
                      )}
                    >
                      <Link href={item.href}>
                        <item.icon className="size-4 shrink-0" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="mt-auto border-t border-sidebar-border p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="mx-0 w-full rounded-lg border-2 border-red-500 bg-white px-3 py-2.5 text-red-500 hover:bg-red-50 hover:text-red-600 [&_svg]:text-red-500"
            >
              <Link href="/auth/login">
                <LogOut className="size-4 shrink-0" />
                <span>Logout</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
