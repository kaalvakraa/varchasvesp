/// The app's data: the catalogue kept in memory (so searches and totals never wait for the network), the invoices saved on this device waiting to reach the server,
/// and the sync between them. Saving an invoice returns after it is written durably; the server hears about it a moment later.
library;

import 'dart:async';
import 'dart:convert';
import 'dart:math';

import 'package:flutter/foundation.dart';

import 'api.dart';
import 'context.dart';
import 'invoice.dart';
import 'models.dart';
import 'perf.dart';
import 'search.dart';

abstract class KeyValue {
  Future<String?> read(String key);
  Future<void> write(String key, String value);
}

class MemoryKv implements KeyValue {
  final Map<String, String> data = {};
  @override
  Future<String?> read(String key) async => data[key];
  @override
  Future<void> write(String key, String value) async => data[key] = value;
}

final OutboxEntry _none = OutboxEntry(
  localId: '',
  createdAt: DateTime.fromMillisecondsSinceEpoch(0),
  customerName: '',
  total: '0',
  payload: const {},
);

class AppStore extends ChangeNotifier {
  final ContextApi api;
  final StoreContext context;
  final KeyValue kv;
  AppStore(ApiPort client, KeyValue storage, {required this.context})
    : api = ContextApi(client),
      kv = ScopedKv(storage, context);

  List<Item> items = [];
  List<Customer> customers = [];
  List<({String id, String name})> warehouses = [];
  String homeState = '27';
  String business = '';
  SearchIndex<Item> itemIndex = SearchIndex<Item>(
    [],
    (i) => i.hay,
    (i) => i.name,
  );
  SearchIndex<Customer> customerIndex = SearchIndex<Customer>(
    [],
    (c) => c.hay,
    (c) => c.name,
  );
  final List<OutboxEntry> outbox = [];
  bool refreshing = false;
  bool syncing = false;
  String? refreshError;
  DateTime? lastRefresh;
  bool _disposed = false;
  String? syncError;
  Future<void> _writes = Future<void>.value();
  Future<T> _serial<T>(Future<T> Function() action) {
    final next = _writes.then((_) {
      if (_disposed) throw StateError('This session has ended.');
      return action();
    });
    _writes = next.then<void>((_) {}, onError: (Object _, StackTrace _) {});
    return next;
  }

  void _notify() {
    if (!_disposed) notifyListeners();
  }

  void _checkActive() {
    if (_disposed) throw StateError('This session has ended.');
  }

  Timer? _retry;

  // ---- start-up: what was kept from last time --------------------------------------------------------------------------------

  Future<void> init() async {
    final cat = await kv.read('catalogue');
    if (_disposed) return;
    if (cat != null) {
      try {
        _apply(jsonDecode(cat) as Map<String, dynamic>);
      } catch (_) {
        /* a damaged cache is simply refreshed */
      }
    }
    final box = await kv.read('outbox');
    if (_disposed) return;
    if (box != null) {
      try {
        outbox.addAll([
          for (final e in jsonDecode(box) as List<dynamic>)
            OutboxEntry.fromJson(e as Map<String, dynamic>),
        ]);
        for (final e in outbox) {
          if (e.state == SyncState.syncing) e.state = SyncState.unsure;
        }
      } catch (_) {}
    }
    _notify();
  }

  void _apply(Map<String, dynamic> j) {
    items = [
      for (final i in j['items'] as List<dynamic>)
        Item.fromJson(i as Map<String, dynamic>),
    ];
    customers = [
      for (final c in j['customers'] as List<dynamic>)
        Customer.fromJson(c as Map<String, dynamic>),
    ];
    warehouses = [
      for (final w in j['warehouses'] as List<dynamic>)
        (id: w['id'] as String, name: w['name'] as String),
    ];
    homeState = (j['homeState'] ?? '27') as String;
    business = (j['business'] ?? '') as String;
    lastRefresh = j['at'] == null ? null : DateTime.tryParse(j['at'] as String);
    _reindex();
  }

  void _reindex() {
    itemIndex = SearchIndex<Item>(items, (i) => i.hay, (i) => i.name);
    customerIndex = SearchIndex<Customer>(
      customers,
      (c) => c.hay,
      (c) => c.name,
    );
  }

  // ---- the catalogue from the server ------------------------------------------------------------------------------------------

