/**
 * authService.js
 * ─────────────────────────────────────────
 * API layer only.
 * No UI logic. No state. No navigation.
 */

const BASE_URL = import.meta.env.VITE_API_URL || "https://api.sharezi.com";

// ── Token storage ──────────────────────────────────────────
export function storeToken(token) {
  localStorage.setItem("sharezi_token", token);
}

export function getToken() {
  return localStorage.getItem("sharezi_token");
}

export function clearToken() {
  localStorage.removeItem("sharezi_token");
  localStorage.removeItem("sharezi_user");
}

// ── /me — validates token + returns fresh user from server ──
/**
 * Called on app mount if a token exists.
 * Returns fresh user object: { role, name, email, phone, verified, universityEmail }
 * Throws if token is invalid or expired (401).
 */
export async function fetchCurrentUser() {
  const token = getToken();
  const response = await fetch(`${BASE_URL}/api/auth/me`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    // 401 → token expired or invalid — clear and throw
    if (response.status === 401) {
      clearToken();
    }
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || "Session expired. Please sign in again.");
  }

  return response.json(); // { role, name, email, phone, verified, universityEmail }
}

// ── Auth API calls ────────────────────────────────────────
export async function sendOtp(phone) {
  const response = await fetch(`${BASE_URL}/api/auth/send-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone }),
  });
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || "Failed to send OTP");
  }
  return response.json();
}

export async function verifyOtp(phone, otp) {
  const response = await fetch(`${BASE_URL}/api/auth/verify-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone, otp }),
  });
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || "Invalid OTP. Please try again.");
  }
  return response.json(); // { token, role, name, email, verified }
}

export async function loginWithEmail(email, password) {
  const response = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || "Invalid email or password.");
  }
  return response.json(); // { token, role, name, email, verified }
}
