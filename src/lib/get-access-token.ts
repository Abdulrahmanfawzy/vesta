import { headers } from "next/headers";
import { getToken } from "next-auth/jwt";

export async function getAccessToken() {
  const token = await getToken({
    req: { headers: await headers() },
    secret: process.env.AUTH_SECRET!,
    secureCookie: process.env.NODE_ENV === "production",
  });

  return (token?.accessToken as string | undefined) ?? null;
}
