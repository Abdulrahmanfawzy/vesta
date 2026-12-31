"use client"

import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import Card from "./Card"

type ReturnsPerformanceProps = {
  title?: string
  points: { date: string; total: number; previous?: number }[]
  note: string
}

export default function ReturnsPerformance({ title = "Returns Performance", points, note }: ReturnsPerformanceProps) {
  const hasPrevious = points.some((point) => point.previous !== undefined)

  return (
    <Card title={title}>
      <div className="h-52 text-primary">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={points}>
            <CartesianGrid strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="date" tickFormatter={(date: string) => date.slice(5)} tick={{ fontSize: 12 }} minTickGap={16} />
            <YAxis allowDecimals={false} width={36} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="total" name="Current" stroke="currentColor" strokeWidth={3} dot={false} />
            {hasPrevious && (
              <Line type="monotone" dataKey="previous" name="Previous" stroke="var(--color-coral)" strokeDasharray="4 4" dot={false} />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-3 text-center text-sm text-gray">{note}</p>
    </Card>
  )
}