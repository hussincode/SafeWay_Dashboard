import { AnimatePresence, motion } from "framer-motion";
import {
  Bus as BusIcon,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import * as Tooltip from "@radix-ui/react-tooltip";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useAuth } from "@/app/providers/AuthProvider";
import { NAV_ITEMS } from "@/constants/navigation";
import { cn, getInitials } from "@/lib/utils";
import { StatusBadge } from "@/components/common/StatusBadge";

export function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleItems = NAV_ITEMS.filter(
    (item) => user && item.roles.includes(user.role),
  );

  const sections = Array.from(new Set(visibleItems.map((i) => i.section)));

  const currentItem =
    visibleItems.find((i) => i.to === location.pathname) ??
    visibleItems.find(
      (i) =>
        i.to !== "/admin" &&
        i.to !== "/super-admin" &&
        location.pathname.startsWith(i.to),
    );

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col">
      {/* Brand header */}
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b border-white/[0.07] px-4",
          collapsed && !isMobile ? "justify-center px-2" : "justify-between",
        )}
      >
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-red-800 shadow-[0_0_20px_-4px_rgba(220,38,38,0.6)]">
            <BusIcon className="h-4 w-4 text-white" />
          </div>
          {(!collapsed || isMobile) && (
            <motion.div
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              className="min-w-0"
            >
              <p className="truncate text-sm font-semibold tracking-tight text-zinc-50">
                SafeWay
              </p>
              <p className="truncate text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                Enterprise
              </p>
            </motion.div>
          )}
        </div>
        {isMobile && (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Navigation items */}
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        <Tooltip.Provider delayDuration={120}>
          {sections.map((section) => {
            const items = visibleItems.filter((i) => i.section === section);
            return (
              <div key={section} className="space-y-1">
                {(!collapsed || isMobile) && (
                  <p className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                    {section}
                  </p>
                )}
                {items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    item.to === "/admin" || item.to === "/super-admin"
                      ? location.pathname === item.to
                      : location.pathname.startsWith(item.to);

                  const link = (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === "/admin" || item.to === "/super-admin"}
                      onClick={() => isMobile && setMobileOpen(false)}
                      className={cn(
                        "group relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                        active
                          ? "text-zinc-50"
                          : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100",
                        collapsed && !isMobile && "justify-center px-0",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId={isMobile ? "mobileNavActive" : "sidebarNavActive"}
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-lg border border-red-500/25 bg-red-600/12"
                        />
                      )}
                      <Icon
                        className={cn(
                          "relative z-10 h-4 w-4 shrink-0 transition-colors",
                          active
                            ? "text-red-400"
                            : "text-zinc-500 group-hover:text-zinc-300",
                        )}
                      />
                      {(!collapsed || isMobile) && (
                        <span className="relative z-10 truncate">
                          {item.label}
                        </span>
                      )}
                    </NavLink>
                  );

                  if (collapsed && !isMobile) {
                    return (
                      <Tooltip.Root key={item.to}>
                        <Tooltip.Trigger asChild>{link}</Tooltip.Trigger>
                        <Tooltip.Portal>
                          <Tooltip.Content
                            side="right"
                            sideOffset={10}
                            className="z-50 rounded-md border border-white/10 bg-[#18181f] px-2.5 py-1 text-xs font-medium text-zinc-100 shadow-lg"
                          >
                            {item.label}
                          </Tooltip.Content>
                        </Tooltip.Portal>
                      </Tooltip.Root>
                    );
                  }

                  return link;
                })}
              </div>
            );
          })}
        </Tooltip.Provider>
      </nav>

      {/* Collapse toggle (desktop) */}
      {!isMobile && (
        <div className="border-t border-white/[0.07] p-3">
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] py-2 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-100 cursor-pointer"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-[#09090b] text-zinc-100">
      {/* Desktop collapsible sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 252 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="hidden shrink-0 border-r border-white/[0.07] bg-[#0c0c10] lg:block"
      >
        {renderSidebarContent(false)}
      </motion.aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-50 w-[260px] border-r border-white/[0.08] bg-[#0c0c10] lg:hidden"
            >
              {renderSidebarContent(true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/[0.07] bg-[#09090b]/85 px-4 backdrop-blur-md lg:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-white/10 p-2 text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <span>SafeWay</span>
                <span>/</span>
                <span className="truncate text-zinc-200 font-medium">
                  {currentItem?.label ?? "Dashboard"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <StatusBadge
              label={user?.role === "SuperAdmin" ? "Super Admin" : "Admin"}
              variant={user?.role === "SuperAdmin" ? "danger" : "info"}
              className="hidden sm:inline-flex"
            />

            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0f0f13] py-1 pl-1 pr-3 text-left transition-colors hover:border-white/20 cursor-pointer"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-red-900 text-xs font-semibold text-white">
                    {getInitials(user?.fullName)}
                  </div>
                  <div className="hidden min-w-0 sm:block">
                    <p className="max-w-[120px] truncate text-xs font-medium text-zinc-100">
                      {user?.fullName}
                    </p>
                  </div>
                </button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  align="end"
                  sideOffset={8}
                  className="z-50 min-w-[210px] rounded-xl border border-white/10 bg-[#141419] p-1.5 text-sm shadow-2xl"
                >
                  <div className="border-b border-white/[0.07] px-3 py-2.5">
                    <p className="truncate text-sm font-semibold text-zinc-100">
                      {user?.fullName}
                    </p>
                    <p className="truncate text-xs text-zinc-500">
                      ID: {user?.uniqueID} · {user?.rawRole}
                    </p>
                  </div>
                  <DropdownMenu.Item
                    onClick={handleLogout}
                    className="mt-1 flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-red-400 outline-none transition-colors hover:bg-red-500/12"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign out
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </div>
        </header>

        {/* Animated page outlet */}
        <main className="flex-1 overflow-y-auto px-4 py-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="mx-auto max-w-[1440px] space-y-6"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
