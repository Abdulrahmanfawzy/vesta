import Image from "next/image";
import { Package } from "lucide-react";
import DataTable, { type Column } from "@/components/layout/table";
import RowActions from "@/components/layout/RowActions";
import { updateReturnStatus } from "../action/updateStatus";
import type { ReturnRequest } from "../types";
import StatusBadge from "./StatusBadge";
import { formatDate } from "../utils";

const columns: Column<ReturnRequest>[] = [
  {
    title: "Order Image",
    width: "12%",
    className: "pl-6.25 text-left",
    render: (r) =>
      r.image ? (
        <Image src={r.image} alt={`Item ${r.itemId}`} width={72} height={72} unoptimized className="size-[72px] object-contain" />
      ) : (
        <Package aria-label="No image" className="size-10 text-neutral-700" />
      ),
  },
  { title: "Return Request ID", width: "14%", render: (r) => r.rmaNo },
  { title: "Order ID", width: "13%", render: (r) => `#${r.orderId}` },
  { title: "Item ID", width: "13%", render: (r) => `#${r.itemId}${r.extraItems > 0 ? ` +${r.extraItems}` : ""}` },
  { title: "Request Date", width: "13%", render: (r) => formatDate(r.requestDate) },
  { title: "Return Reason", width: "14%", className: "px-4 leading-snug whitespace-normal", render: (r) => r.reason },
  { title: "Status", width: "9%", render: (r) => <StatusBadge status={r.status} /> },
  {
    title: "Action",
    width: "12%",
    className: "pr-7",
    render: (r) => (r.status === "pending" ? <RowActions status={r.status} approve={updateReturnStatus.bind(null, Number(r.id), "approve")} reject={updateReturnStatus.bind(null, Number(r.id), "reject")} /> : "-"),
  },
];

export default function ReturnRequestsTable({ items }: { items: ReturnRequest[] }) {
  return (
    <DataTable columns={columns} rows={items} getRowKey={(r) => r.id} emptyMessage="No return requests found." />
  );
}
