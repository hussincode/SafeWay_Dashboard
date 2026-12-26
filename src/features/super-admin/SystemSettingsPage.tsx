import { Settings } from "lucide-react";
// import { BackendRequirementBanner } from "@/components/common/BackendRequirementBanner";
import { PageHeader } from "@/components/common/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

export function SystemSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Super Admin"
        title="System Settings"
        description="Global platform configuration and security policies."
      />

      {/* <BackendRequirementBanner
        endpoint="GET / PUT /api/superadmin/settings"
        description="Backend configuration endpoints are not yet exposed in SafeWayAPI. Manage JWT settings, CORS origins, and connection strings safely inside appsettings.json / server environment variables."
      /> */}

      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400">
            <Settings className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-semibold text-zinc-100">
            Environment-controlled configuration
          </h3>
          <p className="mt-1.5 max-w-md text-xs text-zinc-400">
            Current frontend API target:{" "}
            <code className="rounded bg-black/40 px-1.5 py-0.5 text-zinc-200">
              {import.meta.env.VITE_API_BASE_URL || "Vite proxy (/api → http://localhost:5143)"}
            </code>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
