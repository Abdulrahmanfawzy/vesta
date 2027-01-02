"use client";

import Link from "next/link";
import { FormEvent, ReactNode, useRef, useState } from "react";
import { STATUSES, STATUS_STYLE, TICKETS, type Status } from "./tickets-data"

const CARD = "rounded-[20px] border border-gray-200 bg-white p-4 shadow-sm";
const ACTION = "h-9 w-full rounded-[10px] border border-[#171c36] text-center text-sm font-semibold";

const SAMPLE = [
  { name: "Mohamed Ahmed", role: "Seller", time: "May 20, 2025 - 10:24 AM", text: "The return report for the last week is not showing the correct numbers. please check and advise." },
  { name: "Support Team", role: "Support", time: "May 20, 2025 - 01:24 PM", text: "Hello Mohamed,\nThank you for reaching out. We’re currently checking the report and will get back to you shortly with the correct numbers." },
  { name: "Mohamed Ahmed", role: "Seller", time: "May 21, 2025 - 09:24 AM", text: "Thanks! I appreciate it." },
];

const FILES = [{ name: "return_report_weekly.csv", size: "3.2 MB", url: "#" }];

function Info({ title, rows }: { title: string; rows: [string, ReactNode][] }) {
  return (
    <section className={CARD}>
      <h2 className="font-semibold">{title}</h2>
      <dl className="mt-3 space-y-2 text-xs">
        {rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-2">
            <dt className="text-gray-500">{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function TicketDetails({ id }: { id: string }) {
  const ticket = TICKETS.find((t) => t.id === id);
  const [status, setStatus] = useState<Status>(ticket?.status ?? "Open");
  const [assignee, setAssignee] = useState("Support Team");
  const [tab, setTab] = useState<"chat" | "files">("chat");
  const [messages, setMessages] = useState(id === "TKT-000123" ? SAMPLE : []);
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const input = useRef<HTMLInputElement>(null);

  if (!ticket) return <p className="mt-6">Ticket not found.</p>;

  const badge = <span className={`rounded-full border px-4 py-0.5 text-xs ${STATUS_STYLE[status]}`}>{status}</span>;

  // adds the reply on screen only: send it to your API here
  function send(e: FormEvent) {
    e.preventDefault();
    const body = [text.trim(), file && `📎 ${file.name}`].filter(Boolean).join("\n");
    if (!body) return;
    setMessages([...messages, { name: "Mohamed Ahmed", role: "Seller", time: new Date().toLocaleString("en-US"), text: body }]);
    setText("");
    setFile(null);
  }

  const files = (
    <ul className="space-y-2">
      {FILES.map((f) => (
        <li key={f.name} className="flex items-center gap-3 text-xs">
          <span className="rounded bg-red-500 px-1 py-2 text-[10px] font-bold text-white">CSV</span>
          <span className="flex-1"><b className="block">{f.name}</b><span className="text-gray-500">{f.size}</span></span>
          <a href={f.url} download aria-label={`Download ${f.name}`} className="text-lg">⤓</a>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="text-[#171c36]">
      <Link href="/settings/help-center/tickets" className="text-lg font-medium">← Back to Support Tickets</Link>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[3fr_2fr]">
        <div className="space-y-2">
          <section className={`${CARD} flex flex-wrap justify-between gap-4`}>
            <div className="max-w-[320px]">
              <p className="text-xs">🎫 #{ticket.id}</p>
              <h1 className="font-semibold">{ticket.subject}</h1>
              {messages[0] && <p className="text-xs text-gray-500">{messages[0].text}</p>}
            </div>
            <div className="space-y-2 text-xs">
              {badge}
              <p>Created at<br /><b>{ticket.created}</b></p>
              <p>Last updated<br /><b>{ticket.updated}</b></p>
            </div>
          </section>

          <section className={CARD}>
            <div className="-mx-4 flex gap-10 border-b border-gray-200 px-4 text-sm">
              {([["chat", "Conversation"], ["files", `Attachments (${FILES.length})`]] as const).map(([key, label]) => (
                <button key={key} onClick={() => setTab(key)} className={`border-b-2 pb-2 ${tab === key ? "border-[#171c36] font-semibold" : "border-transparent text-gray-500"}`}>
                  {label}
                </button>
              ))}
            </div>

            {tab === "files" ? <div className="py-4">{files}</div> : (
              <ul className="space-y-4 py-4">
                {messages.map((m, i) => (
                  <li key={i} className="flex gap-3">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${m.role === "Seller" ? "bg-[#171c36] font-bold text-white" : "bg-blue-50"}`}>
                      {m.role === "Seller" ? m.name[0] : "🎧"}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{m.name} - <span className={`text-xs ${m.role === "Support" ? "text-blue-500" : ""}`}>{m.role}</span></p>
                      <p className="text-xs text-gray-500">{m.time}</p>
                      <p className="mt-2 whitespace-pre-line rounded-xl bg-[#f1f2f8] p-3 text-xs leading-5">{m.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <form onSubmit={send} className="flex gap-2">
              <div className="flex h-9 flex-1 items-center rounded-full border border-gray-300 px-3">
                <input ref={input} value={text} onChange={(e) => setText(e.target.value)} placeholder={file ? file.name : "Type a message..."} className="w-full text-xs outline-none" />
                <label className="cursor-pointer" aria-label="Attach file">
                  📎
                  <input type="file" className="sr-only" onChange={(e) => { setFile(e.target.files?.[0] ?? null); e.target.value = ""; }} />
                </label>
              </div>
              <button className="rounded-full bg-[#171c36] px-4 text-xs font-semibold text-white">➤ Send</button>
            </form>
          </section>
        </div>

        <div className="space-y-3">
          <Info title="Ticket Information" rows={[
            ["Ticket Id", `#${ticket.id}`],
            ["Subject", ticket.subject],
            ["Status", badge],
            ["Created At", ticket.created],
            ["Last Updated", ticket.updated],
            ["Priority", <span key="p"><span className="text-orange-500">●</span> Medium</span>],
          ]} />
          <Info title="Related Information" rows={[["Type", "Report Issue"], ["Category", "Returns & Refunds"], ["Assigned To", assignee]]} />

          <section className={`${CARD} space-y-2`}>
            <h2 className="font-semibold">Quick Actions</h2>
            <button onClick={() => { setTab("chat"); input.current?.focus(); }} className={`${ACTION} bg-[#171c36] text-white`}>↩ Reply</button>
            <select aria-label="Change status" value="" onChange={(e) => setStatus(e.target.value as Status)} className={ACTION}>
              <option value="" disabled>Change Status</option>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select aria-label="Assign to" value="" onChange={(e) => setAssignee(e.target.value)} className={ACTION}>
              <option value="" disabled>Assign to</option>
              <option>Support Team</option>
              <option>Technical Team</option>
            </select>
            <button onClick={() => setStatus("Closed")} disabled={status === "Closed"} className={`${ACTION} disabled:opacity-50`}>✓ Close Ticket</button>
          </section>

          <section className={CARD}>
            <h2 className="mb-3 font-semibold">Attachments</h2>
            {files}
          </section>
        </div>
      </div>
    </div>
  );
}