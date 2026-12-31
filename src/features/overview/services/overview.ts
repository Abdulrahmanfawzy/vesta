import { apiGet } from "@/services/api"
import { Overview } from "../types/overview"


export function getOverview(from?: string, to?: string) {
  const params = new URLSearchParams()
  if (from) params.set("date_from", from)
  if (to) params.set("date_to", to)
  return apiGet<Overview>("overview", params)
}