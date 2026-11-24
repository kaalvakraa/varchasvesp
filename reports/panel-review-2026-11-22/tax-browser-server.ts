// Synthetic local-only HTTP harness. No scheduler, provider calls, or environment-file loading.
process.env.DATABASE_URL="postgres://varchasv_app:varchasv_app_dev@localhost:5433/varchasv";
process.env.APP_DATABASE_URL=process.env.DATABASE_URL;
process.env.DATABASE_OWNER_URL="postgres://varchasv_owner:varchasv_owner_dev@localhost:5433/varchasv";
process.env.WEB_ORIGIN="http://localhost:3101";
process.env.COOKIE_SECURE="false";
const { testApp }=await import("../../apps/api/test/helpers.js");
const t=await testApp(); const owner=await t.signup("tax-browser");
if(owner.status!==201) throw new Error("Synthetic signup failed");
const groups=(await t.call(owner.cookie,"GET","/accounts/groups")).body;
const payee=await t.call(owner.cookie,"POST","/accounts",{name:"Tax Browser Landlord",groupId:groups.find((g:{key:string})=>g.key==="sundry_creditors").id,pan:"AAACL1234E",stateCode:"27"});
if(payee.status!==201) throw new Error("Synthetic payee creation failed");
await t.app.listen({host:"127.0.0.1",port:4101});
console.log(JSON.stringify({url:"http://localhost:3101",email:owner.email,password:"correct horse battery",payeeId:payee.body.id,localOnly:true}));
process.on("SIGINT",()=>void t.close().then(()=>process.exit(0)));
