import { createDb } from "@varchasv/db";
import { buildApp } from "../src/app.js";
import { LogMailer } from "../src/lib/mailer.js";
import { randomBytes, randomUUID } from "node:crypto";
import fs from "node:fs";
import { join } from "node:path";
import JSZip from "jszip";

const url = new URL(process.env.GST_DEMO_DATABASE_URL ?? "");
if (!["127.0.0.1","localhost"].includes(url.hostname) || !["postgres:", "postgresql:"].includes(url.protocol) || url.search || url.username !== "varchasv_app") {
  throw Error("Use a local demo database and the varchasv_app role");
}
const run = randomUUID();
const out = join(".cache", "gst-practice", run);
fs.mkdirSync(out, { recursive:true, mode:0o700 });
const loginFile=join(out,"login.txt");
const email="practice-"+run+"@example.test";
const password=randomBytes(18).toString("base64url")+"Aa1!";
const db=createDb(url.toString(),{max:4}), mailer=new LogMailer(()=>{});
const app=await buildApp({db:db.db,logger:false,rateLimits:false,mailer});
let cookie="";
async function call(path:string,payload?:Record<string, unknown>,method: "POST" | "PUT" | "GET" =payload?"POST":"GET"){
 const res=await app.inject({method,url:path,headers:{cookie,"idempotency-key":randomUUID()},payload});
 if(res.statusCode>=300)throw Error(path+" "+res.statusCode);
 const c=res.cookies.find(c=>c.name==="vsid");if(c)cookie="vsid="+c.value;
 return res.body?res.json():{};
}
try{
 await call("/auth/signup",{name:"GST Practice Owner",email,password,businessName:"GST Practice • Synthetic Only",stateCode:"27",gstin:"27AAPFU0939F1ZV",booksFrom:"2025-04-01",industry:"apparel"});
 const token=mailer.sent.at(-1)?.text.match(/\/signup\/confirm\/([\w-]+)/)?.[1];
 if(!token)throw Error("Confirmation not issued");
 await call("/auth/signup/confirm",{token});
 if(!cookie)throw Error("No demo session");
 fs.writeFileSync(loginFile,["GST Practice - synthetic demo only","http://127.0.0.1:3100/login",email,password,"Use GST > Returns for December 2026 or November 2026. Annual FY 2025-26 includes March practice documents. Never file demo data."].join("\r\n"), { mode:0o600, flag:"wx" });
 const setup=await call("/inventory/setup"), groups=await call("/accounts/groups");
 async function party(name:string,stateCode:string,gstin?:string,vendor=false){
   return (await call("/accounts",{name,groupId:groups.find((g:{key:string})=>g.key===(vendor?"sundry_creditors":"sundry_debtors")).id,stateCode,gstin})).id;
 }
 const local=await party("Practice Pune Retail","27","27AABCU9603R1ZN"),buyer=await party("Practice Bengaluru Walk-in","29"),supplier=await party("Practice Karnataka Mill","29","29AAGCB7383J1Z4",true),overseas=await party("Practice Overseas","96");
 const uomId=setup.uoms.find((u:{code:string})=>u.code==="PCS").id;
 const itemId=(await call("/items",{name:"Practice cotton shirt",hsn:"610510",uomId,gstRate:"5",saleRate:"800",purchaseRate:"500"})).id;
 for(const [idx,ym] of ["2026-03","2026-10","2026-11","2026-12"].entries()){
   const fp=ym.slice(5)+ym.slice(0,4),dt=ym+"-01",inum="DEMO/"+fp;
   await call("/purchase-bills",{supplierId:supplier,date:dt,supplierInvoiceNo:inum,supplierInvoiceDate:dt,lines:[{itemId,qty:"300",rate:"500"}]});
   const sale=(customerId:string,qty:number,day:string,supply?:{export:boolean;lut:boolean})=>call("/sales-invoices",{customerId,date:ym+"-"+day,supply,lines:[{itemId,qty:String(qty),rate:"800"}]});
   const inv=await sale(local,40+idx,"02");
   await sale(buyer,10+idx,"03");
   await sale(buyer,130,"04");
   const ex=await sale(overseas,20,"05",{export:true,lut:true});
   await call("/exports/shipments/"+ex.id,{shippingBillNo:"771234"+idx,shippingBillDate:ym+"-06",portCode:"INNSA1",currency:"USD"},"PUT");
   const lines=(await call("/sales-invoices/"+inv.id)).lines;
   await call("/credit-notes",{invoiceId:inv.id,date:ym+"-07",reason:"Practice return",lines:[{invoiceLineId:lines[0].id,qty:"2"}]});
   await call("/gst/work/2b",{json:{data:{gstin:"27AAPFU0939F1ZV",rtnprd:fp,docdata:{b2b:[{ctin:"29AAGCB7383J1Z4",inv:[{inum,dt:"01-"+ym.slice(5)+"-"+ym.slice(0,4),txval:150000,igst:7500,itcavl:"Y"}]}]}}}});
   const r=await call("/gst/gstr1?period="+fp),b=await call("/gst/gstr3b?period="+fp+"&basis=2b");
   if(r.json.exp[0].inv[0].sbnum!=="771234"+idx||b["3.1"].a_taxable.taxable!==(178+2*idx)*800+".00") throw Error("Calculation check failed "+JSON.stringify(b["3.1"]));
   console.log(fp, r.summary.B2B.count,r.summary.B2CL.count,r.summary.B2CS.count,r.summary.EXP.count,r.summary.creditNotes.count,b["3.1"].a_taxable.taxable,b["4"].netItc.igst);
 }
 const batch = await call("/gst/exports", { period:"122026", basis:"2b", fy:2025 });
 const result = await app.inject({method:"GET", url:"/gst/exports/"+batch.id, headers:{cookie}});
 if (result.statusCode !== 200) throw Error("Demo archive unavailable");
 const archive = await JSZip.loadAsync(result.rawPayload);
 const samples = join(out, "samples");
 fs.mkdirSync(samples);
 for (const entry of archive.file(/\.(json|csv)$/)) {
   const name = entry.name.split("/").at(-1)!;
   if (!/^GSTR(1A?|3B|4|9C?)_(monthly|annual)_\d{4}-\d{2}-\d{2}\.(csv|json)$/.test(name)) throw Error("Unexpected filename");
   fs.writeFileSync(join(samples,name),await entry.async("nodebuffer"),{flag:"wx"});
 }
 console.log("Local practice files",out);
}finally{await app.close();await db.close()}
