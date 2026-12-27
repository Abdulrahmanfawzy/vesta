import type { ReactNode } from "react"

type CardProps = { title: string; children: ReactNode; className?: string }

export default function Card({ title, children, className = "" }: CardProps) {
  return (
    <section className={`rounded-30 border border-neutral-lighter p-6  ${className}`}>
      <h2 className="mb-6 text-center text-2xl uppercase text-primary text-shadow-[0_2px_4px_rgb(0_0_0/0.25)]">{title}</h2>
      {children}
    </section>
  )
}