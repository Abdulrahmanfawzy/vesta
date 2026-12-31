import { Suspense } from "react"
import { DateRange } from "@/features/analysis/services/analytics"
import CardSkeleton from "@/features/analysis/components/CardSkeleton"
import { FromToDateFilter } from "@/components/common/FromToDateFilter"
import AnalysisContent from "@/features/analysis/components/AnalysisContent"


export default function AnalysisPage({ searchParams }: { searchParams: Promise<DateRange> }) {
  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <Suspense fallback={<div className="h-9" />}>
          <FromToDateFilter />
        </Suspense>
      </div>
      <Suspense fallback={<CardSkeleton />}>
        <AnalysisContent searchParams={searchParams} />
      </Suspense>
    </div>
  )
}