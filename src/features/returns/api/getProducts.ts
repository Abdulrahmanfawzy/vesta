const BASE_URL = process.env.API_BASE_URL ?? "https://smart-returns.huma-volve.com/api";
import { cookies } from "next/headers";

type ApiProductReturns = {
  product_id: number;
  product_name: string;
  product_image_url: string | null;
};

// Temporary source: an analytics endpoint, used only for the product name and image
export async function getProduct(productId: number) {
  // A wide date range, so any product with returns is included
  const params = new URLSearchParams({
    period: "custom",
    from_date: "2020-01-01",
    to_date: new Date().toISOString().slice(0, 10),
  });

  // Temporary: token is set manually in a cookie until login is ready
const token = (await cookies()).get("owner_token")?.value;

  console.log("token loaded:", Boolean(token), "length:", token?.length ?? 0); // Temporary

  const res = await fetch(`${BASE_URL}/analytics/returns-by-product?${params}`, {
    headers: {
      Accept: "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  console.log("product request status", res.status); // Temporary
  if (!res.ok) return null;

  const { data }: { data: ApiProductReturns[] } = await res.json();

  console.log("looking for", productId, "found ids:", data.map((p) => p.product_id).join(", ")); // Temporary

  console.log("looking for", productId, "in", data.map((p) => p.product_id)); // Temporary

  return data.find((product) => product.product_id === productId) ?? null;
}