"use client";

import { ChangeEvent, useEffect, useState } from "react";

import UploadCard, { Upload } from "./UploadCard";
import Image from "next/image";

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
  <div key={title} className="flex w-full items-center justify-between border-b border-border text-2xl py-4">
    <span className="text-xl font-normal leading-[200%] tracking-[-0.011em]">
      {title}
    </span>
    <label className="cursor-pointer rounded p-1 focus-within:outline-2">
      <Image src="/icons/upload.svg" alt="" width={40} height={40} />
      <input type="file" accept="application/pdf" className="sr-only"
        aria-label={`Upload PDF for ${title}`} onChange={(e) => pick(title, e)} />
    </label>
  </div>
))}
    </>
  );
}