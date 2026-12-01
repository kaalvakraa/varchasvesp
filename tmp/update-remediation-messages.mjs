import {readFile,writeFile} from 'node:fs/promises';
const file='packages/i18n/messages/en.json';
const messages=JSON.parse(await readFile(file,'utf8'));
Object.assign(messages.tds.errors,{
 rental_period_dependency:'Later rent deductions depend on this rental month. Review and correct the later deductions before cancelling this one.',
 legacy_rental_period_review_required:'The recorded rent and tax bases do not reconcile. Review the original rental months and prior deductions before continuing.',
 tax_basis_dependency:'Other posted deductions depend on this payment. Review the affected deductions before cancelling it.',
 tax_basis_review_required:'Earlier taxable amounts exceed the supported payment basis. Reconcile the original deductions before continuing.',
});
Object.assign(messages.vouchers.errors,{replay_payload_mismatch:'This saved request belongs to a different voucher or payload. Keep the original record and review the new entry separately.'});
Object.assign(messages.assets.errors,{
 asset_itc_review_required:'Choose whether GST is eligible for input credit or must be capitalised, and record the review reason and evidence.',
 asset_itc_eligibility_evidence_required:'Eligible input credit requires GST registration and the supplier invoice reference. It remains pending reconciliation.',
});
Object.assign(messages.gstwork.errors,{
 gst_item_facts_review_required:'Original HSN and unit evidence is missing for older documents. Accountant review is required before export.',
 gst_asset_facts_review_required:'An older asset disposal lacks verified tax and buyer evidence. Review its original documents before export.',
});
await writeFile(file,JSON.stringify(messages,null,2)+'\n');
