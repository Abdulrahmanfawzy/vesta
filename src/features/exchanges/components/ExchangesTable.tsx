import Image from "next/image";
import DataTable, { type Column } from "@/components/layout/table";
import RowActions from "@/components/layout/RowActions";
import type { Exchange } from "../types";

const STATUS_COLORS: Record<string, string> = {
  completed: "text-[#6DEA80]",
  pending: "text-status-pending",
  rejected: "text-status-rejected",
};

const wrap = "whitespace-normal break-words px-1";
const link = "text-[#6b8fc9]";

const columns: Column<Exchange>[] = [
  { title: "Exchange ID", width: "9%", className: "pl-3 pr-0 text-left", render: (e) => <span className={link}>{e.exchange_id}</span> },
  { title: "Order ID", width: "8%", className: wrap, render: (e) => <span className={link}>{e.order_id}</span> },
  { title: "Product Delivered", width: "9%", className: wrap, render: (e) => e.product_delivered },
  { title: "Requested Product", width: "9%", className: wrap, render: (e) => e.requested_product },
  { title: "Buyer", width: "9%", className: wrap, render: (e) => <span title={e.buyer.email}>{e.buyer.name}</span> },
  { title: "Price Difference", width: "8%", className: wrap, render: (e) => e.price_difference },
  { title: "Stock Availability", width: "9%", className: wrap, render: (e) => e.stock_availability },
  { title: "Exchange Reason", width: "9%", className: wrap, render: (e) => e.exchange_reason },
  { title: "Buyer Notes", width: "9%", className: wrap, render: (e) => e.buyer_notes || "-" },
  {
    title: "Photos",
    width: "5%",
    render: (e) =>
      e.photos[0] ? (
        <Image src={e.photos[0]} alt={e.product_delivered} width={45} height={64} unoptimized className="mx-auto h-16 w-[45px] object-cover" />
      ) : (
        "-"
      ),
  },
  {
    title: "Exchange Settings Status",
    width: "8%",
    className: wrap,
    render: (e) => (
      <span className={`font-medium ${STATUS_COLORS[e.exchange_settings_status.toLowerCase()] ?? ""}`}>
        {e.exchange_settings_status}
      </span>
    ),
  },
  // TODO: pass detailsHref when the exchange details page exists
  { title: "Action", width: "8%", className: "px-0", render: (e) => <RowActions status={e.status} /> },
];

export default function ExchangesTable({ rows }: { rows: Exchange[] }) {
  return (
    <DataTable dense columns={columns} rows={rows} getRowKey={(e) => String(e.id)} emptyMessage="No exchange requests found." />
  );
}
