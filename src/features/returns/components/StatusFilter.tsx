"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RETURN_STATUSES, STATUS_LABELS } from "../types";

export default function StatusFilter({ value }: { value?: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function onChange(status: string) {
    // Changing the filter resets to the first page, so "page" is not kept
    const query = status === "all" ? "" : `?status=${status}`;
    startTransition(() => router.push(`/returns/requests${query}`));
  }

  return (
    <Select value={value ?? "all"} onValueChange={onChange} disabled={pending}>
      <SelectTrigger aria-label="Filter by status" className="w-full rounded-[14px] border-neutral-700 ps-7 pe-5 text-base text-neutral-900 data-[size=default]:h-[50px] sm:w-[326px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All Status</SelectItem>
        {RETURN_STATUSES.map((s) => (
          <SelectItem key={s} value={s}>{STATUS_LABELS[s]}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
