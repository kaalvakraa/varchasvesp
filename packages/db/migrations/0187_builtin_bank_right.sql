-- Upgrade the built-in roles that already had both banking creation and approval.
-- Custom roles and roles with either right deliberately removed are unchanged.
UPDATE roles SET permissions = array_append(permissions, 'special.postBankDirect')
WHERE system AND key IN ('owner','admin','accountant')
 AND 'banking.create'=ANY(permissions) AND 'banking.approve'=ANY(permissions)
 AND NOT ('special.postBankDirect'=ANY(permissions));
