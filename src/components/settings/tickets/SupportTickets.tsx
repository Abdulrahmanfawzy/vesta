"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getTickets } from "../actions"
import { STATUS_STYLE } from "./tickets-data";

const BASE = "/settings/help-center/tickets";
const PER_PAGE = 20;

// value = what the API expects in ?status=
const TABS = [
  { label: "All Tickets", value: "" },
  { label: "Open", value: "open" },
  { label: "In Progress", value: "in_progress" },
  { label: "Resolved", value: "resolved" },
  { label: "Closed", value: "closed" },
] as const;

const formatDate = (date: string) =>
  date ? new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "-";

type Result = Awaited<ReturnType<typeof getTickets>>;

export default function SupportTickets() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    let ignore = false;
    setResult(null);
    getTickets(localStorage.getItem("token") ?? "", { status, page, per_page: PER_PAGE })
      .then((r) => !ignore && setResult(r))
      .catch(() => !ignore && setResult({ tickets: [], total: 0, lastPage: 1, from: 0, to: 0, error: "Could not load your tickets." }));
    return () => {
      ignore = true;
    };
  }, [status, page]);

  const tickets = result?.tickets ?? [];
  const lastPage = result?.lastPage ?? 1;
  const note = !result ? "Loading..." : result.error || (tickets.length === 0 ? "No tickets found." : "");

  return (
    <div className="mt-6 overflow-hidden rounded-[20px] border border-gray-200 bg-white text-[#171c36] shadow-sm">
      <div className="flex gap-10 overflow-x-auto border-b border-gray-200 px-7 pt-5">
        {TABS.map((t) => (
          <button
            key={t.label}
            onClick={() => { setStatus(t.value); setPage(1); }}
            className={`whitespace-nowrap border-b-2 pb-2 ${status === t.value ? "border-[#171c36] font-semibold" : "border-transparent text-gray-500"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto pt-4">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-[#f3f2f7] shadow-sm">
            <tr>
              {["Ticket Id", "Subject", "Status", "Created At", "Last Updated", "Action"].map((h) => (
                <th key={h} className="px-4 py-4 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => {
              const label = TABS.find((tab) => tab.value === t.status)?.label ?? t.status;
              return (
                <tr key={t.id} className="border-b border-gray-100">
                  <td className="px-4 py-4 text-blue-500">#{t.ticket_number ?? t.id}</td>
                  <td className="px-4">{t.subject}</td>
                  <td className="px-4">
                    <span className={`whitespace-nowrap rounded-full border px-3 py-0.5 text-xs ${STATUS_STYLE[label as keyof typeof STATUS_STYLE] ?? ""}`}>{label}</span>
                  </td>
                  <td className="px-4">{formatDate(t.created_at)}</td>
                  <td className="px-4">{formatDate(t.updated_at)}</td>
                  <td className="px-4">
                    <Link href={`${BASE}/${t.id}`} className="whitespace-nowrap rounded-lg border border-gray-400 px-2 py-1 text-xs">
                      View Details
                    </Link>
                  </td>
                </tr>
              );
            })}
            {note && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-500">{note}</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 text-sm">
        <p>Showing {result?.from ?? 0} to {result?.to ?? 0} of {result?.total ?? 0} results</p>
        <div className="flex items-center gap-3">
          <button aria-label="Previous page" disabled={page <= 1} onClick={() => setPage(page - 1)} className="disabled:opacity-30">‹</button>
          <span>{page} / {lastPage}</span>
          <button aria-label="Next page" disabled={page >= lastPage} onClick={() => setPage(page + 1)} className="disabled:opacity-30">›</button>
        </div>
      </div>
    </div>
  );
}