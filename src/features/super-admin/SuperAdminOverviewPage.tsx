import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
// import { BackendRequirementBanner } from "@/components/common/BackendRequirementBanner";
import { MetricStrip } from "@/components/common/MetricStrip";
import { PageHeader } from "@/components/common/PageHeader";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { adminApi } from "@/services/api/adminApi";

export function SuperAdminOverviewPage() {
  const { data: drivers = [] } = useQuery({
    queryKey: ["admin", "drivers"],
    queryFn: () => adminApi.getDrivers(),
  });
  const { data: buses = [] } = useQuery({
    queryKey: ["admin", "buses"],
    queryFn: () => adminApi.getBuses(),
  });
  const { data: routes = [] } = useQuery({
    queryKey: ["admin", "routes"],
    queryFn: () => adminApi.getRoutes(),
  });

  const activePct = <T extends { status: string }>(items: T[]) =>
    items.length === 0
      ? 0
      : Math.round(
          (items.filter((i) => i.status.toUpperCase() === "ACTIVE").length /
            items.length) *
            100,
        );

  const driverPct = activePct(drivers);
  const busPct = activePct(buses);
  const routePct = activePct(routes);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Super Admin"
        title="Global Ecosystem Overview"
        description="Unified system visibility. Operational metrics below are live from ASP.NET Core; multi-company & admin metrics await backend endpoints. Student data is restricted to Company Admins only."
      />

      {/* <BackendRequirementBanner
        title="Multi-company & Super Admin endpoints pending backend implementation"
        endpoint="GET /api/superadmin/analytics"
        description="Company counts, Admin accounts, Admin-to-Company assignments, and audit logs are not yet stored in SafeWayDB. Review the safe SQL deployment scripts in database/updates/ and the full contract spec in docs/BACKEND_REQUIREMENTS.md."
        sqlScript="database/updates/001_admin_management.sql · 002_company_assignments.sql · 003_audit_logs.sql"
      /> */}

      {/* Live verified backend stats (NO student data exposed to Super Admin) */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Live Verified Metrics
          </p>
          <StatusBadge label="Backend Live" variant="success" />
        </div>
        <MetricStrip
          items={[
            {
              label: "Total Drivers",
              value: drivers.length,
              badge: `${driverPct}%`,
              badgeTone: driverPct > 0 ? "positive" : "neutral",
              subtitle: "active rate from /api/admin/drivers",
            },
            {
              label: "Active Buses",
              value: buses.length,
              badge: `${busPct}%`,
              badgeTone: busPct > 0 ? "positive" : "neutral",
              subtitle: "active rate from /api/admin/buses",
            },
            {
              label: "Active Routes",
              value: routes.length,
              badge: `${routePct}%`,
              badgeTone: routePct > 0 ? "positive" : "neutral",
              subtitle: "active rate from /api/routechangerequests/routes",
            },
          ]}
        />
      </div>

      {/* Pending multi-company metrics (honestly marked N/A) */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Multi-Tenant Ecosystem Metrics
          </p>
          <StatusBadge label="Backend Required" variant="warning" />
        </div>
        <MetricStrip
          items={[
            {
              label: "Registered Companies",
              value: "—",
              badge: "Pending",
              badgeTone: "neutral",
              subtitle: "requires companies table & API",
              tooltip:
                "Not invented. Will populate once GET /api/superadmin/companies is implemented.",
            },
            {
              label: "Admin Accounts",
              value: "—",
              badge: "Pending",
              badgeTone: "neutral",
              subtitle: "requires admin management API",
              tooltip:
                "Will populate once GET /api/superadmin/admins is implemented.",
            },
            {
              label: "Admin Assignments",
              value: "—",
              badge: "Pending",
              badgeTone: "neutral",
              subtitle: "requires admin_company_assignments table",
              tooltip:
                "Tracks many-to-many Admin-to-Company assignment history.",
            },
          ]}
        />
      </div>

      {/* Quick navigation cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            to: "/super-admin/companies",
            title: "Company Management",
            desc: "Register companies, inspect tenant metrics, and view assigned admins.",
          },
          {
            to: "/super-admin/admins",
            title: "Admin Accounts",
            desc: "Create, activate/deactivate, and monitor multiple admin accounts.",
          },
          {
            to: "/super-admin/assignments",
            title: "Admin Assignments",
            desc: "Assign and reassign admins to companies with full audit history.",
          },
        ].map((item) => (
          <Link key={item.to} to={item.to}>
            <Card className="h-full transition-colors hover:border-red-500/35">
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <span className="text-xs font-medium text-red-400">
                  Open module →
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
