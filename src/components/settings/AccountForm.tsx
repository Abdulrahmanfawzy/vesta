"use client";

import { FormEvent, useState } from "react";
import ProfilePhoto from "./ProfilePhoto";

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
  <form onSubmit={save} className="mt-6">
    <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:gap-16">
      <ProfilePhoto />
      <div className="grid w-full max-w-[660px] gap-x-8 gap-y-5 md:grid-cols-2">
        {FIELDS.map((f) => (
          <label key={f.name} className="text-base">
            {f.label}
            <input
              name={f.name}
              type={f.type}
              className="mt-1 h-10 w-full rounded-[14px] bg-[#f2f2f2] px-4 text-sm focus:outline-2 focus:outline-ring"
            />
          </label>
        ))}
      </div>
    </div>

    <p role="status" className="mt-3 min-h-5 text-center text-sm">{message}</p>

    <button className="mx-auto mt-4 block h-11 w-full max-w-[250px] rounded-[14px] bg-[#171c36] text-sm font-bold text-white">
      Save &amp; Continue
    </button>
  </form>
);
}