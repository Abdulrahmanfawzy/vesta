"use client"

import { usePathname } from "next/navigation"
import { LogOut, User } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Notifications from "../common/Notifications"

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
 <Notifications/>

  <DropdownMenu>
    <DropdownMenuTrigger
      className="grid size-11 place-items-center rounded-full bg-primary text-white"
    >
      {userName.charAt(0)}
    </DropdownMenuTrigger>

    <DropdownMenuContent className="w-40 bg-white" align="end">
      <DropdownMenuItem className=" hover:bg-primary-100 cursor-pointer">
        <User/> Profile
      </DropdownMenuItem>

      <DropdownMenuSeparator />

      <DropdownMenuItem className=" hover:bg-primary-100 cursor-pointer">
        <LogOut className=" rotate-180" /> Log out
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</div>
    </header>
  )


}