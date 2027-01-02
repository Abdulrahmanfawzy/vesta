"use server";
import { cookies } from "next/headers";

async function post(path: string, body: object) {
  const res = await fetch(`${process.env.API_URL}/auth/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) console.log(path, res.status, await res.text());
  return res.ok ? res.json() : null;
}

export async function sendCode(email: string) {
  return Boolean(await post("forgotPassword", { email }));
}

export async function verifyCode(email: string, code: string) {
  const json = await post("forgot-password/verify", { email, code });
  if (!json) return false;
  (await cookies()).set("resetToken", json.data.reset_token, { httpOnly: true, maxAge: 600 });
  return true;
}

export async function resetPassword(password: string, confirmation: string) {
  const store = await cookies();
  const reset_token = store.get("resetToken")?.value;
  if (!reset_token) return false;

  const json = await post("resetPassword", {
    reset_token,
    password,
    password_confirmation: confirmation,
  });
  return Boolean(json);
}