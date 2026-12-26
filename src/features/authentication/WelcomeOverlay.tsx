import { AnimatePresence, motion } from "framer-motion";
import { Bus } from "lucide-react";
import { useEffect } from "react";
import { useAuth } from "@/app/providers/AuthProvider";
import { StatusBadge } from "@/components/common/StatusBadge";

const WELCOME_DURATION_MS = 2400;

export function WelcomeOverlay() {
  const { user, showWelcome, dismissWelcome } = useAuth();

  useEffect(() => {
    if (!showWelcome) return;
    const timer = window.setTimeout(() => {
      dismissWelcome();
    }, WELCOME_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [showWelcome, dismissWelcome]);

  const isSuperAdmin = user?.role === "SuperAdmin";

  return (
    <AnimatePresence>
      {showWelcome && user && (
        <motion.div
          key="welcome-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onClick={dismissWelcome}
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-[#09090b] px-6 select-none"
        >
          {/* Subtle architectural grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          {/* Ambient crimson glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="pointer-events-none absolute h-[440px] w-[440px] rounded-full bg-red-600/18 blur-[130px]"
          />

          {/* Center content */}
          <div className="relative z-10 flex max-w-md flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.6, opacity: 0, y: 14 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-red-800 shadow-[0_0_48px_-8px_rgba(220,38,38,0.75)]"
            >
              <Bus className="h-8 w-8 text-white" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-red-400"
            >
              Welcome back
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-2.5 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
            >
              {user.fullName}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.36 }}
              className="mt-4"
            >
              <StatusBadge
                label={isSuperAdmin ? "Super Admin Console" : "Admin Console"}
                variant={isSuperAdmin ? "danger" : "info"}
                className="px-3 py-1 text-xs"
              />
            </motion.div>

            {/* Animated progress bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-9 h-[3px] w-48 overflow-hidden rounded-full bg-white/[0.08]"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: WELCOME_DURATION_MS / 1000,
                  ease: "linear",
                }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-gradient-to-r from-red-700 via-red-500 to-red-400"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mt-4 text-[11px] text-zinc-500"
            >
              Preparing your workspace · click anywhere to skip
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
