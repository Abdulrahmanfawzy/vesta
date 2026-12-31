"use client"

import Card from "@/features/overview/components/Card"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Financial } from "../types/analytics"


export default function FinancialImpact({ data }: { data: Financial }) {
  const money = (value: number) => `${data.currency} ${value.toLocaleString("en-US")}`
  const stats = [
    { label: "Total Refunds", value: money(data.total_refunds) },
    { label: "Cost of Returns", value: money(data.cost_of_returns) },
    { label: "Net Impact", value: money(data.net_impact) },
    { label: "Return Rate (%)", value: `${data.return_rate}%` },
  ]

  return (
    <Card title="Financial Impact">
      <div className="mb-4 grid grid-cols-2 gap-2">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-10 p-2 text-center text-xs text-primary shadow-subtle">
            <p>{stat.label}</p>
            <strong>{stat.value}</strong>
          </div>
        ))}
      </div>
      <div className="h-40 text-primary">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data.timeline}>
            <XAxis dataKey="date" tick={{ fontSize: 12 }} minTickGap={16} />
            <YAxis width={40} tick={{ fontSize: 12 }} tickFormatter={(value: number) => `${value / 1000}K`} />
            <Tooltip />
            <Line type="monotone" dataKey="amount" stroke="currentColor" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}