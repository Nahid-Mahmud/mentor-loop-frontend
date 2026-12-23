import type { Metadata } from "next";

import { requireRole } from "@/lib/auth/session";
import { toPageNumber } from "@/lib/page-number";
import type { Role } from "@/types";

import { AdminUsers } from "./admin-users";

export const metadata: Metadata = { title: "Users" };

const roles: Role[] = ["student", "instructor", "admin"];

export default async function AdminUsersPage({
  searchParams,
}: PageProps<"/dashboard/admin/users">) {
  const [params, admin] = await Promise.all([
    searchParams,
    requireRole("admin"),
  ]);

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        Users
      </h1>
      <AdminUsers
        adminId={admin.id}
        // ?search=a&search=b gives a list. Only one text is a valid search.
        search={typeof params.search === "string" ? params.search.trim() : ""}
        // An unknown role in the URL is ignored, so it shows every role.
        role={roles.find((role) => role === params.role) ?? ""}
        page={toPageNumber(params.page)}
      />
    </>
  );
}
