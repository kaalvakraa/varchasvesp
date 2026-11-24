-- Historical eligibility cannot be inferred from the old input-GST posting.
ALTER TABLE assets ADD COLUMN purchase_tax jsonb;
--> statement-breakpoint
CREATE FUNCTION protect_asset_purchase_facts() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
 IF OLD.purchase_tax IS DISTINCT FROM NEW.purchase_tax THEN
  RAISE EXCEPTION 'asset_purchase_facts_immutable';
 END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER assets_purchase_facts_immutable BEFORE UPDATE ON assets
FOR EACH ROW EXECUTE FUNCTION protect_asset_purchase_facts();
