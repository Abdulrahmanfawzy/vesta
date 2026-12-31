import Image from "next/image";
import DataTable, { type Column } from "@/components/layout/table";
import RowActions from "@/components/layout/RowActions";
import { updateExchangeStatus } from "../action/updateStatus";
import type { Exchange } from "../types";

const STATUS_COLORS: Record<string, string> = {
  completed: "text-[#6DEA80]",
  approved: "text-[#6DEA80]",
  pending: "text-status-pending",
  rejected: "text-status-rejected",
};

const STOCK_BADGES: Record<string, string> = {
  available: "bg-[#1F8A3B]/85",
  "out of stock": "bg-[#E80000]/75",
};


function StockBadge({ value }: { value: string }) {
  const color = STOCK_BADGES[value.toLowerCase()];
  if (!color) return value;
  return <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap text-white ${color}`}>{value}</span>;
}

const wrap = "whitespace-normal break-words px-1";
const link = "text-[#6b8fc9]";

const columns: Column<Exchange>[] = [
  { title: "Exchange ID", width: "9%", className: "pl-3 pr-0 text-left", render: (e) => <span className={link}>{e.exchange_id}</span> },
  { title: "Order ID", width: "8%", className: wrap, render: (e) => <span className={link}>{e.order_id}</span> },
  { title: "Product Delivered", width: "9%", className: wrap, render: (e) => e.product_delivered },
  { title: "Requested Product", width: "9%", className: wrap, render: (e) => e.requested_product },
  { title: "Buyer", width: "9%", className: wrap, render: (e) => <span title={e.buyer.email}>{e.buyer.name}</span> },
  { title: "Price Difference", width: "8%", className: wrap, render: (e) => e.price_difference },
  { title: "Stock Availability", width: "9%", className: wrap, render: (e) => <StockBadge value={e.stock_availability} /> },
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
  {
    title: "Action",
    width: "8%",
    className: "px-0",
    render: (e) =>
      e.status === "pending" && e.stock_availability.toLowerCase() === "available" ? (
        <RowActions status={e.status} approve={updateExchangeStatus.bind(null, e.id, "approve")} reject={updateExchangeStatus.bind(null, e.id, "reject")} />
      ) : (
        "-"
      ),
  },
];

export default function ExchangesTable({ rows }: { rows: Exchange[] }) {
  return (
    <DataTable dense columns={columns} rows={rows} getRowKey={(e) => String(e.id)} emptyMessage="No exchange requests found." />
  );
}
