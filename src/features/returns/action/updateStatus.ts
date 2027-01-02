"use server";

import { patchStatus } from "@/features/shared/action/patchStatus";

export async function updateReturnStatus(id: number, decision: "approve" | "reject") {
  return patchStatus(`/return-requests/${Number(id)}`, decision === "approve" ? "approved" : "rejected");
}
