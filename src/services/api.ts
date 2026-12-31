export async function apiGet<T>(path: string, params: URLSearchParams): Promise<T> {
  const res = await fetch(`/api/proxy/${path}?${params}`)
  if (!res.ok) throw new Error("Request failed")
  const json: { data: T } = await res.json()
  return json.data
}

export async function apiSend(path: string, method: "PATCH" | "DELETE") {
  const res = await fetch(`/api/proxy/${path}`, { method })
  if (!res.ok) throw new Error("Request failed")
}