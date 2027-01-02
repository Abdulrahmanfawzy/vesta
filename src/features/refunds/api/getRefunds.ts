import { cookies } from "next/headers";
import type { Refund, RefundCounts, RefundFilters } from "../types";

const BASE_URL = process.env.API_BASE_URL ?? "https://smart-returns.huma-volve.com/api";
import { getAllRefunds } from "./getAllRefunds";

const PAGE_SIZE = 10;

type ApiResponse = {
  data: Refund[];
  counts: RefundCounts;
  meta: { current_page: number; last_page: number; per_page: number; total: number };
};

export async function getRefunds(filters: RefundFilters, page: number) {
  const params = new URLSearchParams({ page: String(page), per_page: String(PAGE_SIZE) });
  for (const [key, value] of Object.entries(filters)) {
    if (value && key !== "reason") params.set(key, value);
  }

  // Temporary: token is set manually in a cookie until login is ready
  const token = (await cookies()).get("owner_token")?.value;

  const res = await fetch(`${BASE_URL}/refunds?${params}`, {
    headers: { Accept: "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
  });
  if (!res.ok) throw new Error(`Failed to load refunds (${res.status})`);

  // "meta" counts the filtered results; "counts" are the totals for the cards
  const { data, counts, meta }: ApiResponse = await res.json();
  // TEMPORARY: filter by reason here, then cut the current page out of the matches
  if (filters.reason) {
    const all = await getAllRefunds(filters);
    const start = (page - 1) * PAGE_SIZE;
    const rows = all.slice(start, start + PAGE_SIZE);
    return {
      counts,
      rows,
      total: all.length,
      lastPage: Math.max(1, Math.ceil(all.length / PAGE_SIZE)),
      from: rows.length ? start + 1 : 0,
      to: rows.length ? start + rows.length : 0,
    };
  }

  const from = data.length ? (meta.current_page - 1) * meta.per_page + 1 : 0;

  return {
    counts,
    rows: data,
    total: meta.total,
    lastPage: meta.last_page,
    from,
    to: data.length ? from + data.length - 1 : 0,
  };
}
