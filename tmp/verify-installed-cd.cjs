const { chromium } = require('playwright-core');
const fs = require('node:fs');
const base = 'http://localhost:3100';
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const context = await browser.newContext();
  await context.addInitScript(() => localStorage.setItem('varchasv_tour_seen', '1'));
  const page = await context.newPage();
  const issues = [];
  page.on('pageerror', (e) => issues.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && /MISSING_MESSAGE|hydration/i.test(m.text())) issues.push(m.text()); });
  const request = context.request;
  async function api(method, route, data, req = request) {
    const r = await req.fetch(base + '/api' + route, { method, ...(data ? { data } : {}) });
    if (!r.ok()) throw Error(`${method} ${route}: ${r.status()} ${await r.text()}`);
    return r.json();
  }
  const suffix = Date.now();
  const email = `cd-installed-${suffix}@test.varchasv.in`;
  await api('POST', '/auth/signup', { name: 'Installed C D Verification', email, password: 'local-cd-verification-42', businessName: 'Installed C D Verification', stateCode: '27' });
  const me = await api('GET', '/auth/me');
  const setup = await api('GET', '/inventory/setup');
  const groups = await api('GET', '/accounts/groups');
  const account = (name,key) => api('POST','/accounts',{name,groupId:groups.find(g=>g.key===key).id,stateCode:'27'});
  const customer = await account('Installed verification customer','sundry_debtors');
  const supplier = await account('Installed verification supplier','sundry_creditors');
  const item = await api('POST','/items',{name:'Installed cotton shirt M',uomId:setup.uoms.find(u=>u.code==='PCS').id,gstRate:'5',saleRate:'100'});
  const date='2026-11-16';
  await api('POST','/stock-journals',{kind:'opening',lines:[{itemId:item.id,warehouseId:setup.warehouses[0].id,qty:'20',rate:'50'}]});
  const order = await api('POST','/sales-orders',{customerId:customer.id,date,lines:[{itemId:item.id,qty:'5',rate:'100'}]});
  const detail=await api('GET','/sales-orders/'+order.id);
  for(const promisedOn of ['2026-12-20','2026-12-23']) await api('PUT',`/sales-orders/${order.id}/lines/${detail.lines[0].id}/promise`,{promisedOn,note:'Confirmed delivery date'});
  const invoice=await api('POST','/sales-invoices',{customerId:customer.id,orderId:order.id,date,lines:[{itemId:item.id,orderLineId:detail.lines[0].id,qty:'5',rate:'100'}]});
  const inv=await api('GET','/sales-invoices/'+invoice.id),accounts=await api('GET','/accounts');
  await api('POST','/bill-receipts',{kind:'receivable',partyId:customer.id,accountId:accounts.find(a=>a.key==='cash').id,date,amount:'200',allocations:[{billVoucherId:inv.voucherId,amount:'125'}]});
  await api('POST','/recon/runs',{kind:'customer_statement',partyId:customer.id,from:'2026-11-01',to:'2026-11-30',theirs:[{date,ref:'VERIFY',amount:'123'}]});
  const layout=[];
  async function shots(name, p=page) {
    for(const width of [1440,375]) {
      await p.setViewportSize({width,height:1000});
      for(const mode of ['light','dark']) {
        await p.evaluate(m=>document.documentElement.setAttribute('data-theme',m),mode);
        await p.screenshot({path:`tmp/installed-${name}-${width}-${mode}.png`,fullPage:true});
        layout.push({screen:name,width,mode,overflow:await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)});
      }
    }
  }
  await page.goto(base+'/inventory/availability?itemId='+item.id);
  const tour=page.getByRole('button',{name:'Skip the tour'});if(await tour.count())await tour.click();
  await page.getByText('Company-wide stock available to promise, using current reservations and dated incoming goods.',{exact:true}).waitFor();
  await shots('availability');
  await page.goto(base+'/sales/orders/'+order.id);
  await page.getByText('Customer receipt allocated',{exact:true}).waitFor();
  if(!(await page.locator('body').innerText()).includes('1. Installed cotton shirt M'))throw Error('Promise line label missing');
  await shots('order-history');
  await page.goto(base+'/accounts/reconciliation');
  await page.getByRole('button',{name:'Open',exact:true}).click();
  await page.getByRole('button',{name:'Close the reconciliation',exact:true}).click();
  await page.getByText('3 of 3 open exceptions still need a reason or an owner.',{exact:false}).waitFor();
  await page.getByLabel('Reason for all open exceptions',{exact:true}).selectOption('missing_document');
  await page.getByLabel('Owner for all open exceptions',{exact:true}).selectOption(me.user.id);
  await page.getByRole('button',{name:'Assign all open exceptions',exact:true}).click();
  await page.getByText('Assigned all open exceptions',{exact:false}).waitFor();
  await shots('reconciliation');
  await api('PUT',`/suppliers/${supplier.id}/profile`,{minOrderValue:'1000',moq:'10'});
  await page.goto(base+'/purchase/orders/new');
  await page.getByLabel('Supplier',{exact:true}).selectOption(supplier.id);
  await page.getByLabel('Item 1',{exact:true}).selectOption(item.id);
  await page.getByLabel('Qty',{exact:true}).fill('1');await page.getByLabel('Rate',{exact:true}).fill('100');
  await page.locator('button[type=submit]').click();
  await page.getByText("This order is below the supplier's minimum net value or quantity.",{exact:false}).waitFor();
  await shots('supplier-minimum');
  const role=await api('POST','/roles',{name:'Scoped verification',permissions:['inventory.view','sales.view']});
  const scopedEmail=`cd-scoped-${suffix}@test.varchasv.in`;
  const invitation=await api('POST','/invitations',{email:scopedEmail,roleId:role.id});
  const restrictedContext=await browser.newContext();
  await restrictedContext.addInitScript(() => localStorage.setItem('varchasv_tour_seen', '1'));
  await api('POST','/invitations/accept',{token:invitation.inviteUrl.split('/invite/')[1],name:'Scoped verification',password:'local-cd-verification-42'},restrictedContext.request);
  const member=(await api('GET','/members')).find(m=>m.email===scopedEmail);
  await api('PATCH','/members/'+member.id,{warehouseScope:[setup.warehouses[0].id]});
  const scopedPage=await restrictedContext.newPage();
  await scopedPage.goto(base+'/inventory/availability?itemId='+item.id);
  await scopedPage.getByText('Dated availability requires access to all warehouses',{exact:false}).waitFor();
  const scopedTour=scopedPage.getByRole('button',{name:'Skip the tour'});if(await scopedTour.count())await scopedTour.click();
  await shots('scoped-availability',scopedPage);
  fs.writeFileSync('tmp/cd-installed-verification.json',JSON.stringify({base,email,orderId:order.id,itemId:item.id,layout,issues},null,2));
  console.log(JSON.stringify({screens:layout.length,overflow:layout.filter(x=>x.overflow),issues}));
  await browser.close();
  if(issues.length || layout.some(x=>x.overflow))process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)});
