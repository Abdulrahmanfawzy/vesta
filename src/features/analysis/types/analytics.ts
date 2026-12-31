import { Product, Reason } from "@/features/overview/types/overview";


export type OverTime = {
  percentage_change: number
  timeline: { date: string; current_count: number; previous_count: number }[]
}
export type ByReason = Reason[]
export type ByProduct = Product[]
export type ByCustomer = { total_customers: number; segments: Reason[] }
export type Financial = {
  currency: string
  total_refunds: number
  cost_of_returns: number
  net_impact: number
  return_rate: number
  timeline: { date: string; amount: number }[]
}
export type Funnel = {
  stages: { stage: string; count: number; conversion_rate: number }[]
}