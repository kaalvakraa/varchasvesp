import {expect,it} from "vitest";
import {and,eq} from "drizzle-orm";
import {tables,withTenant} from "@varchasv/db";
import {testApp} from "./helpers.js";
import {importItems,importParties} from "../src/services/importer.js";

it("retains source identities and complete facts after the 500th imported account", async () => {
  const t=await testApp();
  try {
    const signed=await t.signup("import-audit-501");expect(signed.status).toBe(201);
    const me=(await t.call(signed.cookie,"GET","/auth/me")).body;
    const tenantId=signed.body.tenantId;
    const rows=Array.from({length:501},(_,n)=>({name:`Imported evidence party ${n}`,type:"customer" as const,openingBalance:String(n+1)}));
    await withTenant(t.appDb.db,tenantId,tx=>importParties(tx,{tenantId,userId:me.user.id},rows,false));
    const audit=await withTenant(t.appDb.db,tenantId,tx=>tx.select({after:tables.auditLog.after}).from(tables.auditLog).where(eq(tables.auditLog.entity,"import")));
    const chunks=audit.map(a=>a.after as {kind:string;batchId:string;chunk:number;chunks:number;evidenceRows:number;openings:{id:string;name:string;opening:string;after:{id:string;openingBalance:string}}[]}).filter(a=>a.kind==="parties").sort((a,b)=>a.chunk-b.chunk);
    expect(chunks).toHaveLength(3);expect(new Set(chunks.map(c=>c.batchId)).size).toBe(1);
    expect(chunks.every(c=>c.chunks===3&&c.evidenceRows===501)).toBe(true);
    const facts=chunks.flatMap(c=>c.openings);expect(facts).toHaveLength(501);
    expect(facts[500]).toMatchObject({name:rows[500]!.name,opening:"501.00",after:{openingBalance:"501.00"}});
    expect(facts.every(f=>typeof f.id==="string"&&f.after.id===f.id)).toBe(true);
  } finally {await t.close();}
},60000);

it("retains imported item facts even when no opening quantity is supplied", async()=>{
 const t=await testApp();
 try {
  const signed=await t.signup("import-item-audit");expect(signed.status).toBe(201);
  const me=(await t.call(signed.cookie,"GET","/auth/me")).body;
  await withTenant(t.appDb.db,signed.body.tenantId,tx=>importItems(tx,{tenantId:signed.body.tenantId,userId:me.user.id},[{name:"Evidence-only garment",hsn:"6109",gstRate:"18",unit:"PCS",saleRate:"120"}],false));
  const rows=await withTenant(t.appDb.db,signed.body.tenantId,tx=>tx.select({after:tables.auditLog.after}).from(tables.auditLog).where(and(eq(tables.auditLog.entity,"import"),eq(tables.auditLog.action,"create"))));
  const facts=rows.map(r=>r.after as {kind:string;items:{id:string;after:{name:string;hsn:string;saleRate:string}}[]}).find(r=>r.kind==="items")!;
  expect(facts.items).toHaveLength(1);expect(facts.items[0]!.after).toMatchObject({name:"Evidence-only garment",hsn:"6109",saleRate:"120.0000"});expect(facts.items[0]!.id).toBeTruthy();
 } finally {await t.close();}
});
