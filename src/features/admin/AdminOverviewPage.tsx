import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  RefreshCw,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAuth } from "@/app/providers/AuthProvider";
import { MetricStrip, type MetricStripItem } from "@/components/common/MetricStrip";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge, variantFromStatus } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatApiError } from "@/lib/utils";
import { adminApi } from "@/services/api/adminApi";

const parseStatBadge = (
  label: string,
  sub: string,
  activeRatios: { buses: number; drivers: number },
): { badge: string; tone: "positive" | "negative" | "neutral"; subtitle: string } => {
  const match = sub.match(/([+-]?\d+(?:\.\d+)?%)/);
  if (match) {
    const token = match[1];
    const isNeg = token.startsWith("-");
    return {
      badge: token.replace(/^[+-]/, ""),
      tone: isNeg ? "negative" : "positive",
      subtitle: sub.replace(token, "").trim() || "from previous period",
    };
  }

  const lower = label.toLowerCase();
  if (lower.includes("bus")) {
    const pct = Math.round(activeRatios.buses);
    return {
      badge: `${pct}%`,
      tone: pct > 0 ? "positive" : "neutral",
      subtitle: sub || "active fleet rate",
    };
  }
  if (lower.includes("driver")) {
    const pct = Math.round(activeRatios.drivers);
    return {
      badge: `${pct}%`,
      tone: pct > 0 ? "positive" : "neutral",
      subtitle: sub || "active driver rate",
    };
  }

  return {
    badge: "0%",
    tone: "neutral",
    subtitle: sub || "no prior period data",
  };
};

function parseOccupancy(value: string): { used: number; capacity: number } {
  const [u, c] = (value ?? "0/40").split("/").map((n) => Number.parseInt(n, 10));
  return {
    used: Number.isFinite(u) ? u : 0,
    capacity: Number.isFinite(c) && c > 0 ? c : 40,
  };
}

export function AdminOverviewPage() {
  const { user } = useAuth();
  const isSuperAdmin = user?.role === "SuperAdmin";

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["admin", "dashboard-summary"],
    queryFn: () => adminApi.getDashboardSummary(),
  });

  // Never expose student statistics to Super Admin.
  const visibleStats = (data?.stats ?? []).filter(
    (s) => !isSuperAdmin || !s.label.toLowerCase().includes("student"),
  );

  // Never expose student-named boarding activities to Super Admin.
  const visibleActivities = isSuperAdmin ? [] : (data?.activities ?? []);

  const busesList = data?.buses ?? [];
  const activeBusRatio =
    busesList.length === 0
      ? 0
      : (busesList.filter((b) => b.status.toUpperCase() === "ACTIVE").length /
          busesList.length) *
        100;

  const metricItems: MetricStripItem[] = visibleStats.map((stat) => {
    const parsed = parseStatBadge(stat.label, stat.sub, {
      buses: activeBusRatio,
      drivers: stat.value !== "0" ? 100 : 0,
    });
    return {
      label: stat.label,
      value: stat.value,
      badge: parsed.badge,
      badgeTone: parsed.tone,
      subtitle: parsed.subtitle,
    };
  });

  const busChartData = (data?.buses ?? []).map((b) => {
    const occ = parseOccupancy(b.occupancy);
    return {
      bus: b.id,
      students: occ.used,
      capacity: occ.capacity,
    };
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations"
        title="Admin Dashboard"
        description="Live operational overview connected directly to GET /api/admin/dashboard-summary."
        actions={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isFetching ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        }
      />

      {isError && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {formatApiError(error, "Unable to reach the SafeWay backend API.")}
        </div>
      )}

      {/* Unified Metric Strip */}
      <MetricStrip
        items={metricItems}
        isLoading={isLoading}
        skeletonCount={4}
      />

      {/* Charts + Activity */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Bus Occupancy Distribution</CardTitle>
            <CardDescription>
              Assigned students vs capacity derived from live backend fleet data.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[290px]">
            {busChartData.length === 0 ? (
              <div className="flex h-full items-center justify-center text-sm text-zinc-500">
                No bus occupancy data returned by the backend.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={busChartData} barGap={6}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.06)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="bus"
                    tick={{ fill: "#a1a1aa", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#71717a", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#141419",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: 10,
                      fontSize: 12,
                      color: "#f4f4f5",
                    }}
                  />
                  <Bar
                    dataKey="capacity"
                    name="Capacity"
                    fill="rgba(255,255,255,0.12)"
                    radius={[6, 6, 0, 0]}
                  />
                  <Bar
                    dataKey="students"
                    name="Students"
                    fill="#dc2626"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Activity</CardTitle>
              <Activity className="h-4 w-4 text-zinc-500" />
            </div>
            <CardDescription>
              Latest subscription &amp; boarding records.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {visibleActivities.length === 0 ? (
              <p className="py-8 text-center text-xs text-zinc-500">
                {isSuperAdmin
                  ? "Student boarding activities are restricted to Company Admins."
                  : "No recent activities recorded."}
              </p>
            ) : (
              visibleActivities.map((act, idx) => (
                <div
                  key={`${act.type}-${act.details}-${idx}`}
                  className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-zinc-200">
                      {act.details}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {act.type} · {act.bus}
                    </p>
                  </div>
                  <StatusBadge label="Logged" variant="success" />
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Fleet Table Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Active Fleet Snapshot</CardTitle>
          <CardDescription>
            Buses returned by <code>GET /api/admin/buses</code>
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] text-[11px] uppercase tracking-wider text-zinc-500">
                <th className="py-2.5 pr-4">Bus</th>
                <th className="py-2.5 pr-4">Driver</th>
                <th className="py-2.5 pr-4">Route</th>
                <th className="py-2.5 pr-4">Occupancy</th>
                <th className="py-2.5 pr-4">Next Stop</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {(data?.buses ?? []).map((bus) => (
                <tr key={bus.id} className="hover:bg-white/[0.025]">
                  <td className="py-3 pr-4 font-medium text-zinc-100 tabular-nums">
                    {bus.id}
                  </td>
                  <td className="py-3 pr-4 text-zinc-300">{bus.driver}</td>
                  <td className="py-3 pr-4 text-zinc-400">{bus.route}</td>
                  <td className="py-3 pr-4 text-zinc-300 tabular-nums">
                    {bus.occupancy}
                  </td>
                  <td className="py-3 pr-4 text-zinc-400">{bus.nextStop}</td>
                  <td className="py-3">
                    <StatusBadge
                      label={bus.status}
                      variant={variantFromStatus(bus.status)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
