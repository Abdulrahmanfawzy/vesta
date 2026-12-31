import { Suspense } from "react"
import { FromToDateFilter } from "@/components/common/FromToDateFilter"
import OverviewContent from "@/features/overview/components/OverviewContent";


type OverviewPageProps = {
  searchParams: Promise<{ from?: string; to?: string }>
}



export default function OverviewPage({ searchParams }: OverviewPageProps) {
  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <Suspense fallback={<div className="h-9" />}>
          <FromToDateFilter />
        </Suspense>
      </div>
      <Suspense fallback={<p className="text-gray">Loading...</p>}>
        <OverviewContent searchParams={searchParams} />
      </Suspense>
    </div>
  )
}