export const EXCHANGE_STATUSES = ["completed", "pending", "rejected"] as const;
export type ExchangeStatus = (typeof EXCHANGE_STATUSES)[number];

export type Exchange = {
  id: number;
  exchange_id: string;
  order_id: string;
  product_delivered: string;
  requested_product: string;
  buyer: { id: number; name: string; email: string };
  price_difference: string;
  stock_availability: string;
  exchange_reason: string;
  buyer_notes: string | null;
  photos: string[];
  exchange_settings_status: string;
  status: ExchangeStatus;
};
