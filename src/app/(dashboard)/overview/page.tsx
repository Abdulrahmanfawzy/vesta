// import { FromToDateFilter } from "@/components/common/FromToDateFilter"
 import QuickActions from "@/features/overview/components/QuickActions";
 import ReturnReasons from "@/features/overview/components/ReturnReasons";
 import ReturnsPerformance from "@/features/overview/components/ReturnsPerformance";
 import ReturnsSummary from "@/features/overview/components/ReturnsSummary";
 import TopProducts from "@/features/overview/components/TopProducts";
 import { getOverview } from "@/features/overview/services/overview";

// type OverviewPageProps = {
//   searchParams: Promise<{ from?: string; to?: string }>
// }


// export default async function OverviewPage({ searchParams }: OverviewPageProps) {
//   const { from, to } = await searchParams
// const data = await getOverview(from, to)

//   return (
//     <div className="space-y-5">
//       <div className="flex justify-end">
//         <FromToDateFilter />
//       </div>
//       {data ? (
//         <div className="grid gap-5 xl:grid-cols-3">
//           <ReturnsSummary data={data.summary} />
//           <ReturnsPerformance data={data.performance} />
//           <ReturnReasons data={data.reasons} />
//           <TopProducts data={data.top_products} />
//           <QuickActions />
//         </div>
//       ) : (
//         <p className="text-gray">Waiting for base URL...</p>
//       )}
//     </div>
//   )
// }

import { Suspense } from "react"
import { FromToDateFilter } from "@/components/common/FromToDateFilter"
// import QuickActions from "@/components/overview/QuickActions"
// import ReturnReasons from "@/components/overview/ReturnReasons"
// import ReturnsPerformance from "@/components/overview/ReturnsPerformance"
// import ReturnsSummary from "@/components/overview/ReturnsSummary"
// import TopProducts from "@/components/overview/TopProducts"
// import { getOverview } from "@/services/overview"

type OverviewPageProps = {
  searchParams: Promise<{ from?: string; to?: string }>
}

async function OverviewContent({ searchParams }: OverviewPageProps) {
  const { from, to } = await searchParams
  const data = await getOverview(from, to)

  if (!data) return <p className="text-gray">Waiting for base URL...</p>

  return (
    <div className="grid gap-5 xl:grid-cols-3">
      <ReturnsSummary data={data.summary} />
      <ReturnsPerformance data={data.performance} />
      <ReturnReasons data={data.reasons} />
      <TopProducts data={data.top_products} />
      <QuickActions />
    </div>
  )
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