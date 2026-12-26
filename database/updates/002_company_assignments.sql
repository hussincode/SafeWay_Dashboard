-- ============================================================================
-- 002_company_assignments.sql
-- SafeWayDB Incremental Update: Multi-company & Admin-to-Company Assignments
-- Supports many-to-many assignments with full assignment history.
-- ============================================================================

SET QUOTED_IDENTIFIER ON;
SET ANSI_NULLS ON;
SET XACT_ABORT ON;
BEGIN TRANSACTION;

-- 1. Companies table
IF OBJECT_ID('dbo.companies', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.companies (
        id          INT IDENTITY(1,1) PRIMARY KEY,
        code        VARCHAR(30)   NOT NULL UNIQUE,
        name        NVARCHAR(150) NOT NULL,
        status      VARCHAR(20)   NOT NULL CONSTRAINT DF_companies_status DEFAULT 'ACTIVE'
                        CHECK (status IN ('ACTIVE', 'INACTIVE')),
        createdat   DATETIME2(3)  NOT NULL CONSTRAINT DF_companies_createdat DEFAULT SYSUTCDATETIME(),
        updatedat   DATETIME2(3)  NOT NULL CONSTRAINT DF_companies_updatedat DEFAULT SYSUTCDATETIME()
    );
    CREATE INDEX idx_companies_status ON dbo.companies (status);
END;

-- 2. Optional company scoping FK on existing operational tables
IF COL_LENGTH('dbo.buses', 'companyid') IS NULL
BEGIN
    ALTER TABLE dbo.buses ADD companyid INT NULL
        CONSTRAINT FK_buses_company FOREIGN KEY REFERENCES dbo.companies(id);
    CREATE INDEX idx_buses_companyid ON dbo.buses (companyid);
END;

IF COL_LENGTH('dbo.routes', 'companyid') IS NULL
BEGIN
    ALTER TABLE dbo.routes ADD companyid INT NULL
        CONSTRAINT FK_routes_company FOREIGN KEY REFERENCES dbo.companies(id);
    CREATE INDEX idx_routes_companyid ON dbo.routes (companyid);
END;

IF COL_LENGTH('dbo.students', 'companyid') IS NULL
BEGIN
    ALTER TABLE dbo.students ADD companyid INT NULL
        CONSTRAINT FK_students_company FOREIGN KEY REFERENCES dbo.companies(id);
    CREATE INDEX idx_students_companyid ON dbo.students (companyid);
END;

-- 3. Many-to-many Admin-to-Company assignments with full history
IF OBJECT_ID('dbo.admin_company_assignments', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.admin_company_assignments (
        id           INT IDENTITY(1,1) PRIMARY KEY,
        adminid      INT          NOT NULL REFERENCES dbo.users(id)     ON DELETE NO ACTION,
        companyid    INT          NOT NULL REFERENCES dbo.companies(id) ON DELETE NO ACTION,
        assignedby   INT          NULL     REFERENCES dbo.users(id)     ON DELETE NO ACTION,
        isactive     BIT          NOT NULL CONSTRAINT DF_aca_isactive DEFAULT 1,
        assignedat   DATETIME2(3) NOT NULL CONSTRAINT DF_aca_assignedat DEFAULT SYSUTCDATETIME(),
        revokedat    DATETIME2(3) NULL
    );

    CREATE INDEX idx_aca_adminid   ON dbo.admin_company_assignments (adminid);
    CREATE INDEX idx_aca_companyid ON dbo.admin_company_assignments (companyid);
    CREATE UNIQUE INDEX uq_aca_active
        ON dbo.admin_company_assignments (adminid, companyid)
        WHERE isactive = 1;
END;

COMMIT TRANSACTION;
GO
