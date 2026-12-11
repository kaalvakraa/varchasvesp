// DEV-025: the rule cases in spec/fixtures are the single source of truth. The server and web run them with vitest
// (packages/domain/test/fixtures.test.ts, apps/web/test/date-typing-fixture.test.ts); the same files run here against the
// Dart copies of those rules, so a change on one side that the other does not follow fails a test.
import 'dart:convert';
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:varchasv_app/core/dates.dart';
import 'package:varchasv_app/core/format.dart';
import 'package:varchasv_app/core/gst.dart';
import 'package:varchasv_app/core/models.dart';
import 'package:varchasv_app/core/money.dart';
import 'package:varchasv_app/core/slab.dart';

/// flutter test runs from apps/mobile, so the shared fixtures are two folders up.
Map<String, dynamic> fixture(String name) =>
    jsonDecode(File('../../spec/fixtures/$name').readAsStringSync())
        as Map<String, dynamic>;

List<Map<String, dynamic>> list(Object? v) =>
    (v as List<dynamic>).cast<Map<String, dynamic>>();

String str(Object? v, [String fallback = '0']) => v == null ? fallback : '$v';

void main() {
  group('money rounding (rounding.json)', () {
    final f = fixture('rounding.json');
    for (final c in list(f['money'])) {
      test('money(${c['amount']})', () {
        expect(paiseToString(paiseOf(c['amount'] as String)), c['expect']);
      });
    }
    for (final c in list(f['roundOff'])) {
      test('round off ${c['total']}', () {
        // The same rupee rounding computeInvoiceTax applies to the invoice total.
        final paise = paiseOf(c['total'] as String);
        final rounded = divRound(paise, BigInt.from(100)) * BigInt.from(100);
        expect(paiseToString(rounded), c['rounded']);
        expect(paiseToString(rounded - paise), c['roundOff']);
      });
    }
  });

  group('invoice tax (gst.json)', () {
    for (final c in list(fixture('gst.json')['cases'])) {
      test(c['name'] as String, () {
        final ctx = c['ctx'] as Map<String, dynamic>;
        final t = computeInvoiceTax(
          [
            for (final l in list(c['lines']))
              LineInput(
                qty: str(l['qty']),
                rate: str(l['rate']),
                discount: str(l['discount']),
                gstRate: str(l['gstRate']),
                cessRate: str(l['cessRate']),
              ),
          ],
          TaxContext(
            supplierState: ctx['supplierState'] as String,
            placeOfSupply: ctx['placeOfSupply'] as String,
            sez: ctx['sez'] == true,
            lut: ctx['lut'] == true,
            reverseCharge: ctx['reverseCharge'] == true,
            roundOff: ctx['roundOff'] != false,
          ),
        );
        expect({
          'supplyKind': t.kind.name,
          'taxableValue': paiseToString(t.taxable),
          'cgst': paiseToString(t.cgst),
          'sgst': paiseToString(t.sgst),
          'utgst': paiseToString(t.utgst),
          'igst': paiseToString(t.igst),
          'cess': paiseToString(t.cess),
          'taxCharged': paiseToString(t.taxCharged),
          'roundOff': paiseToString(t.roundOff),
          'grandTotal': paiseToString(t.grandTotal),
        }, c['expect']);
      });
    }
  });

  group('price-dependent GST rates (gst-slab.json)', () {
    final f = fixture('gst-slab.json');
    for (final c in list(f['slabRate'])) {
      test('${c['slab']} on ${c['date']} at ${c['value']}', () {
        // One piece at the value, no discount: the line rate is the slab rate for that value.
        final item = Item(id: 'x', name: 'x', gstRate: '0', gstSlab: c['slab'] as String);
        expect(
          lineGstRate(item, qty: '1', rate: c['value'] as String, date: c['date'] as String),
          c['expect'],
        );
      });
    }
    // The phone takes rates before tax only, so lines priced with tax included are left to the server's own run.
    for (final c in list(f['lineRate']).where((c) => c['inclusive'] != true)) {
      test(c['name'] as String, () {
        final it = c['item'] as Map<String, dynamic>;
        final l = c['line'] as Map<String, dynamic>;
        final got = lineGstRate(
          Item(
            id: 'x',
            name: 'x',
            gstRate: str(it['gstRate']),
            gstSlab: it['gstSlab'] as String?,
            slabPieces: (it['slabPieces'] as int?) ?? 1,
          ),
          qty: str(l['qty']),
          rate: str(l['rate']),
          discount: str(l['discount']),
          date: c['date'] as String,
        );
        expect(got, c['expect']);
      });
    }
  });

  group('amounts in words and grouping (words.json)', () {
    final f = fixture('words.json');
    // The phone prints English only; Hindi and Marathi are covered by the server's run.
    for (final w in list(f['words']).where((w) => w['lang'] == 'en')) {
      test('words ${w['amount']}', () {
        expect(amountInWords(w['amount'] as String), w['expect']);
      });
    }
    for (final g in list(f['grouping'])) {
      test('groups ${g['amount']}', () {
        expect(formatIndian(g['amount'] as String), g['expect']);
      });
    }
  });

  group('date typing (date-typing.json)', () {
    final f = fixture('date-typing.json');
    final today = f['today'] as String;
    for (final c in list(f['parse'])) {
      test('parses ${jsonEncode(c['text'])}', () {
        expect(parseDateText(c['text'] as String, today), c['expect']);
      });
    }
    for (final c in list(f['display'])) {
      test('shows ${c['iso']}', () {
        expect(showDate(c['iso'] as String), c['expect']);
      });
    }
    for (final c in list(f['zero'])) {
      test('zero text ${jsonEncode(c['text'])}', () {
        expect(isZeroText(c['text'] as String), c['expect']);
      });
    }
  });
}
