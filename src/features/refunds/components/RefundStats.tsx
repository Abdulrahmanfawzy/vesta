import { CircleDollarSign, CircleX, Clock, FileCheck, Wallet } from "lucide-react";
import type { RefundCounts } from "../types";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function RefundStats({ counts }: { counts: RefundCounts }) {
  const cards = [
    { title: "Total Refund", key: "total_refund", icon: CircleDollarSign, color: "text-status-pending bg-pending-soft", trend: true },
    { title: "Refunded Amount", key: "refunded_amount", icon: Wallet, color: "text-royal bg-royal/10", trend: true },
    { title: "Completed", key: "completed", icon: FileCheck, color: "text-completed bg-completed-soft" },
    { title: "Pending", key: "pending", icon: Clock, color: "text-status-pending bg-pending-soft" },
    { title: "Rejected", key: "rejected", icon: CircleX, color: "text-rejected bg-rejected-soft" },
  ] as const;

  return (
    <div className="flex flex-wrap gap-4">
      {cards.map((card) => {
        const { value, percentage } = counts[card.key];
        const Icon = card.icon;
        return (
          <article key={card.key} className="flex min-h-[94px] w-[230px] gap-2.5 max-sm:w-full rounded-[10px] border border-black/50 p-2">
            <span className={`grid size-10 shrink-0 place-items-center rounded-lg shadow ${card.color}`}>
              <Icon className="size-6" />
            </span>
            <div className="leading-snug">
              <h2 className="text-neutral-900">{card.title}</h2>
              <p className="text-lg font-semibold">
                {card.key === "refunded_amount" ? money.format(value) : value.toLocaleString("en-US")}
              </p>
              <p className="text-neutral-700">
                <span className={card.key === "rejected" ? "text-rejected" : "trend" in card ? "text-completed" : ""}>
                  {"trend" in card && percentage > 0 ? "+" : ""}{percentage}%
                </span>{" "}
                {"trend" in card ? "vs last 30 days" : "of total"}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
