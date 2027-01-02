"use client";

import { FormEvent, useEffect, useState } from "react";
import ProfilePhoto from "./ProfilePhoto";
import { getUser, updateUser } from "./actions";
import type { User } from "./types";

const FIELDS = [
  { name: "name", label: "Name", type: "text" },
  { name: "phone", label: "Phone number", type: "tel" },
  { name: "email", label: "E-mail address", type: "email" },
  { name: "password", label: "Password", type: "password" },
  { name: "userId", label: "Your ID", type: "text" },
  { name: "confirm", label: "Confirm Password", type: "password" },
];

const getToken = () => localStorage.getItem("token") ?? "";

export default function AccountForm() {
  const [user, setUser] = useState<User | null>(null);
  const [toast, setToast] = useState<{ text: string; ok: boolean } | null>(null);
  const [saving, setSaving] = useState(false);

  const showError = (text: string) => setToast({ text, ok: false });

  useEffect(() => {
    getUser(getToken())
      .then(({ user, error }) => {
        setUser(user);
        if (error) showError(error);
      })
      .catch(() => showError("Couldn’t load your account."));
  }, []);

  // hide the toast after 3 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const password = String(data.get("password") ?? "");

    if (password !== data.get("confirm")) {
      showError("Passwords don’t match.");
      return;
    }

    const body = new FormData();
    for (const key of ["name", "phone", "email"]) {
      body.append(key, String(data.get(key) ?? ""));
    }
    if (password) {
      body.append("password", password);
      body.append("password_confirmation", password);
    }
    const avatar = data.get("avatar");
    if (avatar instanceof File && avatar.size > 0) {
      body.append("avatar", avatar);
    }

    setSaving(true);
    setToast(null);
    try {
      const { error } = await updateUser(getToken(), body);
      if (error) {
        showError(error);
        return;
      }
      setToast({ text: "Updated successfully.", ok: true });
      for (const name of ["password", "confirm"]) {
        (form.elements.namedItem(name) as HTMLInputElement).value = "";
      }
    } catch {
      showError("Couldn’t save.");
    } finally {
      setSaving(false);
    }
  }

  const values: Record<string, string> = {
    name: user?.name ?? "",
    phone: user?.phone ?? "",
    email: user?.email ?? "",
    userId: user ? String(user.id) : "",
  };

  return (
    <form onSubmit={save} className="mt-6">
      <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:gap-16">
        <ProfilePhoto src={user?.avatar_url ?? undefined} />
        {/* key re-fills the inputs once the user has loaded */}
        <div key={user?.id ?? "loading"} className="grid w-full max-w-[660px] gap-x-8 gap-y-5 md:grid-cols-2">
          {FIELDS.map((f) => (
            <label key={f.name} className="text-base">
              {f.label}
              <input
                name={f.name}
                type={f.type}
                defaultValue={values[f.name]}
                readOnly={f.name === "userId"}
                autoComplete={f.type === "password" ? "new-password" : undefined}
                className="mt-1 h-10 w-full rounded-[14px] bg-[#f2f2f2] px-4 text-sm focus:outline-2 focus:outline-ring"
              />
            </label>
          ))}
        </div>
      </div>

      <button
        disabled={!user || saving}
        className="mx-auto mt-8 block h-11 w-full max-w-[250px] rounded-[14px] bg-[#171c36] text-sm font-bold text-white disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save & Continue"}
      </button>

      <div role="status" className="fixed right-4 top-4 z-50">
        {toast && (
          <p
            className={`rounded-[14px] px-5 py-3 text-sm font-bold text-white shadow-lg ${
              toast.ok ? "bg-green-600" : "bg-red-600"
            }`}
          >
            {toast.text}
          </p>
        )}
      </div>
    </form>
  );
}