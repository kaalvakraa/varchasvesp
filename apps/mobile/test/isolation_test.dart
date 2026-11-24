import 'dart:convert';

import 'package:varchasv_app/core/context.dart';
import 'package:varchasv_app/core/models.dart';
import 'package:varchasv_app/core/api.dart';

import 'dart:async';

import 'package:flutter_test/flutter_test.dart';
import 'package:varchasv_app/core/store.dart';

import 'store_test.dart' show draft;
import 'support.dart';

class GatedKv extends MemoryKv {
  Completer<void>? gate;
  bool fail = false;
  int writes = 0;
  int active = 0;
  int maximum = 0;
  @override
  Future<void> write(String key, String value) async {
    writes++;
    active++;
    if (active > maximum) maximum = active;
    try {
      if (gate != null) await gate!.future;
      if (fail) throw StateError('disk full');
      await super.write(key, value);
    } finally {
      active--;
    }
  }
}

class FailingOutboxKv extends MemoryKv {
  int outboxWrites = 0;
  int? failAt;
  @override
  Future<void> write(String key, String value) async {
    if (key.endsWith('_outbox') && ++outboxWrites == failAt)
      throw StateError('disk full');
    await super.write(key, value);
  }
}

void main() {
  test(
    'save acknowledges only after disk and never sends before persistence',
    () async {
      final api = FakeApi();
      final kv = GatedKv();
      final s = AppStore(api, kv, context: testContext);
      await s.refresh();
      kv.gate = Completer<void>();
      var acknowledged = false;
      final saved = Future.sync(() => s.saveInvoice(draft(s))).then((_) {
        acknowledged = true;
      });
      await Future<void>.delayed(Duration.zero);
      expect(acknowledged, isFalse);
      expect(api.posts, 0);
      kv.gate!.complete();
      await saved;
      await s.syncOutbox();
      s.dispose();
    },
  );

  test('disposed store ignores late catalogue completions', () async {
    final api = FakeApi()..latency = const Duration(milliseconds: 20);
    final kv = MemoryKv();
    final s = AppStore(api, kv, context: testContext);
    final refresh = s.refresh();
    s.dispose();
    await refresh;
    expect(s.items, isEmpty);
    expect(kv.data, isEmpty);
  });
  test('partitions isolate each server, tenant and user and quarantine legacy globals', () async {
    final kv = MemoryKv();
    final old = AppStore(FakeApi()..offline = true, kv, context: testContext);
    // Seed owned catalogue via a connected store.
    final seed = AppStore(FakeApi(), kv, context: testContext);
    await seed.refresh();
    seed.dispose();
    await old.init();
    await old.saveInvoice(draft(old));
    kv.data['catalogue'] = kv.data[testContext.key('catalogue')]!;
    kv.data['outbox'] = kv.data[testContext.key('outbox')]!;
    for (final context in [
      StoreContext('http://other:4100', 'tenant-a', 'user-a'),
      StoreContext(testContext.server, 'tenant-b', 'user-a'),
      StoreContext(testContext.server, 'tenant-a', 'user-b'),
    ]) {
      final api = FakeApi();
      final next = AppStore(api, kv, context: context);
      await next.init();
      await next.syncOutbox();
      expect(next.items, isEmpty);
      expect(next.outbox, isEmpty);
      expect(api.posts, 0);
      next.dispose();
    }
    final restart = AppStore(
      FakeApi()..offline = true,
      kv,
      context: testContext,
    );
    await restart.init();
    expect(restart.items.length, 6);
    expect(restart.outbox.length, 1);
    expect(kv.data['outbox'], isNotNull);
    old.dispose();
    restart.dispose();
  });

  test(
    'disk failure rejects save without showing or sending invoice',
    () async {
      final api = FakeApi();
      final kv = GatedKv();
      final s = AppStore(api, kv, context: testContext);
      await s.refresh();
      kv.fail = true;
      await expectLater(s.saveInvoice(draft(s)), throwsStateError);
      expect(s.outbox, isEmpty);
      expect(api.posts, 0);
      kv.fail = false;
      api.offline = true;
      await s.saveInvoice(draft(s));
      expect(s.outbox.length, 1);
      s.dispose();
    },
  );

  test(
    'concurrent saves serialize disk snapshots and preserve stable replay keys',
    () async {
      final api = FakeApi()..offline = true;
      final kv = GatedKv();
      final s = AppStore(api, kv, context: testContext);
      api.offline = false;
      await s.refresh();
      api.offline = true;
      kv.gate = Completer<void>();
      final first = s.saveInvoice(draft(s));
      final second = s.saveInvoice(draft(s));
      await Future<void>.delayed(Duration.zero);
      expect(s.outbox, isEmpty);
      expect(kv.maximum, 1);
      kv.gate!.complete();
      await Future.wait([first, second]);
      await Future<void>.delayed(Duration.zero);
      expect(kv.maximum, 1);
      final saved = jsonDecode(kv.data[testContext.key('outbox')]!) as List;
      expect(saved.length, 2);
      for (final e in saved) {
        expect(e['payload']['requestKey'], e['localId']);
      }
      api.offline = false;
      api.onPost = (_, __) => throw NetworkException('timeout', sent: true);
      await s.syncOutbox();
      final entry = s.outbox.first;
      final key = entry.payload['requestKey'];
      api.onPost = null;
      await s.retry(entry);
      await Future<void>.delayed(const Duration(milliseconds: 10));
      expect(api.posted.last['requestKey'], key);
      s.dispose();
    },
  );

  test('logout during sync leaves durable uncertain marker and ignores late response', () async {
    final api = FakeApi();
    final kv = MemoryKv();
    final s = AppStore(api, kv, context: testContext);
    await s.refresh();
    api.latency = const Duration(milliseconds: 30);
    final e = await s.saveInvoice(draft(s));
    await Future<void>.delayed(const Duration(milliseconds: 5));
    expect(e.state, SyncState.syncing);
    s.dispose();
    await Future<void>.delayed(const Duration(milliseconds: 40));
    expect(e.state, SyncState.syncing);
    final nextApi = FakeApi();
    final next = AppStore(nextApi, kv, context: testContext);
    await next.init();
    await next.syncOutbox();
    expect(next.outbox.single.state, SyncState.unsure);
    expect(nextApi.posts, 0);
    next.dispose();
  });

  test(
    'a replacement context waits for outstanding writes before loading',
    () async {
      final kv = GatedKv();
      final api = FakeApi()..offline = true;
      final seed = AppStore(FakeApi(), kv, context: testContext);
      await seed.refresh();
      final old = AppStore(api, kv, context: testContext);
      await old.init();
      kv.gate = Completer<void>();
      final save = old.saveInvoice(draft(old));
      await Future<void>.delayed(Duration.zero);
      old.dispose();
      var loaded = false;
      final next = AppStore(api, kv, context: testContext);
      final loading = next.init().then((_) {
        loaded = true;
      });
      await Future<void>.delayed(Duration.zero);
      expect(loaded, isFalse);
      kv.gate!.complete();
      await expectLater(save, throwsStateError);
      await loading;
      expect(next.outbox.length, 1);
      seed.dispose();
      next.dispose();
    },
  );
  test(
    'direct API callers cannot consume responses after their owner signs out',
    () async {
      final api = FakeApi()..latency = const Duration(milliseconds: 20);
      final s = AppStore(api, MemoryKv(), context: testContext);
      final response = s.api.get('/items');
      s.dispose();
      await expectLater(response, throwsStateError);
      await expectLater(s.api.get('/items'), throwsStateError);
      expect(api.gets, 1);
    },
  );
  test('a failed durable in-flight marker prevents any network send', () async {
    final api = FakeApi();
    final kv = FailingOutboxKv()..failAt = 2;
    final s = AppStore(api, kv, context: testContext);
    await s.refresh();
    await s.saveInvoice(draft(s));
    await Future<void>.delayed(Duration.zero);
    expect(api.posts, 0);
    expect(s.syncError, 'storage_failed');
    expect(s.outbox.single.state, SyncState.pending);
    s.dispose();
  });

  test('accepted server result followed by disk failure stays uncertain across restart', () async {
    final api = FakeApi();
    final kv = FailingOutboxKv()..failAt = 3;
    final s = AppStore(api, kv, context: testContext);
    await s.refresh();
    await s.saveInvoice(draft(s));
    await Future<void>.delayed(Duration.zero);
    expect(api.posts, 1);
    expect(s.outbox.single.state, SyncState.unsure);
    final oldKey = s.outbox.single.payload['requestKey'];
    s.dispose();
    final nextApi = FakeApi();
    final next = AppStore(nextApi, kv, context: testContext);
    await next.init();
    await next.syncOutbox();
    expect(nextApi.posts, 0);
    expect(next.outbox.single.state, SyncState.unsure);
    expect(next.outbox.single.payload['requestKey'], oldKey);
    next.dispose();
  });
}
