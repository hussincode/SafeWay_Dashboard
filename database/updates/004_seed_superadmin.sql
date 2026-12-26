-- ============================================================================
-- 004_seed_superadmin.sql
-- Inserts a local development SuperAdmin account if it does not already exist.
-- IMPORTANT: Change the password immediately and run GET /api/auth/setup (or
--            replace with a BCrypt hash) before using in any shared/prod env.
-- ============================================================================

SET QUOTED_IDENTIFIER ON;
SET ANSI_NULLS ON;
SET XACT_ABORT ON;
BEGIN TRANSACTION;

IF NOT EXISTS (SELECT 1 FROM dbo.users WHERE uniqueid = 'SuperAdmin')
BEGIN
    INSERT INTO dbo.users (uniqueid, password_hash, fullname, role, status, email)
    VALUES (
        'SuperAdmin',
        'SuperAdmin@2026',
        N'SafeWay Super Admin',
        'SuperAdmin',
        'ACTIVE',
        N'superadmin@safeway.local'
    );
END;

COMMIT TRANSACTION;
GO
