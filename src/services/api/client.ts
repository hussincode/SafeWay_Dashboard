import axios from "axios";
import { clearSession, getToken } from "@/services/auth/tokenStorage";

const baseURL = import.meta.env.VITE_API_BASE_URL?.trim() || "";

export const apiClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const isLoginRequest = error?.config?.url?.includes("/api/auth/login");

    if (status === 401 && !isLoginRequest) {
      clearSession();
      window.dispatchEvent(new CustomEvent("safeway:unauthorized"));
    }

    return Promise.reject(error);
  },
);
