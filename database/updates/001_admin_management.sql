-- ============================================================================
-- 001_admin_management.sql
-- SafeWayDB Incremental Update: SuperAdmin role & Admin activity timestamps
-- Safe to review before executing. Preserves all existing data.
-- ============================================================================

SET QUOTED_IDENTIFIER ON;
SET ANSI_NULLS ON;
SET XACT_ABORT ON;
BEGIN TRANSACTION;

-- 1. Add email, last_login_at, and last_activity_at columns to users if missing
IF COL_LENGTH('dbo.users', 'email') IS NULL
BEGIN
    ALTER TABLE dbo.users ADD email NVARCHAR(150) NULL;
END;

IF COL_LENGTH('dbo.users', 'last_login_at') IS NULL
BEGIN
    ALTER TABLE dbo.users ADD last_login_at DATETIME2(3) NULL;
END;

IF COL_LENGTH('dbo.users', 'last_activity_at') IS NULL
BEGIN
    ALTER TABLE dbo.users ADD last_activity_at DATETIME2(3) NULL;
END;

-- 2. Extend role CHECK constraint to allow 'SuperAdmin' without losing rows
DECLARE @roleConstraint NVARCHAR(200);
SELECT @roleConstraint = cc.name
FROM sys.check_constraints cc
INNER JOIN sys.columns c
    ON cc.parent_object_id = c.object_id AND cc.parent_column_id = c.column_id
WHERE cc.parent_object_id = OBJECT_ID('dbo.users')
  AND c.name = 'role';

IF @roleConstraint IS NOT NULL
BEGIN
    EXEC('ALTER TABLE dbo.users DROP CONSTRAINT [' + @roleConstraint + ']');
END;

ALTER TABLE dbo.users
    ADD CONSTRAINT CK_users_role
    CHECK (role IN ('SuperAdmin', 'Admin', 'Student', 'Parent', 'Driver'));

-- 3. Filtered unique index on email when present (dynamic SQL so compile-time
--    binding sees the newly added column inside the same transaction)
IF NOT EXISTS (
    SELECT 1 FROM sys.indexes
    WHERE name = 'uq_users_email' AND object_id = OBJECT_ID('dbo.users')
)
BEGIN
    EXEC(N'CREATE UNIQUE INDEX uq_users_email ON dbo.users (email) WHERE email IS NOT NULL;');
END;

COMMIT TRANSACTION;
GO
