"use client"

import { Cell, Pie, PieChart } from "recharts"

import Card from "./Card"
import { Reason } from "../types/overview"

const colors = [
  { fill: "fill-primary-500", bg: "bg-primary-500" },
  { fill: "fill-secondary-500", bg: "bg-secondary-500" },
  { fill: "fill-secondary-300", bg: "bg-secondary-300" },
  { fill: "fill-amber-500", bg: "bg-amber-500" },
  { fill: "fill-silver", bg: "bg-silver" },
]

export default function ReturnReasons({ title = "Return Reasons", data }: { title?: string; data: Reason[] }) {
  return (
    <Card title={title}>
      <div className="flex justify-center gap-4">
        <PieChart width={100} height={100}>
          <Pie data={data} dataKey="count" nameKey="label" innerRadius={28} outerRadius={46} stroke="none">
            {data.map((reason, i) => (
              <Cell key={reason.label} className={colors[i % colors.length].fill} />
            ))}
          </Pie>
        </PieChart>
        <ul className="space-y-2">
          {data.map((reason, i) => (
            <li key={reason.label} className="flex items-center gap-2 text-sm text-gray-cool">
              <span className={`size-4 shrink-0 ${colors[i % colors.length].bg}`} />
              <span className="capitalize">{reason.label.replaceAll("_", " ")}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}