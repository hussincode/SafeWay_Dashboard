import { ArrowLeft, KeyRound } from "lucide-react";
import { Link } from "react-router-dom";
import { BackendRequirementBanner } from "@/components/common/BackendRequirementBanner";
import { Button } from "@/components/ui/button";

export function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#09090b] px-4 py-12">
      <div className="w-full max-w-md space-y-5">
        <div className="rounded-2xl border border-white/[0.09] bg-[#0f0f13] p-7">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/25 bg-red-500/12 text-red-400">
            <KeyRound className="h-5 w-5" />
          </div>
          <h1 className="text-xl font-semibold text-zinc-50">
            Password Recovery
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            Self-service password reset requires a dedicated backend workflow in{" "}
            <code className="text-zinc-300">AuthController.cs</code>.
          </p>

          <BackendRequirementBanner
            className="mt-5"
            title="Endpoint not yet implemented"
            endpoint="POST /api/auth/forgot-password"
            description="The existing SafeWay backend does not expose a password recovery or reset-token endpoint yet. Please contact your Super Admin or database administrator to reset credentials."
          />

          <Button asChild variant="secondary" className="mt-6 w-full">
            <Link to="/login">
              <ArrowLeft className="h-4 w-4" />
              Back to Sign in
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
