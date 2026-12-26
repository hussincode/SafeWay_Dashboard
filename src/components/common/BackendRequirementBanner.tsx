import { DatabaseZap } from "lucide-react";
import { cn } from "@/lib/utils";

interface BackendRequirementBannerProps {
  title?: string;
  endpoint: string;
  description: string;
  sqlScript?: string;
  className?: string;
}

export function BackendRequirementBanner({
  title = "Backend endpoint required",
  endpoint,
  description,
  sqlScript,
  className,
}: BackendRequirementBannerProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 sm:flex-row sm:items-start sm:gap-3.5",
        className,
      )}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/12 text-amber-400">
        <DatabaseZap className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-semibold text-amber-200">{title}</p>
          <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-[11px] text-amber-300 border border-amber-500/20">
            {endpoint}
          </code>
        </div>
        <p className="text-xs leading-relaxed text-zinc-300/90">{description}</p>
        {sqlScript && (
          <p className="text-[11px] text-zinc-400">
            Proposed schema script:{" "}
            <code className="rounded bg-black/30 px-1 py-0.5 font-mono text-zinc-200">
              {sqlScript}
            </code>
          </p>
        )}
      </div>
    </div>
  );
}