  Future<void> refresh() async {
    if (_disposed || refreshing) return;
    refreshing = true;
    refreshError = null;
    _notify();
    try {
      final r = await Future.wait<dynamic>([
        api.get('/items'),
        api.get('/accounts'),
        api.get('/accounts/groups'),
        api.get('/companies'),
        api.get('/inventory/setup'),
      ]);
      if (_disposed) return;
      final groups = [
        for (final g in r[2] as List<dynamic>) g as Map<String, dynamic>,
      ];
      final debtors = {
        for (final g in groups)
          if (g['key'] == 'sundry_debtors' ||
              groups.any(
                (p) => p['id'] == g['parentId'] && p['key'] == 'sundry_debtors',
              ))
            g['id'],
      };
      final custs = [
        for (final a in r[1] as List<dynamic>)
          if (debtors.contains((a as Map)['groupId']) && a['archived'] != true)
            a,
      ];
      final company = (r[3] as List<dynamic>).isNotEmpty
          ? (r[3] as List<dynamic>).first as Map<String, dynamic>
          : <String, dynamic>{};
      final branches = [
        for (final b in (company['branches'] as List<dynamic>? ?? const []))
          b as Map<String, dynamic>,
      ];
      final home =
          branches.firstWhere(
            (b) => b['isHeadOffice'] == true,
            orElse: () =>
                branches.isNotEmpty ? branches.first : <String, dynamic>{},
          )['stateCode'] ??
          '27';
      final wh = [
        for (final w in ((r[4] as Map)['warehouses'] as List<dynamic>))
          if ((w as Map)['archived'] != true)
            {'id': w['id'], 'name': w['name']},
      ];
      final snapshot = {
        'items': [
          for (final i in r[0] as List<dynamic>)
            if ((i as Map)['archived'] != true) i,
        ],
        'customers': custs,
        'warehouses': wh,
        'homeState': home,
        'business': company['name'] ?? '',
        'at': DateTime.now().toIso8601String(),
      };
      await _serial(() => kv.write('catalogue', jsonEncode(snapshot)));
      if (_disposed) return;
      _apply(snapshot);
    } on Object catch (e) {
      if (!_disposed) refreshError = e is ApiException ? e.code : 'offline';
    } finally {
      refreshing = false;
      _notify();
    }
  }

  // ---- saving an invoice ---------------------------------------------------------------------------------------------------------

  /// A successful return means the invoice is durably stored for this identity.
  Future<OutboxEntry> saveInvoice(InvoiceDraft draft) async {
    _checkActive();
    final sw = Stopwatch()..start();
    final calc = draft.compute(homeState);
    final random = Random.secure();
    final id =
        'L${List.generate(16, (_) => random.nextInt(256).toRadixString(16).padLeft(2, '0')).join()}';
    final e = OutboxEntry(
      localId: id,
      createdAt: DateTime.now(),
      customerName: draft.customer!.name,
      total: calc.tax?.grandTotalValue ?? '0.00',
      payload: {...draft.payload(), 'requestKey': id},
    );
    await _serial(() async {
      await _persistEntries([e, ...outbox]);
      _checkActive();
      outbox.insert(0, e);
      _notify();
    });
    Perf.record('save', sw.elapsedMicroseconds);
    unawaited(syncOutbox());
    return e;
  }

  Future<void> _persistEntries(List<OutboxEntry> entries) =>
      kv.write('outbox', '[${entries.map((e) => e.encoded()).join(',')}]');

  /// Persist an in-flight marker before sending. Restart never blindly replays
  /// uncertain acceptance; the stable requestKey survives explicit retries.
  Future<void> syncOutbox() async {
    if (_disposed || syncing) return;
    syncing = true;
    syncError = null;
    try {
      while (!_disposed) {
        final e = outbox.lastWhere(
          (x) => x.state == SyncState.pending,
          orElse: () => _none,
        );
        if (identical(e, _none)) break;
        await _serial(() async {
          e.state = SyncState.syncing;
          try {
            await _persistEntries(outbox);
          } catch (_) {
            e.state = SyncState.pending;
            rethrow;
          }
          _notify();
        });
        if (_disposed) return;
        var stop = false;
        var state = SyncState.unsure;
        String? error, serverId, number;
        try {
          final doc = await api.post(
            '/sales-invoices',
            e.payload,
          ) as Map<String, dynamic>;
          state = SyncState.synced;
          serverId = doc['id'] as String?;
          number = doc['number'] as String?;
        } on ApiException catch (x) {
          state = SyncState.failed;
          error = x.code;
        } on NetworkException catch (x) {
          state = x.sent ? SyncState.unsure : SyncState.pending;
          error = x.sent ? 'unsure' : 'offline';
          stop = !x.sent;
        } on Object {
          error = 'unsure';
        }
        if (_disposed) return;
        await _serial(() async {
          e.state = state;
          e.error = error;
          e.serverId = serverId;
          e.number = number;
          try {
            await _persistEntries(outbox);
          } catch (_) {
            e.state = SyncState.unsure;
            e.error = 'storage_failed';
            rethrow;
          }
          _notify();
        });
        if (stop) {
          _retry?.cancel();
          _retry = Timer(
            const Duration(seconds: 15),
            () => unawaited(syncOutbox()),
          );
          break;
        }
      }
    } on Object {
      if (!_disposed) syncError = 'storage_failed';
    } finally {
      syncing = false;
      _notify();
    }
  }

  Future<void> retry(OutboxEntry e) async {
    await _serial(() async {
      if (!outbox.contains(e) ||
          e.state == SyncState.syncing ||
          e.state == SyncState.synced)
        return;
      final previous = e.state;
      final previousError = e.error;
      e.state = SyncState.pending;
      e.error = null;
      try {
        await _persistEntries(outbox);
      } catch (_) {
        e.state = previous;
        e.error = previousError;
        rethrow;
      }
      _notify();
    });
    unawaited(syncOutbox());
  }

  Future<void> discard(OutboxEntry e) => _serial(() async {
    if (e.state == SyncState.syncing)
      throw StateError('An invoice is being sent.');
    await _persistEntries(outbox.where((x) => !identical(x, e)).toList());
    _checkActive();
    outbox.remove(e);
    _notify();
  });

  int get waiting => outbox
      .where(
        (e) =>
            e.state == SyncState.pending ||
            e.state == SyncState.syncing ||
            e.state == SyncState.unsure,
      )
      .length;

  @override
  void dispose() {
    _disposed = true;
    api.dispose();
    _retry?.cancel();
    super.dispose();
  }
}
