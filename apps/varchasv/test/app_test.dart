import 'dart:async';

import 'package:drift/native.dart';
import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:varchasv/app_state.dart';
import 'package:varchasv/data/database.dart';
import 'package:varchasv/l10n/gen/app_localizations.dart';
import 'package:varchasv/main.dart';
import 'package:varchasv/ui/gst_calculator.dart';

Widget localized(Widget child, Locale locale) => MaterialApp(
      locale: locale,
      supportedLocales: AppLocalizations.supportedLocales,
      localizationsDelegates: const [AppLocalizations.delegate, GlobalMaterialLocalizations.delegate, GlobalWidgetsLocalizations.delegate, GlobalCupertinoLocalizations.delegate],
      home: Scaffold(body: SingleChildScrollView(child: child)),
    );

void main() {
  setUp(() {
    // Large desktop-like window.
    final view = TestWidgetsFlutterBinding.instance.platformDispatcher.views.first;
    view.physicalSize = const Size(1280, 900);
    view.devicePixelRatio = 1;
  });

  testWidgets('a device that has never connected shows the connect screen', (tester) async {
    final db = LocalDb(NativeDatabase.memory());
    addTearDown(db.close);
    final state = AppState(db);
    await tester.runAsync(state.load);
    await tester.pumpWidget(VarchasvApp(state: state));
    await tester.pumpAndSettle();
    expect(find.text('Connect this device'), findsOneWidget);
    expect(find.text('Connect'), findsOneWidget);
  });

  testWidgets('an offline shared invoice opens a local review', (tester) async {
    final db = LocalDb(NativeDatabase.memory());
    addTearDown(db.close);
    final state = AppState(db);
    final events = StreamController<Map<String, String>>();
    addTearDown(events.close);
    await tester.runAsync(state.load);
    await tester.pumpWidget(VarchasvApp(state: state, sharedPdfEvents: events.stream));
    await tester.pumpAndSettle();
    events.add({'text': 'Supplier: Filament Textiles\nInvoice No: FT/42\nGrand Total: 1050.00'});
    await tester.pumpAndSettle();
    expect(find.text('Filament Textiles'), findsOneWidget);
    expect(find.text('FT/42'), findsOneWidget);
    expect(find.text('1050.00'), findsOneWidget);
    expect(state.connected, isFalse);

    events.add({'error': 'no_text'});
    await tester.pumpAndSettle();
    expect(find.textContaining('no selectable text'), findsOneWidget);
    expect(find.text('FT/42'), findsNothing);
  });

  testWidgets('the GST calculator works offline in English and Hindi', (tester) async {
    await tester.pumpWidget(localized(const GstCalculatorCard(), const Locale('en')));
    await tester.pumpAndSettle();
    // Defaults: 1 × ₹1000 at 18% within Maharashtra.
    expect(find.text('₹ 1,180.00'), findsOneWidget);
    expect(find.textContaining('Rupees One Thousand One Hundred Eighty Only'), findsOneWidget);

    await tester.pumpWidget(localized(const GstCalculatorCard(), const Locale('hi')));
    await tester.pumpAndSettle();
    expect(find.text('झटपट जीएसटी कैलकुलेटर'), findsOneWidget);
    expect(find.textContaining('एक हज़ार एक सौ अस्सी रुपये मात्र'), findsOneWidget);
  });
}
