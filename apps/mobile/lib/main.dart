import 'dart:async';
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/scheduler.dart';

import 'core/api.dart';
import 'core/context.dart';
import 'core/integrity.dart';
import 'core/kv_io.dart' if (dart.library.js_interop) 'core/kv_web.dart';
import 'core/perf.dart';
import 'core/store.dart';
import 'ui/home.dart';
import 'ui/login.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  watchFrames();
  runApp(const VarchasvApp());
}

/// Records how long the engine itself takes for every frame (building the widgets, and drawing them), so the settings screen shows real figures from this device.
void watchFrames() {
  SchedulerBinding.instance.addTimingsCallback((timings) {
    for (final t in timings) {
      Perf.record('frame build', t.buildDuration.inMicroseconds);
      Perf.record('frame draw', t.rasterDuration.inMicroseconds);
    }
  });
}

ThemeData appTheme() {
  const navy = Color(0xFF14284B);
  return ThemeData(
    useMaterial3: true,
    colorScheme: ColorScheme.fromSeed(seedColor: navy, primary: navy),
    visualDensity: VisualDensity.compact,
    inputDecorationTheme: const InputDecorationTheme(
      border: OutlineInputBorder(),
      isDense: true,
    ),
    appBarTheme: const AppBarTheme(
      backgroundColor: navy,
      foregroundColor: Colors.white,
    ),
  );
}

class VarchasvApp extends StatefulWidget {
  /// Tests pass their own pieces; the real app builds them from the device.
  final HttpApi? api;
  final KeyValue? kv;
  final Future<IntegrityResult> Function()? integrityCheck;
  const VarchasvApp({super.key, this.api, this.kv, this.integrityCheck});

  @override
  State<VarchasvApp> createState() => _VarchasvAppState();
}

enum _Stage { loading, login, home, tampered }

class _VarchasvAppState extends State<VarchasvApp> {
  late final KeyValue kv = widget.kv ?? platformKv();
  late HttpApi api = widget.api ?? HttpApi('http://localhost:4100');
  AppStore? store;
  int _epoch = 0;
  AppSettings settings = AppSettings();
  _Stage stage = _Stage.loading;
  List<String> tamperedFiles = const [];

  @override
  void initState() {
    super.initState();
    unawaited(_start());
  }

  Future<void> _start() async {
    // Before anything else: is this the file the installer put down? A browser build, or one not run from an install, has nothing to check and passes straight through.
    final integrity = await (widget.integrityCheck ?? checkIntegrity)();
    if (!mounted) return;
    if (integrity.status == IntegrityStatus.mismatch) {
      if (mounted)
        setState(() {
          stage = _Stage.tampered;
          tamperedFiles = integrity.changed;
        });
      return;
    }
    final raw = await kv.read('settings');
    if (!mounted) return;
    if (raw != null) {
      try {
        settings = AppSettings.fromJson(
          jsonDecode(raw) as Map<String, dynamic>,
        );
      } catch (_) {}
    }
    api.baseUrl = settings.serverUrl;
    final epoch = ++_epoch;
    // Only an identity-bound session saved after /auth/me may restore offline.
    // Legacy global session/cache/outbox are left quarantined, never inferred.
    final saved = await kv.read('bound_session_v1');
    if (!mounted || epoch != _epoch) return;
    StoreContext? owner;
    if (saved != null && saved.isNotEmpty) {
      try {
        final value = jsonDecode(saved) as Map<String, dynamic>;
        final candidate = StoreContext.fromJson(value);
        if (candidate.server ==
            StoreContext.canonicalServer(settings.serverUrl)) {
          owner = candidate;
          api.cookie = value['cookie'] as String;
        }
      } on Object {
        api.cookie = null;
      }
    }
    var ok = false;
    if (owner != null && api.cookie != null) {
      try {
        final me = await api.get('/auth/me') as Map<String, dynamic>;
        if (!mounted || epoch != _epoch) return;
        owner = StoreContext.fromMe(api.baseUrl, me);
        await _bind(owner, epoch, remember: true);
        ok = true;
      } on ApiException {
        api.cookie = null;
        await kv.write('bound_session_v1', '');
      } on NetworkException {
        await _bind(owner!, epoch, remember: false);
        ok = store?.items.isNotEmpty ?? false;
      } on Object {
        store?.dispose();
        store = null;
        api.cookie = null;
      }
    }
    if (!mounted || epoch != _epoch) return;
    if (!ok) {
      store?.dispose();
      store = null;
    }
    setState(() => stage = ok ? _Stage.home : _Stage.login);
    if (ok) {
      unawaited(store!.refresh());
      unawaited(store!.syncOutbox());
    }
  }

