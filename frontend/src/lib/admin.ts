import { API_URL } from "@/lib/api";

export function getAdminToken() {
  if (typeof window === "undefined") return "";

  return localStorage.getItem("admin_token") ?? "";
}

export async function adminFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getAdminToken();
  const response = await fetch(`${API_URL}/admin${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message ?? "Admin request failed.");
  }

  return data as T;
}
