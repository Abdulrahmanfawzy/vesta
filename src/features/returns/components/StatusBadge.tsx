import { STATUS_LABELS, type ReturnStatus } from "../types";

const COLORS: Record<ReturnStatus, string> = {
  pending: "text-status-pending",
  approved: "text-status-approved",
  rejected: "text-status-rejected",
  in_transit: "text-royal",
  refunded: "text-status-approved",
  cancelled: "text-neutral-900",
};

export default function StatusBadge({ status }: { status: ReturnStatus }) {
  return <span className={COLORS[status]}>{STATUS_LABELS[status] ?? status}</span>;
}
