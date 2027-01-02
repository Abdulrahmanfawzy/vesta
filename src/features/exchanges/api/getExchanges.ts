import { cookies } from "next/headers";
import type { Exchange } from "../types";

const BASE_URL = process.env.API_BASE_URL ?? "https://smart-returns.huma-volve.com/api";
// TODO: confirm this path. The refunds page calls the same one and expects refund rows
const ENDPOINT = "/exchanges";

export async function getExchanges(): Promise<Exchange[]> {
  // Temporary: token is set manually in a cookie until login is ready
  const token = (await cookies()).get("owner_token")?.value;

  const res = await fetch(`${BASE_URL}${ENDPOINT}`, {
    headers: { Accept: "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
  });
  if (!res.ok) throw new Error(`Failed to load exchange requests (${res.status})`);

  const { data }: { data: Exchange[] } = await res.json();
  if (data.length && !data[0].exchange_id) {
    throw new Error(`${ENDPOINT} did not return exchange requests`);
  }
  return data;
}
