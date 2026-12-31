// import { ReactNode, Suspense } from "react"
// import { DateRange, getAnalytics } from "../services/analytics"
// import Card from "@/features/overview/components/Card"
// import CardSkeleton from "./CardSkeleton"



// type SectionProps<T> = {
//   endpoint: string
//   title: string
//   range: DateRange
//   children: (data: T) => ReactNode
// }

// async function Section<T>({ endpoint, title, range, children }: SectionProps<T>) {
//   const data = await getAnalytics<T>(endpoint, range)

//   if (!data) {
//     return (
//       <Card title={title}>
//         <p className="text-center text-red">Failed to load</p>
//       </Card>
//     )
//   }

//   return children(data)
// }

// export default function Slot<T>(props: SectionProps<T>) {
//   return (
//     <Suspense fallback={<CardSkeleton />}>
//       <Section {...props} />
//     </Suspense>
//   )
// }

"use client"

import type { ReactNode } from "react"
import { useQuery } from "@tanstack/react-query"
import CardSkeleton from "./CardSkeleton"
import { DateRange, getAnalytics } from "../services/analytics"
import Card from "@/features/overview/components/Card"

type SlotProps<T> = {
  endpoint: string
  title: string
  range: DateRange
  children: (data: T) => ReactNode
}

export default function Slot<T>({ endpoint, title, range, children }: SlotProps<T>) {
  const { data, isPending, isError } = useQuery({
    queryKey: ["analytics", endpoint, range.from, range.to],
    queryFn: () => getAnalytics<T>(endpoint, range),
  })

  if (isPending) return <CardSkeleton />

  if (isError) {
    return (
      <Card title={title}>
        <p className="text-center text-red">Failed to load</p>
      </Card>
    )
  }

  return children(data)
}