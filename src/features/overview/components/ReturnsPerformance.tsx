"use client"

import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

import Card from "./Card"
import { Performance } from "../types/overview"

export default function ReturnsPerformance({ data }: { data: Performance }) {
  return (
    <Card title="Returns Performance">
      <div className="h-52 text-primary">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data.chart_data}>
            <CartesianGrid strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="date" tickFormatter={(date: string) => date.slice(5)} tick={{ fontSize: 12 }} minTickGap={16} />
            <YAxis allowDecimals={false} width={36} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="total" name="Returns" stroke="currentColor" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-3 text-center text-sm text-gray">
        {data.comparison.percentage_change}% {data.comparison.trend} vs previous period
      </p>
    </Card>
  )
}