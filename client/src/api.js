
const API = import.meta.env.VITE_API_URL || "";

export async function api(path, opts = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(opts.headers || {})
  };

  const token = localStorage.getItem("him_admin_token");

  if (token) {
    headers.Authorization = "Bearer " + token;
  }

  const response = await fetch(API + path, {
    ...opts,
    headers
  });

  if (response.status === 204) return null;

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}
