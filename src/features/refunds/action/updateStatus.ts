"use server";

import { patchStatus } from "@/features/shared/action/patchStatus";

export async function updateRefundStatus(id: number, decision: "approve" | "reject") {
  return patchStatus(`/refunds/${Number(id)}`, decision === "approve" ? "completed" : "failed");
}
