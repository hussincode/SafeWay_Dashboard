# Backend Requirements (Missing Endpoints)

The React UI does **not** fabricate fake responses for missing endpoints. The following endpoints are required in `SafeWayBack` to enable full enterprise functionality:

1. **Student Update & Delete** (currently called by Flutter `admin_service.dart` but absent from `AdminController.cs`):
   - `PUT /api/admin/students/{id}`
   - `DELETE /api/admin/students/{id}`
2. **Password Recovery**:
   - `POST /api/auth/forgot-password`
   - `POST /api/auth/reset-password`
3. **Super Admin Companies** (requires `002_company_assignments.sql`):
   - `GET / POST / PUT / PATCH /api/superadmin/companies`
4. **Super Admin Admin Management** (requires `001_admin_management.sql`):
   - `GET / POST / PATCH /api/superadmin/admins`
5. **Admin-to-Company Assignments** (requires `002_company_assignments.sql`):
   - `GET / POST / PATCH /api/superadmin/assignments`
6. **Audit Logs & Activity** (requires `003_audit_logs.sql`):
   - `GET /api/superadmin/audit-logs`
7. **Global Analytics & Settings**:
   - `GET /api/superadmin/analytics`
   - `GET / PUT /api/superadmin/settings`
8. **Authorization Hardening**:
   - Add `[Authorize(Roles = "Admin,SuperAdmin")]` on operational endpoints and `[Authorize(Roles = "SuperAdmin")]` on global endpoints.
   - Replace `AllowAnyOrigin()` CORS policy with explicit allowed frontend origins in production.
   - Prefer HttpOnly, Secure, SameSite cookies for browser sessions where feasible.
