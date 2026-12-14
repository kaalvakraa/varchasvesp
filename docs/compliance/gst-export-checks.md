# GST return files

Checked on 14 December 2026 against the public GSTN downloads. The installed demo uses synthetic data. Do not upload its records to GSTN.

## Download and review

1. In GST → Returns, choose the tax period, click **Show** and confirm the ITC basis. If using GSTR-2B, import the period’s statement and review the matching decisions first.
2. Choose the annual financial year separately. Click **Download all GST exports**. The button requires the GST submission permission. For QRMP, select March, June, September or December. Individual report buttons show one month. The ZIP covers the quarter.
3. Read **READ ME.txt** for any withheld files. The archive includes working figures for all six forms. Use only the forms that apply to the registration. GSTR-2A and GSTR-2B are [statements received from the portal](https://tutorial.gst.gov.in/userguide/returns/Manual_gstr2b.htm).
4. Confirm the GSTIN, filing period and figures against portal records. Complete missing disclosures in the applicable utility. Generate the final JSON there and review any GSTN validation errors. Keep the portal acknowledgement with the filed return.

The demo stores each batch in `backups/GST Returns/<tenant>/<user>/<batch>` with a copy of the ZIP. Each file uses the return type, frequency and the date recorded in the filing workpaper, falling back to the generation date for drafts. Exports rebuild current books and can differ from a previously filed return. The archive contains sensitive financial records. Restrict filesystem access to the backup location.

## Coverage and remaining checks

| Form | Included in the ZIP | Check before filing |
| --- | --- | --- |
| [GSTR-1](https://www.gst.gov.in/download/returns) | Draft JSON and GSTN workbook V2.2 for Returns Offline Tool 3.2.4. The 16 supported sheets include invoices, credit notes, amendments, export shipping details, nil supplies, HSN and document series. | Check the HSN master, UQCs, document series, advances, IFF, e-commerce and any exceptions. The local checks do not validate live registrations or guarantee portal acceptance. |
| [GSTR-1A](https://tutorial.gst.gov.in/userguide/returns/FAQs_Creation_of_Outward_Supplies_Return_in_GSTR-1A.htm) | Same-period corrections and signed changes in a CSV. | GSTN supports entry online or through a GSP. Use it after GSTR-1 and before GSTR-3B. |
| [GSTR-3B](https://www.gst.gov.in/download/gstr3b) | Monthly draft JSON, payment workings and Excel utility v5.8. Quarterly workbooks combine three periods. | Check portal-populated liability, 3.2, 4D, interest, adjustments, cash and credit balances. See the [filing guide](https://tutorial.gst.gov.in/userguide/returns/Create_and_Submit_GSTR3B.htm). |
| [GSTR-4](https://www.gst.gov.in/download/gstr4x) | FY 2025–26 annual composition worksheet v4.2 with estimated Table 6 outward turnover and tax. | Confirm composition eligibility, rate, turnover basis, inward schedules, reverse charge, CMP-08 and payments. |
| [GSTR-9](https://www.gst.gov.in/download/gstr9) | FY 2025–26 utility v2.2 with partial Tables 4 and 5. | Complete remaining schedules. Reconcile filed monthly returns and portal Table 8A. [GSTN explains Table 8A](https://tutorial.gst.gov.in/userguide/returns/Manual_gstr9.htm). |
| [GSTR-9C](https://www.gst.gov.in/download/gstr9c) | FY 2025–26 utility v2.9 with 5A and 12A. Saved annual schedules named 5A and 12A override book amounts. | Confirm figures from audited statements. Complete adjustments, reconciliation and certification. |

Earlier annual years have CSV workpapers only. The simulator cannot confirm GSTN acceptance. No upload, OTP, signature, tax payment or filing occurs when downloading.

## Deployment and regression checks

Run `node scripts/install-gst-templates.mjs` from `apps/api` to install the public utility templates. An optional first argument points to a directory of already downloaded official archives. The installer checks their SHA-256 hashes. The exporter separately checks the extracted workbook hashes. Review template changes before updating either hash list. Set `GST_TEMPLATE_DIR` for an alternate installation and `VARCHASV_BACKUP_DIR` for a different backup root. The installed demo uses `server/gst-templates`.

Run `npm run test -w @varchasv/api -- gst exports.test` with the isolated test database and `GST_TEMPLATE_DIR` pointing to the verified files. The archive tests check tenant isolation, QRMP coverage, populated workbook values and unchanged VBA project bytes. The web and domain suites cover layouts, summary signs and thresholds. Opening workbooks in Excel with macros disabled verifies readable cells and formula results only.
