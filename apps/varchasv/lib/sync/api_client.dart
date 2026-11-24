import 'dart:convert';

import 'package:http/http.dart' as http;
import 'package:crypto/crypto.dart';
import 'package:uuid/uuid.dart';

/// Only opaque identities are persisted. The owning encrypted database is wiped at sign-out.
class RetryStore {
  RetryStore({required this.read, required this.write});
  final Future<String?> Function(String) read;
  final Future<void> Function(String, String?) write;
  Future<void> _tail = Future.value();
  Future<String> acquire(String fingerprint, String operation) {
    final result = _tail.then((_) async {
      final slot = 'request:$operation';
      final existing = await read(slot);
      if (existing != null) {
        final record=jsonDecode(existing) as Map<String,dynamic>;
        if(record['payload']!=fingerprint)throw ApiException(409,'retry_pending_payload_changed');
        return record['key'] as String;
      }
      final key = const Uuid().v4();
      await write(slot, jsonEncode({'key':key,'payload':fingerprint})); // refuse before send if storage fails
      return key;
    });
    _tail = result.then<void>((_) {}, onError: (Object _) {});
    return result;
  }
  Future<void> complete(String operation) => write('request:$operation', null);
}

Object? _canonical(Object? value) {
  if (value is Map) return {for (final key in value.keys.map((k) => k.toString()).toList()..sort()) key: _canonical(value[key])};
  if (value is List) return value.map(_canonical).toList();
  return value;
}

class ApiException implements Exception {
  ApiException(this.status, this.code);
  final int status;
  final String code;
  bool get isNetwork => status == 0;
  @override
  String toString() => 'ApiException($status, $code)';
}

/// Thin client for the Varchasv cloud API. The session token goes in a bearer header.
class ApiClient {
  ApiClient({required this.baseUrl, this.token, http.Client? client, RetryStore? retryStore})
      : _http = client ?? http.Client(), _retry = retryStore ?? _memoryRetry();
  final String baseUrl;
  String? token;
  final http.Client _http;
  final RetryStore _retry;
  final Map<String, Future<Map<String, dynamic>>> _inflight = {};
  static RetryStore _memoryRetry() {
    final values = <String, String>{};
    return RetryStore(read: (k) async => values[k], write: (k, v) async { if (v == null) { values.remove(k); } else { values[k] = v; } });
  }

  Future<Map<String, dynamic>> _send(String method, String path, [Object? body]) async {
    final mutation = method != 'GET' && !path.startsWith('/auth/') && !path.startsWith('/sync/');
    if (!mutation) return _request(method, path, body);
    final fingerprint = sha256.convert(utf8.encode(jsonEncode([baseUrl, token, method, path, _canonical(body)]))).toString();
    final operation = sha256.convert(utf8.encode(jsonEncode([baseUrl,token,method,path]))).toString();
    return _inflight.putIfAbsent(fingerprint, () async {
      var acquired=false;
      try {
        final key = await _retry.acquire(fingerprint,operation);
        acquired=true;
        final result = await _request(method, path, body, key);
        await _retry.complete(operation);
        return result;
      } on ApiException catch (e) {
        if (acquired && e.status >= 400 && e.status < 500 && ![403,408,429].contains(e.status) && e.code!='idempotency_conflict') await _retry.complete(operation);
        rethrow;
      } finally { _inflight.remove(fingerprint); }
    });
  }

  Future<Map<String, dynamic>> _request(String method, String path, Object? body, [String? key]) async {
    final uri = Uri.parse('$baseUrl$path');
    final headers = {
      'accept': 'application/json',
      if (body != null) 'content-type': 'application/json',
      if (token != null) 'authorization': 'Bearer $token',
      'Idempotency-Key': ?key,
    };
    http.Response res;
    try {
      final req = http.Request(method, uri)..headers.addAll(headers);
      if (body != null) req.body = jsonEncode(body);
      res = await http.Response.fromStream(await _http.send(req)).timeout(const Duration(seconds: 60));
    } catch (_) {
      throw ApiException(0, 'offline');
    }
    final data = res.body.isEmpty ? <String, dynamic>{} : jsonDecode(res.body);
    if (res.statusCode >= 400) throw ApiException(res.statusCode, (data is Map ? data['error'] : null) as String? ?? 'error');
    return data is Map<String, dynamic> ? data : {'data': data};
  }

  Future<Map<String, dynamic>> login(String email, String password) async {
    final r = await _send('POST', '/auth/login', {'email': email, 'password': password, 'client': 'app'});
    token = r['token'] as String?;
    return r;
  }

  Future<Map<String, dynamic>> registerDevice(String name, String platform) => _send('POST', '/devices', {'name': name, 'platform': platform});

  Future<Map<String, dynamic>> pull(String deviceId, String? cursor) =>
      _send('GET', '/sync/pull?deviceId=$deviceId${cursor == null ? '' : '&cursor=$cursor'}');

  Future<Map<String, dynamic>> push(String deviceId, List<Map<String, dynamic>> ops) => _send('POST', '/sync/push', {'deviceId': deviceId, 'ops': ops});

  /// Online-only requests (the dashboard, approvals).
  Future<Map<String, dynamic>> get(String path) => _send('GET', path);
  Future<Map<String, dynamic>> post(String path, [Object? body]) => _send('POST', path, body ?? <String, dynamic>{});

  Future<void> logout() async {
    try {
      await _send('POST', '/auth/logout');
    } catch (_) {}
  }
}
