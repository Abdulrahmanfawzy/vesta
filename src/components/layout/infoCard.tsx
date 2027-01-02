import type { ReactNode } from "react";

type Props = { title: string; icon?: ReactNode; className?: string; children: ReactNode };

export default function InfoCard({ title, icon, className = "", children }: Props) {
  return (
    <article className={`min-h-[275px] w-[330px] rounded-[40px] border border-card-border p-4 shadow-[0_0_4px_rgba(0,0,0,0.4)] ${className}`}>
      <div className={`flex min-h-16 items-center gap-10 ${icon ? "" : "justify-center"}`}>
        {icon}
        <h2 className="text-2xl font-medium">{title}</h2>
      </div>
      <div className="mt-5 space-y-2.5 text-lg">{children}</div>
    </article>
  );
}
