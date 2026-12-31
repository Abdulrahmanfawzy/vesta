"use client"

import { useDateRange } from "@/hooks/useDateRange"
import { useQuery } from "@tanstack/react-query"
import { getOverview } from "../services/overview"
import CardSkeleton from "@/features/analysis/components/CardSkeleton"
import ReturnsSummary from "./ReturnsSummary"
import ReturnsPerformance from "./ReturnsPerformance"
import ReturnReasons from "./ReturnReasons"
import TopProducts from "./TopProducts"
import QuickActions from "./QuickActions"



type OverviewPageProps = {
  searchParams: Promise<{ from?: string; to?: string }>
}



export default function OverviewContent({ searchParams }: OverviewPageProps) {

const { from, to } = useDateRange()
const { data, isPending, isError } = useQuery({
  queryKey: ["overview", from, to],
  queryFn: () => getOverview(from, to),
})

if (isPending) return <CardSkeleton />
if (isError) return <p className="text-red">Failed to load data</p>


    return (
    <div className="grid gap-5 xl:grid-cols-3">
      <ReturnsSummary data={data.summary} />
      <ReturnsPerformance  points={data.performance.chart_data}
  note={`${data.performance.comparison.percentage_change}% ${data.performance.comparison.trend} vs previous period`} />
      <ReturnReasons data={data.reasons} />
      <TopProducts data={data.top_products} className="xl:col-span-2" />
      <QuickActions />
    </div>
  )
}