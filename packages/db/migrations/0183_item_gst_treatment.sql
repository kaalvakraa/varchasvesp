ALTER TABLE "items" ADD COLUMN "gst_treatment" varchar(10) DEFAULT 'taxable' NOT NULL;--> statement-breakpoint
ALTER TABLE "items" ADD CONSTRAINT "items_gst_treatment_valid" CHECK ("gst_treatment" IN ('taxable', 'nil_rated', 'exempt', 'non_gst'));
