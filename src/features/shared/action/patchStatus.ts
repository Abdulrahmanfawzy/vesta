import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

const BASE_URL = process.env.API_BASE_URL ?? "https://smart-returns.huma-volve.com/api";

export type ActionResult = { error?: string };

export async function patchStatus(path: string, status: string): Promise<ActionResult> {
  // Temporary: token is set manually in a cookie until login is ready
  const token = (await cookies()).get("owner_token")?.value;

  try {
    const res = await fetch(`${BASE_URL}${path}/status`, {
      method: "PATCH",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => null);
      return { error: body?.message ?? `Request failed (${res.status})` };
    }
  } catch {
    return { error: "Could not reach the server." };
  }

  revalidatePath("/returns", "layout"); // reload the table with the new status
  return {};
}
