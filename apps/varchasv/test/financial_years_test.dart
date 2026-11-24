import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:varchasv/sync/api_client.dart';
import 'package:varchasv/ui/financial_years_screen.dart';
import 'package:varchasv/domain/role_home.dart';

void main(){
  test('financial years tool is visible only to an authorized year administrator',(){
    expect(visibleTools({'accounts.view','company.view'}),isNot(contains(Tool.financialYears)));
    expect(visibleTools({'accounts.approve','company.view'}),contains(Tool.financialYears));
  });
  testWidgets('opens a selected year only after confirmation and refreshes its list',(tester) async{
    final posts=<http.Request>[];var opened=false;
    final api=ApiClient(baseUrl:'http://test',token:'owner',client:MockClient((req) async{
      if(req.method=='POST'){posts.add(req);opened=true;return http.Response('{"opened":["2027-28"]}',201);}
      return http.Response(jsonEncode([{'id':'old','label':'2026-27','startsOn':'2026-04-01','endsOn':'2027-03-31','closed':false},if(opened){'id':'new','label':'2027-28','startsOn':'2027-04-01','endsOn':'2028-03-31','closed':false}]),200);
    }));
    await tester.pumpWidget(MaterialApp(home:FinancialYearsScreen(api:api)));
    await tester.pumpAndSettle();
    expect(find.text('2026-27'),findsOneWidget);
    await tester.enterText(find.byType(TextField),'2027');
    await tester.tap(find.text('Open financial year'));await tester.pumpAndSettle();
    expect(posts,isEmpty);
    expect(find.textContaining('1 April 2027'),findsOneWidget);
    await tester.tap(find.text('Confirm opening'));await tester.pumpAndSettle();
    expect(posts.length,1);expect(jsonDecode(posts.single.body),{'fromYear':2027});
    expect(posts.single.headers['idempotency-key'],isNotNull);
    expect(find.text('2027-28'),findsOneWidget);
  });
  testWidgets('offline year management is explicit and cannot send',(tester) async{
    await tester.pumpWidget(const MaterialApp(home:FinancialYearsScreen(api:null)));
    await tester.pumpAndSettle();
    expect(find.textContaining('Connect to the server'),findsOneWidget);
    expect(tester.widget<FilledButton>(find.byType(FilledButton)).onPressed,isNull);
  });
}
