// Sends a reseller application to the backend (servo-backend: POST /resellerApplication/apply).
// The backend owns the recipient address and the email provider credentials; nothing
// secret lives in the website.
const API_BASE = import.meta.env.VITE_API_URL || "https://servo-back.onrender.com";
const TIMEOUT_MS = 40000;

/**
 * Resolves (never rejects) with one of:
 *   { ok: true, status: "delivered" | "queued", reference }
 *   { ok: false, kind: "validation", fieldErrors }
 *   { ok: false, kind: "rateLimited" | "timeout" | "network" | "server" }
 */
export async function submitApplication(payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  let response;
  try {
    response = await fetch(`${API_BASE}/resellerApplication/apply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (error) {
    return { ok: false, kind: error?.name === "AbortError" ? "timeout" : "network" };
  } finally {
    clearTimeout(timer);
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // Some errors (for example the global rate limiter) answer with plain text.
  }

  if (response.ok && data?.ok) {
    return { ok: true, status: data.status, reference: data.reference };
  }
  if (response.status === 400 && data?.fieldErrors) {
    return { ok: false, kind: "validation", fieldErrors: data.fieldErrors };
  }
  if (response.status === 429) return { ok: false, kind: "rateLimited" };
  return { ok: false, kind: "server" };
}

export function newIdempotencyKey() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}
