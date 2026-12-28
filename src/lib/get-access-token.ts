import { cookies, headers } from "next/headers";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function getAccessToken() {
  const req = { headers: await headers(), cookies: await cookies() };
  const token = await getToken({ req: req as unknown as NextRequest });
  return token?.accessToken ?? null;
}
