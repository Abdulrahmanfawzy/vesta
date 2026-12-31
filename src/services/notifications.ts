
import { AppNotification } from "@/types/notifications"
import { apiGet, apiSend } from "./api"

export const getNotifications = () => apiGet<AppNotification[]>("notifications", new URLSearchParams())
export const getUnreadCount = () => apiGet<{ unread_count: number }>("notifications/count", new URLSearchParams())
export const markRead = (id: number) => apiSend(`notifications/${id}/read`, "PATCH")
export const markAllRead = () => apiSend("notifications/read-all", "PATCH")
export const deleteNotification = (id: number) => apiSend(`notifications/${id}`, "DELETE")