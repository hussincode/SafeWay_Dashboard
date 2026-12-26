import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  tooltip?: string;
  icon: LucideIcon;
  accent?: "red" | "emerald" | "amber" | "sky" | "zinc";
  index?: number;
}

const ACCENT_MAP = {
  red: "text-red-400 bg-red-500/12 border-red-500/25",
  emerald: "text-emerald-400 bg-emerald-500/12 border-emerald-500/25",
  amber: "text-amber-400 bg-amber-500/12 border-amber-500/25",
  sky: "text-sky-400 bg-sky-500/12 border-sky-500/25",
  zinc: "text-zinc-300 bg-zinc-500/12 border-white/10",
};

export function StatCard({
  title,
  value,
  subtitle,
  tooltip,
  icon: Icon,
  accent = "zinc",
  index = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: index * 0.045, ease: "easeOut" }}
      className="group relative rounded-xl border border-white/[0.08] bg-[#0f0f13] p-5 transition-colors hover:border-white/[0.14]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <p className="text-xs font-medium text-zinc-400">{title}</p>
          {tooltip && (
            <span title={tooltip} className="text-zinc-500 hover:text-zinc-300">
              <Info className="h-3.5 w-3.5" />
            </span>
          )}
        </div>
        <div
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",
            ACCENT_MAP[accent],
          )}
        >
          <Icon className="h-4 w-4" />
        </div>
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-2xl font-semibold tracking-tight text-zinc-50 tabular-nums">
          {value}
        </span>
      </div>

      {subtitle && (
        <p className="mt-1.5 text-xs text-zinc-500">{subtitle}</p>
      )}
    </motion.div>
  );
}
