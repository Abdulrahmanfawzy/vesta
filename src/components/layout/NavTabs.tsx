"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavTabs({ tabs }: { tabs: { label: string; href: string }[] }) {
  const pathname = usePathname();

  return (
    <nav className="mt-4 flex h-11 gap-4 md:mt-6 md:h-12 md:gap-8 lg:gap-14 overflow-x-auto">
      {tabs.map((tab) => {
        const active = pathname.startsWith(tab.href);
        return (
          <Link key={tab.href} href={tab.href} aria-current={active ? "page" : undefined}
            className={`border-b-[3px] pb-2 text-sm md:text-xl lg:text-[26px] leading-[150%] tracking-[-0.019em] whitespace-nowrap ${
              active ? "border-primary-500 font-semibold text-primary-500" : "border-transparent text-neutral-900"
            }`}>
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
