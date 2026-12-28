export const REFUND_STATUSES = ["completed", "pending", "rejected"] as const;
export type RefundStatus = (typeof REFUND_STATUSES)[number];

// Reason codes seen in the return requests response
export const REFUND_REASONS = {
  customer_changed_mind: "Customer changed mind",
  wrong_item: "Wrong item",
  size_mismatch: "Size mismatch",
  product_defect: "Product defect",
  not_as_described: "Not as described",
};

export type Refund = {
  id: number;
  order_id: string;
  order_date: string;
  customer: { id: number; name: string; email: string; avatar_url: string | null };
  refund_reason: string;
  refund_amount: number;
  status: RefundStatus;
  refund_date: string | null;
};

type Count = { value: number; percentage: number };

export type RefundCounts = Record<"total_refund" | "refunded_amount" | RefundStatus, Count>;

export type RefundFilters = {
  status?: string;
  reason?: string;
  search?: string;
  from_date?: string;
  to_date?: string;
};
