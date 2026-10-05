import 'package:flutter/material.dart';

import '../l10n/gen/app_localizations.dart';
import '../l10n/languages.dart';
import 'accounts_screen.dart';
import 'field_screen.dart';
import 'overview_screen.dart';
import 'hr_screen.dart';
import 'pos_screen.dart';
import 'sync_screen.dart';
import 'vouchers_screen.dart';

/// Navigation shell: a side rail on wide screens (desktop, tablet) and a bottom bar on phones.
class HomeShell extends StatefulWidget {
  const HomeShell({super.key, required this.locale, required this.themeMode, required this.onLocale, required this.onThemeMode});
  final Locale locale;
  final ThemeMode themeMode;
  final ValueChanged<Locale> onLocale;
  final ValueChanged<ThemeMode> onThemeMode;

  @override
  State<HomeShell> createState() => _HomeShellState();
}

class _HomeShellState extends State<HomeShell> {
  int _index = 0;

  @override
  Widget build(BuildContext context) {
    final t = AppLocalizations.of(context);
    final destinations = [
      (Icons.dashboard_outlined, t.navDashboard),
      (Icons.receipt_long_outlined, t.navVouchers),
      (Icons.account_tree_outlined, t.navChart),
      (Icons.balance_outlined, t.navTrialBalance),
      (Icons.point_of_sale_outlined, t.navPos),
      (Icons.work_outline, t.appFieldTitle),
      (Icons.badge_outlined, t.navHr),
      (Icons.sync, t.appSyncTitle),
    ];
    final body = switch (_index) {
      1 => const VouchersScreen(),
      2 => const AccountsScreen(),
      3 => const AccountsScreen(key: ValueKey('tb'), trialBalance: true),
      4 => const PosScreen(),
      5 => const FieldScreen(),
      6 => const HrScreen(),
      7 => const SyncScreen(),
      _ => const OverviewScreen(),
    };
    final wide = MediaQuery.sizeOf(context).width >= 720;

    final actions = [
      PopupMenuButton<Locale>(
        tooltip: t.commonLanguage,
        icon: const Icon(Icons.translate),
        initialValue: widget.locale,
        onSelected: widget.onLocale,
        itemBuilder: (_) => [for (final l in appLanguages) PopupMenuItem(value: Locale(l.code), child: Text(l.native))],
      ),
      PopupMenuButton<ThemeMode>(
        tooltip: t.commonTheme,
        icon: const Icon(Icons.contrast),
        initialValue: widget.themeMode,
        onSelected: widget.onThemeMode,
        itemBuilder: (_) => [
          PopupMenuItem(value: ThemeMode.system, child: Text(t.commonSystem)),
          PopupMenuItem(value: ThemeMode.light, child: Text(t.commonLight)),
          PopupMenuItem(value: ThemeMode.dark, child: Text(t.commonDark)),
        ],
      ),
      const SizedBox(width: 8),
    ];

    return Scaffold(
      appBar: AppBar(title: Text(t.brandFull), actions: actions),
      body: wide
          ? Row(children: [
              NavigationRail(
                selectedIndex: _index,
                onDestinationSelected: (i) => setState(() => _index = i),
                labelType: NavigationRailLabelType.all,
                destinations: [for (final d in destinations) NavigationRailDestination(icon: Icon(d.$1), label: Text(d.$2))],
              ),
              const VerticalDivider(width: 1),
              Expanded(child: body),
            ])
          : body,
      bottomNavigationBar: wide
          ? null
          : NavigationBar(
              selectedIndex: _index,
              onDestinationSelected: (i) => setState(() => _index = i),
              destinations: [for (final d in destinations) NavigationDestination(icon: Icon(d.$1), label: d.$2)],
            ),
    );
  }
}
