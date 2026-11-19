ALTER TABLE "bank_lines" ADD COLUMN "ignored_reason" varchar(300);--> statement-breakpoint
ALTER TABLE "bank_lines" ADD COLUMN "ignored_by" uuid;--> statement-breakpoint
ALTER TABLE "bank_lines" ADD CONSTRAINT "bank_lines_ignored_by_users_id_fk" FOREIGN KEY ("ignored_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
