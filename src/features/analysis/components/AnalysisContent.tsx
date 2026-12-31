"use client"

import ReturnsPerformance from "@/features/overview/components/ReturnsPerformance"
import Slot from "./Slot"
import { ByCustomer, ByProduct, ByReason, Financial, Funnel, OverTime } from "../types/analytics"
import { useDateRange } from "@/hooks/useDateRange"
import ReturnReasons from "@/features/overview/components/ReturnReasons"
import TopProducts from "@/features/overview/components/TopProducts"
import FinancialImpact from "./FinancialImpact"
import ReturnFunnel from "./ReturnFunnel"
import { DateRange } from "../services/analytics"



export default  function AnalysisContent({ searchParams }: { searchParams: Promise<DateRange> }) {
  const range = useDateRange()
  return (
    <div  className="grid gap-5 xl:grid-cols-3">
      <Slot<OverTime> endpoint="returns-over-time" title="Returns Over Time" range={range}>
        {(data) => (
          <ReturnsPerformance
            title="Returns Over Time"
            points={data.timeline.map((item) => ({ date: item.date, total: item.current_count, previous: item.previous_count }))}
            note={`${data.percentage_change}% vs previous period`}
          />
        )}
      </Slot>
      <Slot<ByReason> endpoint="returns-by-reason" title="Returns by Reason" range={range}>
        {(data) => <ReturnReasons title="Returns by Reason" data={data} />}
      </Slot>
      <Slot<ByProduct> endpoint="returns-by-product" title="Returns by Product" range={range}>
        {(data) => <TopProducts title="Returns by Product" data={data} />}
      </Slot>
      <Slot<ByCustomer> endpoint="returns-by-customer" title="Returns by Customer" range={range}>
        {(data) => <ReturnReasons title="Returns by Customer" data={data.segments} />}
      </Slot>
      <Slot<Financial> endpoint="financial-impact" title="Financial Impact" range={range}>
        {(data) => <FinancialImpact data={data} />}
      </Slot>
      <Slot<Funnel> endpoint="return-funnel" title="Return Funnel" range={range}>
        {(data) => <ReturnFunnel data={data} />}
      </Slot>
    </div>
  )
}
