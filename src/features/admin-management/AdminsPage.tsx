import { UserCog } from "lucide-react";
// import { BackendRequirementBanner } from "@/components/common/BackendRequirementBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

export function AdminsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Super Admin"
        title="Admin Accounts"
        description="Create, activate/deactivate, and audit multiple Admin accounts across SafeWay."
      />

      {/* <BackendRequirementBanner
        endpoint="GET / POST / PATCH /api/superadmin/admins"
        description="SafeWayDB currently constrains users.role to ('Admin', 'Student', 'Parent', 'Driver') and does not track last_login_at or last_activity_at. Apply 001_admin_management.sql after review and add Super Admin endpoints to manage accounts securely."
        sqlScript="database/updates/001_admin_management.sql"
      /> */}

      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400">
            <UserCog className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-semibold text-zinc-100">
            Awaiting admin management API
          </h3>
          <p className="mt-1.5 max-w-md text-xs text-zinc-400">
            Supports Admin Name, Email, Assigned Company, Account Status, Last
            Login, Created At, and Last Activity. Plaintext passwords are never
            stored or displayed.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
