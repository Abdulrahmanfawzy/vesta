import { Bell } from "lucide-react";

export default function PageHeader({ title }: { title: string }) {
  return (
    <header className="flex items-center justify-between">
      <h1 className="text-2xl font-bold">{title}</h1>
      <div className="flex items-center gap-3">
        <button aria-label="Notifications" className="rounded-full border border-primary-500 p-2">
          <Bell size={16} />
        </button>
        <span className="grid size-10 place-items-center rounded-full bg-primary-500 font-bold text-white">M</span>
      </div>
    </header>
  );
}
