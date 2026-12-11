-- V-5 (owner decision, 8 Dec 2026): the viewer role does not see payroll at all. New businesses already get a viewer
-- without hr.* and payroll.* (packages/domain/src/permissions.ts); this brings every existing system viewer role in
-- line. hr.view goes too, because the employee record carries the salary structure.
UPDATE roles
   SET permissions = ARRAY(SELECT p FROM unnest(permissions) AS p WHERE p NOT LIKE 'payroll.%' AND p NOT LIKE 'hr.%' ORDER BY p)
 WHERE key = 'viewer' AND system;

-- The people who do need to read payroll get a separate system role: read-only payroll, nothing else.
INSERT INTO roles (tenant_id, key, name, permissions, system)
SELECT DISTINCT tenant_id, 'payroll_viewer', 'Payroll viewer', ARRAY['company.view', 'payroll.view']::text[], true
  FROM roles
 WHERE key = 'owner' AND system
ON CONFLICT (tenant_id, key) DO NOTHING;
