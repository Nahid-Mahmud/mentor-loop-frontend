import { Badge } from "@/components/ui/badge";
import type { EnrollmentStatus, PaymentStatus } from "@/types";

type Status = EnrollmentStatus | PaymentStatus;

const statuses: Record<Status, { label: string; color: string }> = {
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
  failed: {
    label: "Failed",
    color: "bg-status-cancelled text-status-cancelled-foreground",
  },
};

export function StatusBadge({ status }: { status: Status }) {
  const { label, color } = statuses[status];
  return <Badge className={color}>{label}</Badge>;
}
