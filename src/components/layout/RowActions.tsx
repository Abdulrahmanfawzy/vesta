"use client";

import { useState, useTransition } from "react";
import { Check, X } from "lucide-react";
import { Tooltip } from "@/components/ui/tooltip";
import type { ActionResult } from "@/features/shared/action/patchStatus";

type Props = {
  status: string;
  approve: () => Promise<ActionResult>;
  reject: () => Promise<ActionResult>;
};

const button = "cursor-pointer disabled:cursor-not-allowed disabled:opacity-40";

export default function RowActions({ status, approve, reject }: Props) {
  const [saving, startTransition] = useTransition();
  const [error, setError] = useState<string>();
  const disabled = saving || status.toLowerCase() !== "pending";

  function run(action: Props["approve"]) {
    setError(undefined);
    startTransition(async () => {
      const result = await action();
      setError(result.error);
    });
  }

  return (
    <div>
      <div className="flex items-center justify-center gap-2">
        <Tooltip label="Approve">
          <button type="button" aria-label="Approve" disabled={disabled} onClick={() => run(approve)} className={`${button} text-[#51E247CC]`}>
            <Check className="size-5" strokeWidth={3} />
          </button>
        </Tooltip>
        <Tooltip label="Reject">
          <button type="button" aria-label="Reject" disabled={disabled} onClick={() => run(reject)} className={`${button} text-[#E80000CC]`}>
            <X className="size-5" strokeWidth={3} />
          </button>
        </Tooltip>
      </div>
      {error && <p role="alert" className="mt-1 text-xs whitespace-normal text-status-rejected">{error}</p>}
    </div>
  );
}
