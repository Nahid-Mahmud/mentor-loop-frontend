import { redirect } from "next/navigation";

import { requireUser } from "@/lib/auth/session";

/** Sends each user to the dashboard for their role. */
export default async function DashboardPage() {
  const user = await requireUser();
  redirect(`/dashboard/${user.role}`);
}
