import { Suspense } from "react";

import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { SkipLink } from "@/components/layout/skip-link";
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/toast";
import { requireUser } from "@/lib/auth/session";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <>
      <SkipLink href="#dashboard-content" />
      <SidebarProvider>
        {/* Only the content waits for the user. Sidebar has separate mobile and desktop HTML, so it
            must stay outside Suspense, or phones get a hydration error. */}
        <Sidebar>
          <Suspense>
            <UserSidebar />
          </Suspense>
        </Sidebar>
        {/* min-w-0 lets a wide table scroll in its own box instead of stretching the page. */}
        <SidebarInset className="min-w-0">
          <header className="sticky top-0 z-10 flex h-16 items-center border-b bg-background px-4 md:px-6">
            <SidebarTrigger className="size-10 pointer-coarse:size-11" />
          </header>
          <div
            id="dashboard-content"
            tabIndex={-1}
            className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-4 py-8 outline-none md:px-6 lg:px-8"
          >
            {children}
          </div>
        </SidebarInset>
      </SidebarProvider>
      <Toaster />
    </>
  );
}

async function UserSidebar() {
  return <AppSidebar user={await requireUser()} />;
}
