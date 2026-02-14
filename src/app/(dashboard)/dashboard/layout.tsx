import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/dashboard/AppSidebar"
import { DashboardHeader } from "@/components/dashboard/DashboardHeader"
import { DashboardPageTitle } from "@/components/dashboard/DashboardPageTitle"

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider>
            <AppSidebar />
            <main className="flex w-full flex-col">
                <header className="flex h-14 shrink-0 items-center gap-3 border-b border-sidebar-border bg-white px-4">
                    <SidebarTrigger className="size-9 rounded-lg bg-orange-50 p-0 text-orange-600 hover:bg-orange-100 hover:text-orange-700 [&_svg]:size-5" />
                    <DashboardPageTitle />
                    <div className="flex-1" />
                    <DashboardHeader />
                </header>
                <div className="flex-1 bg-white p-4">{children}</div>
            </main>
        </SidebarProvider>
    )
}
