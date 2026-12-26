"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Tabs() {
  const help = usePathname().includes("/settings/help-center");
  const style = (active: boolean) =>
    `border-b-2 pb-1 ${active ? "border-primary font-semibold" : "border-transparent text-muted-foreground"}`;

  return (
    <nav className="mt-6 flex gap-8">
      <Link href="/settings" className={style(!help)}>Settings</Link>
      <Link href="/settings/help-center" className={style(help)}>Help Center</Link>
    </nav>
  );
}