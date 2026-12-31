import { cookies } from "next/headers"
import type { NextRequest } from "next/server"

 async function handler(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params
  const token = (await cookies()).get("token")?.value ?? process.env.TOKEN
  const url = `${process.env.API}${path.join("/")}${request.nextUrl.search}`

  const res = await fetch(url, {
    cache: "no-store",
    headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
    method: request.method,
  })

  return new Response(res.body, { status: res.status, headers: { "Content-Type": "application/json" } })
}

export { handler as GET, handler as PATCH, handler as DELETE }
