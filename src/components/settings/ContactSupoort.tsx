"use client";

import { FormEvent, useEffect, useState } from "react";
import { getContactCategories, getContactChannels, sendContactMessage } from "./actions";
import type { ContactChannel, ContactMessage } from "./types";

const FIELD =
  "mt-3 block w-full rounded-[10px] border border-[#c9c9c9] bg-white px-4 text-sm font-normal placeholder:text-[#a3a3a3] focus:outline-2 focus:outline-[#171c36]";

const CARD = "rounded-[32px] border border-[#efefef] bg-white p-8 shadow-[0_0_6px_rgba(0,0,0,0.04)]";

const ICONS = {
  // envelope with a dot
  mail: (
    <>
      <path d="M21 11V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h9" />
      <path d="m3.5 7 8.5 6 8.5-6" />
      <circle cx="19" cy="17" r="3" fill="currentColor" stroke="none" />
    </>
  ),
  // two speech bubbles
  chat: (
    <>
      <path d="M15 11a2 2 0 0 1-2 2H7l-4 3V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" />
      <path d="M18 9h1a2 2 0 0 1 2 2v10l-4-3h-6a2 2 0 0 1-2-2" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1z" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l3 2" />
    </>
  ),
};

function IconBox({ icon, className }: { icon: keyof typeof ICONS; className: string }) {
  return (
    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-[10px] shadow-[0_3px_4px_rgba(0,0,0,0.15)] ${className}`}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        {ICONS[icon]}
      </svg>
    </span>
  );
}

// the API sends "icons/email.svg", "icons/chat.svg"... so pick our matching icon
function iconFor(path: string): keyof typeof ICONS {
  if (path.includes("email")) return "mail";
  if (path.includes("chat")) return "chat";
  if (path.includes("phone")) return "phone";
  return "clock";
}

function Channel({ channel }: { channel: ContactChannel }) {
  const { label, value, action_url } = channel;
  const icon = iconFor(channel.icon ?? "");
  const color =
    icon === "chat" ? "bg-[#fdf1ee] text-[#f08a6c]"
    : icon === "mail" ? "bg-[#efefef] text-[#f08a6c]"
    : "bg-[#efefef] text-[#555]";
  const isChat = icon === "chat";

  return (
    <div className="flex flex-wrap items-center gap-5">
      <IconBox icon={icon} className={color} />
      <div>
        {label && <h3 className="text-sm font-bold">{label}</h3>}
        <p className="text-[13px] text-[#555]">
          {action_url && !isChat ? <a href={action_url}>{value}</a> : value}
        </p>
      </div>
      {action_url && isChat && (
        <a href={action_url} target="_blank" rel="noreferrer" className="ml-auto text-sm font-bold hover:underline">
          {label}
        </a>
      )}
    </div>
  );
}

export default function ContactSupport() {
  const [toast, setToast] = useState<{ text: string; ok: boolean } | null>(null);
  const [sending, setSending] = useState(false);
  const [channels, setChannels] = useState<ContactChannel[]>([]);
  const [status, setStatus] = useState("Loading...");

  const [categories, setCategories] = useState<{ value: string; label: string }[]>([]);

  useEffect(() => {
    getContactCategories(localStorage.getItem("token") ?? "")
      .then(({ categories, error }) => {
        setCategories(categories);
        if (error) setToast({ text: error, ok: false });
      })
      .catch(() => setToast({ text: "Could not load the categories.", ok: false }));
  }, []);

  useEffect(() => {
    getContactChannels(localStorage.getItem("token") ?? "")
      .then(({ channels, error }) => {
        setChannels(channels);
        setStatus(error);
      })
      .catch(() => setStatus("Couldn’t load the contact details."));
  }, []);

  // hide the toast after 3 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as ContactMessage;

    setSending(true);
    setToast(null);
    try {
      const { error } = await sendContactMessage(localStorage.getItem("token") ?? "", data);
      if (error) {
        setToast({ text: error, ok: false });
        return;
      }
      setToast({ text: "Message sent successfully.", ok: true });
      form.reset();
    } catch {
      setToast({ text: "Could not send your message.", ok: false });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="mt-6 grid max-w-[980px] items-start gap-[30px] text-[#171c36] lg:grid-cols-[229fr_327fr]">
      <section className={CARD}>
        <h2 className="text-[22px] font-medium">Get in Touch</h2>
        <p className="mt-6 max-w-[290px] text-sm leading-6 text-[#555]">
          Our support team is here to help you with any questions or issues
        </p>

        <div className="mt-16 space-y-12">
          {status && <p className="text-sm text-[#555]">{status}</p>}
          {channels.map((c) => (
            <Channel key={c.id} channel={c} />
          ))}
        </div>
      </section>

      <section className={CARD}>
        <h2 className="text-[22px] font-medium">Send us a message</h2>

        <form onSubmit={send} className="mt-7 text-base font-medium">
          <label className="block">
            Subject
            <input name="subject" required placeholder="How can we help you?" className={`${FIELD} h-12`} />
          </label>

          <label className="mt-6 block">
            Category
            <span className="relative block">
              <select name="category" required defaultValue="" className={`${FIELD} h-12 appearance-none invalid:text-[#a3a3a3]`}>
                <option value="" disabled>Select a category</option>
                {categories.map((c) => (
                  <option key={c.value} value={c.value} className="text-[#171c36]">{c.label}</option>
                ))}
              </select>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#888]">
                <path d="m5 9 7 7 7-7" />
              </svg>
            </span>
          </label>

          <label className="mt-6 block">
            Message
            <textarea name="message" required placeholder="Describe your issue ....." className={`${FIELD} h-[92px] resize-none py-2`} />
          </label>

          <button disabled={sending} className="mx-auto mt-6 block disabled:opacity-50 h-11 w-full max-w-[250px] rounded-[14px] bg-[#171c36] text-sm font-bold text-white">
            {sending ? "Sending..." : "Send Message"}
          </button>
        </form>
      </section>

      <div role="status" className="fixed right-4 top-4 z-50">
        {toast && (
          <p className={`rounded-[14px] px-5 py-3 text-sm font-bold text-white shadow-lg ${toast.ok ? "bg-green-600" : "bg-red-600"}`}>
            {toast.text}
          </p>
        )}
      </div>
    </div>
  );
}