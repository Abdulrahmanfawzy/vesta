"use client";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell } from "@/components/auth-shell";
import { CodeInputs } from "@/components/code-inputs";

export function LoginForm() {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [challenge, setChallenge] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (seconds === 0) return;
    const id = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(id);
  }, [seconds]);

  async function login(values: Record<string, string>) {
    setError("");
    setPending(true);
    const result = await signIn("credentials", { ...values, redirect: false });
    setPending(false);

    if (result?.error?.startsWith("2FA:")) {
      setChallenge(result.error.slice(4));
      setSeconds(60);
    } else if (result?.error) {
      setError(values.challengeToken ? "Wrong or expired code" : "Wrong email or password");
    } else router.push("/overview");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (challenge) return login({ code: values.code, challengeToken: challenge });
    setCredentials({ email: values.email, password: values.password });
    login(values);
  }

  const field = "h-11 border-0 bg-[#e6eef2] rounded-[13px] font-inter font-light tracking-[-0.484px]";
  const label = "font-open-sans font-normal tracking-[-0.308px]";
  const button = "rounded-xl bg-[#171c36] text-white hover:bg-[#232b4d] font-open-sans font-bold tracking-[-0.264px]";

  return (
    <AuthShell title={challenge ? "Verify code" : "Login"}>
      <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl bg-white p-5 text-black">
        {challenge ? (
          <div className="space-y-5 text-center">
            <p className="text-sm font-open-sans">Code sent to {credentials.email}</p>
            <CodeInputs key={challenge} name="code" />
          </div>
        ) : (
          <>
            <div className="space-y-2">
              <Label htmlFor="email" className={label}>Email</Label>
              <Input id="email" name="email" type="email" required placeholder="Please enter your email" className={field} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className={label}>Password</Label>
              <Input id="password" name="password" type="password" required placeholder="Enter your password" className={field} />
              <Link href="/forgot-password" className="block text-right text-sm underline font-open-sans">Forgot password?</Link>
            </div>
          </>
        )}

        {error && <p role="alert" className="text-center text-sm text-red-600 font-inter">{error}</p>}

        <div className="flex justify-center">
          <Button type="submit" disabled={pending} className={`${button} py-5.5 ${challenge ? "w-full" : "px-17.5"}`}>
            {challenge ? "Verify" : "Login"}
          </Button>
        </div>

        {challenge && (
          <button type="button" onClick={() => login(credentials)} disabled={seconds > 0 || pending} className="block w-full text-center text-sm underline disabled:opacity-50 font-inter">
            {seconds > 0 ? `Resend code in ${seconds}s` : "Resend code"}
          </button>
        )}
      </form>
    </AuthShell>
  );
}