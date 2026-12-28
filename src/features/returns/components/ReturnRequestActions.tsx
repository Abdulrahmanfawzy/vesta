"use client";

import Link from "next/link";
import { Check, Eye, X } from "lucide-react";
import { Tooltip } from "@/components/ui/tooltip";
import type { ReturnStatus } from "../types";

type Props = { id: string; status: ReturnStatus; query: string };

export default function ReturnRequestActions({ id, status, query }: Props) {
  const isPending = status === "pending";

  return (
    <div className="flex items-center justify-center gap-3">
      <Tooltip label="View Details">
        <Link href={`/returns/requests/${id}?${query}`} aria-label="View Details" className="text-primary-500">
          <Eye className="size-5" />
        </Link>
      </Tooltip>

      {/* TODO: connect approve and reject when their endpoints are ready */}
      <Tooltip label="Approve">
        <button type="button" aria-label="Approve" disabled={!isPending} className="cursor-pointer text-[#51E247CC] disabled:cursor-not-allowed disabled:opacity-40">
          <Check className="size-5" strokeWidth={3} />
        </button>
      </Tooltip>

      <Tooltip label="Reject">
        <button type="button" aria-label="Reject" disabled={!isPending} className="cursor-pointer text-[#E80000CC] disabled:cursor-not-allowed disabled:opacity-40">
          <X className="size-5" strokeWidth={3} />
        </button>
      </Tooltip>
    </div>
  );
}
