import { apiClient } from "@/services/api/client";
import { API_ENDPOINTS } from "@/services/endpoints";
import { clearSession, normalizeRole, saveSession } from "@/services/auth/tokenStorage";
import type { AuthUser, LoginRequestDto, LoginResponseDto } from "@/types/api";

export async function loginWithBackend(
  payload: LoginRequestDto,
  rememberMe: boolean,
): Promise<AuthUser> {
  const { data } = await apiClient.post<LoginResponseDto>(
    API_ENDPOINTS.auth.login,
    payload,
  );

  const user: AuthUser = {
    id: data.id,
    uniqueID: data.uniqueID,
    fullName: data.fullName,
    rawRole: data.role,
    role: normalizeRole(data.role),
  };

  if (user.role !== "Admin" && user.role !== "SuperAdmin") {
    throw new Error(
      `Access denied: your account role (${data.role}) is not authorized for the management dashboard.`,
    );
  }

  saveSession(data.token, user, rememberMe);
  return user;
}

export function logoutUser(): void {
  clearSession();
}
