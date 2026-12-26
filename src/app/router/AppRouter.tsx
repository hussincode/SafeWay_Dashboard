import { Navigate, Route, Routes } from "react-router-dom";
import { DashboardLayout } from "@/app/layouts/DashboardLayout";
import { useAuth } from "@/app/providers/AuthProvider";
import { ProtectedRoute } from "@/app/router/ProtectedRoute";
import { AdminOverviewPage } from "@/features/admin/AdminOverviewPage";
import { AdminsPage } from "@/features/admin-management/AdminsPage";
import { AssignmentsPage } from "@/features/assignments/AssignmentsPage";
import { ForgotPasswordPage } from "@/features/authentication/ForgotPasswordPage";
import { LoginPage } from "@/features/authentication/LoginPage";
import { BusesPage } from "@/features/buses/BusesPage";
import { CompaniesPage } from "@/features/company-management/CompaniesPage";
import { DriversPage } from "@/features/drivers/DriversPage";
import { ParentsPage } from "@/features/parents/ParentsPage";
import { RoutesPage } from "@/features/routes/RoutesPage";
import { StationsPage } from "@/features/routes/StationsPage";
import { StudentsPage } from "@/features/students/StudentsPage";
import { SuperAdminOverviewPage } from "@/features/super-admin/SuperAdminOverviewPage";
import { SystemSettingsPage } from "@/features/super-admin/SystemSettingsPage";
import { SystemActivityPage } from "@/features/system-activity/SystemActivityPage";

function RoleRedirect() {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated || !user) return <Navigate to="/login" replace />;
  return (
    <Navigate
      to={user.role === "SuperAdmin" ? "/super-admin" : "/admin"}
      replace
    />
  );
}

export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/" element={<RoleRedirect />} />

      {/* Super Admin routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={["SuperAdmin"]}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/super-admin" element={<SuperAdminOverviewPage />} />
        <Route path="/super-admin/companies" element={<CompaniesPage />} />
        <Route path="/super-admin/admins" element={<AdminsPage />} />
        <Route path="/super-admin/assignments" element={<AssignmentsPage />} />
        <Route path="/super-admin/activity" element={<SystemActivityPage />} />
        <Route path="/super-admin/settings" element={<SystemSettingsPage />} />
      </Route>

      {/* Operational Admin routes (accessible by both Admin & SuperAdmin) */}
      <Route
        element={
          <ProtectedRoute allowedRoles={["Admin", "SuperAdmin"]}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/admin" element={<AdminOverviewPage />} />
        <Route
          path="/admin/students"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <StudentsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/parents"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <ParentsPage />
            </ProtectedRoute>
          }
        />
        <Route path="/admin/drivers" element={<DriversPage />} />
        <Route path="/admin/buses" element={<BusesPage />} />
        <Route path="/admin/routes" element={<RoutesPage />} />
        <Route path="/admin/stations" element={<StationsPage />} />
      </Route>

      <Route path="*" element={<RoleRedirect />} />
    </Routes>
  );
}
