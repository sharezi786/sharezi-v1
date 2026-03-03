/**
 * verificationService.js
 * ─────────────────────────────────────────
 * All student verification + signup API calls.
 * No UI. No state. No navigation.
 */

import { getToken } from "./authService";

const BASE_URL = import.meta.env.VITE_API_URL || "https://api.sharezi.com";

export const verificationService = {

  /** Register new student account */
  signup: (payload) =>
    apiClient.post("/api/auth/signup", payload),

  /** Upload student ID photo — multipart/form-data */
  async uploadStudentId(file) {
    const token    = getToken();
    const formData = new FormData();
    formData.append("studentId", file);

    const response = await fetch(`${BASE_URL}/api/verification/upload`, {
      method:  "POST",
      headers: { Authorization: `Bearer ${token}` },
      body:    formData,
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.message || "Upload failed. Please try again.");
    }
    return response.json(); // { uploadId }
  },

  /** Send OTP to university email */
  sendEmailOtp: (email) =>
    apiClient.post("/api/verification/send-email-otp", { email }),

  /** Verify university email OTP */
  verifyEmailOtp: (email, otp) =>
    apiClient.post("/api/verification/verify-email-otp", { email, otp }),

  /** Submit final verification — triggers admin review */
  submitVerification: (payload) =>
    apiClient.post("/api/verification/submit", payload),

  /** Get current status — pending | verified | rejected */
  getStatus: () =>
    apiClient.get("/api/verification/status"),

  /** Re-submit after rejection */
  resubmit: (payload) =>
    apiClient.post("/api/verification/resubmit", payload),
};
