export type Summary = {
  total_returns: number
  return_rate: number
  approved_returns: number
  rejected_returns: number
  pending_returns: number
}

export type Performance = {
  time_period: { from: string; to: string }
  chart_data: { date: string; total: number }[]
  comparison: { previous_period_total: number; percentage_change: number; trend: string }
}

export type Reason = { label: string; count: number; percentage: number }

export type Product = {
  product_id: number
  product_name: string
  product_image: string
  total_quantity_returned: number
  number_of_returns: number
  rank: number
  return_rate: number
  trend: number[]
}

export type Overview = {
  summary: Summary
  performance: Performance
  reasons: Reason[]
  top_products: Product[]
}

export type OverviewResponse = { success: boolean; message: string; data: Overview }