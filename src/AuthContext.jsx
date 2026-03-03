/**
 * AuthContext.jsx
 * ─────────────────────────────────────────
 * Global authentication state.
 *
 * Responsibilities:
 *   - On mount: call /api/auth/me if token exists → validate session
 *   - Store fresh user object (role, name, email, verified)
 *   - Expose login(), logout()
 *   - Expose loading flag — ProtectedRoute waits for this
 *
 * Session model:
 *   - Token in localStorage (swap to httpOnly cookie when backend supports)
 *   - On every app load: token → /me → fresh user (never trust localStorage alone)
 *   - On 401 from /me: clear token, user = null
 *
 * Does NOT:
 *   - Call any API other than /me
 *   - Handle navigation
 *   - Render any UI
 */

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { getToken, clearToken, storeToken, fetchCurrentUser } from "./authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null);
  const [token,   setToken]   = useState(null);
  const [loading, setLoading] = useState(true); // true until /me resolves

  // ── Gap 1: Session restoration — call /me on every mount ──
  useEffect(() => {
    async function restoreSession() {
      const storedToken = getToken();

      if (!storedToken) {
        setLoading(false);
        return;
      }

      try {
        // Validate token with server — get fresh user data
        const freshUser = await fetchCurrentUser();
        setToken(storedToken);
        setUser({
          role:            freshUser.role,
          name:            freshUser.name            || null,
          email:           freshUser.email           || null,
          phone:           freshUser.phone           || null,
          universityEmail: freshUser.universityEmail || null,
          verified:        freshUser.verified        ?? false,
          college:         freshUser.college         || null,
          studentIdNumber: freshUser.studentIdNumber || null,
        });
      } catch {
        // Token invalid or expired — clear everything
        clearToken();
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    restoreSession();
  }, []);

  // ── login() — called after successful auth API response ──
  const login = useCallback((data) => {
    storeToken(data.token);
    const user = {
      role:            data.role,
      name:            data.name            || null,
      email:           data.email           || null,
      phone:           data.phone           || null,
      universityEmail: data.universityEmail || null,
      verified:        data.verified        ?? false,
      college:         data.college         || null,
      studentIdNumber: data.studentIdNumber || null,
    };
    setToken(data.token);
    setUser(user);
  }, []);

  // ── Gap 6: logout() — clears all state + storage ──────────
  // Socket cleanup is handled by SocketContext watching isAuthenticated
  const logout = useCallback(() => {
    clearToken();           // clears localStorage token + user
    setToken(null);
    setUser(null);
    // Navigate to landing — use window.location so it works outside React tree
    window.location.href = "/";
  }, []);

  // ── setVerified() — update verified flag after verification ──
  const setVerified = useCallback((verified) => {
    setUser((prev) => prev ? { ...prev, verified } : prev);
  }, []);

  const value = {
    user,
    token,
    loading,
    login,
    logout,
    setVerified,
    isAuthenticated: !!token,
    role:            user?.role     || null,
    verified:        user?.verified ?? false,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return context;
}
