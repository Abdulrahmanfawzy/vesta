import { ShoppingBag } from "lucide-react"

import Card from "./Card"
import { Summary } from "../types/overview"

export default function ReturnsSummary({ data }: { data: Summary }) {
  const items = [
  { label: "Total Returns", value: data.total_returns.toLocaleString("en-US") },
  { label: "Return Rate (%)", value: `${data.return_rate}%` },
  { label: "Approved Returns", value: data.approved_returns.toLocaleString("en-US") },
  { label: "Rejected Returns", value: data.rejected_returns.toLocaleString("en-US") },
  { label: "Pending Returns", value: data.pending_returns.toLocaleString("en-US") },
]

  return (
    <Card title="Returns Summary">
      <div className="flex items-center justify-center gap-8">
        <div className="grid size-20 place-items-center rounded-20 shadow-raised">
          <ShoppingBag className="size-10 text-secondary" />
        </div>
        <ul className="space-y-3">
          {items.map((item) => (
            <li key={item.label} className="text-sm text-primary">
              <strong className="block text-base">• {item.value}</strong>
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}