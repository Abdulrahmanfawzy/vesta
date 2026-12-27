import { Suspense } from "react";
import { Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import NavTabs from "@/components/layout/NavTabs";

const inter = Inter({ subsets: ["latin"] });

const TABS = [
  { label: "Return Requests", href: "/returns/requests" },
  { label: "Refunds", href: "/returns/refunds" },
  { label: "Exchange Requests", href: "/returns/exchanges" },
];

export default function ReturnsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${inter.className} flex min-h-dvh bg-background text-primary-500`}>
      <Suspense fallback={<div className="w-20 shrink-0 bg-primary-500 md:w-[138px]" />}>
        <Sidebar />
      </Suspense>
      <main className="min-w-0 flex-1 ps-6 pe-[23px] pt-[29px] pb-16">
        <Navbar title="Returns" />
        <Suspense fallback={<div className="mt-6 h-12" />}>
          <NavTabs tabs={TABS} />
        </Suspense>
        <section className="mt-[18px]">{children}</section>
      </main>
    </div>
  );
}
