"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Download, Search } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { OTHER_REASON, REFUND_REASONS, REFUND_STATUSES, type RefundFilters } from "../types";

const box = "h-[50px] rounded-[14px] border border-neutral-700";

export default function RefundFiltersBar({ filters }: { filters: RefundFilters }) {
  const router = useRouter();

  // Filters live in the URL. Any change goes back to page 1 because "page" is not kept
  function hrefWith(changes: RefundFilters) {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries({ ...filters, ...changes })) {
      if (value) query.set(key, value);
    }
    return `/returns/refunds?${query}`;
  }

  // Search while typing: wait for a short pause, then update the URL (clearing works the same way)
  const applied = filters.search ?? "";
  const [search, setSearch] = useState(applied);
  const [sent, setSent] = useState(applied);

  // The inputs keep their own value, so an invalid range can be shown without searching
  const urlDates = { date_from: filters.date_from ?? "", date_to: filters.date_to ?? "" };
  const [dates, setDates] = useState(urlDates);

  // Keep the inputs in step when the URL changes (back button, sidebar link).
  // Updating state while rendering avoids an extra effect.
  const [seen, setSeen] = useState({ search: applied, ...urlDates });
  if (seen.search !== applied || seen.date_from !== urlDates.date_from || seen.date_to !== urlDates.date_to) {
    setSeen({ search: applied, ...urlDates });
    if (seen.date_from !== urlDates.date_from || seen.date_to !== urlDates.date_to) setDates(urlDates);
    if (seen.search !== applied && applied !== sent) {
      setSearch(applied);
      setSent(applied);
    }
  }

  function runSearch() {
    const next = search.trim();
    setSent(next);
    router.replace(hrefWith({ search: next }), { scroll: false });
  }

  useEffect(() => {
    if (search.trim() === applied) return;
    const timer = setTimeout(runSearch, 400);
    return () => clearTimeout(timer);
    // runSearch is recreated on every render; "filters" covers what it reads
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, filters]);

  const isReversed = ({ date_from, date_to }: typeof dates) => Boolean(date_from && date_to && date_from > date_to);

  function changeDate(name: keyof typeof dates, value: string) {
    const next = { ...dates, [name]: value };
    // No end date yet: use today (in the user's own time zone)
    if (name === "date_from" && value && !next.date_to) next.date_to = new Date().toLocaleDateString("en-CA");
    setDates(next);

    const stillTypingYear = value !== "" && value < "2000";
    if (!stillTypingYear && !isReversed(next)) router.push(hrefWith(next));
  }

  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-4">
        <Select value={filters.reason ?? "all"} onValueChange={(v) => router.push(hrefWith({ reason: v === "all" ? "" : v }))}>
          <SelectTrigger aria-label="Refund reason" className={`${box} w-full md:w-[325px] pl-7 pr-5 text-base data-[size=default]:h-[50px]`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Refund Reasons</SelectItem>
            {Object.entries(REFUND_REASONS).map(([code, label]) => (
              <SelectItem key={code} value={code}>{label}</SelectItem>
            ))}
            <SelectItem value={OTHER_REASON}>Other</SelectItem>
          </SelectContent>
        </Select>

        <div className="relative w-full md:w-auto">
          <div className={`${box} flex w-full items-center justify-between gap-1 px-3 text-sm md:w-[325px] ${isReversed(dates) ? "border-status-rejected" : ""}`}>
            {(["date_from", "date_to"] as const).map((name) => (
              <input key={name} type="date" aria-label={name === "date_from" ? "From date" : "To date"}
                aria-invalid={isReversed(dates)} value={dates[name]} onChange={(e) => changeDate(name, e.target.value)} />
            ))}
          </div>
          {isReversed(dates) && (
            <p role="alert" className="absolute top-full left-0 mt-1 text-xs text-status-rejected">
              Start date can’t be after end date.
            </p>
          )}
        </div>

        {/* A plain <a>, not <Link>: this downloads a file and must not be prefetched */}
        <a href={`/returns/refunds/export?${new URLSearchParams(Object.entries(filters).filter(([, v]) => v))}`}
          className="flex h-[52px] w-full md:ml-auto md:w-[102px] items-center justify-center gap-2 rounded-[15px] bg-primary-500 text-white">
          <Download className="size-5" /> Export
        </a>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2 md:gap-4">
        {["", ...REFUND_STATUSES].map((status) => {
          const active = (filters.status ?? "") === status;
          return (
            <Link key={status} href={hrefWith({ status })} aria-current={active ? "page" : undefined}
              className={`grid h-10 place-items-center rounded-[10px] border capitalize px-4 md:px-0 ${status ? "md:w-[158px]" : "md:w-[99px]"} ${
                active ? "border-primary-500 bg-primary-500 font-semibold text-white" : "border-neutral-700"
              }`}>
              {status || "All"}
            </Link>
          );
        })}

        <form className={`${box} flex w-full items-center gap-2 px-3 md:ml-auto md:w-[325px]`}
          onSubmit={(e) => {
            e.preventDefault();
            runSearch();
          }}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search"
            placeholder="Search by Order Id ,Customer..." className="w-full bg-transparent text-sm outline-none" />
          <button type="submit" aria-label="Submit search"><Search className="size-5" /></button>
        </form>
      </div>
    </div>
  );
}
