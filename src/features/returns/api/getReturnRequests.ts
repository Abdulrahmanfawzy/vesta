import type { Paginated, ReturnRequest, ReturnStatus } from "../types";

const BASE_URL = process.env.API_BASE_URL ?? "https://smart-returns.huma-volve.com/api";

type ApiReturnRequest = {
  id: number;
  rma_no: string;
  order_id: number;
  created_at: string;
  reason_code: string;
  reason_text: string;
  status: ReturnStatus;
  items: {
    order_item_id: number;
    product_id: number;
    variant_id: number;
    product_image_url: string | null;
    quantity: number;
    unit_price: string;
  }[];
};

type ApiResponse = {
  success: boolean;
  message: string;
  data: {
    items: ApiReturnRequest[];
    pagination: {
      current_page: number;
      per_page: number;
      total: number;
      last_page: number;
      from: number | null;
      to: number | null;
    };
  };
};

// "customer_changed_mind" -> "Customer changed mind"
function formatReason(code: string) {
  const text = code.replaceAll("_", " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function toReturnRequest(r: ApiReturnRequest): ReturnRequest {
  // The table has one row per request, so show the first item and count the rest
  const [first] = r.items;

  return {
    id: String(r.id),
    rmaNo: r.rma_no,
    orderId: String(r.order_id),
    itemId: first ? String(first.order_item_id) : "-",
    extraItems: Math.max(r.items.length - 1, 0),
    image: first?.product_image_url ?? null,
    requestDate: r.created_at,
    reason: formatReason(r.reason_code),
    status: r.status,
    productId: first?.product_id ?? null,
    unitPrice: first ? Number(first.unit_price) : null,
    note: r.reason_text,
  };
}

export async function getReturnRequests({
  status,
  page,
}: {
  status?: ReturnStatus;
  page: number;
}): Promise<Paginated<ReturnRequest>> {
  const params = new URLSearchParams({ page: String(page) });
  if (status) params.set("status", status);

  const res = await fetch(`${BASE_URL}/return-requests?${params}`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`Failed to load return requests (${res.status})`);

  const { data }: ApiResponse = await res.json();
  const { items, pagination } = data;

  return {
    items: items.map(toReturnRequest),
    page: pagination.current_page,
    lastPage: pagination.last_page,
    from: pagination.from ?? 0,
    to: pagination.to ?? 0,
    total: pagination.total,
  };
}
