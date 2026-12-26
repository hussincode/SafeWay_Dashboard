-- ============================================================================
-- 001_admin_management_rollback.sql
-- Reverts 001_admin_management.sql (ensure no 'SuperAdmin' rows remain first)
-- ============================================================================

SET XACT_ABORT ON;
BEGIN TRANSACTION;

IF EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'uq_users_email' AND object_id = OBJECT_ID('dbo.users'))
    DROP INDEX uq_users_email ON dbo.users;

IF EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = 'CK_users_role' AND parent_object_id = OBJECT_ID('dbo.users'))
    ALTER TABLE dbo.users DROP CONSTRAINT CK_users_role;

ALTER TABLE dbo.users
    ADD CONSTRAINT CK_users_role
    CHECK (role IN ('Admin', 'Student', 'Parent', 'Driver'));

IF COL_LENGTH('dbo.users', 'last_activity_at') IS NOT NULL
    ALTER TABLE dbo.users DROP COLUMN last_activity_at;

IF COL_LENGTH('dbo.users', 'last_login_at') IS NOT NULL
    ALTER TABLE dbo.users DROP COLUMN last_login_at;

IF COL_LENGTH('dbo.users', 'email') IS NOT NULL
    ALTER TABLE dbo.users DROP COLUMN email;

COMMIT TRANSACTION;
GO
