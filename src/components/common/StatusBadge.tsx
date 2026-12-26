import { cn } from "@/lib/utils";

type BadgeVariant = "success" | "warning" | "danger" | "info" | "neutral";

const STYLES: Record<BadgeVariant, string> = {
  success: "bg-emerald-500/12 text-emerald-400 border-emerald-500/25",
  warning: "bg-amber-500/12 text-amber-400 border-amber-500/25",
  danger: "bg-red-500/12 text-red-400 border-red-500/25",
  info: "bg-sky-500/12 text-sky-400 border-sky-500/25",
  neutral: "bg-zinc-500/12 text-zinc-300 border-white/10",
};

export function StatusBadge({
  label,
  variant = "neutral",
  dot = true,
  className,
}: {
  label: string;
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide",
        STYLES[variant],
        className,
      )}
    >
      {dot && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full", {
            "bg-emerald-400": variant === "success",
            "bg-amber-400": variant === "warning",
            "bg-red-400": variant === "danger",
            "bg-sky-400": variant === "info",
            "bg-zinc-400": variant === "neutral",
          })}
        />
      )}
      {label}
    </span>
  );
}

export function variantFromStatus(status?: string | null): BadgeVariant {
  const s = (status ?? "").toUpperCase();
  if (s === "ACTIVE" || s === "PAID" || s === "APPROVED" || s === "SUCCESS") {
    return "success";
  }
  if (s === "PENDING" || s === "WARNING") return "warning";
  if (s === "INACTIVE" || s === "SUSPENDED" || s === "UNPAID" || s === "EXPIRED" || s === "REJECTED" || s === "FAILURE") {
    return "danger";
  }
  return "neutral";
}
