import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export interface MetricStripItem {
  label: string;
  value: string | number;
  subtitle?: string;
  badge?: string;
  badgeTone?: "positive" | "negative" | "neutral";
  tooltip?: string;
}

interface MetricStripProps {
  items: MetricStripItem[];
  isLoading?: boolean;
  skeletonCount?: number;
  className?: string;
}

/**
 * Unified horizontal metric strip with vertical hairline dividers,
 * clean bold value, inline pill badge, and muted subtitle.
 */
export function MetricStrip({
  items,
  isLoading = false,
  skeletonCount = 4,
  className,
}: MetricStripProps) {
  const colClass =
    (isLoading ? skeletonCount : items.length) <= 3
      ? "sm:grid-cols-3"
      : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "overflow-hidden rounded-xl border border-white/[0.08] bg-[#0f0f13]",
        className,
      )}
    >
      <div
        className={cn(
          "grid grid-cols-1 divide-y divide-white/[0.07] sm:divide-y-0 sm:divide-x",
          colClass,
        )}
      >
        {isLoading
          ? Array.from({ length: skeletonCount }).map((_, idx) => (
              <div key={idx} className="space-y-3 p-5 sm:p-6">
                <div className="h-3.5 w-24 animate-pulse rounded bg-white/[0.07]" />
                <div className="flex items-center justify-between gap-3">
                  <div className="h-7 w-16 animate-pulse rounded bg-white/[0.09]" />
                  <div className="h-6 w-16 animate-pulse rounded-full bg-white/[0.06]" />
                </div>
                <div className="h-3 w-32 animate-pulse rounded bg-white/[0.05]" />
              </div>
            ))
          : items.map((item) => {
              const tone = item.badgeTone ?? "positive";
              return (
                <div
                  key={item.label}
                  className="flex flex-col justify-between gap-2.5 p-5 transition-colors hover:bg-white/[0.015] sm:p-6"
                >
                  <div className="flex items-center gap-1.5">
                    <p className="text-[13px] font-semibold tracking-tight text-zinc-200">
                      {item.label}
                    </p>
                    {item.tooltip && (
                      <span
                        title={item.tooltip}
                        className="text-zinc-500 transition-colors hover:text-zinc-300"
                      >
                        <Info className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-3xl font-bold tracking-tight text-zinc-50 tabular-nums">
                      {item.value}
                    </span>
                    {item.badge && (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums",
                          tone === "positive" &&
                            "bg-emerald-500/14 text-emerald-400",
                          tone === "negative" &&
                            "bg-red-500/14 text-red-400",
                          tone === "neutral" &&
                            "bg-zinc-500/14 text-zinc-300",
                        )}
                      >
                        {tone === "positive" && (
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        )}
                        {tone === "negative" && (
                          <ArrowDownRight className="h-3.5 w-3.5" />
                        )}
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {item.subtitle && (
                    <p className="text-xs text-zinc-500">{item.subtitle}</p>
                  )}
                </div>
              );
            })}
      </div>
    </motion.div>
  );
}
