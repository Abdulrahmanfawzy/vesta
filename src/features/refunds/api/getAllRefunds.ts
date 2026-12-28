import { cookies } from "next/headers";
import type { Refund, RefundFilters } from "../types";

const BASE_URL = process.env.API_BASE_URL ?? "https://smart-returns.huma-volve.com/api";
const MAX_PAGES = 500;

// Every refund matching the filters (used by the Excel export), not just the visible page
export async function getAllRefunds(filters: RefundFilters): Promise<Refund[]> {
  const token = (await cookies()).get("owner_token")?.value;
  const rows = new Map<number, Refund>();

  for (let page = 1; page <= MAX_PAGES; page++) {
    const params = new URLSearchParams({ ...filters, page: String(page) });
    const res = await fetch(`${BASE_URL}/refunds?${params}`, {
      headers: { Accept: "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    });
    if (!res.ok) throw new Error(`Failed to load refunds (${res.status})`);

    const { data }: { data: Refund[] } = await res.json();
    const before = rows.size;
    data.forEach((refund) => rows.set(refund.id, refund));
    // Stop on an empty page, or when the API ignores "page" and repeats the same rows
    if (rows.size === before) return [...rows.values()];
  }
  throw new Error("Too many refunds to export");
}
