import 'dart:async';
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:varchasv_app/core/api.dart';
import 'package:varchasv_app/core/integrity.dart';
import 'package:varchasv_app/core/store.dart';
import 'package:varchasv_app/main.dart';

import 'support.dart';
import 'store_test.dart' show draft;

Future<IntegrityResult> noCheck() async =>
    const IntegrityResult(IntegrityStatus.notApplicable, []);

void main() {
  testWidgets(
    'logout during sync and server/user switch never replays or displays the old owner',
    (t) async {
      t.view.physicalSize = const Size(1400, 1000);
      t.view.devicePixelRatio = 1;
      addTearDown(t.view.reset);
      final kv = MemoryKv();
      final seedApi = FakeApi();
      final seed = AppStore(seedApi, kv, context: testContext);
      await seed.refresh();
      seedApi.offline = true;
      await seed.saveInvoice(draft(seed));
      await t.pump();
      seed.dispose();
      kv.data['bound_session_v1'] = jsonEncode({
        ...testContext.toJson(),
        'cookie': 'sid=old',
      });
      final latePost = Completer<http.Response>();
      final requests = <http.Request>[];
      final client = MockClient((r) async {
        requests.add(r);
        final next = r.url.host == 'new-server';
        http.Response json(
          Object value, {
          Map<String, String> headers = const {},
        }) => http.Response(jsonEncode(value), 200, headers: headers);
        if (r.url.path == '/auth/login')
          return json({}, headers: {'set-cookie': 'sid=new; Path=/'});
        if (r.url.path == '/auth/me')
          return json({
            'tenantId': 'tenant-a',
            'user': {'id': next ? 'user-b' : 'user-a'},
          });
        if (r.url.path == '/sales-invoices') return latePost.future;
        if (r.url.path == '/companies')
          return json([
            {'name': next ? 'New owner' : 'Old owner', 'branches': []},
          ]);
        return json(await FakeApi().get(r.url.path));
      });
      await t.pumpWidget(
        VarchasvApp(
          api: HttpApi(testContext.server, client: client),
          kv: kv,
          integrityCheck: noCheck,
        ),
      );
      await t.pumpAndSettle();
      expect(requests.where((r) => r.url.path == '/sales-invoices').length, 1);
      await t.tap(find.text('Settings'));
      await t.pumpAndSettle();
      await t.ensureVisible(find.byKey(const Key('sign-out')));
      await t.tap(find.byKey(const Key('sign-out')));
      await t.pumpAndSettle();
      expect(kv.data['bound_session_v1'], '');
      expect(find.textContaining('Work offline'), findsNothing);
      await t.enterText(
        find.byKey(const Key('server')),
        'http://new-server:4100',
      );
      await t.enterText(find.byKey(const Key('email')), 'new@example.test');
      await t.enterText(find.byKey(const Key('password')), 'password');
      await t.tap(find.byKey(const Key('sign-in')));
      await t.pumpAndSettle();
      expect(find.text('New owner'), findsOneWidget);
      expect(find.text('Old owner'), findsNothing);
      latePost.complete(
        http.Response(
          jsonEncode({'id': 'old-doc', 'number': 'OLD/1'}),
          200,
          headers: {'set-cookie': 'sid=late-old; Path=/'},
        ),
      );
      await t.pumpAndSettle();
      await t.tap(find.text('Outbox'));
      await t.pumpAndSettle();
      expect(find.text('Shree Traders'), findsNothing);
      expect(requests.where((r) => r.url.path == '/sales-invoices').length, 1);
      final owned = requests.where(
        (r) => r.url.host == 'new-server' && r.url.path != '/auth/login',
      );
      expect(owned.every((r) => r.headers['cookie'] == 'sid=new'), isTrue);
      final old = AppStore(FakeApi(), kv, context: testContext);
      await old.init();
      expect(old.outbox.single.state.name, 'unsure');
      old.dispose();
      final bound = jsonDecode(kv.data['bound_session_v1']!) as Map;
      expect(bound['userId'], 'user-b');
      expect(bound['server'], 'http://new-server:4100');
    },
  );

  testWidgets(
    'legacy session and unscoped catalogue cannot authorize offline access',
    (t) async {
      final kv = MemoryKv();
      final seed = AppStore(FakeApi(), kv, context: testContext);
      await seed.refresh();
      seed.dispose();
      kv.data['catalogue'] = kv.data[testContext.key('catalogue')]!;
      kv.data['session'] = 'sid=unknown';
      var requests = 0;
      await t.pumpWidget(
        VarchasvApp(
          kv: kv,
          integrityCheck: noCheck,
          api: HttpApi(
            testContext.server,
            client: MockClient((_) async {
              requests++;
              throw http.ClientException('offline');
            }),
          ),
        ),
      );
      await t.pumpAndSettle();
      expect(find.byKey(const Key('sign-in')), findsOneWidget);
      expect(find.byKey(const Key('customer')), findsNothing);
      expect(find.textContaining('Work offline'), findsNothing);
      expect(requests, 0);
    },
  );
}
