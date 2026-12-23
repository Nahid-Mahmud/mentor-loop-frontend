"use client";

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
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import { QueryStatus } from "@/components/shared/query-status";
import { TableSkeleton } from "@/components/dashboard/table-skeleton";
import { useGetUsersQuery } from "@/redux/features/user/user.api";
import type { Role } from "@/types";

const usersPage = "/dashboard/admin/users";
const PAGE_SIZE = 10;

const roleOptions = [
  { value: "student", label: "Students" },
  { value: "instructor", label: "Instructors" },
  { value: "admin", label: "Admins" },
] as const;

type AdminUsersProps = {
  /** The logged-in admin, who cannot change their own account. */
  adminId: string;
  search: string;
  /** An empty string shows every role. */
  role: Role | "";
  page: number;
};

/** One page of the users that match the filters. */
export function AdminUsers({ adminId, search, role, page }: AdminUsersProps) {
  const query = useGetUsersQuery({
    search: search || undefined,
    role: role || undefined,
    page,
    limit: PAGE_SIZE,
  });
  const hasFilters = search !== "" || role !== "";

  // The link to another page, with the search and role kept.
  function pageHref(pageNumber: number) {
    const query = new URLSearchParams();
    if (search) query.set("search", search);
    if (role) query.set("role", role);
    if (pageNumber > 1) query.set("page", String(pageNumber));
    return query.size > 0 ? `${usersPage}?${query}` : usersPage;
  }

  return (
    <>
      <Form
        action={usersPage}
        // A new key resets the fields when the URL changes, for example after "Clear" or Back.
        key={`${role}:${search}`}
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
            defaultValue={role}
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

      {!query.currentData ? (
        <QueryStatus query={query}>
          <TableSkeleton rows={PAGE_SIZE} />
        </QueryStatus>
      ) : query.currentData.meta.total === 0 ? (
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
            {query.currentData.meta.total}{" "}
            {query.currentData.meta.total === 1 ? "user" : "users"}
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
              {query.currentData.data.map(
                ({ id, name, email, role, isBlocked, joinedAt }) => {
                  const isSelf = id === adminId;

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
                        <Badge
                          variant={isBlocked ? "destructive" : "secondary"}
                        >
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
                }
              )}
            </TableBody>
          </DataTable>
          <p id="own-account-rule" className="text-sm text-muted-foreground">
            You cannot change your own role or block yourself.
          </p>
        </div>
      )}

      {query.currentData && (
        <PageLinks
          page={query.currentData.meta.page}
          pageCount={query.currentData.meta.totalPages}
          pageHref={pageHref}
        />
      )}
    </>
  );
}
