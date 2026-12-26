"use client";

import { FormEvent, useState } from "react";
import ProfilePhoto from "./ProfilePhoto"

const FIELDS = [
  { name: "name", label: "Name", type: "text" },
  { name: "phone", label: "Phone number", type: "tel" },
  { name: "email", label: "E-mail address", type: "email" },
  { name: "password", label: "Password", type: "password" },
  { name: "userId", label: "Your ID", type: "text" },
  { name: "confirm", label: "Confirm Password", type: "password" },
];

export default function AccountForm() {
  const [message, setMessage] = useState("");

  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("password") !== data.get("confirm")) {
      setMessage("Passwords don’t match.");
      return;
    }
    // TODO: send data to your API, then report success or failure
    setMessage("Form is valid. Connect your API to save it.");
  }

  return (
    <form onSubmit={save} className="mt-6 flex flex-col gap-8 lg:flex-row">
      <ProfilePhoto />
      <div className="grid flex-1 gap-5 md:grid-cols-2">
        {FIELDS.map((f) => (
          <label key={f.name} className="text-sm">
            {f.label}
            <input name={f.name} type={f.type}
              className="mt-1 w-full rounded-lg bg-muted px-3 py-2.5 focus:outline-2 focus:outline-ring" />
          </label>
        ))}
        <p role="status" className="text-center text-sm md:col-span-2">{message}</p>
        <button className="justify-self-center rounded-lg bg-primary px-12 py-2.5 text-sm font-semibold text-primary-foreground md:col-span-2">
          Save &amp; Continue
        </button>
      </div>
    </form>
  );
}