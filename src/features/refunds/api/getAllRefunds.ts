import { cookies } from "next/headers";
import { matchesReason, type Refund, type RefundFilters } from "../types";

const BASE_URL = process.env.API_BASE_URL ?? "https://smart-returns.huma-volve.com/api";
const MAX_PAGES = 500;

// Every refund matching the filters (used by the Excel export), not just the visible page
export async function getAllRefunds(filters: RefundFilters): Promise<Refund[]> {
  const token = (await cookies()).get("owner_token")?.value;
  // TEMPORARY: the API returns nothing for "reason", so it is matched here instead
  const { reason, ...query } = filters;
  const rows = new Map<number, Refund>();

  for (let page = 1; page <= MAX_PAGES; page++) {
    const params = new URLSearchParams({ ...query, page: String(page), per_page: "100" });
    const res = await fetch(`${BASE_URL}/refunds?${params}`, {
      headers: { Accept: "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    });
    if (!res.ok) throw new Error(`Failed to load refunds (${res.status})`);

    const { data }: { data: Refund[] } = await res.json();
    const before = rows.size;
    data.forEach((refund) => rows.set(refund.id, refund));
    // Stop on an empty page, or when the API ignores "page" and repeats the same rows
    if (rows.size === before) return [...rows.values()].filter((r) => !reason || matchesReason(r.refund_reason, reason));
  }
  throw new Error("Too many refunds to export");
}
