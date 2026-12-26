import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Bus, Eye, EyeOff, Loader2, Lock, User } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { z } from "zod";
import { useAuth } from "@/app/providers/AuthProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatApiError } from "@/lib/utils";

const loginSchema = z.object({
  uniqueID: z.string().trim().min(1, "Enter your ID or username."),
  password: z.string().min(1, "Enter your password."),
  rememberMe: z.boolean(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      uniqueID: "",
      password: "",
      rememberMe: true,
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      const user = await login(values.uniqueID, values.password, values.rememberMe);
      toast.success(`Welcome back, ${user.fullName}`);
      navigate(user.role === "SuperAdmin" ? "/super-admin" : "/admin", {
        replace: true,
      });
    } catch (error) {
      toast.error(formatApiError(error, "Unable to sign in. Check your credentials."));
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090b] px-4 py-12">
      {/* Subtle architectural grid & radial glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="pointer-events-none absolute -top-40 right-1/4 h-[420px] w-[420px] rounded-full bg-red-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 left-1/4 h-[380px] w-[380px] rounded-full bg-red-900/15 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[420px]"
      >
        {/* Brand */}
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-red-800 shadow-[0_0_32px_-6px_rgba(220,38,38,0.65)]">
            <Bus className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-50">
            SafeWay Enterprise
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            Sign in to the Admin &amp; Super Admin management console
          </p>
        </div>

        {/* Form card */}
        <div className="rounded-2xl border border-white/[0.09] bg-[#0f0f13]/90 p-7 shadow-2xl backdrop-blur-md">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="uniqueID"
                className="block text-xs font-medium text-zinc-300"
              >
                Admin ID / Username
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  id="uniqueID"
                  autoComplete="username"
                  placeholder="Enter your unique ID"
                  className="pl-9 bg-[#09090b]"
                  {...register("uniqueID")}
                />
              </div>
              {errors.uniqueID && (
                <p className="text-xs text-red-400">{errors.uniqueID.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-xs font-medium text-zinc-300"
                >
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-zinc-400 transition-colors hover:text-red-400"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="pl-9 pr-10 bg-[#09090b]"
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-500 transition-colors hover:text-zinc-200 cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-400">{errors.password.message}</p>
              )}
            </div>

            <label className="flex cursor-pointer items-center gap-2 pt-1 text-xs text-zinc-400">
              <input
                type="checkbox"
                className="h-3.5 w-3.5 rounded border-white/20 bg-zinc-900 accent-red-600"
                {...register("rememberMe")}
              />
              Keep session for this browser tab
            </label>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 h-10 w-full"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Authenticating...
                </>
              ) : (
                "Sign in"
              )}
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-[11px] text-zinc-500">
          Connected to existing ASP.NET Core JWT authentication ·{" "}
          <code className="text-zinc-400">/api/auth/login</code>
        </p>
      </motion.div>
    </div>
  );
}
