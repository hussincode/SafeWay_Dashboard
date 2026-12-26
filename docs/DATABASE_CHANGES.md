# Database Changes

All SQL scripts are located under `database/updates/` with matching rollback scripts under `database/updates/rollback/`.
They are **incremental, transaction-based (`SET XACT_ABORT ON`), and preserve all existing rows**. Do not execute automatically against production without DBA review.

1. **`001_admin_management.sql`**
   - Adds `email`, `last_login_at`, `last_activity_at` to `dbo.users`.
   - Extends `role` CHECK constraint to include `'SuperAdmin'`.
   - Adds filtered unique index `uq_users_email`.
2. **`002_company_assignments.sql`**
   - Creates `dbo.companies`.
   - Adds nullable `companyid` foreign keys on `buses`, `routes`, and `students` (preserving existing records).
   - Creates many-to-many `dbo.admin_company_assignments` with `isactive`, `assignedat`, and `revokedat` for full history.
3. **`003_audit_logs.sql`**
   - Creates `dbo.audit_logs` with actor, role, action, entity type/id, company scoping, result (`SUCCESS`/`FAILURE`), metadata JSON, and timestamp indexes.
