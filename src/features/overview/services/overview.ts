
import { Overview, OverviewResponse } from "../types/overview"

const baseUrl = process.env.API

export async function getOverview(from?: string, to?: string): Promise<Overview | null> {
  if (!baseUrl) return null

  const params = new URLSearchParams()
  if (from) params.set("date_from", from)
  if (to) params.set("date_to", to)

  const res = await fetch(`${baseUrl}overview?${params}`, { cache: "no-store" })
  if (!res.ok) throw new Error("Failed to load overview")
 const json: OverviewResponse = await res.json()
return json.data
}