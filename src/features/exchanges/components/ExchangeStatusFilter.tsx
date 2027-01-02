import Link from "next/link";
import { EXCHANGE_STATUSES } from "../types";

export default function ExchangeStatusFilter({ value }: { value?: string }) {
  return (
    <div className="flex flex-wrap gap-2 md:gap-4">
      {["", ...EXCHANGE_STATUSES].map((status) => {
        const active = (value ?? "") === status;
        return (
          <Link key={status} href={status ? `/returns/exchanges?status=${status}` : "/returns/exchanges"}
            aria-current={active ? "page" : undefined}
            className={`grid h-10 place-items-center rounded-[10px] border px-4 md:px-[38px] capitalize ${
              status ? "md:min-w-[159px]" : "md:min-w-[99px]"
            } ${active ? "border-primary-500 bg-primary-500 font-semibold text-white" : "border-black/50"}`}>
            {status || "All"}
          </Link>
        );
      })}
    </div>
  );
}
