import { Activity } from "lucide-react";
// import { BackendRequirementBanner } from "@/components/common/BackendRequirementBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

export function SystemActivityPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Super Admin"
        title="System Activity & Audit Logs"
        description="Monitor logins, entity updates, assignments, and security events from real backend audit records."
      />

      {/* <BackendRequirementBanner
        endpoint="GET /api/superadmin/audit-logs"
        description="No audit_logs table exists yet in SafeWayDB. To respect accuracy and avoid invented productivity metrics, this page clearly distinguishes account status, last login, and recorded activity once audit logging is enabled."
        sqlScript="database/updates/003_audit_logs.sql"
      /> */}

      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400">
            <Activity className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-semibold text-zinc-100">
            Audit logging not yet active on backend
          </h3>
          <p className="mt-1.5 max-w-md text-xs text-zinc-400">
            Once connected, filter by Admin, Company, Activity Type, Date Range,
            and Result (SUCCESS / FAILURE).
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
