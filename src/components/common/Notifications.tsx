"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Bell, Trash ,Check} from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useNotifications } from "@/hooks/useNotifications"
import { AppNotification } from "@/types/notifications"


export default function Notifications() {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const { list, count, read, readAll, remove } = useNotifications(open)
  const unread = count.data?.unread_count ?? 0

  const openItem = (item: AppNotification) => {
    if (!item.is_read) read.mutate(item.id)
    setOpen(false)
    router.push(item.action_url)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button type="button" aria-label="Notifications" className="relative grid size-11 place-items-center rounded-full border border-primary">
          <Bell className="size-5" />
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-red text-xs text-white">{unread}</span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0 bg-white">
        <div className="flex items-center justify-between border-b border-neutral-lighter p-3">
          <h2 className="font-semibold text-primary">Notifications</h2>
          <button type="button" onClick={() => readAll.mutate()} disabled={unread === 0} className="text-sm text-secondary disabled:opacity-50">
            Mark all as read
          </button>
        </div>
        <ul className="max-h-96 overflow-y-auto">
          {list.isPending && <li className="p-3 text-sm text-gray">Loading...</li>}
          {list.isError && <li className="p-3 text-sm text-red">Failed to load</li>}
          {list.data?.length === 0 && <li className="p-3 text-sm text-gray">No notifications</li>}
          {list.data?.map((item) => (
            <li key={item.id} className={`flex gap-2 border-b border-neutral-lighter p-3 ${item.is_read ? "" : "bg-secondary-50"}`}>
              <button type="button" onClick={() => openItem(item)} className="flex-1 text-left">
                <strong className="block text-sm text-primary">{item.title}</strong>
                <span className="block text-xs text-gray">{item.body}</span>
                <span className="text-xs text-gray-light">{item.time_ago}</span>
              </button>
              <div className="flex flex-col gap-2 self-start text-gray">
  {!item.is_read && (
    <button type="button" aria-label="Mark as read" onClick={() => read.mutate(item.id)} className="cursor-pointer hover:text-primary">
      <Check className="size-4" />
    </button>
  )}
  <button type="button" aria-label="Delete notification" onClick={() => remove.mutate(item.id)} className="cursor-pointer hover:text-red">
    <Trash className="size-4" />
  </button>
</div>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  )
}