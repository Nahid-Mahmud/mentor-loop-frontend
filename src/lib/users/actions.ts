"use server";

import { revalidatePath } from "next/cache";

import { getSession } from "@/lib/auth/session";
import { users } from "@/lib/mock/users";
import type { Role } from "@/types";

const roles: Role[] = ["student", "instructor", "admin"];

/** Finds a user that the logged-in admin may change, or returns an error message. */
async function findOtherUser(id: string) {
  // Anyone can send a request to the actions below, so this repeats the checks the page makes.
  const admin = await getSession();
  if (admin?.role !== "admin") {
    return { error: "Log in as an admin to change a user." };
  }
  // Without this rule, the last admin could lock everyone out.
  if (id === admin.id) {
    return { error: "You cannot change your own role or block yourself." };
  }
  const user = users.find((user) => user.id === id);
  if (!user) return { error: "This user no longer exists." };
  return { user };
}

/** Changes a user's role. Returns an error message if it cannot. */
export async function changeRole(id: string, role: Role) {
  const result = await findOtherUser(id);
  if ("error" in result) return { error: result.error };
  if (!roles.includes(role)) return { error: "Choose a role from the list." };

  result.user.role = role;
  revalidatePath("/dashboard", "layout");
}

/** Blocks or unblocks a user. A blocked user is logged out. Returns an error message if it cannot. */
export async function setBlocked(id: string, isBlocked: boolean) {
  const result = await findOtherUser(id);
  if ("error" in result) return { error: result.error };

  result.user.isBlocked = isBlocked === true;
  revalidatePath("/dashboard", "layout");
}
