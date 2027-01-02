"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { sendCode, verifyCode } from "@/lib/password-actions";
import { AuthShell } from "@/components/auth-shell";

export function OtpForm({ email }: { email: string }) {
  const [digits, setDigits] = useState(Array(6).fill(""));
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState(60);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (seconds === 0) return;
    const id = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(id);
  }, [seconds]);

  function fill(index: number, value: string) {
    const chars = value.replace(/\D/g, "").slice(0, 6 - index).split("");
    const next = [...digits];
    next[index] = "";
    chars.forEach((c, i) => (next[index + i] = c));
    setDigits(next);
    if (chars.length) inputs.current[Math.min(index + chars.length, 5)]?.focus();
  }

  async function verify() {
    if (await verifyCode(email, digits.join(""))) router.push("/reset-password");
    else setError("Wrong or expired code");
  }

  return (
    <AuthShell title="Verify code">
        <div className="space-y-5 text-center p-4">
            <p className="text-sm font-open-sans">Code sent to {email}</p>
            <div className="flex justify-center gap-2">
            {digits.map((d, i) => (
                <input
                key={i}
                ref={(el) => { inputs.current[i] = el; }}
                value={d}
                inputMode="numeric"
                aria-label={`Digit ${i + 1}`}
                onFocus={(e) => e.target.select()}
                onChange={(e) => fill(i, e.target.value)}
                onPaste={(e) => { e.preventDefault(); fill(i, e.clipboardData.getData("text")); }}
                onKeyDown={(e) => { if (e.key === "Backspace" && !d) inputs.current[i - 1]?.focus(); }}
                className="size-12 rounded-lg border text-center text-lg"
                />
            ))}
            </div>
            {error && <p role="alert" className="text-sm text-red-600 font-inter">{error}</p>}
            <button onClick={verify} disabled={digits.join("").length < 6} className="w-full rounded-lg bg-[#141a33] py-2 text-white disabled:opacity-50 font-open-sans font-bold tracking-[-0.264px]">Verify</button>
            <button onClick={async () => { await sendCode(email); setSeconds(60); setError(""); }} disabled={seconds > 0} className="text-sm underline disabled:opacity-50 font-inter">
            {seconds > 0 ? `Resend code in ${seconds}s` : "Resend code"}
            </button>
        </div>
    </AuthShell>
  );
}