import {
  Activity,
  Building2,
  Bus,
  GraduationCap,
  LayoutDashboard,
  Link2,
  MapPin,
  Route,
  Settings,
  ShieldCheck,
  UserCheck,
  UserCog,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { UserRole } from "@/types/api";

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  section: string;
  roles: UserRole[];
  badge?: string;
}

export const NAV_ITEMS: NavItem[] = [
  // ── Super Admin Global Ecosystem ───────────────────────────────────────────
  {
    label: "Global Overview",
    to: "/super-admin",
    icon: ShieldCheck,
    section: "Super Admin",
    roles: ["SuperAdmin"],
  },
  {
    label: "Companies",
    to: "/super-admin/companies",
    icon: Building2,
    section: "Super Admin",
    roles: ["SuperAdmin"],
  },
  {
    label: "Admin Accounts",
    to: "/super-admin/admins",
    icon: UserCog,
    section: "Super Admin",
    roles: ["SuperAdmin"],
  },
  {
    label: "Assignments",
    to: "/super-admin/assignments",
    icon: Link2,
    section: "Super Admin",
    roles: ["SuperAdmin"],
  },
  {
    label: "System Activity",
    to: "/super-admin/activity",
    icon: Activity,
    section: "Super Admin",
    roles: ["SuperAdmin"],
  },
  {
    label: "System Settings",
    to: "/super-admin/settings",
    icon: Settings,
    section: "Super Admin",
    roles: ["SuperAdmin"],
  },

  // ── Operations (Admin & Super Admin) ───────────────────────────────────────
  {
    label: "Overview",
    to: "/admin",
    icon: LayoutDashboard,
    section: "Operations",
    roles: ["Admin", "SuperAdmin"],
  },
  {
    label: "Students",
    to: "/admin/students",
    icon: GraduationCap,
    section: "Operations",
    roles: ["Admin"],
  },
  {
    label: "Parents",
    to: "/admin/parents",
    icon: UserCheck,
    section: "Operations",
    roles: ["Admin"],
  },
  {
    label: "Drivers",
    to: "/admin/drivers",
    icon: Users,
    section: "Operations",
    roles: ["Admin", "SuperAdmin"],
  },
  {
    label: "Buses",
    to: "/admin/buses",
    icon: Bus,
    section: "Operations",
    roles: ["Admin", "SuperAdmin"],
  },
  {
    label: "Routes",
    to: "/admin/routes",
    icon: Route,
    section: "Operations",
    roles: ["Admin", "SuperAdmin"],
  },
  {
    label: "Stations",
    to: "/admin/stations",
    icon: MapPin,
    section: "Operations",
    roles: ["Admin", "SuperAdmin"],
  },
];
