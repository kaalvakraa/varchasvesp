// Read-only pure-domain probes. Run from repository root:
// node --import tsx reports/panel-review-2026-11-25/commerce-domain-probes.mjs
import { valueStock } from '../../packages/domain/src/inventory.ts';
import { computeInvoiceTax } from '../../packages/domain/src/gst.ts';
import { dec, money } from '../../packages/domain/src/money.ts';
import { planMrp } from '../../packages/domain/src/bom.ts';
const opening = [{ qtyIn: '10', rate: '100' }, { qtyIn: '10', rate: '300' }];
const issue = [...opening, { qtyOut: '4' }];
const context = { supplierState: '18', placeOfSupply: '18' };
const tax = (qty, discount) => computeInvoiceTax([{ itemId: 'probe', qty, rate: '100', discount, gstRate: '5', cessRate: '0' }], context);
const bill = tax('3', '1');
const partial = tax('1', '0.33');
const sourceAfter = valueStock(issue, 'fifo').value;
const destinationAfter = valueStock([{ qtyIn: '4', rate: '200' }], 'fifo').value;
console.log(JSON.stringify({
  evidence: 'Executed pure functions from current source; service inputs traced statically; no database or API calls.',
  transfer: { before: valueStock(opening, 'fifo').value, sourceAfter, destinationAfter, expectedCombined: '4000.00', actualCombined: money(dec(sourceAfter).plus(destinationAfter)) },
  salesReturn: { actual: valueStock([...issue, { qtyIn: '2', rate: '225' }], 'fifo'), expectedValue: '3800.00' },
  posReturn: { actual: valueStock([{ qtyIn: '1', rate: '100' }, { qtyOut: '1' }, { qtyIn: '1', rate: '0' }], 'fifo'), expectedValue: '100.00' },
  purchaseReturns: { original: bill, eachOfThreeReturns: partial, cumulative: Object.fromEntries(['taxableValue', 'cgst', 'sgst', 'grandTotal'].map(key => [key, money(dec(partial[key]).times(3))])) },
  backdatedNegative: { onSaleDate: valueStock([{ qtyOut: '1' }], 'fifo').qty, onFinalDate: valueStock([{ qtyOut: '1' }, { qtyIn: '1', rate: '100' }], 'fifo').qty },
  mrp: Object.fromEntries([['qualityHoldCounted', '10', '0'], ['unapprovedPoCounted', '0', '10'], ['usableOnly', '0', '0']].map(([key, onHand, onOrder]) => [key, planMrp({ input: { itemId: 'input', onHand, onOrder } }, {}, [{ itemId: 'input', qty: '10', dueDate: '2026-11-25' }], '2026-11-25')])),
}, null, 2));
