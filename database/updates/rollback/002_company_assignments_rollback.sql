-- ============================================================================
-- 002_company_assignments_rollback.sql
-- Reverts 002_company_assignments.sql
-- ============================================================================

SET XACT_ABORT ON;
BEGIN TRANSACTION;

IF OBJECT_ID('dbo.admin_company_assignments', 'U') IS NOT NULL
    DROP TABLE dbo.admin_company_assignments;

IF COL_LENGTH('dbo.students', 'companyid') IS NOT NULL
BEGIN
    DROP INDEX IF EXISTS idx_students_companyid ON dbo.students;
    ALTER TABLE dbo.students DROP CONSTRAINT IF EXISTS FK_students_company;
    ALTER TABLE dbo.students DROP COLUMN companyid;
END;

IF COL_LENGTH('dbo.routes', 'companyid') IS NOT NULL
BEGIN
    DROP INDEX IF EXISTS idx_routes_companyid ON dbo.routes;
    ALTER TABLE dbo.routes DROP CONSTRAINT IF EXISTS FK_routes_company;
    ALTER TABLE dbo.routes DROP COLUMN companyid;
END;

IF COL_LENGTH('dbo.buses', 'companyid') IS NOT NULL
BEGIN
    DROP INDEX IF EXISTS idx_buses_companyid ON dbo.buses;
    ALTER TABLE dbo.buses DROP CONSTRAINT IF EXISTS FK_buses_company;
    ALTER TABLE dbo.buses DROP COLUMN companyid;
END;

IF OBJECT_ID('dbo.companies', 'U') IS NOT NULL
    DROP TABLE dbo.companies;

COMMIT TRANSACTION;
GO
