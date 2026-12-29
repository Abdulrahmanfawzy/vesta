"use client";

import { ChangeEvent, useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import UploadCard, { Upload } from "./UploadCard";
import { getPolicies, uploadPolicy } from "./actions";

// "type" is the last part of the upload URL.
const POLICIES = [
  { key: "return_policy", type: "return-policy", title: "Return policy" },
  { key: "return_period", type: "return-period", title: "Return period" },
  { key: "conditions", type: "conditions", title: "Accepted return conditions" },
  { key: "refund_policy", type: "refund-policy", title: "Refund policy" },
  { key: "exchange_policy", type: "exchange-policy", title: "Exchange policy" },
  { key: "shipping_policy", type: "shipping-policy", title: "Who pays return shipping?" },
] as const;

type Policy = (typeof POLICIES)[number];
type PolicyUrls = Partial<Record<Policy["key"], string | null>>;

const getToken = () =>
  (localStorage.getItem("token") ?? "")
    .replace(/^"|"$/g, "")
    .replace(/^Bearer\s+/i, "")
    .trim();

export default function ReturnPolicies() {
  const [initialUrls, setInitialUrls] = useState<PolicyUrls>({});
  const [uploaded, setUploaded] = useState<PolicyUrls>({});
  const [upload, setUpload] = useState<Upload | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const urls: PolicyUrls = { ...initialUrls, ...uploaded };

  useEffect(() => {
    getPolicies(getToken()).then((result) => {
      console.log("Policies data:", result.data);

      if (result.error) {
        setError(result.error);
        toast.error(result.error, { id: "policies" });
        return;
      }

      setInitialUrls(result.data);
      toast.success("Policies loaded", { id: "policies" });
    });
  }, []);

  async function pick({ key, type, title }: Policy, e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setError("");
    setBusy(true);
    setUpload({ title, size: file.size, progress: 50 });

    try {
      const body = new FormData();
      body.append("file", file);
      const result = await uploadPolicy(type, getToken(), body);
      console.log("Upload result:", result);
      if (result.error) throw new Error(result.error);

      setUploaded((current) => ({ ...current, [key]: result.url }));
      setUpload({ title, size: file.size, progress: 100 });
      toast.success(`${title} uploaded`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Upload failed.";
      setUpload(null);
      setError(message);
      toast.error(message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {upload && <UploadCard upload={upload} onClose={() => setUpload(null)} />}
      {error && <p role="alert" className="py-2 text-red-600">{error}</p>}

      {POLICIES.map((policy) => (
        <div key={policy.key} className="flex w-full items-center justify-between border-b border-border py-4">
          <span className="text-xl font-normal leading-[200%] tracking-[-0.011em]">
            {policy.title}
          </span>

          <div className="flex items-center gap-4">
            {urls[policy.key] && (
              <a
                href={urls[policy.key]!}
                onClick={(e) => {
                  e.currentTarget.href = `${urls[policy.key]}?v=${Date.now()}`;
                }}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                View
              </a>
            )}
            <label className="cursor-pointer rounded p-1 focus-within:outline-2">
              <Image src="/icons/upload.svg" alt="" width={40} height={40} />
              <input
                type="file"
                accept="application/pdf"
                className="sr-only"
                disabled={busy}
                aria-label={`Upload PDF for ${policy.title}`}
                onChange={(e) => pick(policy, e)}
              />
            </label>
          </div>
        </div>
      ))}
    </>
  );
}