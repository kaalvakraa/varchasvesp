import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium,firefox}=require('C:/Users/siddh/AppData/Local/npm-cache/_npx/9833c18b2d85bc59/node_modules/playwright');
const base='http://127.0.0.1:3100';
const output='E:/varchasverp/.cache/browser-acceptance';
await mkdir(output,{recursive:true});
const results=[];
const engines=[['chromium',chromium,{channel:'chrome'}],['edge',chromium,{channel:'msedge'}],['firefox',firefox,{}]];
const waitValue=async(locator,value)=>{for(let n=0;n<60;n++){if(await locator.inputValue()===value)return;await new Promise(resolve=>setTimeout(resolve,100));}throw Error(`Field did not retain ${value}`);};
for(const [engine,type,options] of engines){
 const browser=await type.launch({...options,headless:true});
 try{
  for(const width of [375,768,1440]){
   const context=await browser.newContext({viewport:{width,height:900},colorScheme:width===375?'dark':'light'});
   const page=await context.newPage();const errors=[];page.on('pageerror',error=>errors.push(error.message));
   const label=`${engine}-${width}-${Date.now()}`;
   const api=async(method,path,body)=>{const response=await context.request.fetch(base+'/api'+path,{method,data:body});const text=await response.text();assert(response.ok(),`${method} ${path}: ${response.status()} ${text.slice(0,160)}`);return text?JSON.parse(text):null;};
   const signup=await api('POST','/auth/signup',{name:'Synthetic browser owner',email:`browser-${label}@test.varchasv.in`,password:'synthetic-browser-pass-2026',businessName:`Browser acceptance ${label}`,stateCode:'27',gstin:'27AAPFU0939F1ZV'});
   const me=await api('GET','/auth/me');const groups=await api('GET','/accounts/groups');
   const supplier=await api('POST','/accounts',{name:'Synthetic rental supplier',pan:'ABCPK1234F',stateCode:'27',groupId:groups.find(g=>g.key==='sundry_creditors').id});
   const customer=await api('POST','/accounts',{name:'Synthetic reconciliation buyer',stateCode:'27',openingBalance:'100',groupId:groups.find(g=>g.key==='sundry_debtors').id});
   const accounts=await api('GET','/accounts');const cash=accounts.find(a=>a.key==='cash');
   await api('PATCH',`/accounts/${accounts.find(a=>a.key==='owners_capital').id}`,{openingBalance:'-100'});
   const run=await api('POST','/recon/runs',{kind:'customer_statement',partyId:customer.id,from:'2026-11-01',to:'2026-11-30',theirOpening:'100',theirClosing:'130',theirs:[{ref:'QA-TIMING',date:'2026-11-14',amount:'30'}]});
   await page.goto(base+'/accounts/tds');
   const skip=page.getByRole('button',{name:'Skip the tour',exact:true});await skip.waitFor({state:'visible',timeout:2000}).catch(()=>{});if(await skip.isVisible().catch(()=>false))await skip.click();
   await page.getByRole('combobox',{name:'Paid to',exact:true}).selectOption(supplier.id);
   await page.getByRole('combobox',{name:'Section',exact:true}).selectOption('194I(b)');
   await page.getByRole('textbox',{name:'Amount paid',exact:true}).fill('120000');
   await page.locator('#rent-month-0').fill('2026-10');await page.locator('#rent-base-0').fill('60000');
   await page.getByRole('button',{name:'Add rental month',exact:true}).click();
   await page.locator('#rent-month-1').fill('2026-11');await page.locator('#rent-base-1').fill('60000');
   const deductionResponse=page.waitForResponse(r=>r.url().endsWith('/api/tds/deductions')&&r.request().method()==='POST');
   await page.getByRole('button',{name:'Deduct TDS',exact:true}).click();assert.equal((await deductionResponse).status(),201);
   await page.getByRole('tab',{name:'Deposit',exact:true}).click();
   await page.getByRole('checkbox').first().check();
   await page.getByRole('textbox',{name:/^Allocate for /}).fill('1000');
   await page.getByRole('combobox',{name:'Bank or cash account',exact:true}).selectOption(cash.id);
   await page.getByRole('textbox',{name:'BSR code',exact:true}).fill('0510308');
   await page.getByRole('textbox',{name:'Challan serial',exact:true}).fill('00001');
   await waitValue(page.getByRole('textbox',{name:'Amount deposited',exact:true}),'1000.00');
   const depositResponse=page.waitForResponse(r=>r.url().endsWith('/api/tds/challans')&&r.request().method()==='POST');
   await page.getByRole('button',{name:'Record deposit',exact:true}).click();assert.equal((await depositResponse).status(),201);
   const deductions=await api('GET','/tds/deductions?fy=2026-27');assert.equal(deductions[0].allocatedAmount,'1000.00');assert.equal(deductions[0].outstandingAmount,'11000.00');
   await page.goto(base+'/accounts/reconciliation');await page.getByRole('button',{name:'Open',exact:true}).first().click();
   await page.getByRole('combobox',{name:'Reason',exact:true}).selectOption('timing');
   await page.getByRole('combobox',{name:'Owner',exact:true}).selectOption(me.user.id);
   for(let n=0;n<60;n++){const detail=await api('GET',`/recon/runs/${run.id}`);if(detail.items[0].reasonCode==='timing'&&detail.items[0].ownerId===me.user.id)break;if(n===59)throw Error('Reason/owner did not persist');await new Promise(resolve=>setTimeout(resolve,100));}
   const detail=await api('GET',`/recon/runs/${run.id}`);assert.equal(detail.balance.status,'timing_differences');
   const dimensions=await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth}));assert(dimensions.document<=dimensions.viewport+1,`page overflow ${JSON.stringify(dimensions)}`);
   await page.screenshot({path:`${output}/${engine}-${width}-reconciliation.png`,fullPage:true});
   assert.deepEqual(errors,[],'Unhandled browser errors');
   results.push({engine,version:browser.version(),width,theme:width===375?'dark':'light',rentSplit:'60000+60000',tds:'12000.00',allocated:'1000.00',outstanding:'11000.00',reasonOwnerPersisted:true,wholePageOverflow:false});
   await writeFile(`${output}/results.json`,JSON.stringify(results,null,2)+'\n');await context.close();
   console.log(`${engine} ${width}: rental/deposit/reconciliation acceptance passed`);
  }
 }finally{await browser.close();}
}
