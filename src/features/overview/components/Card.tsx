import type { ReactNode } from "react"

type CardProps = { title: string; children: ReactNode; className?: string }

export default function Card({ title, children, className = "" }: CardProps) {
  return (
    <section className={`rounded-30 border border-neutral-lighter bg-white p-6 shadow-subtle ${className}`}>
      <h2 className="mb-6 text-center text-xl uppercase text-primary">{title}</h2>
      {children}
    </section>
  )
}