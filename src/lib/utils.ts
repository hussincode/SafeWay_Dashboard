import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getInitials(name?: string | null): string {
  if (!name) return "?";
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function formatApiError(error: unknown, fallback = "Something went wrong."): string {
  if (!error) return fallback;
  if (typeof error === "string") return error;
  if (typeof error === "object" && "response" in error) {
    const resp = (error as { response?: { data?: { message?: string; error?: string } | string; status?: number } }).response;
    if (resp?.data) {
      if (typeof resp.data === "string" && resp.data.trim()) return resp.data;
      if (typeof resp.data === "object") {
        if (resp.data.message) return resp.data.message;
        if (resp.data.error) return resp.data.error;
      }
    }
    if (resp?.status === 401) return "Unauthorized. Please sign in again.";
    if (resp?.status === 403) return "You do not have permission to perform this action.";
    if (resp?.status === 404) return "Requested endpoint or resource was not found on the server.";
  }
  if (error instanceof Error) return error.message;
  return fallback;
}
