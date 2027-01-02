"use client";
import { useRef, useState } from "react";

export function CodeInputs({ name }: { name: string }) {
  const [digits, setDigits] = useState(Array(6).fill(""));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  function fill(index: number, value: string) {
    const chars = value.replace(/\D/g, "").slice(0, 6 - index).split("");
    const next = [...digits];
    next[index] = "";
    chars.forEach((c, i) => (next[index + i] = c));
    setDigits(next);
    if (chars.length) inputs.current[Math.min(index + chars.length, 5)]?.focus();
  }

  return (
    <div className="flex justify-center gap-2">
      <input type="hidden" name={name} value={digits.join("")} />
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => { inputs.current[i] = el; }}
          value={d}
          required
          autoFocus={i === 0}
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
  );
}