"use server";

const API_URL = `${process.env.API_URL?.replace(/\/$/, "")}/`;

export type User = {
  id: number;
  name: string;
  phone: string;
  email: string;
  avatar_url: string | null;
};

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

export async function getUser(
  token: string
): Promise<{ user: User | null; error: string }> {
  try {
    const res = await fetch(`${API_URL}user`, {
      headers: authHeaders(token),
      cache: "no-store",
    });
    const json = await res.json();
    console.log("User status:", res.status, json);

    if (!res.ok || json.success === false) {
      return { user: null, error: `${res.status}: ${json.message}` };
    }
    const user: User = json.data.user;
    // the API returns a relative path such as avatars/abc.jpg
    if (user.avatar_url && !user.avatar_url.startsWith("http")) {
      user.avatar_url = new URL(`/storage/${user.avatar_url}`, API_URL).href;
    }
    return { user, error: "" };
  } catch (err) {
    console.log("Get user failed:", err);
    return { user: null, error: "Could not load your account." };
  }
}

export async function updateUser(token: string, form: FormData) {
  // a photo has to be sent as a file upload; everything else goes as JSON, like Postman
  const hasPhoto = form.has("avatar");
  if (hasPhoto) form.append("_method", "PUT");

  try {
    const res = await fetch(`${API_URL}user`, {
      method: hasPhoto ? "POST" : "PUT",
      headers: hasPhoto
        ? authHeaders(token)
        : { ...authHeaders(token), "Content-Type": "application/json" },
      body: hasPhoto ? form : JSON.stringify(Object.fromEntries(form)),
    });
    const json = await res.json();
    console.log("Update status:", res.status, json);

    if (!res.ok || json.success === false) {
      return { error: `${res.status}: ${json.message}` };
    }
    return { error: "" };
  } catch (err) {
    console.log("Update user failed:", err);
    return { error: "Could not save your account." };
  }
}