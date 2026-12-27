import Link from "next/link"
import { Download, Eye, FileText, Package } from "lucide-react"
import Card from "./Card"

const actions = [
  { label: "View All Returns", icon: Eye, href: "/returns" },
  { label: "Export Report", icon: Download, href: "#" },
  { label: "View Return Details", icon: FileText, href: "/returns" },
  { label: "Manage Return Requests", icon: Package, href: "/returns" },
]

export default function QuickActions() {
  return (
    <Card title="Quick Actions">
      <div className="grid grid-cols-2 gap-4 ">
        {actions.map(({ label, icon: Icon, href }) => (
          <Link key={label} href={href} className="flex flex-col items-center gap-6 rounded-20 py-4  text-center text-primary shadow-subtle">
            <Icon className="size-8 text-secondary-300 " />
            <span className="max-w-24">{label}</span>
          </Link>
        ))}
      </div>
    </Card>
  )
}