  Future<void> _bind(
    StoreContext owner,
    int epoch, {
    required bool remember,
  }) async {
    final bound = api.bound();
    final next = AppStore(bound, kv, context: owner);
    await next.init();
    if (!mounted || epoch != _epoch) {
      next.dispose();
      return;
    }
    if (remember) {
      await kv.write(
        'bound_session_v1',
        jsonEncode({...owner.toJson(), 'cookie': bound.cookie}),
      );
    }
    if (!mounted || epoch != _epoch) {
      next.dispose();
      return;
    }
    store?.dispose();
    store = next;
  }

  Future<void> _loggedIn(String url) async {
    if (!mounted) return;
    final epoch = ++_epoch;
    final me = await api.get('/auth/me') as Map<String, dynamic>;
    if (!mounted || epoch != _epoch) return;
    final owner = StoreContext.fromMe(url, me);
    settings.serverUrl = owner.server;
    await _saveSettings();
    await _bind(owner, epoch, remember: true);
    if (!mounted || epoch != _epoch) return;
    setState(() => stage = _Stage.home);
    unawaited(store!.refresh());
    unawaited(store!.syncOutbox());
  }

  Future<void> _saveSettings() async {
    await kv.write('settings', jsonEncode(settings.toJson()));
    if (store != null &&
        StoreContext.canonicalServer(settings.serverUrl) !=
            store!.context.server) {
      await _signOut();
    }
  }

  Future<void> _signOut() async {
    ++_epoch;
    store?.dispose();
    store = null;
    // Login owns a fresh client object. Late cookies/responses from the previous
    // bound object cannot affect the next server or authenticated identity.
    api = api.bound()..cookie = null;
    if (mounted) setState(() => stage = _Stage.loading);
    await kv.write('bound_session_v1', '');
    if (mounted) setState(() => stage = _Stage.login);
  }

  @override
  void dispose() {
    ++_epoch;
    store?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => MaterialApp(
    title: 'Varchasv',
    theme: appTheme(),
    debugShowCheckedModeBanner: false,
    home: switch (stage) {
      _Stage.loading => const Scaffold(
        body: Center(child: CircularProgressIndicator()),
      ),
      _Stage.tampered => Scaffold(
        body: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 480),
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Icon(
                    Icons.gpp_bad_outlined,
                    size: 48,
                    color: Colors.red,
                  ),
                  const SizedBox(height: 16),
                  Text(
                    'This installation has been changed',
                    style: Theme.of(context).textTheme.titleLarge,
                  ),
                  const SizedBox(height: 8),
                  const Text(
                    'One or more of the installed program files no longer match what the installer put down, so the app will not start. This can happen if a file was edited, replaced, or damaged after installation.',
                  ),
                  const SizedBox(height: 12),
                  const Text(
                    'Changed files:',
                    style: TextStyle(fontWeight: FontWeight.w600),
                  ),
                  for (final f in tamperedFiles)
                    Text('  $f', key: const Key('tampered-file')),
                  const SizedBox(height: 16),
                  const Text(
                    'Reinstall from the official installer to fix this.',
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
      _Stage.login => LoginScreen(
        api: api,
        initialUrl: settings.serverUrl,
        canWorkOffline: false,
        onLoggedIn: _loggedIn,
        onOffline: () => setState(() => stage = _Stage.home),
      ),
      _Stage.home => HomeShell(
        key: ObjectKey(store),
        store: store!,
        settings: settings,
        onSaveSettings: _saveSettings,
        onSignOut: _signOut,
      ),
    },
  );
}
