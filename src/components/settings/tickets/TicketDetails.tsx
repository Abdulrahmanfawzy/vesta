"use client";

import Link from "next/link";
import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronDown, CircleCheck, Download, FileText, Headset, Paperclip, Reply, Send, Ticket as TicketIcon, UserRoundPen } from "lucide-react";
import { getTicket } from "../actions";
import type { TicketDetail } from "../types";
import { STATUSES, STATUS_STYLE, type Status } from "./tickets-data";

const CARD = "rounded-[20px] border border-gray-200 bg-white p-5 shadow-sm";
const ACTION = "relative flex h-9 w-full items-center justify-center gap-2 rounded-[10px] border border-[#171c36] text-sm font-semibold focus-within:ring-2 focus-within:ring-blue-400";

const toLabel = (value: string | null) =>
  value ? value.split("_").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ") : "-";

const formatDate = (date: string) => {
  const d = new Date(date);
  const day = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const time = d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  return `${day} - ${time}`;
};

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

// the API returns "//storage", so collapse the double slash
const fileUrl = (url: string) => url.replace(/([^:]\/)\/+/g, "$1");

function Info({ title, rows }: { title: string; rows: [string, ReactNode][] }) {
  return (
    <section className={CARD}>
      <h2 className="font-semibold">{title}</h2>
      <dl className="mt-3 space-y-2 text-xs">
        {rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-2 gap-2">
            <dt className="text-gray-500">{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// looks like a button, but opens a native list when clicked
function ActionSelect({ label, icon, options, onPick }: { label: string; icon: ReactNode; options: readonly string[]; onPick: (v: string) => void }) {
  return (
    <div className={ACTION}>
      {icon}
      <span>{label}</span>
      <select aria-label={label} value="" onChange={(e) => onPick(e.target.value)} className="absolute inset-0 cursor-pointer opacity-0">
        <option value="" disabled>{label}</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

export default function TicketDetails({ id }: { id: string }) {
  const [result, setResult] = useState<Awaited<ReturnType<typeof getTicket>> | null>(null);
  const [newStatus, setStatus] = useState<Status | null>(null);
  const [assignee, setAssignee] = useState("");
  const [tab, setTab] = useState<"chat" | "files">("chat");
  const [replies, setReplies] = useState<{ time: string; text: string }[]>([]);
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let ignore = false;
    getTicket(localStorage.getItem("token") ?? "", id)
      .then((r) => !ignore && setResult(r))
      .catch(() => !ignore && setResult({ ticket: null, error: "Could not load this ticket." }));
    return () => {
      ignore = true;
    };
  }, [id]);

  if (!result) return <p className="mt-6">Loading...</p>;
  const ticket: TicketDetail | null = result.ticket;
  if (!ticket) return <p className="mt-6">{result.error || "Ticket not found."}</p>;

  const number = ticket.ticket_number ?? ticket.id;
  const status = newStatus ?? (toLabel(ticket.status) as Status);
  const badge = (size: string) => <span className={`inline-block rounded-full border ${size} ${STATUS_STYLE[status] ?? ""}`}>{status}</span>;
  const attachments = ticket.attachments ?? [];
  const messages = [{ time: ticket.created_at, text: ticket.description }, ...replies];

  // adds the reply on screen only: send it to your API here
  function send(e: FormEvent) {
    e.preventDefault();
    const body = [text.trim(), file && `Attached: ${file.name}`].filter(Boolean).join("\n");
    if (!body) return;
    setReplies([...replies, { time: new Date().toISOString(), text: body }]);
    setText("");
    setFile(null);
  }

  const files = (
    <ul className="space-y-3">
      {attachments.map((f) => (
        <li key={f.id} className="flex items-center gap-3 text-xs">
          <FileText className="h-8 w-8 shrink-0 text-red-500" />
          <span className="min-w-0 flex-1"><b className="block truncate">{f.file_name}</b><span className="text-gray-500">{formatSize(f.size)}</span></span>
          <a href={fileUrl(f.url)} target="_blank" rel="noreferrer" aria-label={`Download ${f.file_name}`}><Download className="h-5 w-5" /></a>
        </li>
      ))}
      {attachments.length === 0 && <li className="text-xs text-gray-500">No attachments.</li>}
    </ul>
  );

  return (
    <div className="text-[#171c36]">
      <Link href="/settings/help-center/tickets" className="inline-flex items-center gap-2 text-lg font-medium">
        <ArrowLeft className="h-5 w-5" /> Back to Support Tickets
      </Link>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[3fr_2fr]">
        <div className="space-y-2">
          <section className={`${CARD} flex flex-wrap justify-between gap-4`}>
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-50"><TicketIcon className="h-5 w-5" /></span>
              <div className="max-w-[300px]">
                <p className="text-xs">#{number}</p>
                <h1 className="font-semibold">{ticket.subject}</h1>
                <p className="text-xs text-gray-500">{ticket.description}</p>
              </div>
            </div>
            <div className="space-y-2 text-[11px] text-gray-500">
              <div className="text-center">{badge("px-6 py-1 text-sm")}</div>
              <p>Created at<br /><b className="text-[#171c36]">{formatDate(ticket.created_at)}</b></p>
              <p>Last updated<br /><b className="text-[#171c36]">{formatDate(ticket.updated_at)}</b></p>
            </div>
          </section>

          <section className={CARD}>
            <div className="-mx-5 flex gap-12 border-b border-gray-200 px-5 text-sm">
              {([["chat", "Conversation"], ["files", `Attachments (${attachments.length})`]] as const).map(([key, name]) => (
                <button key={key} onClick={() => setTab(key)} className={`-mb-px border-b-2 pb-2 ${tab === key ? "border-[#171c36] font-semibold" : "border-transparent text-gray-500"}`}>
                  {name}
                </button>
              ))}
            </div>

            {tab === "files" ? <div className="py-4">{files}</div> : (
              <ul className="space-y-4 py-4">
                {messages.map((m, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#171c36] text-lg font-bold text-white">{ticket.creator.name[0]}</span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{ticket.creator.name} - <span className="text-xs">Seller</span></p>
                      <p className="text-xs text-gray-500">{formatDate(m.time)}</p>
                      <p className="mt-2 whitespace-pre-line rounded-xl bg-[#f1f2f8] p-3 text-xs leading-5">{m.text}</p>
                    </div>
                  </li>
                ))}
                {/* support replies: render them with the Headset icon once you have the messages endpoint */}
                {ticket.assigned_to && (
                  <li className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-50"><Headset className="h-5 w-5 text-[#171c36]" /></span>
                    {ticket.assigned_to.name} is handling this ticket
                  </li>
                )}
              </ul>
            )}

            <form onSubmit={send} className="flex gap-3">
              <div className="flex h-9 flex-1 items-center gap-2 rounded-full border border-gray-300 px-4">
                <input ref={input} aria-label="Message" value={text} onChange={(e) => setText(e.target.value)} placeholder={file ? file.name : "Type a message..."} className="w-full text-xs outline-none" />
                <label className="cursor-pointer">
                  <Paperclip className="h-4 w-4" />
                  <input type="file" aria-label="Attach file" className="sr-only" onChange={(e) => { setFile(e.target.files?.[0] ?? null); e.target.value = ""; }} />
                </label>
              </div>
              <button className="flex items-center gap-2 rounded-full bg-[#171c36] px-5 text-xs font-semibold text-white">
                <Send className="h-4 w-4" /> Send
              </button>
            </form>
          </section>
        </div>

        <div className="space-y-3">
          <Info title="Ticket Information" rows={[
            ["Ticket Id", `#${number}`],
            ["Subject", ticket.subject],
            ["Status", badge("px-3 text-[10px]")],
            ["Created At", formatDate(ticket.created_at)],
            ["Last Updated", formatDate(ticket.updated_at)],
            ["Priority", <span key="p" className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-orange-500" />{toLabel(ticket.priority)}</span>],
          ]} />
          <Info title="Related Information" rows={[
            ["Type", toLabel(ticket.type)],
            ["Category", toLabel(ticket.category)],
            ["Assigned To", assignee || ticket.assigned_to?.name || "Not assigned"],
          ]} />

          <section className={`${CARD} space-y-2`}>
            <h2 className="font-semibold">Quick Actions</h2>
            <button onClick={() => { setTab("chat"); input.current?.focus(); }} className={`${ACTION} bg-[#171c36] text-white`}>
              <Reply className="h-4 w-4" /> Reply
            </button>
            <ActionSelect label="Change Status" icon={<ChevronDown className="order-last h-4 w-4" />} options={STATUSES} onPick={(v) => setStatus(v as Status)} />
            <ActionSelect label="Assign to" icon={<UserRoundPen className="h-4 w-4" />} options={["Support Team", "Technical Team"]} onPick={setAssignee} />
            <button onClick={() => setStatus("Closed")} disabled={status === "Closed"} className={`${ACTION} disabled:opacity-50`}>
              <CircleCheck className="h-4 w-4" /> Close Ticket
            </button>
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