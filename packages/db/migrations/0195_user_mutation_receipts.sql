-- Actor-scoped receipts for operations that themselves change/create the active business.
CREATE TABLE user_mutation_receipts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES users(id),
 scope varchar(60) NOT NULL, request_key varchar(100) NOT NULL, payload_hash varchar(64) NOT NULL,
 result jsonb NOT NULL, created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(user_id,scope,request_key)
);
ALTER TABLE user_mutation_receipts ENABLE ROW LEVEL SECURITY;
CREATE POLICY actor_isolation ON user_mutation_receipts
 USING(user_id = nullif(current_setting('app.user_id',true),'')::uuid)
 WITH CHECK(user_id = nullif(current_setting('app.user_id',true),'')::uuid);
GRANT SELECT,INSERT ON user_mutation_receipts TO varchasv_app;
