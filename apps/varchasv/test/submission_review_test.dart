import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:varchasv/sync/api_client.dart';
import 'package:varchasv/ui/submission_review_screen.dart';
import 'package:varchasv/domain/role_home.dart';
void main(){
  test('submission metadata is visible only to GST readers',(){
    expect(visibleTools({'sales.view'}),isNot(contains(Tool.submissionReview)));
    expect(visibleTools({'gst.view'}),contains(Tool.submissionReview));
  });
  testWidgets('uncertain submission shows its reference and has no resend action',(tester)async{
    final api=ApiClient(baseUrl:'http://test',client:MockClient((_)async=>http.Response('[{"id":"attempt","operation":"fileReturn","status":"uncertain","provider":"simulator","resource":["GSTIN","GSTR1","112026"],"created_at":"2026-11-23"}]',200)));
    await tester.pumpWidget(MaterialApp(home:SubmissionReviewScreen(api:api)));await tester.pumpAndSettle();
    expect(find.textContaining('fileReturn'),findsOneWidget);expect(find.textContaining('112026'),findsOneWidget);
    expect(find.byType(FilledButton),findsNothing);
  });
}
