import 'dart:async';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_localizations/flutter_localizations.dart';

import 'app_state.dart';
import 'data/database.dart';
import 'l10n/gen/app_localizations.dart';
import 'ui/connect_screen.dart';
import 'ui/home.dart';
import 'ui/shared_invoice_review.dart';
import 'ui/theme.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  final state = AppState(LocalDb())..load();
  runApp(VarchasvApp(state: state));
}

/// Offline Varchasv app (Windows, macOS, Linux, Android, iOS). The books live in a local database;
/// the cloud is reached only to connect once and to sync.
class VarchasvApp extends StatefulWidget {
  const VarchasvApp({super.key, required this.state, this.sharedPdfEvents});
  final AppState state;
  final Stream<dynamic>? sharedPdfEvents;

  @override
  State<VarchasvApp> createState() => _VarchasvAppState();
}

class _VarchasvAppState extends State<VarchasvApp> {
  Locale _locale = const Locale('en');
  ThemeMode _themeMode = ThemeMode.system;
  final _navigator = GlobalKey<NavigatorState>();
  StreamSubscription<dynamic>? _shares;
  Route<void>? _review;

  @override
  void initState() {
    super.initState();
    final events = widget.sharedPdfEvents ??
        (Platform.isAndroid ? const EventChannel('varchasv/shared_pdf').receiveBroadcastStream() : null);
    _shares = events?.listen(_openReview, onError: (Object _) {
      _openReview(const {'error': 'unreadable'});
    });
  }

  void _openReview(dynamic event) {
    if (event is! Map) return;
    final Object? text = event['text'];
    final Object? error = event['error'];
    final route = MaterialPageRoute<void>(
      builder: (_) => SharedInvoiceReview(
        text: text is String ? text : null,
        error: error is String ? error : null,
        api: widget.state.api,
      ),
    );
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final navigator = _navigator.currentState;
      if (!mounted || navigator == null) return;
      final previous = _review;
      _review = route;
      if (previous?.isActive == true) navigator.removeRoute(previous!);
      navigator.push(route).whenComplete(() {
        if (identical(_review, route)) _review = null;
      });
    });
    WidgetsBinding.instance.ensureVisualUpdate();
  }

  @override
  void dispose() {
    _shares?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AppScope(
      state: widget.state,
      child: MaterialApp(
        navigatorKey: _navigator,
        onGenerateTitle: (c) => AppLocalizations.of(c).brandFull,
        debugShowCheckedModeBanner: false,
        locale: _locale,
        supportedLocales: AppLocalizations.supportedLocales,
        localizationsDelegates: const [
          AppLocalizations.delegate,
          GlobalMaterialLocalizations.delegate,
          GlobalWidgetsLocalizations.delegate,
          GlobalCupertinoLocalizations.delegate,
        ],
        theme: buildTheme(Brightness.light),
        darkTheme: buildTheme(Brightness.dark),
        themeMode: _themeMode,
        home: ListenableBuilder(
          listenable: widget.state,
          builder: (context, _) {
            if (!widget.state.ready) return const Scaffold(body: Center(child: CircularProgressIndicator()));
            if (!widget.state.connected) return const ConnectScreen();
            return HomeShell(
              locale: _locale,
              themeMode: _themeMode,
              onLocale: (l) => setState(() => _locale = l),
              onThemeMode: (m) => setState(() => _themeMode = m),
            );
          },
        ),
      ),
    );
  }
}
