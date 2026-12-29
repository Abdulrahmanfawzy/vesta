"use server";

const API_URL = `${process.env.API_URL?.replace(/\/$/, "")}/`;

function authHeaders(token: string) {
  return { Accept: "application/json", Authorization: `Bearer ${token}` };
}

export async function getPolicies(token: string) {
  try {
    const res = await fetch(`${API_URL}settings/return-policies`, {
      headers: authHeaders(token),
      cache: "no-store",
    });
    const json = await res.json();
    console.log("GET status:", res.status, json);

    if (!res.ok || !json.success) {
      return { data: {}, error: `${res.status}: ${json.message}` };
    }
    return { data: json.data ?? {}, error: "" };
  } catch (err) {
    console.log("GET failed:", API_URL, err);
    return { data: {}, error: "Could not load policies." };
  }
}

export async function uploadPolicy(type: string, token: string, formData: FormData) {
  if (!/^[a-z-]+$/.test(type)) return { url: "", error: "Invalid type" };

  const file = formData.get("file");
  if (!(file instanceof File)) return { url: "", error: "No file received" };

  const body = new FormData();
  body.append("file", file, file.name);

  try {
    const res = await fetch(`${API_URL}settings/policies/documents/${type}`, {
      method: "POST",
      headers: authHeaders(token),
      body,
    });

    const text = await res.text();
    console.log("POST status:", res.status, file.name, file.size, text.slice(0, 500));

    let json;
    try {
      json = JSON.parse(text);
    } catch {
      return { url: "", error: `${res.status}: server did not return JSON` };
    }

    if (!res.ok || !json.success) {
      return { url: "", error: `${res.status}: ${json.message}` };
    }
    return { url: json.data.file_url as string, error: "" };
  } catch (err) {
    console.log("POST failed:", err);
    const cause = err instanceof Error ? String(err.cause ?? err.message) : String(err);
    return { url: "", error: `Request failed: ${cause}` };
  }
}