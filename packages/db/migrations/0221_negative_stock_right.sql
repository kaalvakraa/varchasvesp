-- QA-B-004: a stock transfer that would take a store below zero is refused unless the company allows it
-- (preference txn.allowNegativeTransfer). Changing that preference needs its own right, special.setNegativeStock.
-- The built-in owner and administrator roles hold it, as they hold special.setPostingWindow; other roles get it on purpose.
UPDATE roles SET permissions = array_append(permissions, 'special.setNegativeStock')
WHERE system AND key IN ('owner','admin') AND NOT ('special.setNegativeStock'=ANY(permissions));
