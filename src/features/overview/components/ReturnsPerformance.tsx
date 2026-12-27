"use client"

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts"

import Card from "./Card"
import { Performance } from "../types/overview"

export default function ReturnsPerformance({ data }: { data: Performance }) {
  return (
    <Card title="Returns Performance">
      <div className="h-52 text-primary">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data.chart_data}>
            <XAxis dataKey="date" hide />
            <Tooltip />
            <Area type="monotone" dataKey="total" stroke="currentColor" strokeWidth={3} fill="currentColor" fillOpacity={0.15} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-3 text-center text-sm text-gray">
  {data.comparison.percentage_change}% {data.comparison.trend} vs previous period
</p>
    </Card>
  )
}