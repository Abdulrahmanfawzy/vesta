export const RETURN_STATUSES = ["pending", "approved", "rejected", "in_transit", "refunded", "cancelled"] as const;
export type ReturnStatus = (typeof RETURN_STATUSES)[number];

export const STATUS_LABELS: Record<ReturnStatus, string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  in_transit: "In transit",
  refunded: "Refunded",
  cancelled: "Cancelled",
};

export type ReturnRequest = {
  id: string;
  rmaNo: string;
  orderId: string;
  itemId: string;
  extraItems: number;
  productId: number | null;
  unitPrice: number | null;
  note: string;
  image: string | null;
  requestDate: string;
  reason: string;
  status: ReturnStatus;
};

export type Paginated<T> = {
  items: T[];
  page: number;
  lastPage: number;
  from: number;
  to: number;
  total: number;
};
