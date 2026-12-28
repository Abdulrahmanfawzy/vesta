"use client";

import Link from "next/link";
import { Check, Eye, X } from "lucide-react";
import { Tooltip } from "@/components/ui/tooltip";

// detailsHref is optional because some details pages don't exist yet
type Props = { status: string; detailsHref?: string };

export default function RowActions({ status, detailsHref }: Props) {
  const isPending = status.toLowerCase() === "pending";
  const eye = <Eye className="size-5" />;

  return (
    <div className="flex items-center justify-center gap-2">
      <Tooltip label="View Details">
        {detailsHref ? (
          <Link href={detailsHref} aria-label="View Details" className="text-primary-500">
            {eye}
          </Link>
        ) : (
          <button type="button" aria-label="View Details" className="cursor-pointer text-primary-500">
            {eye}
          </button>
        )}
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
