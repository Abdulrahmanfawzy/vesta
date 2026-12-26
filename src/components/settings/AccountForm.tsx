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
    <form onSubmit={save} className="mt-12">
      <div className="flex flex-col items-center gap-10 xl:flex-row xl:items-start xl:gap-24">
        <ProfilePhoto />
        <div className="grid w-full max-w-[904px] gap-x-11 gap-y-10 md:grid-cols-2">
          {FIELDS.map((f) => (
            <label key={f.name} className="text-2xl">
              {f.label}
              <input
                name={f.name}
                type={f.type}
                className="mt-1 h-14 w-full rounded-[20px] bg-[#f2f2f2] px-5 text-lg focus:outline-2 focus:outline-ring"
              />
            </label>
          ))}
        </div>
      </div>

      <p role="status" className="mt-6 min-h-6 text-center text-sm">{message}</p>

      <button className="mx-auto mt-10 block h-14 w-full max-w-[342px] rounded-[18px] bg-[#171c36] text-xl font-bold text-white">
        Save &amp; Continue
      </button>
    </form>
  );
}