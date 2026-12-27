import Image from "next/image";
import Link from "next/link";
import { Package } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { ReturnRequest } from "../types";
import StatusBadge from "./StatusBadge";

// Column widths are taken from the Figma table (total width 1254px)
const COLUMNS = [
  { title: "Order Image", width: "12%" },
  { title: "Return Request ID", width: "14%" },
  { title: "Order ID", width: "13%" },
  { title: "Item ID", width: "13%" },
  { title: "Request Date", width: "13%" },
  { title: "Return Reason", width: "14%" },
  { title: "Status", width: "9%" },
  { title: "Action", width: "12%" },
];

// Figma format: 28-5-2026 (UTC keeps the date from shifting with the server time zone)
function formatDate(value: string) {
  const date = new Date(value);
  return `${date.getUTCDate()}-${date.getUTCMonth() + 1}-${date.getUTCFullYear()}`;
}

export default function ReturnRequestsTable({ items }: { items: ReturnRequest[] }) {
  return (
    <Table className="min-w-[1000px] table-fixed text-center text-lg leading-[1.3] text-primary-500">
      <colgroup>
        {COLUMNS.map((c) => (
          <col key={c.title} style={{ width: c.width }} />
        ))}
      </colgroup>
      <TableHeader>
        <TableRow className="rounded-lg border-0 shadow-[0_4px_4px_rgba(0,0,0,0.2)] hover:bg-transparent">
          {COLUMNS.map((c) => (
            <TableHead key={c.title} className="h-[83px] bg-table-head px-3 text-center text-xl leading-snug font-semibold whitespace-normal text-primary-500 first:rounded-s-lg first:ps-6 first:text-start last:rounded-e-lg last:pe-7">
              {c.title}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody className="before:block before:h-4">
        {items.length === 0 && (
          <TableRow>
            <TableCell colSpan={COLUMNS.length} className="h-40 text-center">No return requests found.</TableCell>
          </TableRow>
        )}
        {items.map((r) => (
          <TableRow key={r.id} className="h-[104px] border-0 hover:bg-transparent">
            <TableCell className="ps-6.25 text-start">
              {r.image ? (
                <Image src={r.image} alt={`Item ${r.itemId}`} width={72} height={72} unoptimized className="size-[72px] object-contain" />
              ) : (
                <Package aria-label="No image" className="size-10 text-neutral-700" />
              )}
            </TableCell>
            <TableCell>{r.rmaNo}</TableCell>
            <TableCell>#{r.orderId}</TableCell>
            <TableCell>
              #{r.itemId}
              {r.extraItems > 0 && ` +${r.extraItems}`}
            </TableCell>
            <TableCell>{formatDate(r.requestDate)}</TableCell>
            <TableCell className="px-4 leading-snug whitespace-normal">{r.reason}</TableCell>
            <TableCell><StatusBadge status={r.status} /></TableCell>
            <TableCell className="pe-7">
              {r.status === "pending" ? (
                <Link href={`/returns/requests/${r.id}`} className="border-b border-royal pb-1 text-royal">View Details</Link>
              ) : (
                "Viewed"
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
