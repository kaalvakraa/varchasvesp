import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:varchasv/data/shared_invoice.dart';
import 'package:varchasv/l10n/gen/app_localizations.dart';
import 'package:varchasv/sync/api_client.dart';
import 'package:varchasv/ui/shared_invoice_review.dart';

void main() {
  test('extracts labelled purchase invoice fields and line items', () {
    final invoice = SharedInvoice.read('''
Supplier: Filament Textiles
Supplier GSTIN: 29AAGCB7383J1Z4
Invoice No: FT/42
Invoice Date: 06/12/2026
Description HSN Qty Rate GST
Blue Cotton 5208 2 500.00 5%
Grand Total: 1,050.00
''');

    expect(invoice.supplier, 'Filament Textiles');
    expect(invoice.gstin, '29AAGCB7383J1Z4');
    expect(invoice.number, 'FT/42');
    expect(invoice.date, '2026-12-06');
    expect(invoice.total, '1050.00');
    expect(invoice.lines.single.description, 'Blue Cotton');
    expect(invoice.lines.single.quantity, '2');
    expect(invoice.lines.single.rate, '500.00');
    expect(invoice.lines.single.gst, '5');
  });

  test('omits conflicting fields and impossible dates', () {
    final invoice = SharedInvoice.read('''
Supplier: Filament Textiles
Supplier GSTIN: 29AAGCB7383J1Z0
Invoice No: FT/42
Invoice No: FT/43
Invoice Date: 31/02/2026
Grand Total: 12,34.50
''');
    expect(invoice.supplier, 'Filament Textiles');
    expect(invoice.gstin, isNull);
    expect(invoice.number, isNull);
    expect(invoice.date, isNull);
    expect(invoice.total, isNull);
    expect(invoice.lines, isEmpty);
  });

  testWidgets(
    'sends reviewed fields to the draft endpoint only after tapping send',
    (tester) async {
      final requests = <http.Request>[];
      final api = ApiClient(
        baseUrl: 'https://erp.example.test',
        client: MockClient((request) async {
          requests.add(request);
          return http.Response('{"id":"draft-test","state":"review"}', 201);
        }),
      );
      await tester.pumpWidget(
        MaterialApp(
          localizationsDelegates: AppLocalizations.localizationsDelegates,
          supportedLocales: AppLocalizations.supportedLocales,
          home: SharedInvoiceReview(
            api: api,
            text: 'Supplier: Filament Textiles\nInvoice No: FT/42\nGrand Total: 1050.00\nPrivate source note',
            error: null,
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(requests, isEmpty);
      final send = find.text('Send to ERP for approval');
      await tester.scrollUntilVisible(send, 150);
      await tester.tap(send);
      await tester.pumpAndSettle();
      final request = requests.single;
      expect(request.url.path, '/purchase-bill-drafts');
      expect(request.headers['idempotency-key'], isNotEmpty);
      expect(request.body, isNot(contains('Private source note')));
      final body = jsonDecode(request.body) as Map<String, dynamic>;
      expect(body['fields']['invoiceNo'], 'FT/42');
      expect(body['fields']['total'], '1050.00');
      expect(find.textContaining('Draft sent'), findsOneWidget);
    },
  );

  testWidgets('an owner confirms a matched invoice before posting', (
    tester,
  ) async {
    final calls = <String>[];
    final api = ApiClient(
      baseUrl: 'https://erp.example.test',
      client: MockClient((request) async {
        calls.add(request.url.path);
        return switch (request.url.path) {
          '/purchase-bill-drafts' => http.Response(
            jsonEncode({
              'id': 'draft-owner',
              'state': 'review',
              'reading': {
                'supplierId': 'supplier',
                'lines': [
                  {'itemId': 'item', 'qty': '2', 'rate': '500', 'gstRate': '5'},
                ],
              },
            }),
            201,
          ),
          '/auth/me' => http.Response(
            '{"role":"owner","permissions":["purchase.create","purchase.approve"]}',
            200,
          ),
          '/auth/step-up' => http.Response('{"ok":true}', 200),
          '/purchase-bill-drafts/draft-owner/approve' => http.Response(
            '{"id":"bill-posted"}',
            201,
          ),
          _ => http.Response('{}', 404),
        };
      }),
    );
    await tester.pumpWidget(
      MaterialApp(
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        supportedLocales: AppLocalizations.supportedLocales,
        home: SharedInvoiceReview(
          api: api,
          error: null,
          text: '''
Supplier: Filament Textiles
Invoice No: FT/42
Invoice Date: 05/01/2025
Description HSN Qty Rate GST
Blue Cotton 5208 2 500.00 5%
Grand Total: 1050.00
''',
        ),
      ),
    );
    await tester.pumpAndSettle();
    final send = find.text('Send to ERP for approval');
    await tester.scrollUntilVisible(send, 150);
    await tester.tap(send);
    await tester.pumpAndSettle();
    expect(calls, ['/purchase-bill-drafts', '/auth/me']);
    final approve = find.text('Approve and post');
    await tester.scrollUntilVisible(approve, 150);
    await tester.tap(approve);
    await tester.pumpAndSettle();
    expect(calls, ['/purchase-bill-drafts', '/auth/me']);
    await tester.enterText(find.byType(TextField), 'synthetic owner password');
    await tester.pumpAndSettle();
    await tester.tap(find.text('Confirm posting'));
    await tester.pumpAndSettle();
    expect(calls, [
      '/purchase-bill-drafts',
      '/auth/me',
      '/auth/step-up',
      '/purchase-bill-drafts/draft-owner/approve',
    ]);
  });
}
