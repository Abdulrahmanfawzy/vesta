"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { resetPassword } from "@/lib/password-actions";
import { AuthShell } from "@/components/auth-shell";

export function ResetForm() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const router = useRouter();

  async function save() {
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password))
      return setMessage("Use 8+ characters with upper, lower, number and symbol");
    if (password !== confirm) return setMessage("Passwords do not match");

    if (!(await resetPassword(password, confirm)))
      return setMessage("Could not reset password, request a new code");

    setDone(true);
    setMessage("Password changed successfully");
    setTimeout(() => router.push("/login"), 2000);
  }

  const type = show ? "text" : "password";
  const field = "w-full rounded-[13px] border p-4 h-11 border-0 bg-[#e6eef2] font-inter font-light tracking-[-0.484px]";

  return (
    <AuthShell title="Reset password">
        <div className="space-y-4 p-5">
            <input type={type} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="New password" aria-label="New password" className={field} />
            <input type={type} value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Confirm password" aria-label="Confirm password" className={field} />
            <button type="button" onClick={() => setShow(!show)} className="text-sm underline font-inter">
            {show ? "Hide password" : "Show password"}
            </button>
            {message && <p role="status" className={`text-sm ${done ? "text-green-600 font-open-sans" : "text-red-600"}`}>{message}</p>}
            <button onClick={save} disabled={done} className="w-full font-open-sans font-bold tracking-[-0.264px] rounded-lg bg-[#141a33] py-2 text-white disabled:opacity-50">
            Save
            </button>
        </div>
    </AuthShell>
  );
}