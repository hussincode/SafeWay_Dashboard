// Exact TypeScript types mirroring SafeWay ASP.NET Core Backend DTOs.

export type UserRole = "SuperAdmin" | "Admin" | "Driver" | "Parent" | "Student";

export interface LoginRequestDto {
  uniqueID: string;
  password: string;
}

export interface LoginResponseDto {
  token: string;
  id: number;
  fullName: string;
  role: string;
  uniqueID: string;
}

export interface AuthUser {
  id: number;
  uniqueID: string;
  fullName: string;
  role: UserRole;
  rawRole: string;
}

export interface StatCardDto {
  label: string;
  value: string;
  sub: string;
  subColor: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  borderColor: string;
}

export interface BusDashboardDto {
  id: string;
  driver: string;
  route: string;
  occupancy: string;
  nextStop: string;
  status: string;
  latitude: number;
  longitude: number;
  color: string;
}

export interface ActivityDto {
  type: string;
  icon: string;
  color: string;
  details: string;
  bus: string;
}

export interface AdminDashboardSummaryDto {
  stats: StatCardDto[];
  buses: BusDashboardDto[];
  activities: ActivityDto[];
}

export interface DriverRecordDto {
  id: number;
  driverId: string;
  fullName: string;
  email: string;
  phone: string;
  busId: string;
  route: string;
  status: string;
}

export interface AddDriverRequestDto {
  fullName: string;
  busNumber: string;
  phone: string;
  routeName: string;
}

export interface StudentRecordDto {
  id: number;
  fullName: string;
  uniqueID: string;
  busNumber: string;
  routeName: string;
  grade: string;
  subscriptionStatus: string;
}

export interface AddStudentRequestDto {
  fullName: string;
  uniqueID: string;
  busNumber: string;
  routeName: string;
  grade: string;
}

export interface ParentRecordDto {
  id: number;
  uniqueID: string;
  fullName: string;
  phone: string;
  status: string;
  createdAt?: string;
}

export interface ParentWriteRequestDto {
  uniqueID?: string;
  fullName: string;
  phone?: string;
  password?: string;
  status?: string;
}

export interface RouteRecordDto {
  id: number;
  name: string;
  busId: string;
  driver: string;
  stops: number;
  status: string;
}

export interface StationRecordDto {
  id: number;
  name: string;
  address: string;
  students: number;
  scheduledTime: string;
  routes: string[];
}

export interface NotificationItemDto {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  type: string;
  createdAt: string;
  time: string;
  isRead: boolean;
}

// ── Planned / Backend-Required Super Admin Contracts ─────────────────────────
// These types mirror the proposed SQL Server scripts in database/updates/.
// They are NOT fabricated as live data; the UI displays an explicit Backend
// Requirement notice until these endpoints are implemented in SafeWayAPI.

export interface CompanyDto {
  id: number;
  name: string;
  code: string;
  status: "Active" | "Inactive";
  createdAt: string;
  assignedAdminCount: number;
  totalStudents: number;
  totalParents: number;
  totalDrivers: number;
  totalBuses: number;
}

export interface AdminAccountDto {
  id: number;
  uniqueID: string;
  fullName: string;
  email?: string;
  role: "Admin" | "SuperAdmin";
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED";
  assignedCompanies: string[];
  lastLoginAt?: string | null;
  lastActivityAt?: string | null;
  createdAt: string;
}

export interface AdminCompanyAssignmentDto {
  id: number;
  adminId: number;
  adminName: string;
  companyId: number;
  companyName: string;
  isActive: boolean;
  assignedAt: string;
  revokedAt?: string | null;
}

export interface AuditLogDto {
  id: number;
  actorUserId: number;
  actorName: string;
  actorRole: string;
  action: string;
  entityType: string;
  entityId?: string;
  companyName?: string;
  result: "SUCCESS" | "FAILURE";
  timestamp: string;
  metadata?: string;
}
