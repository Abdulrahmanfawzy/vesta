import { Bell } from "lucide-react";

export default function Navbar({ title }: { title: string }) {
  return (
    <header className="flex h-14 items-center md:h-17.5 justify-between">
      <h1 className="text-[28px] md:text-[38px] leading-[150%] font-semibold tracking-[-0.019em] text-primary-500">
        {title}
      </h1>

      <div className="flex items-center gap-3 md:gap-4">
        <button
          type="button"
          aria-label="Notifications"
          className="grid size-10 md:size-12.5 place-items-center rounded-full border border-primary-500"
        >
          <Bell className="size-6" />
        </button>
        <span className="grid size-12 md:size-17.5 place-items-center rounded-full bg-primary-500 text-xl md:text-3xl font-bold text-white">
          M
        </span>
      </div>
    </header>
  );
}