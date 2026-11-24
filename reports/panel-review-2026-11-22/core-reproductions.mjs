// Synthetic local-development QA only. Run from the repository root:
// node --import tsx reports/panel-review-2026-11-22/core-reproductions.mjs
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { testApp } from '../../apps/api/test/helpers.ts';

const t = await testApp();
const evidence = { snapshot: '83ad256', cases: [], limits: ['UI not executed', 'Synthetic local data only'] };
const must = (r, status) => { assert.equal(r.status, status, JSON.stringify(r.body)); return r.body; };
try {
  const s = await t.signup('panel-core', { booksFrom: '2026-04-01' });
  must(s, 201);
  const c = s.cookie;
  const call = (method, url, body) => t.call(c, method, url, body);
  const get = async url => must(await call('GET', url), 200);
  const post = async (url, body) => must(await call('POST', url, body), 201);
  const accounts = await get('/accounts');
  const a = key => accounts.find(x => x.key === key);
  const groups = await get('/accounts/groups');
  const supplier = await post('/accounts', { name: 'Panel Synthetic Supplier', groupId: groups.find(g => g.key === 'sundry_creditors').id });
  const setup = await get('/inventory/setup');
  const item = await post('/items', { name: 'Panel Synthetic Cloth', hsn: '5208', gstRate: '0', purchaseRate: '100', saleRate: '150', uomId: setup.uoms.find(u => u.code === 'PCS').id });
  const bill = await post('/purchase-bills', { supplierId: supplier.id, date: '2026-11-22', supplierInvoiceNo: 'PANEL-1', supplierInvoiceDate: '2026-11-22', lines: [{ itemId: item.id, qty: '5', rate: '100' }] });
  const webCancel = await call('POST', `/vouchers/${bill.voucherId}/cancel`, { reason: 'Synthetic panel boundary check' });
  assert.equal(webCancel.status, 409);
  const login = must(await t.call('', 'POST', '/auth/login', { email: s.email, password: 'correct horse battery', client: 'app' }), 200);
  const app = async (method, url, payload) => {
    const r = await t.app.inject({ method, url, headers: { authorization: `Bearer ${login.token}` }, payload });
    return { status: r.statusCode, body: r.json() };
  };
  const device = must(await app('POST', '/devices', { name: 'Synthetic Panel Device', platform: 'windows' }), 201);
  const push = async (kind, payload) => must(await app('POST', '/sync/push', { deviceId: device.id, ops: [{ opId: randomUUID(), kind, payload }] }), 200);
  const cancelled = await push('voucher.cancel', { id: bill.voucherId, reason: 'Synthetic panel cancellation boundary check' });
  const voucherAfter = await get(`/vouchers/${bill.voucherId}`);
  const billAfter = await get(`/purchase-bills/${bill.id}`);
  const afterCancel = await get('/reports/trial-balance?asOf=2026-11-22');
  evidence.cases.push({ id: 'CORE-01', action: 'cancel source-owned voucher through device sync', expected: 'Refused, like web endpoint', actual: { webStatus: webCancel.status, sync: cancelled.results[0], voucherStatus: voucherAfter.status, sourceBillStatus: billAfter.status, supplierClosing: afterCancel.rows.find(x => x.accountId === supplier.id)?.closing ?? '0.00' } });
  assert.equal(cancelled.results[0].ok, true);
  assert.equal(voucherAfter.status, 'cancelled');
  assert.equal(billAfter.status, 'posted');

  const fy = (await get('/fiscal-years')).find(x => x.startsOn === '2026-04-01');
  must(await call('PATCH', `/fiscal-years/${fy.id}`, { lockedUpTo: '2026-10-31' }), 200);
  const before = await get('/reports/trial-balance?asOf=2026-09-30');
  const webOpening = await call('PATCH', `/accounts/${a('cash').id}`, { openingBalance: '999' });
  assert.equal(webOpening.status, 409);
  const syncOpening = await push('account.upsert', { id: a('cash').id, companyId: s.body.companyId, groupId: a('cash').groupId, name: a('cash').name, openingBalance: '999' });
  const after = await get('/reports/trial-balance?asOf=2026-09-30');
  evidence.cases.push({ id: 'CORE-02', action: 'change an opening through sync after fiscal lock', expected: 'Refused; locked historical figures unchanged', actual: { webStatus: webOpening.status, sync: syncOpening.results[0], before: { debit: before.totalDebit, credit: before.totalCredit }, after: { debit: after.totalDebit, credit: after.totalCredit } } });
  assert.equal(syncOpening.results[0].ok, true);
  assert.notEqual(before.totalDebit, after.totalDebit);

  const xml = '<ENVELOPE><BODY><DATA><TALLYMESSAGE><LEDGER NAME="Cash"><PARENT>Cash-in-Hand</PARENT><OPENINGBALANCE>-2222</OPENINGBALANCE></LEDGER></TALLYMESSAGE></DATA></BODY></ENVELOPE>';
  const tally = await call('POST', '/import/tally', { dryRun: false, xml });
  const tallyAfter = await get('/reports/trial-balance?asOf=2026-09-30');
  evidence.cases.push({ id: 'CORE-02-TALLY', action: 'change an opening through Tally after fiscal lock', expected: 'Refused; locked figures unchanged', actual: { status: tally.status, result: tally.body, historicalDebit: tallyAfter.totalDebit } });
  assert.equal(tally.status, 200);
  assert.equal(tallyAfter.totalDebit, '2222.00');

  const restricted = await post('/roles', { name: 'Synthetic Date Restricted Clerk', permissions: ['accounts.view', 'accounts.create'] });
  const clerkEmail = `panel-clerk-${t.run}@test.varchasv.in`;
  const invitation = await post('/invitations', { email: clerkEmail, roleId: restricted.id });
  const accepted = await t.call('', 'POST', '/invitations/accept', { token: invitation.inviteUrl.split('/invite/')[1], name: 'Synthetic Restricted Clerk', password: 'synthetic clerk password' });
  assert.ok([200, 201].includes(accepted.status), JSON.stringify(accepted.body));
  const clerkLogin = must(await t.call('', 'POST', '/auth/login', { email: clerkEmail, password: 'synthetic clerk password', client: 'app' }), 200);
  const clerkApp = async (method, url, payload) => {
    const r = await t.app.inject({ method, url, headers: { authorization: `Bearer ${clerkLogin.token}` }, payload });
    return { status: r.statusCode, body: r.json() };
  };
  const clerkDevice = must(await clerkApp('POST', '/devices', { name: 'Synthetic Restricted Device', platform: 'windows' }), 201);
  const journalLines = [{ accountId: accounts.find(x => x.key === 'cash').id, debit: '10' }, { accountId: accounts.find(x => x.key === 'owners_capital').id, credit: '10' }];
  const webDate = await t.call(accepted.cookie, 'POST', '/vouchers', { type: 'journal', date: '2026-11-21', lines: journalLines });
  const offlineDate = must(await clerkApp('POST', '/sync/push', { deviceId: clerkDevice.id, ops: [{ opId: randomUUID(), kind: 'voucher.create', payload: { id: randomUUID(), companyId: s.body.companyId, type: 'journal', date: '2026-11-21', number: 'JZ9/26-27/00999', seq: 1, lines: journalLines } }] }), 200);
  evidence.cases.push({ id: 'CORE-06', action: 'backdate from a date-restricted device role', expected: 'Same needs_change_date rejection as web', actual: { permissions: ['accounts.view', 'accounts.create'], webStatus: webDate.status, webError: webDate.body.error, offline: offlineDate.results[0] } });
  evidence.cases.push({ id: 'CORE-07', action: 'submit device number that disagrees with device and sequence', expected: 'Reject invalid device series/sequence', actual: { assignedDeviceCode: clerkDevice.code, submittedNumber: 'JZ9/26-27/00999', submittedSeq: 1, offline: offlineDate.results[0] } });
  assert.equal(webDate.status, 403);
  assert.equal(offlineDate.results[0].ok, true);

  const hs = await t.signup('panel-historical-basis', { booksFrom: '2026-04-01' });
  must(hs, 201);
  const hc = (method, url, body) => t.call(hs.cookie, method, url, body);
  const ha = must(await hc('GET', '/accounts'), 200);
  for (const [key, amount] of [['closing_stock', '100'], ['owners_capital', '-100']]) must(await hc('PATCH', `/accounts/${ha.find(x => x.key === key).id}`, { openingBalance: amount }), 200);
  const historicalTb = must(await hc('GET', '/reports/trial-balance?asOf=2026-05-31'), 200);
  evidence.cases.push({ id: 'CORE-04', action: 'read ledger-only stock trial balance', expected: 'Debit and credit totals both 100, with no extra negative stock adjustment', actual: { rows: historicalTb.rows.map(x => ({ name: x.name, dr: x.dr, cr: x.cr })), openingStock: historicalTb.openingStock, debit: historicalTb.totalDebit, credit: historicalTb.totalCredit, difference: historicalTb.openingDifference } });
  assert.equal(historicalTb.totalDebit, '0.00');
  assert.equal(historicalTb.totalCredit, '100.00');
  const historicalBefore = must(await hc('GET', '/reports/balance-sheet?asOf=2026-05-31'), 200);
  const hi = must(await hc('GET', '/inventory/setup'), 200);
  const goods = must(await hc('POST', '/items', { name: 'Later Synthetic Stock', hsn: '5208', gstRate: '0', purchaseRate: '100', uomId: hi.uoms.find(x => x.code === 'PCS').id }), 201);
  must(await hc('POST', '/stock-journals', { kind: 'adjustment', date: '2026-11-22', lines: [{ itemId: goods.id, warehouseId: hi.warehouses[0].id, qty: '1', direction: 'in', rate: '100' }] }), 201);
  const historicalAfter = must(await hc('GET', '/reports/balance-sheet?asOf=2026-05-31'), 200);
  const headline = x => ({ assets: x.totalAssets, liabilities: x.totalLiabilities, difference: x.difference });
  evidence.cases.push({ id: 'CORE-03', action: 'add first stock movement after the report date', expected: 'Earlier balance sheet unchanged', actual: { before: headline(historicalBefore), after: headline(historicalAfter) } });
  assert.equal(historicalBefore.difference, '0.00');
  assert.notEqual(historicalAfter.difference, '0.00');
  const hg = must(await hc('GET', '/accounts/groups'), 200);
  const customer = must(await hc('POST', '/accounts', { name: 'Synthetic Mixed Cash Customer', groupId: hg.find(x => x.key === 'sundry_debtors').id }), 201);
  must(await hc('POST', '/vouchers', { type: 'journal', date: '2026-11-22', lines: [{ accountId: ha.find(x => x.key === 'cash').id, debit: '100' }, { accountId: customer.id, debit: '50' }, { accountId: ha.find(x => x.key === 'sales').id, credit: '150' }] }), 201);
  const cashFlow = must(await hc('GET', '/reports/cash-flow?from=2026-11-22&to=2026-11-22'), 200);
  evidence.cases.push({ id: 'CORE-05', action: 'report a mixed cash and credit sale journal', expected: 'Cash in 100, cash out 0, net 100', actual: { moneyIn: cashFlow.moneyIn, moneyOut: cashFlow.moneyOut, net: cashFlow.net, rows: cashFlow.rows } });
  assert.equal(cashFlow.moneyIn, '150.00');
  assert.equal(cashFlow.moneyOut, '50.00');
} finally {
  writeFileSync('reports/panel-review-2026-11-22/core-execution.json', JSON.stringify(evidence, null, 2) + '\n');
  console.log(JSON.stringify(evidence));
  await t.close();
}
