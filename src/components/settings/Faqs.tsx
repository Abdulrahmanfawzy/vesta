"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getFaqs, getFaqsByCategory } from "./actions";
import type { Faq } from "./types";

const CATEGORIES = [
  "All",
  "Returns",
  "Refunds",
  "Reports",
  "Account",
  "Integrations",
  "Billing",
] as const;

type Category = (typeof CATEGORIES)[number];

export default function Faqs() {
  const [category, setCategory] = useState<Category>("All");
  const [openId, setOpenId] = useState<number | null>(null);
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // "All" and a single category use different requests
  useEffect(() => {
    let ignore = false; // skip the answer of a category you already left
    const token = localStorage.getItem("token") ?? "";
    const request =
      category === "All" ? getFaqs(token) : getFaqsByCategory(token, category);

    setLoading(true);
    setError("");
    request
      .then(({ faqs, error }) => {
        if (ignore) return;
        setFaqs(faqs);
        setError(error);
      })
      .catch(() => !ignore && setError("Couldn’t load the questions."))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, [category]);

  return (
    <div className="flex flex-col gap-6 text-[#171c36] md:flex-row">
      <aside className="shrink-0 md:w-44">
        <h2 className="mb-4 text-base font-bold">Categories</h2>
        <ul className="flex flex-wrap gap-2 md:flex-col md:gap-3">
          {CATEGORIES.map((item) => (
            <li key={item}>
              <button
                type="button"
                aria-pressed={category === item}
                onClick={() => {
                  setCategory(item);
                  setOpenId(null);
                }}
                className={`h-10 rounded-lg border px-4 text-sm font-bold focus-visible:outline-2 focus-visible:outline-[#e8806f] md:w-32 ${
                  category === item
                    ? "border-[#fbded8] bg-[#fdf1ee] text-[#e8806f]"
                    : "border-transparent hover:bg-[#fdf1ee]"
                } ${item === "All" ? "text-center" : "text-left"}`}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <section className="flex flex-1 flex-col border-gray-300 md:border-l-2 md:pl-6">
        <h2 className="mb-6 text-lg font-bold">Frequently Asked Questions</h2>

        {loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : error ? (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        ) : faqs.length === 0 ? (
          <p className="text-sm text-gray-500">No questions in this category yet.</p>
        ) : (
          <ul className="space-y-3">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-${faq.id}`;

              return (
                <li key={faq.id} className="rounded-[10px] border border-[#c9c9c9] bg-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex min-h-12 w-full items-center justify-between gap-4 rounded-[10px] px-4 py-3 text-left text-sm font-semibold focus-visible:outline-2 focus-visible:outline-[#e8806f]"
                  >
                    {faq.question}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className={`h-5 w-5 shrink-0 text-gray-400 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path d="m5 9 7 7 7-7" />
                    </svg>
                  </button>
                  <p id={panelId} hidden={!isOpen} className="px-4 pb-3 text-sm text-gray-600">
                    {faq.answer}
                  </p>
                </li>
              );
            })}
          </ul>
        )}

        <div className="mt-16 text-sm">
          <p className="font-semibold">Still have questions?</p>
          <p className="text-gray-400">
            Contact our{" "}
            <Link
              href="/settings/help-center/contact-support"
              className="text-[#e8806f] hover:underline"
            >
              support team
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}