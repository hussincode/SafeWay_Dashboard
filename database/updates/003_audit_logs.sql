-- ============================================================================
-- 003_audit_logs.sql
-- SafeWayDB Incremental Update: System Activity & Security Audit Logs
-- ============================================================================

SET QUOTED_IDENTIFIER ON;
SET ANSI_NULLS ON;
SET XACT_ABORT ON;
BEGIN TRANSACTION;

IF OBJECT_ID('dbo.audit_logs', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.audit_logs (
        id            BIGINT IDENTITY(1,1) PRIMARY KEY,
        actor_userid  INT            NULL REFERENCES dbo.users(id)     ON DELETE SET NULL,
        actor_role    VARCHAR(20)    NOT NULL,
        action        VARCHAR(100)   NOT NULL,
        entity_type   VARCHAR(60)    NOT NULL,
        entity_id     VARCHAR(60)    NULL,
        companyid     INT            NULL REFERENCES dbo.companies(id) ON DELETE SET NULL,
        result        VARCHAR(20)    NOT NULL CONSTRAINT DF_audit_result DEFAULT 'SUCCESS'
                          CHECK (result IN ('SUCCESS', 'FAILURE')),
        metadata_json NVARCHAR(MAX)  NULL,
        createdat     DATETIME2(3)   NOT NULL CONSTRAINT DF_audit_createdat DEFAULT SYSUTCDATETIME()
    );

    CREATE INDEX idx_audit_actor     ON dbo.audit_logs (actor_userid);
    CREATE INDEX idx_audit_company   ON dbo.audit_logs (companyid);
    CREATE INDEX idx_audit_action    ON dbo.audit_logs (action);
    CREATE INDEX idx_audit_createdat ON dbo.audit_logs (createdat DESC);
END;

COMMIT TRANSACTION;
GO
