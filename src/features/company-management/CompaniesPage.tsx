import { Building2 } from "lucide-react";
// import { BackendRequirementBanner } from "@/components/common/BackendRequirementBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

export function CompaniesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Super Admin"
        title="Companies"
        description="Manage registered transportation companies, statuses, assigned admins, and tenant counts."
      />

      {/* <BackendRequirementBanner
        endpoint="GET / POST / PUT / PATCH /api/superadmin/companies"
        description="The current SafeWayDB schema has no companies table. Do not invent fake company records. Deploy the reviewed SQL update script and implement the ASP.NET Core controller to activate this module."
        sqlScript="database/updates/002_company_assignments.sql"
      /> */}

      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400">
            <Building2 className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-semibold text-zinc-100">
            Awaiting companies backend endpoint
          </h3>
          <p className="mt-1.5 max-w-md text-xs text-zinc-400">
            Once implemented, this table will display Company Name, ID, Assigned
            Admins, Students, Parents, Drivers, Buses, Status, and Registration
            Date with full TanStack Table filtering and sorting.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
