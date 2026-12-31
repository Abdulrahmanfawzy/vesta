"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname , useSearchParams } from "next/navigation"
import { ChartLine, FileClock, LogOut, Settings, Undo2 } from "lucide-react"
import logo from "@/assets/logo.svg"
const links = [
  { href: "/overview", label: "Overview", icon: FileClock },
  { href: "/analysis", label: "Analysis", icon: ChartLine },
  { href: "/returns", label: "Returns", icon: Undo2 },
  { href: "/settings", label: "Settings", icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()
const query = useSearchParams().toString()
  return (
    <aside className="flex h-dvh w-34.5 shrink-0 flex-col items-center overflow-y-auto bg-primary py-6">
      <Image src={logo} alt="Vesta" width={73} height={57} />
      <nav className="my-auto flex flex-col items-center gap-8">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
           href={query ? `${href}?${query}` : href}
            className={`flex flex-col items-center gap-3 text-sm ${pathname.startsWith(href) ? "font-semibold text-secondary-300" : "text-white"}`}
          >
            <Icon className="size-6" />
            {label}
          </Link>
        ))}
      </nav>
      <Link href="/login" className="flex flex-col items-center gap-2 text-sm text-red">
        <LogOut className="size-6 rotate-180" />
        Logout
      </Link>
    </aside>
  )
}