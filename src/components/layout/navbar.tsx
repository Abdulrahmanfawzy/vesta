"use client"

import { usePathname } from "next/navigation"
import { Bell } from "lucide-react"

const titles: Record<string, string> = {
  "/overview": "Overview",
  "/analysis": "Analysis",
  "/returns": "Returns",
  "/settings": "Settings",
}

type NavbarProps = {
  userName: string
}

export default function Navbar({ userName }: NavbarProps) {
  const pathname = usePathname()

  return (
    <header className="flex shrink-0 items-start justify-between px-5 py-7">
      <div>
        <h1 className="text-h1 font-bold text-primary">{titles[pathname]}</h1>
        {pathname === "/overview" && (
          <p className="text-xl font-semibold text-secondary">Hello {userName} !</p>
        )}
      </div>
      <div className="flex items-center gap-3.5">
        <button type="button" aria-label="Notifications" className="grid size-11 place-items-center rounded-full border border-primary">
          <Bell className="size-6" />
        </button>
        <div className="grid size-16 place-items-center rounded-full bg-primary text-2xl font-bold text-white">
          {userName.charAt(0)}
        </div>
      </div>
    </header>
  )
}