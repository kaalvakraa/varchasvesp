// Run from apps/api with Node 22+. Fetch public GSTN archives or supply a
// local directory containing the original ZIP files as the first argument.
// A new version must be reviewed against the worksheet mappings before use.
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import JSZip from "jszip";

const destination = resolve(process.env.GST_TEMPLATE_DIR || "gst-templates");
await mkdir(destination, { recursive: true });
const files = [
  ["gstr1.xlsx", "returns/gst_offline_tool.zip", "GSTR1_Excel_Workbook_Template_V2.2.xlsx", "F0A7D6F66BF71B30E9ECD045A664DDA428C8FAC239F51127D656E6FAAC60E312"],
  ["gstr3b.xlsm", "returns_gstr3b/GSTR3B_Excel_Utility.zip", "GSTR3B_Excel_Utility/GSTR3B_Excel_Utility_V5.8.xlsm", "54E7A39B0D1DB41CD726B93E14FCE616695A2651CCA633ED26124E8CC9211F03"],
  ["gstr4.xlsm", "returns/GSTR_4_Annual_Offline_Utility.zip", "GSTR_4_Annual_Offline_Utility/GSTR_4_Annual_Offline_Utility(v4.2).xlsm", "C3BC1FEC7E6FEF541EBA618CF0A75C3AC40F68CE2C8ADC1DF67A9A28C7E44DE3"],
  ["gstr9.xlsm", "returns/GSTR_9_Offline_Utility.zip", "GSTR_9_Offline_Utility/GSTR-9 Offline Tool (v2.2).xlsm", "3959BAB63211AB9F93D3BB2FEC1E0EFAABFB6C96901C19573E371C727E6A5810"],
  ["gstr9c.xlsm", "returns/GSTR_9C_Offline_Utility.zip", "GSTR_9C_Offline_Utility/GSTR_9C_Offline_Utility.xlsm", "E86C716580BD5214C6C18C3107C51EDE684D0189F2B81F54919DF9882D9C018A"],
];
async function download(path) {
  const response = await fetch("https://tutorial.gst.gov.in/offlineutilities/" + path);
  if (!response.ok) throw Error("GSTN download returned " + response.status);
  return Buffer.from(await response.arrayBuffer());
}
for (const [name, path, workbook, expected] of files) {
  const source = process.argv[2] ? await readFile(join(process.argv[2], path.split("/").at(-1))) : await download(path);
  if (createHash("sha256").update(source).digest("hex").toUpperCase() !== expected) throw Error("GSTN download changed for " + name);
  const zip = await JSZip.loadAsync(source);
  const content = await zip.file(workbook).async("nodebuffer");
  await writeFile(join(destination, name), content);
  console.log("Verified and installed " + name);
}
