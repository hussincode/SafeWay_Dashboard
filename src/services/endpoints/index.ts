export const API_ENDPOINTS = {
  // ── Existing ASP.NET Core Endpoints (Verified) ─────────────────────────────
  auth: {
    login: "/api/auth/login",
  },
  admin: {
    dashboardSummary: "/api/admin/dashboard-summary",
    stats: "/api/admin/stats",
    buses: "/api/admin/buses",
    busByNumber: (busNumber: string) => `/api/admin/buses/${encodeURIComponent(busNumber)}`,
    activities: "/api/admin/activities",
    drivers: "/api/admin/drivers",
    driverById: (id: number) => `/api/admin/drivers/${id}`,
    students: "/api/admin/students",
    // Documented as MISSING in SafeWayBack/Controllers/AdminController.cs:
    studentById: (id: number) => `/api/admin/students/${id}`,
    parents: "/api/admin/parents",
    parentById: (id: number) => `/api/admin/parents/${id}`,
    routes: "/api/admin/routes",
    routeById: (id: number) => `/api/admin/routes/${id}`,
    stations: "/api/admin/stations",
    stationById: (id: number) => `/api/admin/stations/${id}`,
  },
  routes: {
    list: "/api/routechangerequests/routes",
    stations: "/api/routechangerequests/stations",
  },
  stations: {
    list: "/api/station/list",
    approve: (id: number) => `/api/station/approve/${id}`,
  },
  subscriptions: {
    updateStatus: (id: number) => `/api/subscription/update/${id}`,
  },
  notifications: {
    byUser: (userId: number) => `/api/notifications/user/${userId}`,
  },

  // ── Proposed Super Admin Endpoints (Not Yet Implemented in Backend) ────────
  planned: {
    companies: "/api/superadmin/companies",
    admins: "/api/superadmin/admins",
    assignments: "/api/superadmin/assignments",
    auditLogs: "/api/superadmin/audit-logs",
    analytics: "/api/superadmin/analytics",
    settings: "/api/superadmin/settings",
    forgotPassword: "/api/auth/forgot-password",
  },
} as const;
