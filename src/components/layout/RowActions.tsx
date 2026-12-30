"use client";

import { Check, X } from "lucide-react";
import { Tooltip } from "@/components/ui/tooltip";

type Props = { status: string };

export default function RowActions({ status }: Props) {
  const isPending = status.toLowerCase() === "pending";

  return (
    <div className="flex items-center justify-center gap-2">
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
