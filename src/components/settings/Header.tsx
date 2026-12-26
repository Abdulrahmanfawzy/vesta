import { Bell } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between">
      <h1 className="text-2xl font-bold">Settings</h1>
      <div className="flex items-center gap-3">
        <button aria-label="Notifications" className="rounded-full border border-primary p-2">
          <Bell size={16} />
        </button>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-primary font-bold text-primary-foreground">M</span>
      </div>
    </header>
  );
}