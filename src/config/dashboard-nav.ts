import {
  BookOpenIcon,
  CircleUserIcon,
  LayoutDashboardIcon,
  ReceiptTextIcon,
  StarIcon,
  TagsIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react";

import type { Role } from "@/types";

type DashboardLink = { href: string; label: string; icon: LucideIcon };

/** Every role shares this page. */
const profileLink: DashboardLink = {
  href: "/dashboard/profile",
  label: "Profile",
  icon: CircleUserIcon,
};

/** The sidebar menu for each role. Add a link here when its page exists. */
export const dashboardNav: Record<Role, DashboardLink[]> = {
  student: [
    { href: "/dashboard/student", label: "Overview", icon: LayoutDashboardIcon },
    {
      href: "/dashboard/student/courses",
      label: "My courses",
      icon: BookOpenIcon,
    },
    {
      href: "/dashboard/student/transactions",
      label: "Transactions",
      icon: ReceiptTextIcon,
    },
    profileLink,
  ],
  instructor: [
    {
      href: "/dashboard/instructor",
      label: "Overview",
      icon: LayoutDashboardIcon,
    },
    {
      href: "/dashboard/instructor/courses",
      label: "Courses",
      icon: BookOpenIcon,
    },
    {
      href: "/dashboard/instructor/students",
      label: "Students",
      icon: UsersIcon,
    },
    {
      href: "/dashboard/instructor/reviews",
      label: "My reviews",
      icon: StarIcon,
    },
    profileLink,
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboardIcon },
    { href: "/dashboard/admin/users", label: "Users", icon: UsersIcon },
    {
      href: "/dashboard/admin/categories",
      label: "Categories",
      icon: TagsIcon,
    },
    {
      href: "/dashboard/admin/payments",
      label: "Payments",
      icon: ReceiptTextIcon,
    },
    profileLink,
  ],
};
