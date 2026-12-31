"use client"

import * as React from "react"
import { format, parseISO } from "date-fns"
import { CalendarIcon, Trash } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { useRouter } from "nextjs-toploader/app"
import type { VariantProps } from "class-variance-authority"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Button, buttonVariants } from "@/components/ui/button"

type FromToDateFilterProps = {
  prefix?: string
  size?: VariantProps<typeof buttonVariants>["size"]
  className?: string
}

export function FromToDateFilter({ prefix, size, className = "" }: FromToDateFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const key = prefix ? `${prefix}-` : ""

  const [from, setFrom] = React.useState<Date | undefined>(() => {
    const value = searchParams.get(`${key}from`)
    return value ? parseISO(value) : undefined
  })

  const [to, setTo] = React.useState<Date | undefined>(() => {
    const value = searchParams.get(`${key}to`)
    return value ? parseISO(value) : undefined
  })

  const updateParams = (nextFrom?: Date, nextTo?: Date) => {
    const params = new URLSearchParams(searchParams.toString())

    if (nextFrom) params.set(`${key}from`, format(nextFrom, "yyyy-MM-dd"))
    else params.delete(`${key}from`)

    if (nextTo) params.set(`${key}to`, format(nextTo, "yyyy-MM-dd"))
    else params.delete(`${key}to`)

    router.replace(`?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="flex gap-2">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size={size} className={`${className} justify-start font-normal tabular-nums`}>
            <CalendarIcon />
            {from ? format(from, "LLL dd, y") : <span>From</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 bg-white" align="start">
          <Calendar
            mode="single"
            selected={from}
            onSelect={(date) => {
              setFrom(date)
              updateParams(date, to)
            }}
          />
        </PopoverContent>
      </Popover>
      <p className="self-center font-medium">:</p>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size={size} className={`${className} justify-start font-normal tabular-nums`}>
            <CalendarIcon />
            {to ? format(to, "LLL dd, y") : <span>To</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 bg-white" align="start">
          <Calendar
            mode="single"
            selected={to}
            onSelect={(date) => {
              setTo(date)
              updateParams(from, date)
            }}
            disabled={from ? { before: from } : undefined}
          />
        </PopoverContent>
      </Popover>
      <Button
        variant="outline"
        size="icon-sm"
        className="self-center"
        aria-label="Clear dates"
        onClick={() => {
          setFrom(undefined)
          setTo(undefined)
          updateParams()
        }}
      >
        <Trash />
      </Button>
    </div>
  )
}