-- ============================================================================
-- 005_unicode_arabic_support.sql
-- Upgrades non-Unicode VARCHAR columns that store user-entered names/labels
-- to NVARCHAR so Arabic (and all Unicode) text saves cleanly without '????'.
-- ============================================================================

SET QUOTED_IDENTIFIER ON;
SET ANSI_NULLS ON;
SET XACT_ABORT ON;
BEGIN TRANSACTION;

-- 1. Upgrade dbo.buses.busnumber from VARCHAR(20) to NVARCHAR(50)
DECLARE @busUq NVARCHAR(200);
SELECT @busUq = kc.name
FROM sys.key_constraints kc
INNER JOIN sys.index_columns ic
    ON kc.parent_object_id = ic.object_id AND kc.unique_index_id = ic.index_id
INNER JOIN sys.columns c
    ON ic.object_id = c.object_id AND ic.column_id = c.column_id
WHERE kc.parent_object_id = OBJECT_ID('dbo.buses')
  AND kc.type = 'UQ'
  AND c.name = 'busnumber';

IF @busUq IS NOT NULL
    EXEC(N'ALTER TABLE dbo.buses DROP CONSTRAINT [' + @busUq + N']');

ALTER TABLE dbo.buses ALTER COLUMN busnumber NVARCHAR(50) NOT NULL;
ALTER TABLE dbo.buses ADD CONSTRAINT UQ_buses_busnumber UNIQUE (busnumber);

-- 2. Upgrade dbo.students.grade from VARCHAR(20) to NVARCHAR(50)
ALTER TABLE dbo.students ALTER COLUMN grade NVARCHAR(50) NULL;

COMMIT TRANSACTION;
GO
