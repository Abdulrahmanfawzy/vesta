"use client";

import { FormEvent, useState } from "react";
import { createTicket } from "../actions";

const FIELD = "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2";

type Props = { onClose: () => void; onCreated: () => void };

export default function NewTicketModal({ onClose, onCreated }: Props) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    
    const files = (form.getAll("attachments[]") as File[]).filter((f) => f.size > 0);
    form.delete("attachments[]");
    files.forEach((f) => form.append("attachments[]", f));


    if (files.reduce((sum, f) => sum + f.size, 0) > 9 * 1024 * 1024) {
      setError("Attachments must be 9 MB or less in total.");
      return;
    }

    setSending(true);
    setError("");
    try {
      const res = await createTicket(localStorage.getItem("token") ?? "", form);
      if (res.error) setError(res.error);
      else onCreated();
    } catch {
      setError("Could not create your ticket.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-ticket-title"
        onSubmit={handleSubmit}
        className="max-h-full w-full max-w-md space-y-4 overflow-y-auto rounded-2xl bg-white p-6 text-sm"
      >
        <h2 id="new-ticket-title" className="text-lg font-semibold">New Ticket</h2>

        <label className="block">
          Subject
          <input name="subject" required autoFocus className={FIELD} />
        </label>

        <label className="block">
          Category
          <input name="category" required defaultValue="returns" className={FIELD} />
        </label>

        <label className="block">
          Description
          <textarea name="description" required rows={4} className={FIELD} />
        </label>

        <label className="block">
          Attachments (optional)
          <input type="file" name="attachments[]" multiple className={FIELD} />
        </label>

        {error && <p role="alert" className="text-red-600">{error}</p>}

        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} disabled={sending} className="rounded-lg border border-gray-400 px-4 py-2">
            Cancel
          </button>
          <button type="submit" disabled={sending} className="rounded-lg bg-[#171c36] px-4 py-2 font-semibold text-white disabled:opacity-50">
            {sending ? "Creating..." : "Create Ticket"}
          </button>
        </div>
      </form>
    </div>
  );
}