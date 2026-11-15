ALTER TABLE "packing_boxes" ADD COLUMN "pick_list_id" uuid;--> statement-breakpoint
ALTER TABLE "packing_boxes" ADD COLUMN "order_id" uuid;--> statement-breakpoint
ALTER TABLE "packing_boxes" ADD COLUMN "partial" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "packing_boxes" ADD CONSTRAINT "packing_boxes_pick_list_id_pick_lists_id_fk" FOREIGN KEY ("pick_list_id") REFERENCES "public"."pick_lists"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "packing_boxes" ADD CONSTRAINT "packing_boxes_order_id_sales_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."sales_orders"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "packing_boxes_pick_list" ON "packing_boxes" USING btree ("pick_list_id");--> statement-breakpoint
CREATE INDEX "packing_boxes_order" ON "packing_boxes" USING btree ("order_id");--> statement-breakpoint
ALTER TABLE "delivery_notes" ADD COLUMN "freight_charges" numeric(18, 2) DEFAULT '0' NOT NULL;--> statement-breakpoint
ALTER TABLE "lr_entries" ADD COLUMN "delivery_note_id" uuid;--> statement-breakpoint
ALTER TABLE "lr_entries" ADD COLUMN "freight_billed" numeric(18, 2) DEFAULT '0' NOT NULL;--> statement-breakpoint
ALTER TABLE "lr_entries" ADD COLUMN "freight_billed_to" varchar(11) DEFAULT 'customer' NOT NULL;--> statement-breakpoint
ALTER TABLE "lr_entries" ADD COLUMN "transporter_bill" numeric(18, 2);--> statement-breakpoint
ALTER TABLE "lr_entries" ADD CONSTRAINT "lr_entries_delivery_note_id_delivery_notes_id_fk" FOREIGN KEY ("delivery_note_id") REFERENCES "public"."delivery_notes"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lr_entries" ADD CONSTRAINT "lr_entries_freight_billed_to_valid" CHECK ("freight_billed_to" IN ('customer', 'transporter'));--> statement-breakpoint
ALTER TABLE "delivery_proofs" ADD COLUMN "return_note_id" uuid;--> statement-breakpoint
ALTER TABLE "delivery_proofs" ADD COLUMN "credit_note_id" uuid;--> statement-breakpoint
ALTER TABLE "delivery_proofs" ADD CONSTRAINT "delivery_proofs_return_note_id_delivery_returns_id_fk" FOREIGN KEY ("return_note_id") REFERENCES "public"."delivery_returns"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "delivery_proofs" ADD CONSTRAINT "delivery_proofs_credit_note_id_credit_notes_id_fk" FOREIGN KEY ("credit_note_id") REFERENCES "public"."credit_notes"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE TABLE "pick_scans" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"list_id" uuid NOT NULL,
	"line_id" uuid,
	"item_id" uuid,
	"code" varchar(60) NOT NULL,
	"qty" numeric(18, 4) NOT NULL,
	"result" varchar(5) NOT NULL,
	"bin_code" varchar(20),
	"bin_ok" boolean,
	"scanned_by" uuid,
	"scanned_at" timestamp with time zone DEFAULT now() NOT NULL,
	"resolved_by" uuid,
	"resolved_at" timestamp with time zone,
	"resolution" varchar(300),
	CONSTRAINT "pick_scans_result_valid" CHECK ("result" IN ('ok', 'wrong', 'extra')),
	CONSTRAINT "pick_scans_qty_positive" CHECK ("qty" > 0)
);
--> statement-breakpoint
ALTER TABLE "pick_scans" ADD CONSTRAINT "pick_scans_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pick_scans" ADD CONSTRAINT "pick_scans_list_id_pick_lists_id_fk" FOREIGN KEY ("list_id") REFERENCES "public"."pick_lists"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pick_scans" ADD CONSTRAINT "pick_scans_line_id_pick_list_lines_id_fk" FOREIGN KEY ("line_id") REFERENCES "public"."pick_list_lines"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pick_scans" ADD CONSTRAINT "pick_scans_item_id_items_id_fk" FOREIGN KEY ("item_id") REFERENCES "public"."items"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pick_scans" ADD CONSTRAINT "pick_scans_scanned_by_users_id_fk" FOREIGN KEY ("scanned_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pick_scans" ADD CONSTRAINT "pick_scans_resolved_by_users_id_fk" FOREIGN KEY ("resolved_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "pick_scans_list" ON "pick_scans" USING btree ("list_id","scanned_at");--> statement-breakpoint
CREATE INDEX "pick_scans_tenant_idx" ON "pick_scans" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE pick_scans ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON pick_scans USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON pick_scans TO varchasv_app;--> statement-breakpoint
CREATE TABLE "bin_stock_moves" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"bin_id" uuid NOT NULL,
	"item_id" uuid NOT NULL,
	"qty" numeric(18, 4) NOT NULL,
	"kind" varchar(10) NOT NULL,
	"ref_type" varchar(16),
	"ref_id" uuid,
	"by" uuid,
	"at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "bin_stock_moves_kind_valid" CHECK ("kind" IN ('put_away', 'move_in', 'move_out', 'pick')),
	CONSTRAINT "bin_stock_moves_qty_nonzero" CHECK ("qty" <> 0)
);
--> statement-breakpoint
ALTER TABLE "bin_stock_moves" ADD CONSTRAINT "bin_stock_moves_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bin_stock_moves" ADD CONSTRAINT "bin_stock_moves_bin_id_warehouse_bins_id_fk" FOREIGN KEY ("bin_id") REFERENCES "public"."warehouse_bins"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bin_stock_moves" ADD CONSTRAINT "bin_stock_moves_item_id_items_id_fk" FOREIGN KEY ("item_id") REFERENCES "public"."items"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bin_stock_moves" ADD CONSTRAINT "bin_stock_moves_by_users_id_fk" FOREIGN KEY ("by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "bin_stock_moves_bin" ON "bin_stock_moves" USING btree ("bin_id","at");--> statement-breakpoint
CREATE INDEX "bin_stock_moves_item" ON "bin_stock_moves" USING btree ("item_id");--> statement-breakpoint
CREATE INDEX "bin_stock_moves_tenant_idx" ON "bin_stock_moves" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE bin_stock_moves ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON bin_stock_moves USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON bin_stock_moves TO varchasv_app;--> statement-breakpoint
CREATE TABLE "pack_allocations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"box_id" uuid NOT NULL,
	"pick_line_id" uuid NOT NULL,
	"item_id" uuid NOT NULL,
	"qty" numeric(18, 4) NOT NULL,
	"by" uuid,
	"at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "pack_allocations_qty_positive" CHECK ("qty" > 0)
);
--> statement-breakpoint
ALTER TABLE "pack_allocations" ADD CONSTRAINT "pack_allocations_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pack_allocations" ADD CONSTRAINT "pack_allocations_box_id_packing_boxes_id_fk" FOREIGN KEY ("box_id") REFERENCES "public"."packing_boxes"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pack_allocations" ADD CONSTRAINT "pack_allocations_pick_line_id_pick_list_lines_id_fk" FOREIGN KEY ("pick_line_id") REFERENCES "public"."pick_list_lines"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pack_allocations" ADD CONSTRAINT "pack_allocations_item_id_items_id_fk" FOREIGN KEY ("item_id") REFERENCES "public"."items"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pack_allocations" ADD CONSTRAINT "pack_allocations_by_users_id_fk" FOREIGN KEY ("by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "pack_allocations_box" ON "pack_allocations" USING btree ("box_id");--> statement-breakpoint
CREATE INDEX "pack_allocations_line" ON "pack_allocations" USING btree ("pick_line_id");--> statement-breakpoint
CREATE INDEX "pack_allocations_tenant_idx" ON "pack_allocations" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE pack_allocations ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON pack_allocations USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON pack_allocations TO varchasv_app;--> statement-breakpoint
CREATE TABLE "delivery_proof_files" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"proof_id" uuid NOT NULL,
	"proof_line_id" uuid,
	"file_id" uuid NOT NULL,
	"note" varchar(200),
	"by" uuid,
	"at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "delivery_proof_files" ADD CONSTRAINT "delivery_proof_files_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "delivery_proof_files" ADD CONSTRAINT "delivery_proof_files_proof_id_delivery_proofs_id_fk" FOREIGN KEY ("proof_id") REFERENCES "public"."delivery_proofs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "delivery_proof_files" ADD CONSTRAINT "delivery_proof_files_proof_line_id_delivery_proof_lines_id_fk" FOREIGN KEY ("proof_line_id") REFERENCES "public"."delivery_proof_lines"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "delivery_proof_files" ADD CONSTRAINT "delivery_proof_files_file_id_files_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."files"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "delivery_proof_files" ADD CONSTRAINT "delivery_proof_files_by_users_id_fk" FOREIGN KEY ("by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "delivery_proof_files_proof" ON "delivery_proof_files" USING btree ("proof_id");--> statement-breakpoint
CREATE INDEX "delivery_proof_files_tenant_idx" ON "delivery_proof_files" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE delivery_proof_files ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON delivery_proof_files USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON delivery_proof_files TO varchasv_app;
