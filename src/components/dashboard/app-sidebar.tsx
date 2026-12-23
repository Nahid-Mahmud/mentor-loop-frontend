"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { UserMenu } from "@/components/layout/user-menu";
import {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { dashboardNav } from "@/config/dashboard-nav";
import { siteConfig } from "@/config/site";
import type { User } from "@/types";

/** The content of the dashboard sidebar. The layout renders the Sidebar around it. */
export function AppSidebar({ user }: { user: User }) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <>
      <SidebarHeader className="h-16 flex-row items-center justify-between border-b px-4">
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-lg text-lg font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {siteConfig.name}
        </Link>
        {/* Closes the drawer on mobile. */}
        <SidebarTrigger className="size-10 md:hidden pointer-coarse:size-11" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <nav aria-label="Dashboard">
              <SidebarMenu className="gap-1">
                {dashboardNav[user.role].map(({ href, label, icon: Icon }) => {
                  // Every link starts with the Overview path, so Overview needs an exact match.
                  const isActive =
                    pathname === href ||
                    (href !== `/dashboard/${user.role}` &&
                      pathname.startsWith(`${href}/`));

                  return (
                    <SidebarMenuItem key={href}>
                      <SidebarMenuButton
                        isActive={isActive}
                        className="h-10 rounded-lg px-3 font-medium focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:h-11"
                        render={
                          <Link
                            href={href}
                            aria-current={isActive ? "page" : undefined}
                            onClick={() => setOpenMobile(false)}
                          />
                        }
                      >
                        <Icon />
                        <span>{label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </nav>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t">
        <UserMenu user={user} showName />
      </SidebarFooter>
    </>
  );
}
