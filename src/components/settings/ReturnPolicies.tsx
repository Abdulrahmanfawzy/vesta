"use client";

import { ChangeEvent, useEffect, useState } from "react";
import { FileUp } from "lucide-react";
import UploadCard, { Upload } from "./UploadCard";

const POLICIES = [
  "Return policy", "Return period", "Accepted return conditions",
  "Refund policy", "Exchange policy", "Who pays return shipping?",
];

export default function ReturnPolicies() {
  const [upload, setUpload] = useState<Upload | null>(null);
  const running = upload !== null && upload.progress < 100;

  // Simulated progress. Replace with your real upload request.
  useEffect(() => {
    if (!running) return;
    const id = setInterval(
      () => setUpload((u) => u && { ...u, progress: Math.min(u.progress + 10, 100) }), 300);
    return () => clearInterval(id);
  }, [running]);

  function pick(title: string, e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setUpload({ title, size: file.size, progress: 0 });
    e.target.value = "";
  }

  return (
    <>
      {upload && <UploadCard upload={upload} onClose={() => setUpload(null)} />}
      {POLICIES.map((title) => (
        <div key={title} className="flex w-full items-center justify-between border-b border-border py-4">
          {title}
          <label className="cursor-pointer rounded p-1 focus-within:outline-2">
            <FileUp size={22} />
            <input type="file" accept="application/pdf" className="sr-only"
              aria-label={`Upload PDF for ${title}`} onChange={(e) => pick(title, e)} />
          </label>
        </div>
      ))}
    </>
  );
}