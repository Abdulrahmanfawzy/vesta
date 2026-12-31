import { apiGet } from "@/services/api";


export type DateRange = { from?: string; to?: string }

export function getAnalytics<T>(endpoint: string, { from, to }: DateRange) {
  const params = new URLSearchParams()
  if (from && to) {
    params.set("period", "custom")
    params.set("from_date", from)
    params.set("to_date", to)
  }
  return apiGet<T>(`analytics/${endpoint}`, params)
}