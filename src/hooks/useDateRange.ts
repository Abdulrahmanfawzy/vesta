import { useSearchParams } from "next/navigation"

export function useDateRange() {
  const searchParams = useSearchParams()
  return { from: searchParams.get("from") ?? undefined, to: searchParams.get("to") ?? undefined }
}