"use server";

import type { ContactChannel, ContactMessage, Faq, Ticket, User } from "./types";

// reads API_URL from .env.local and always ends it with exactly one "/"
const API_URL = `${(
  process.env.API_URL || "https://smart-returns.huma-volve.com/api/"
).replace(/\/+$/, "")}/`;

function authHeaders(token: string) {
  return { Accept: "application/json", Authorization: `Bearer ${token}` };
}

export async function getFaqs(
  token: string
): Promise<{ faqs: Faq[]; error: string }> {
  try {
    const res = await fetch(`${API_URL}faqs`, {
      headers: authHeaders(token),
      cache: "no-store",
    });
    const json = await res.json();
    console.log("FAQs status:", res.status, json);

    if (!res.ok || !json.success) {
      return { faqs: [], error: `${res.status}: ${json.message}` };
    }
    const faqs: Faq[] = json.data ?? [];
    faqs.sort((a, b) => a.sort_order - b.sort_order);
    return { faqs, error: "" };
  } catch (err) {
    console.log("Get FAQs failed:", API_URL, err);
    return { faqs: [], error: "Could not load the questions." };
  }
}

export async function getFaqsByCategory(
  token: string,
  category: string
): Promise<{ faqs: Faq[]; error: string }> {
  try {
    const res = await fetch(`${API_URL}faqs?category=${encodeURIComponent(category)}`, {
      headers: authHeaders(token),
      cache: "no-store",
    });
    const json = await res.json();
    console.log("FAQs status:", res.status, json);

    if (!res.ok || !json.success) {
      return { faqs: [], error: `${res.status}: ${json.message}` };
    }
    const faqs: Faq[] = json.data ?? [];
    faqs.sort((a, b) => a.sort_order - b.sort_order);
    return { faqs, error: "" };
  } catch (err) {
    console.log("Get FAQs failed:", API_URL, err);
    return { faqs: [], error: "Could not load the questions." };
  }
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

export async function getContactChannels(
  token: string
): Promise<{ channels: ContactChannel[]; error: string }> {
  try {
    const res = await fetch(`${API_URL}contact-channels`, {
      headers: authHeaders(token),
      cache: "no-store",
    });
    const json = await res.json();
    console.log("Contact channels status:", res.status, json);

    if (!res.ok || !json.success) {
      return { channels: [], error: `${res.status}: ${json.message}` };
    }
    const channels = (json.data as ContactChannel[])
      .filter((c) => c.is_active)
      .sort((a, b) => a.sort_order - b.sort_order);
    return { channels, error: "" };
  } catch (err) {
    console.log("Get contact channels failed:", err);
    return { channels: [], error: "Could not load the contact details." };
  }
}

export async function sendContactMessage(token: string, data: ContactMessage) {
  try {
    const res = await fetch(`${API_URL}contact-messages`, {
      method: "POST",
      headers: { ...authHeaders(token), "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    console.log("Contact message status:", res.status, json);

    if (!res.ok || json.success === false) {
      return { error: `${res.status}: ${json.message}` };
    }
    return { error: "" };
  } catch (err) {
    console.log("Send contact message failed:", err);
    return { error: "Could not send your message." };
  }
}

export async function getContactCategories(
  token: string
): Promise<{ categories: { value: string; label: string }[]; error: string }> {
  try {
    const res = await fetch(`${API_URL}contact-messages/categories`, {
      headers: authHeaders(token),
      cache: "no-store",
    });
    const json = await res.json();
    console.log("Categories status:", res.status, JSON.stringify(json));

    if (!res.ok || !json.success) {
      return { categories: [], error: `${res.status}: ${json.message}` };
    }
    // accepts ["Returns"] or [{ value, label }] / [{ id, name }]
    const list = json.data?.categories ?? json.data ?? [];
    const categories = list.map((c: string | { value?: string; label?: string; name?: string }) =>
      typeof c === "string"
        ? { value: c, label: c }
        : { value: c.value ?? c.name ?? c.label ?? "", label: c.label ?? c.name ?? c.value ?? "" }
    );
    return { categories, error: "" };
  } catch (err) {
    console.log("Get categories failed:", err);
    return { categories: [], error: "Could not load the categories." };
  }
}

export async function getTickets(
  token: string,
  filters: { status?: string; category?: string; search?: string; per_page?: number; page?: number } = {}
) {
  // only send the filters that have a value
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) query.set(key, String(value));
  }

  const empty = { tickets: [] as Ticket[], total: 0, lastPage: 1, from: 0, to: 0 };
  try {
    const res = await fetch(`${API_URL}support?${query}`, {
      headers: authHeaders(token),
      cache: "no-store",
    });
    const json = await res.json();
    console.log("Tickets status:", res.status, JSON.stringify(json));

    if (!res.ok || !json.success) {
      return { ...empty, error: `${res.status}: ${json.message}` };
    }
    const { tickets, pagination } = json.data;
    return {
      tickets: tickets as Ticket[],
      total: pagination.total as number,
      lastPage: pagination.last_page as number,
      from: (pagination.from ?? 0) as number,
      to: (pagination.to ?? 0) as number,
      error: "",
    };
  } catch (err) {
    console.log("Get tickets failed:", err);
    return { ...empty, error: "Could not load your tickets." };
  }
}
//add ticket

export async function createTicket(token: string, form: FormData) {
  try {
    const res = await fetch(`${API_URL}support`, {
      method: "POST",
      headers: authHeaders(token), // no Content-Type: fetch sets the form-data boundary
      body: form,
    });
    const json = await res.json();
    console.log("Create ticket status:", res.status, json);

    if (!res.ok || json.success === false) {
      // show the field errors too, if the API sends them
      const details = Object.values(json.errors ?? {}).flat().join(" ");
      return { error: `${res.status}: ${details || json.message}` };
    }
    return { error: "" };
  } catch (err) {
    console.log("Create ticket failed:", err);
    return { error: "Could not create your ticket." };
  }
}
//getId ticket
export async function getTicket(
  token: string,
  id: string
): Promise<{ ticket: TicketDetail | null; error: string }> {
  try {
    const res = await fetch(`${API_URL}support/${encodeURIComponent(id)}`, {
      headers: authHeaders(token),
      cache: "no-store",
    });
    const json = await res.json();
    console.log("Ticket status:", res.status, JSON.stringify(json));

    if (!res.ok || !json.success) {
      return { ticket: null, error: `${res.status}: ${json.message}` };
    }
    return { ticket: json.data as TicketDetail, error: "" };
  } catch (err) {
    console.log("Get ticket failed:", err);
    return { ticket: null, error: "Could not load this ticket." };
  }
}