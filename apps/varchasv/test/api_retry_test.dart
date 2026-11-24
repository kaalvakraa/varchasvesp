import 'dart:convert';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:varchasv/sync/api_client.dart';

void main() {
  test('uncertain online mutation keeps a durable key across client restart', () async {
    final saved = <String, String>{};
    final keys = <String?>[];
    var fail = true;
    final wire = MockClient((r) async {
      keys.add(r.headers['idempotency-key']);
      if (fail) throw http.ClientException('answer lost');
      return http.Response('{"id":"one"}', 201);
    });
    ApiClient client([String token = 'actor-a']) => ApiClient(
      baseUrl: 'http://test', token: token, client: wire,
      retryStore: RetryStore(read: (k) async => saved[k], write: (k, v) async { if (v == null) { saved.remove(k); } else { saved[k] = v; } }),
    );
    await expectLater(client().post('/vouchers', {'amount': '10'}), throwsA(isA<ApiException>()));
    expect(keys.single, isNotNull);
    expect(saved, isNotEmpty);
    fail = false;
    await client().post('/vouchers', {'amount': '10'});
    expect(keys[1], keys[0]);
    expect(saved, isEmpty);
    await client().post('/vouchers', {'amount': '10'});
    expect(keys[2], isNot(keys[1])); // next intentional entry can have identical values
  });

  test('new identity cannot reuse another identity pending request', () async {
    final saved = <String, String>{};
    final keys = <String?>[];
    final wire = MockClient((r) async { keys.add(r.headers['idempotency-key']); throw http.ClientException('lost'); });
    final store = RetryStore(read: (k) async => saved[k], write: (k, v) async { if(v != null) saved[k] = v; });
    for (final token in ['a', 'b', 'a']) {
      await expectLater(ApiClient(baseUrl: 'http://test', token: token, client: wire, retryStore: store).post('/vouchers', {'x': 1}), throwsA(isA<ApiException>()));
    }
    expect(keys[0], isNot(keys[1]));
    expect(keys[2], keys[0]);
  });

  test('persistence failure refuses the mutation before sending', () async {
    var sent = 0;
    final api = ApiClient(baseUrl: 'http://test', token: 'a', client: MockClient((r) async { sent++; return http.Response(jsonEncode({'ok': true}), 200); }),
      retryStore: RetryStore(read: (_) async => null, write: (_, _) async => throw StateError('disk full')));
    await expectLater(api.post('/vouchers', {'x': 1}), throwsA(anything));
    expect(sent, 0);
  });

  test('overlapping identical submissions use one pending identity', () async {
    final saved = <String,String>{};
    final keys = <String?>[];
    final api = ApiClient(baseUrl:'http://test', token:'a', retryStore:RetryStore(read:(k) async=>saved[k],write:(k,v) async {if(v==null){saved.remove(k);}else{saved[k]=v;}}),
      client:MockClient((r) async {keys.add(r.headers['idempotency-key']);await Future<void>.delayed(const Duration(milliseconds:20));return http.Response('{"ok":true}',200);}));
    await Future.wait([api.post('/vouchers',{'x':1}),api.post('/vouchers',{'x':1})]);
    expect(keys.toSet().length,1);
  });
  test('editing an uncertain submission cannot silently create a second document', () async {
    final saved=<String,String>{};var sends=0;
    final api=ApiClient(baseUrl:'http://test',token:'a',retryStore:RetryStore(read:(k)async=>saved[k],write:(k,v)async{if(v==null){saved.remove(k);}else{saved[k]=v;}}),
      client:MockClient((r)async{sends++;throw http.ClientException('response lost');}));
    await expectLater(api.post('/vouchers',{'amount':10}),throwsA(isA<ApiException>()));
    await expectLater(api.post('/vouchers',{'amount':11}),throwsA(isA<ApiException>().having((e)=>e.code,'code','retry_pending_payload_changed')));
    expect(sends,1);
    expect(saved,isNotEmpty);
  });
}
