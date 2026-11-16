-- New system roles for businesses that already exist; new businesses get them when they are created.
INSERT INTO roles (tenant_id, key, name, permissions, system)
SELECT t.id, 'counter', 'Counter', ARRAY['sales.view', 'sales.create', 'sales.edit', 'sales.submit', 'sales.export', 'sales.print', 'inventory.view', 'company.view']::text[], true FROM tenants t
ON CONFLICT (tenant_id, key) DO NOTHING;
--> statement-breakpoint
INSERT INTO roles (tenant_id, key, name, permissions, system)
SELECT t.id, 'godown', 'Godown', ARRAY['inventory.view', 'inventory.create', 'inventory.edit', 'inventory.submit', 'inventory.export', 'inventory.print', 'sales.view', 'sales.create', 'sales.edit', 'sales.print', 'purchase.view', 'company.view']::text[], true FROM tenants t
ON CONFLICT (tenant_id, key) DO NOTHING;
--> statement-breakpoint
INSERT INTO roles (tenant_id, key, name, permissions, system)
SELECT t.id, 'coordinator', 'Sales coordinator', ARRAY['sales.view', 'sales.create', 'sales.edit', 'sales.submit', 'sales.export', 'sales.print', 'inventory.view', 'purchase.view', 'company.view', 'reports.view', 'crm.view', 'crm.create', 'crm.edit', 'crm.submit', 'crm.export', 'crm.print']::text[], true FROM tenants t
ON CONFLICT (tenant_id, key) DO NOTHING;
