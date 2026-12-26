-- ============================================================================
-- 003_audit_logs_rollback.sql
-- Reverts 003_audit_logs.sql
-- ============================================================================

SET XACT_ABORT ON;
BEGIN TRANSACTION;

IF OBJECT_ID('dbo.audit_logs', 'U') IS NOT NULL
    DROP TABLE dbo.audit_logs;

COMMIT TRANSACTION;
GO
