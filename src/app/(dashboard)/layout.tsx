import Navbar from "@/components/layout/navbar"
import Sidebar from "@/components/layout/sidebar"
import { Suspense, type ReactNode } from "react"
export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-dvh">
     <Suspense fallback={<div className="w-34.5 shrink-0 bg-primary" />}>
  <Sidebar />
</Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar userName="John" />
        <main className="flex-1 overflow-y-auto px-5 pb-6">{children}</main>
      </div>
    </div>
  )
}