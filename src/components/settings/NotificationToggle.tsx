"use client";

import { useState } from "react";

export default function NotificationToggle() {
  const [on, setOn] = useState(true);

  return (
    <div className="flex w-full items-center justify-between border-b border-border py-4">
      Notification
      <button role="switch" aria-checked={on} aria-label="Notification" onClick={() => setOn(!on)}
        className={`flex h-5 w-9 rounded-full p-0.5 ${on ? "justify-end bg-primary" : "bg-input"}`}>
        <span className="h-4 w-4 rounded-full bg-background" />
      </button>
    </div>
  );
}