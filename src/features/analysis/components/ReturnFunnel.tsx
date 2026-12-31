import Card from "@/features/overview/components/Card"
import { Funnel } from "../types/analytics"


const shapes = ["w-full bg-primary", "w-4/5 bg-coral", "w-3/5 bg-secondary-300", "w-2/5 bg-silver"]

export default function ReturnFunnel({ data }: { data: Funnel }) {
  return (
    <Card title="Return Funnel">
      <ul className="space-y-2">
        {data.stages.map((stage, i) => (
          <li key={stage.stage} className="grid grid-cols-[1fr_auto] items-center gap-4">
            <div className={`mx-auto grid h-12 place-items-center font-bold text-white [clip-path:polygon(0_0,100%_0,88%_100%,12%_100%)] ${shapes[i % shapes.length]}`}>
              {stage.count}
            </div>
            <div className="w-24 text-xs text-primary">
              <strong className="block">{stage.stage}</strong>
              {stage.count} ({stage.conversion_rate}%)
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}