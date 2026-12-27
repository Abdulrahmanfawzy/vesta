import { Bell } from "lucide-react";

export default function Navbar({ title }: { title: string }) {
  return (
    <header className="flex h-17.5 items-center justify-between">
      <h1 className="text-[38px] leading-[150%] font-semibold tracking-[-0.019em] text-primary-500">
        {title}
      </h1>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Notifications"
          className="grid size-12.5 place-items-center rounded-full border border-primary-500"
        >
          <Bell className="size-6" />
        </button>
        <span className="grid size-17.5 place-items-center rounded-full bg-primary-500 text-3xl font-bold text-white">
          M
        </span>
      </div>
    </header>
  );
}