import 'dart:convert';

import 'package:crypto/crypto.dart';

import 'store.dart';

/// A partition is established only from /auth/me, never a typed email or company.
class StoreContext {
  final String server;
  final String tenantId;
  final String userId;
  StoreContext(String server, this.tenantId, this.userId)
    : server = canonicalServer(server) {
    if (tenantId.isEmpty || userId.isEmpty)
      throw const FormatException('Missing identity');
  }
  factory StoreContext.fromMe(String server, Map<String, dynamic> me) =>
      StoreContext(
        server,
        me['tenantId'] as String,
        (me['user'] as Map)['id'] as String,
      );
  factory StoreContext.fromJson(Map<String, dynamic> value) => StoreContext(
    value['server'] as String,
    value['tenantId'] as String,
    value['userId'] as String,
  );
  Map<String, dynamic> toJson() => {
    'server': server,
    'tenantId': tenantId,
    'userId': userId,
  };
  String get namespace =>
      'identity_v1_${sha256.convert(utf8.encode(jsonEncode([server, tenantId, userId])))}';
  String key(String name) => '${namespace}_$name';
  static String canonicalServer(String value) {
    final uri = Uri.parse(value.trim());
    if (!['http', 'https'].contains(uri.scheme) ||
        uri.host.isEmpty ||
        uri.userInfo.isNotEmpty ||
        uri.hasQuery ||
        uri.hasFragment) {
      throw const FormatException('Invalid server address');
    }
    return uri
        .replace(path: uri.path.replaceAll(RegExp(r'/+$'), ''))
        .toString()
        .replaceAll(RegExp(r'/+$'), '');
  }
}

/// Legacy global keys are deliberately left untouched for manual recovery. Their
/// owner cannot be proven, so they are never read or replayed by a scoped store.
class ScopedKv implements KeyValue {
  final KeyValue source;
  final StoreContext context;
  ScopedKv(this.source, this.context);
  // Share per-key ordering across replacement stores using the same device KV.
  static final _pending = Expando<Map<String, Future<void>>>();
  Map<String, Future<void>> get _queue => _pending[source] ??= {};
  @override
  Future<String?> read(String key) async {
    final scoped = context.key(key);
    await _queue[scoped];
    return source.read(scoped);
  }

  @override
  Future<void> write(String key, String value) {
    final scoped = context.key(key);
    final next = (_queue[scoped] ?? Future<void>.value()).then(
      (_) => source.write(scoped, value),
    );
    // Subsequent reads/writes still work after a failed write; its caller sees
    // the original error and cannot acknowledge a successful save.
    _queue[scoped] = next.then<void>(
      (_) {},
      onError: (Object _, StackTrace _) {},
    );
    return next;
  }
}
