import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { deleteNotification, getNotifications, getUnreadCount, markAllRead, markRead } from "@/services/notifications"

export function useNotifications(open: boolean) {
  const client = useQueryClient()
  const onSuccess = () => client.invalidateQueries({ queryKey: ["notifications"] })

  return {
    list: useQuery({ queryKey: ["notifications", "list"], queryFn: getNotifications, enabled: open, staleTime: 30_000 }),
    count: useQuery({ queryKey: ["notifications", "count"], queryFn: getUnreadCount, refetchInterval: 60_000 }),
    read: useMutation({ mutationFn: markRead, onSuccess }),
    readAll: useMutation({ mutationFn: markAllRead, onSuccess }),
    remove: useMutation({ mutationFn: deleteNotification, onSuccess }),
  }
}