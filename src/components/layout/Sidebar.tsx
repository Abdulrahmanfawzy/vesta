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
    <aside className="fixed inset-x-0 bottom-0 z-20 flex items-center bg-primary-500 py-2 text-white md:sticky md:top-0 md:h-dvh md:w-34.5 md:shrink-0 md:flex-col md:overflow-y-auto md:py-0 md:pb-25">
      <Image src="/images/vesta.png" alt="Vesta" width={120} height={120} className="hidden size-30 shrink-0 object-contain md:block" />

      {/* my-auto splits the free space equally above and below the links */}
      <nav className="flex flex-1 items-center justify-around md:my-auto md:flex-none md:flex-col md:gap-8">
        {LINKS.map(({ label, href, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center gap-1 md:gap-4 ${active ? "text-coral" : "text-white"}`}
            >
              <Icon className="size-6 md:size-7.5" />
              {/* Overview is larger and bolder in the Figma design */}
              <span className={href === "/overview" ? "text-xs font-semibold md:text-xl" : "text-xs md:text-base"}>{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* TODO: connect to the auth logout when it is ready */}
      <button type="button" className="flex shrink-0 flex-col items-center gap-1 px-4 text-xs text-red md:gap-2 md:px-0 md:text-sm">
        <LogOut className="size-6 -scale-x-100" />
        Logout
      </button>
    </aside>
  );
}