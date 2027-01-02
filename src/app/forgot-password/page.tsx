"use client";
import { sendCode } from "@/lib/password-actions";
import { type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell } from "@/components/auth-shell";

export default function ForgotPasswordPage() {
  const router = useRouter();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email")).trim();
    if (!(await sendCode(email))) return alert("Something went wrong");
    router.push(`/verify-otp?email=${encodeURIComponent(email)}`);
  }

  return (
    <AuthShell title="Forgot password">
        <form onSubmit={handleSubmit} className="space-y-5 p-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="font-open-sans font-normal tracking-[-0.308px]">Email</Label>
              <Input id="email" name="email" type="email" required placeholder="Please enter your email" className="h-11 border-0 rounded-[13px] bg-[#e6eef2] font-inter font-light tracking-[-0.484px]"/>
            </div>
            <Button type="submit" className="w-full bg-[#141a33] text-white font-open-sans font-bold tracking-[-0.264px]">Send code</Button>
            <Link href="/login" className="block text-center text-sm underline font-inter">Back to login</Link>
        </form>
    </AuthShell>    
  );
}