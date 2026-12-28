import Image from "next/image";
import DataTable, { type Column } from "@/components/layout/table";
import RowActions from "@/components/layout/RowActions";
import { REFUND_REASONS, type Refund, type RefundStatus } from "../types";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const BADGES: Record<RefundStatus | "failed", string> = {
  completed: "bg-completed-soft text-completed",
  pending: "bg-pending-soft text-status-pending",
  rejected: "bg-rejected-soft text-rejected",
  failed: "bg-[#FF383C]/10 text-[#FF383C]",
};

// The API sends a sentence ending with the reason code, so show the short label when we find one
function shortReason(text: string) {
  const match = Object.entries(REFUND_REASONS).find(([code]) => text.includes(code));
  return match ? match[1] : text;
}

const columns: Column<Refund>[] = [
  { title: "Order Id", width: "13%", className: "pl-4 text-left text-base", render: (r) => <span className="text-order">{r.order_id}</span> },
  { title: "Order Date", width: "11%", render: (r) => r.order_date },
  {
    title: "Customer",
    width: "19%",
    render: (r) => (
      <div className="flex items-center gap-2 text-left">
        {r.customer.avatar_url && (
          <Image src={r.customer.avatar_url} alt="" width={44} height={44} unoptimized className="size-11 rounded-full object-cover" />
        )}
        <div className="min-w-0">
          <p className="truncate">{r.customer.name}</p>
          <p className="truncate text-xs" title={r.customer.email}>{r.customer.email}</p>
        </div>
      </div>
    ),
  },
  { title: "Refund Reason", width: "14%", className: "whitespace-normal", render: (r) => shortReason(r.refund_reason) },
  { title: "Refund Amount", width: "10%", render: (r) => money.format(r.refund_amount) },
  {
    title: "Status",
    width: "12%",
    render: (r) => (
      <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 capitalize ${BADGES[r.status] ?? ""}`}>
        <span className="size-2 rounded-full bg-current" />
        {r.status}
      </span>
    ),
  },
  { title: "Refund Date", width: "11%", render: (r) => r.refund_date ?? "—" },
  // TODO: pass detailsHref when the refund details page exists
  { title: "Action", width: "10%", render: (r) => <RowActions status={r.status} /> },
];

export default function RefundsTable({ rows }: { rows: Refund[] }) {
  return (
    <DataTable variant="divided" columns={columns} rows={rows} getRowKey={(r) => String(r.id)} emptyMessage="No refunds found." />
  );
}
