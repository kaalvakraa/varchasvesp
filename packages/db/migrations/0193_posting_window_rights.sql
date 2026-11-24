-- The built-in owner and administrator roles may change how far ahead documents can be dated (special.setPostingWindow).
-- special.postBeyondWindow (posting past that window, with a reason) is deliberately not added to any role: it is granted on purpose.
UPDATE roles SET permissions = array_append(permissions, 'special.setPostingWindow')
WHERE system AND key IN ('owner','admin') AND NOT ('special.setPostingWindow'=ANY(permissions));
