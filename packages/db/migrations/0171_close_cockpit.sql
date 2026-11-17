CREATE TABLE "close_tasks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"period" varchar(7) NOT NULL,
	"key" varchar(48) NOT NULL,
	"title" varchar(120) NOT NULL,
	"required" boolean DEFAULT true NOT NULL,
	"owner_id" uuid,
	"due_on" date,
	"status" varchar(8) DEFAULT 'open' NOT NULL,
	"note" varchar(300),
	"completed_by" uuid,
	"completed_at" timestamp with time zone,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "close_tasks_status_valid" CHECK ("status" IN ('open', 'done', 'skipped'))
);
--> statement-breakpoint
ALTER TABLE "close_tasks" ADD CONSTRAINT "close_tasks_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "close_tasks" ADD CONSTRAINT "close_tasks_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "close_tasks" ADD CONSTRAINT "close_tasks_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "close_tasks" ADD CONSTRAINT "close_tasks_completed_by_users_id_fk" FOREIGN KEY ("completed_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "close_tasks" ADD CONSTRAINT "close_tasks_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "close_tasks_key" ON "close_tasks" USING btree ("company_id","period","key");--> statement-breakpoint
CREATE INDEX "close_tasks_tenant_idx" ON "close_tasks" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE close_tasks ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_isolation ON close_tasks USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON close_tasks TO varchasv_app;--> statement-breakpoint
CREATE TABLE "close_workpapers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tenant_id" uuid NOT NULL,
	"company_id" uuid NOT NULL,
	"period" varchar(7) NOT NULL,
	"task_id" uuid,
	"title" varchar(120) NOT NULL,
	"reference" varchar(200),
	"file_id" uuid,
	"required" boolean DEFAULT true NOT NULL,
	"status" varchar(8) DEFAULT 'prepared' NOT NULL,
	"prepared_by" uuid,
	"prepared_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reviewed_by" uuid,
	"reviewed_at" timestamp with time zone,
	"review_note" varchar(300),
	CONSTRAINT "close_workpapers_status_valid" CHECK ("status" IN ('prepared', 'reviewed'))
);
--> statement-breakpoint
ALTER TABLE "close_workpapers" ADD CONSTRAINT "close_workpapers_tenant_id_tenants_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."tenants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "close_workpapers" ADD CONSTRAINT "close_workpapers_company_id_companies_id_fk" FOREIGN KEY ("company_id") REFERENCES "public"."companies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "close_workpapers" ADD CONSTRAINT "close_workpapers_task_id_close_tasks_id_fk" FOREIGN KEY ("task_id") REFERENCES "public"."close_tasks"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "close_workpapers" ADD CONSTRAINT "close_workpapers_file_id_files_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."files"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "close_workpapers" ADD CONSTRAINT "close_workpapers_prepared_by_users_id_fk" FOREIGN KEY ("prepared_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "close_workpapers" ADD CONSTRAINT "close_workpapers_reviewed_by_users_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "close_workpapers_period" ON "close_workpapers" USING btree ("company_id","period");--> statement-breakpoint
CREATE INDEX "close_workpapers_tenant_idx" ON "close_workpapers" USING btree ("tenant_id");--> statement-breakpoint
ALTER TABLE close_workpapers ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY tenant_isolation ON close_workpapers USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant());--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON close_workpapers TO varchasv_app;
