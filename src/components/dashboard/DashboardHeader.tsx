"use client";

import Link from "next/link";
import { Bell, LogOut, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const notificationCount = 1;

const buttonPeach =
  "size-9 rounded-lg bg-orange-50 text-zinc-900 hover:bg-orange-100 [&_svg]:size-5 [&_svg]:shrink-0";

export function DashboardHeader() {
  const router = useRouter();

  return (
    <div className="flex items-center gap-3">
      <Button
        variant="ghost"
        size="icon"
        className={cn("relative", buttonPeach)}
        aria-label="Notifications"
        onClick={() => router.push("/dashboard/notifications")}
      >
        <Bell className="size-5" />
        {notificationCount > 0 && (
          <span
            className="absolute -right-0.5 -top-0.5 flex size-2.5 items-center justify-center rounded-full bg-red-500"
            aria-hidden
          />
        )}
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="flex items-center gap-3 rounded-lg px-1 py-1.5 text-left outline-none ring-sidebar-ring transition-colors hover:bg-orange-50/50 focus-visible:ring-2"
          >
            <div className="flex min-w-0 flex-col items-start">
              <span className="truncate text-sm font-medium text-zinc-900">
                Rasel Parvez
              </span>
              <span className="truncate text-xs text-zinc-500">Admin</span>
            </div>
            <Avatar className="size-9 shrink-0 border-0">
              <AvatarImage
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&crop=face"
                alt="Rasel Parvez"
              />
              <AvatarFallback className="bg-zinc-200 text-zinc-600">
                RP
              </AvatarFallback>
            </Avatar>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/dashboard/profile" className="flex items-center gap-2">
              <User className="size-4" />
              Profile
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/dashboard/settings" className="flex items-center gap-2">
              <Settings className="size-4" />
              Settings
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link
              href="/auth/login"
              className="flex items-center gap-2 text-destructive focus:text-destructive"
            >
              <LogOut className="size-4" />
              Log out
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
