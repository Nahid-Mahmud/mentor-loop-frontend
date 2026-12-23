import { Badge } from "@/components/ui/badge";
import type { EnrollmentStatus } from "@/types";

const statuses: Record<EnrollmentStatus, { label: string; color: string }> = {
  pending: {
    label: "Pending",
    color: "bg-status-pending text-status-pending-foreground",
  },
  paid: {
    label: "Paid",
    color: "bg-status-paid text-status-paid-foreground",
  },
  completed: {
    label: "Completed",
    color: "bg-status-completed text-status-completed-foreground",
  },
  cancelled: {
    label: "Cancelled",
    color: "bg-status-cancelled text-status-cancelled-foreground",
  },
};

export function StatusBadge({ status }: { status: EnrollmentStatus }) {
  const { label, color } = statuses[status];
  return <Badge className={color}>{label}</Badge>;
}
