import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { loginWithBackend, logoutUser } from "@/services/auth/authService";
import { clearSession, getStoredUser } from "@/services/auth/tokenStorage";
import type { AuthUser, UserRole } from "@/types/api";

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  showWelcome: boolean;
  dismissWelcome: () => void;
  login: (uniqueID: string, password: string, rememberMe: boolean) => Promise<AuthUser>;
  logout: () => void;
  hasRole: (roles: UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => getStoredUser());
  const [showWelcome, setShowWelcome] = useState(false);

  const dismissWelcome = useCallback(() => {
    setShowWelcome(false);
  }, []);

  const logout = useCallback(() => {
    logoutUser();
    setShowWelcome(false);
    setUser(null);
  }, []);

  useEffect(() => {
    const onUnauthorized = () => {
      clearSession();
      setUser(null);
    };
    window.addEventListener("safeway:unauthorized", onUnauthorized);
    return () => {
      window.removeEventListener("safeway:unauthorized", onUnauthorized);
    };
  }, []);

  const login = useCallback(
    async (uniqueID: string, password: string, rememberMe: boolean) => {
      const authenticated = await loginWithBackend(
        { uniqueID, password },
        rememberMe,
      );
      setUser(authenticated);
      setShowWelcome(true);
      return authenticated;
    },
    [],
  );

  const hasRole = useCallback(
    (roles: UserRole[]) => {
      if (!user) return false;
      return roles.includes(user.role);
    },
    [user],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      showWelcome,
      dismissWelcome,
      login,
      logout,
      hasRole,
    }),
    [user, showWelcome, dismissWelcome, login, logout, hasRole],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
