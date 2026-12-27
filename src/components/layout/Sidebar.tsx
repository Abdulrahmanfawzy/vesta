"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChartNoAxesCombined, FileClock, LogOut, Settings, Undo2 } from "lucide-react";

const LINKS = [
  { label: "Overview", href: "/overview", icon: FileClock },
  { label: "Analysis", href: "/analysis", icon: ChartNoAxesCombined },
  { label: "Returns", href: "/returns", icon: Undo2 },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-dvh w-34.5 shrink-0 flex-col items-center overflow-y-auto bg-primary-500 pb-25 text-white">
      <Image src="/images/vesta.png" alt="Vesta" width={120} height={120} className="size-30 shrink-0 object-contain" />

      {/* my-auto splits the free space equally above and below the links */}
      <nav className="my-auto flex flex-col items-center gap-8">
        {LINKS.map(({ label, href, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center gap-4 ${active ? "text-coral" : "text-white"}`}
            >
              <Icon className="size-7.5" />
              {/* Overview is larger and bolder in the Figma design */}
              <span className={href === "/overview" ? "text-xl font-semibold" : "text-base"}>{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* TODO: connect to the auth logout when it is ready */}
      <button type="button" className="flex shrink-0 flex-col items-center gap-2 text-sm text-red">
        <LogOut className="size-6 -scale-x-100" />
        Logout
      </button>
    </aside>
  );
}