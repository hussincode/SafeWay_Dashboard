import { Link2 } from "lucide-react";
// import { BackendRequirementBanner } from "@/components/common/BackendRequirementBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

export function AssignmentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Super Admin"
        title="Admin-to-Company Assignments"
        description="Track which Admin manages which company, unassigned companies, and full assignment history."
      />

      {/* <BackendRequirementBanner
        endpoint="GET / POST / PATCH /api/superadmin/assignments"
        description="The proposed schema models a many-to-many relationship via admin_company_assignments with active flags, timestamps, and revocation history (no assumption of 1-to-1)."
        sqlScript="database/updates/002_company_assignments.sql"
      /> */}

      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400">
            <Link2 className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-semibold text-zinc-100">
            Awaiting assignment API
          </h3>
          <p className="mt-1.5 max-w-md text-xs text-zinc-400">
            Allows selecting an Admin and Company, tracking assignment dates,
            reassignments, and viewing historical changes without data loss.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
