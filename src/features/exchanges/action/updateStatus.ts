"use server";

import { patchStatus } from "@/features/shared/action/patchStatus";

export async function updateExchangeStatus(id: number, decision: "approve" | "reject") {
  return patchStatus(`/exchanges/${Number(id)}`, decision === "approve" ? "approved" : "rejected");
}
