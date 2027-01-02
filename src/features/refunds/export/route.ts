import type { NextRequest } from "next/server";
import * as XLSX from "xlsx";
import { getAllRefunds } from "@/features/refunds/api/getAllRefunds";
import { REFUND_REASONS } from "@/features/refunds/types";

export async function GET(request: NextRequest) {
  const filters = Object.fromEntries(request.nextUrl.searchParams);
  delete filters.page;
  const refunds = await getAllRefunds(filters);

  const sheet = XLSX.utils.json_to_sheet(
    refunds.map((r) => ({
      "Order ID": r.order_id,
      "Order Date": r.order_date,
      Customer: r.customer.name,
      Email: r.customer.email,
      "Refund Reason": REFUND_REASONS[r.refund_reason as keyof typeof REFUND_REASONS] ?? r.refund_reason,
      "Refund Amount": r.refund_amount,
      Status: r.status,
      "Refund Date": r.refund_date ?? "-",
    })),
    { header: ["Order ID", "Order Date", "Customer", "Email", "Refund Reason", "Refund Amount", "Status", "Refund Date"] },
  );
  sheet["!cols"] = [16, 14, 22, 30, 24, 14, 12, 14].map((wch) => ({ wch }));

  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, sheet, "Refunds");
  const file: ArrayBuffer = XLSX.write(book, { type: "array", bookType: "xlsx" });

  return new Response(file, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="refunds.xlsx"',
    },
  });
}
