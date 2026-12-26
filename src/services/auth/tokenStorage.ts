import type { AuthUser, UserRole } from "@/types/api";

const SESSION_KEY = "safeway_session_user";
const TOKEN_KEY = "safeway_session_token";

// Keep token primarily in memory to reduce XSS exposure, with optional
// sessionStorage persistence (cleared automatically when tab closes).
let inMemoryToken: string | null = null;

export function normalizeRole(rawRole?: string | null): UserRole {
  const value = (rawRole ?? "").trim().toLowerCase();
  if (value === "superadmin" || value === "super admin" || value === "super_admin") {
    return "SuperAdmin";
  }
  if (value === "admin") return "Admin";
  if (value === "driver") return "Driver";
  if (value === "parent") return "Parent";
  return "Student";
}

export function saveSession(token: string, user: AuthUser, rememberMe: boolean): void {
  inMemoryToken = token;
  if (rememberMe) {
    sessionStorage.setItem(TOKEN_KEY, token);
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }
}

export function getToken(): string | null {
  if (inMemoryToken) return inMemoryToken;
  const stored = sessionStorage.getItem(TOKEN_KEY);
  if (stored) {
    inMemoryToken = stored;
    return stored;
  }
  return null;
}

export function getStoredUser(): AuthUser | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  inMemoryToken = null;
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(SESSION_KEY);
}
