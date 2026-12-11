export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

export function getAdminToken() {
  return sessionStorage.getItem("alexonetech_admin_token");
}

export function clearAdminSession() {
  sessionStorage.removeItem("alexonetech_admin_token");
  sessionStorage.removeItem("alexonetech_admin_email");
}

export async function adminRequest(path, options = {}) {
  const token = getAdminToken();
  const headers = new Headers(options.headers || {});

  if (token) headers.set("Authorization", `Bearer ${token}`);

  // Let the browser set the multipart boundary for FormData.
  if (options.body && !(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  let payload = {};
  try {
    payload = await response.json();
  } catch {
    payload = {};
  }

  if (response.status === 401) {
    clearAdminSession();
    window.location.assign("/admin/login");
    throw new Error(payload.message || "Your session has expired. Please sign in again.");
  }

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || `Request failed (${response.status})`);
  }

  return payload;
}

export function splitTechnologies(value) {
  return value
    .split(/[,;\n]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}
