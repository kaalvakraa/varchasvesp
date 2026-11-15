ALTER TABLE "goods_receipt_landed_charges" ADD COLUMN "voucher_id" uuid;--> statement-breakpoint
ALTER TABLE "goods_receipt_landed_charges" ADD CONSTRAINT "goods_receipt_landed_charges_voucher_id_vouchers_id_fk" FOREIGN KEY ("voucher_id") REFERENCES "public"."vouchers"("id") ON DELETE set null ON UPDATE no action;
