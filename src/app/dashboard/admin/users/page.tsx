import type { Metadata } from "next";
import Form from "next/form";

import { BlockUserButton } from "@/components/dashboard/block-user-button";
import { ChangeRoleButton } from "@/components/dashboard/change-role-button";
import { DataTable } from "@/components/dashboard/data-table";
import { LinkButton } from "@/components/shared/link-button";
import { PageLinks } from "@/components/shared/page-links";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { requireRole } from "@/lib/auth/session";
import { formatDate } from "@/lib/format";
import { users } from "@/lib/mock/users";

export const metadata: Metadata = { title: "Users" };

const usersPage = "/dashboard/admin/users";
const PAGE_SIZE = 10;

const roleOptions = [
  { value: "student", label: "Students" },
  { value: "instructor", label: "Instructors" },
  { value: "admin", label: "Admins" },
] as const;

export default async function AdminUsersPage({
  searchParams,
}: PageProps<"/dashboard/admin/users">) {
  const [params, admin] = await Promise.all([
    searchParams,
    requireRole("admin"),
  ]);

  // ?search=a&search=b gives a list. Only one text is a valid search.
  const search = typeof params.search === "string" ? params.search.trim() : "";
  // An unknown role in the URL is ignored, so it shows every role.
  const roleFilter =
    roleOptions.find(({ value }) => value === params.role)?.value ?? "";
  const hasFilters = search !== "" || roleFilter !== "";
  const rows = users
    .filter(
      ({ name, email, role }) =>
        `${name} ${email}`.toLowerCase().includes(search.toLowerCase()) &&
        (!roleFilter || role === roleFilter)
    )
    .toSorted((a, b) => b.joinedAt.localeCompare(a.joinedAt));

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  // Keep the page number between 1 and the last page.
  const page = Math.min(
    Math.max(1, Math.trunc(Number(params.page)) || 1),
    pageCount
  );
  const visibleRows = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // The link to another page, with the search and role kept.
  function pageHref(pageNumber: number) {
    const query = new URLSearchParams();
    if (search) query.set("search", search);
    if (roleFilter) query.set("role", roleFilter);
    if (pageNumber > 1) query.set("page", String(pageNumber));
    return query.size > 0 ? `${usersPage}?${query}` : usersPage;
  }

  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] md:text-3xl">
        Users
      </h1>

      <Form
        action={usersPage}
        // A new key resets the fields when the URL changes, for example after "Clear" or Back.
        key={`${roleFilter}:${search}`}
        className="flex flex-wrap items-end gap-4"
      >
        <Field className="w-full sm:w-80">
          <FieldLabel htmlFor="users-search">Name or email</FieldLabel>
          <Input
            id="users-search"
            type="search"
            name="search"
            defaultValue={search}
            className="h-10 pointer-coarse:h-11"
          />
        </Field>
        <Field className="w-full sm:w-44">
          <FieldLabel htmlFor="users-role">Role</FieldLabel>
          <NativeSelect
            id="users-role"
            name="role"
            defaultValue={roleFilter}
            className="w-full [&_select]:h-10 pointer-coarse:[&_select]:h-11"
          >
            <NativeSelectOption value="">All roles</NativeSelectOption>
            {roleOptions.map(({ value, label }) => (
              <NativeSelectOption key={value} value={value}>
                {label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
        <div className="flex gap-2">
          <Button
            type="submit"
            className="h-10 px-4 hover:bg-primary-deep pointer-coarse:h-11"
          >
            Apply
          </Button>
          {hasFilters && (
            <LinkButton href={usersPage} variant="ghost">
              Clear
            </LinkButton>
          )}
        </div>
      </Form>

      {rows.length === 0 ? (
        <Empty className="border py-16">
          <EmptyHeader>
            <EmptyTitle>
              <h2 className="text-lg font-semibold">
                No users match your filters
              </h2>
            </EmptyTitle>
            <EmptyDescription>
              Check the spelling, or choose another role.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <LinkButton href={usersPage} variant="outline">
              Show all users
            </LinkButton>
          </EmptyContent>
        </Empty>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground tabular-nums">
            {rows.length} {rows.length === 1 ? "user" : "users"}
          </p>
          <DataTable>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visibleRows.map(({ id, name, email, role, isBlocked, joinedAt }) => {
                const isSelf = id === admin.id;

                return (
                  <TableRow key={id}>
                    <TableCell className="font-medium">
                      {name}
                      {isSelf && " (you)"}
                    </TableCell>
                    <TableCell>{email}</TableCell>
                    <TableCell className="capitalize">{role}</TableCell>
                    <TableCell className="tabular-nums">
                      {formatDate(joinedAt)}
                    </TableCell>
                    <TableCell>
                      <Badge variant={isBlocked ? "destructive" : "secondary"}>
                        {isBlocked ? "Blocked" : "Active"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <ChangeRoleButton
                          user={{ id, name, role }}
                          disabled={isSelf}
                          reasonId="own-account-rule"
                        />
                        <BlockUserButton
                          user={{ id, name, isBlocked }}
                          disabled={isSelf}
                          reasonId="own-account-rule"
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </DataTable>
          <p id="own-account-rule" className="text-sm text-muted-foreground">
            You cannot change your own role or block yourself.
          </p>
        </div>
      )}

      <PageLinks page={page} pageCount={pageCount} pageHref={pageHref} />
    </>
  );
}
