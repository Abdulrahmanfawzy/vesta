import { cookies } from "next/headers";
import type { Refund, RefundCounts, RefundFilters } from "../types";

const BASE_URL = process.env.API_BASE_URL ?? "https://smart-returns.huma-volve.com/api";
const PAGE_SIZE = 10;

export async function getRefunds(filters: RefundFilters, page: number) {
  // ASSUMPTION: filter and page parameter names are not confirmed by the API docs yet
  const params = new URLSearchParams({ page: String(page) });
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value);
  }

  // Temporary: token is set manually in a cookie until login is ready
  const token = (await cookies()).get("owner_token")?.value;

  const res = await fetch(`${BASE_URL}/refunds?${params}`, {
    headers: { Accept: "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
  });
  if (!res.ok) throw new Error(`Failed to load refunds (${res.status})`);

  const { data, counts }: { data: Refund[]; counts: RefundCounts } = await res.json();

  // If the API returns everything, paginate here; otherwise it already sent one page
  const total = counts.total_refund.value;
  const returnedAll = data.length >= total;
  const perPage = returnedAll ? PAGE_SIZE : data.length || PAGE_SIZE;
  const rows = returnedAll ? data.slice((page - 1) * perPage, page * perPage) : data;
  const count = returnedAll ? data.length : total;

  return {
    counts,
    rows,
    total: count,
    lastPage: Math.max(1, Math.ceil(count / perPage)),
    from: rows.length ? (page - 1) * perPage + 1 : 0,
    to: rows.length ? (page - 1) * perPage + rows.length : 0,
  };
}
