// ignore: unused_import
import 'package:intl/intl.dart' as intl;

import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for English (`en`).
class AppLocalizationsEn extends AppLocalizations {
  AppLocalizationsEn([String locale = 'en']) : super(locale);

  @override
  String get brandName => 'Varchasv';

  @override
  String get brandFull => 'Varchasv ERP Systems';

  @override
  String get brandTagline =>
      'Accounts, GST, stock and payroll, online and offline, in your language.';

  @override
  String get commonSave => 'Save';

  @override
  String get commonSaving => 'Saving…';

  @override
  String get commonSaved => 'Saved';

  @override
  String get commonCancel => 'Cancel';

  @override
  String get commonEdit => 'Edit';

  @override
  String get commonAdd => 'Add';

  @override
  String get commonClose => 'Close';

  @override
  String get commonLoading => 'Loading…';

  @override
  String get commonOptional => 'optional';

  @override
  String get commonLanguage => 'Language';

  @override
  String get commonTheme => 'Theme';

  @override
  String get commonLight => 'Light';

  @override
  String get commonDark => 'Dark';

  @override
  String get commonSystem => 'System';

  @override
  String commonComingSoon(String phase) {
    return 'Coming in phase $phase';
  }

  @override
  String get commonNone => 'None';

  @override
  String get commonYes => 'Yes';

  @override
  String get commonNo => 'No';

  @override
  String get commonSearch => 'Search';

  @override
  String get commonAll => 'All';

  @override
  String get commonFrom => 'From';

  @override
  String get commonTo => 'To';

  @override
  String get commonAsOf => 'As of';

  @override
  String get commonTotal => 'Total';

  @override
  String get commonDebit => 'Debit';

  @override
  String get commonCredit => 'Credit';

  @override
  String get commonBalance => 'Balance';

  @override
  String get commonDate => 'Date';

  @override
  String get commonNarration => 'Narration';

  @override
  String get commonActions => 'Actions';

  @override
  String get commonBack => 'Back';

  @override
  String get commonApply => 'Show';

  @override
  String get commonRemove => 'Remove';

  @override
  String get commonCopy => 'Copy';

  @override
  String get commonCopied => 'Copied';

  @override
  String get commonDr => 'Dr';

  @override
  String get commonCr => 'Cr';

  @override
  String get commonView => 'View';

  @override
  String get commonArchived => 'Archived';

  @override
  String get commonPrint => 'Print';

  @override
  String commonListCapped(String count) {
    return 'Showing the latest $count documents. Choose dates to see older ones.';
  }

  @override
  String get commonClear => 'Clear';

  @override
  String get commonNothingFound => 'Nothing found';

  @override
  String get authLoginTitle => 'Sign in to your business';

  @override
  String get authLoginSubtitle => 'Welcome back.';

  @override
  String get authSignupTitle => 'Start your business on Varchasv';

  @override
  String get authSignupSubtitle =>
      'Free for businesses under ₹40 lakh turnover. No card needed.';

  @override
  String get authEmail => 'Email';

  @override
  String get authPassword => 'Password';

  @override
  String get authPasswordHint => 'At least 8 characters';

  @override
  String get authName => 'Your name';

  @override
  String get authBusinessName => 'Business name';

  @override
  String get authState => 'State';

  @override
  String get authGstin => 'GSTIN';

  @override
  String get authGstinHint => 'Leave empty if you are not registered for GST';

  @override
  String get authIndustry => 'Type of business';

  @override
  String get authLogin => 'Sign in';

  @override
  String get authSignup => 'Create account';

  @override
  String get authLogout => 'Sign out';

  @override
  String get authNoAccount => 'New to Varchasv?';

  @override
  String get authHaveAccount => 'Already have an account?';

  @override
  String get authCreateOne => 'Create an account';

  @override
  String get authSignInInstead => 'Sign in';

  @override
  String get authErrorsInvalidCredentials =>
      'That email and password don\'t match.';

  @override
  String get authErrorsEmailTaken =>
      'An account with this email already exists.';

  @override
  String get authErrorsGstinLength => 'A GSTIN has 15 characters.';

  @override
  String get authErrorsGstinFormat => 'This doesn\'t look like a GSTIN.';

  @override
  String get authErrorsGstinState =>
      'The GSTIN starts with an unknown state code.';

  @override
  String get authErrorsGstinChecksum =>
      'This GSTIN has a typo: its last character doesn\'t match.';

  @override
  String get authErrorsGstinStateMismatch =>
      'This GSTIN belongs to a different state than the one selected.';

  @override
  String get authErrorsValidation => 'Please check the highlighted fields.';

  @override
  String get authErrorsGeneric => 'Something went wrong. Please try again.';

  @override
  String get authErrorsInvalidOrExpiredLink =>
      'This link has expired or was already used. Ask for a new one.';

  @override
  String get authErrorsWrongPassword => 'Your current password is wrong.';

  @override
  String get authErrorsPasswordsDiffer => 'The two passwords don\'t match.';

  @override
  String get authErrorsNeedsChangeDate =>
      'You are not allowed to back-date a document. Use today\'s date, or ask the owner for the right.';

  @override
  String get authErrorsNeedsFutureDate =>
      'You are not allowed to future-date a document. Use today\'s date, or ask the owner for the right.';

  @override
  String get authErrorsNeedsSellBelowCost =>
      'A line is priced below its cost. You are not allowed to sell below cost; raise the rate or ask the owner.';

  @override
  String get authErrorsProcessLocked =>
      'This kind of document is locked up to a date on or after the one you used.';

  @override
  String get authErrorsNeedsPrintRight =>
      'You do not have the right to print this document.';

  @override
  String get authErrorsNeedsReprintRight =>
      'This document has been printed before, and you do not have the right to print it again.';

  @override
  String get authErrorsOutsideStoreScope =>
      'You are limited to certain stores, and this is for another one.';

  @override
  String get authErrorsChooseStore => 'Choose a store first.';

  @override
  String get authErrorsInsufficientStock =>
      'There is not enough stock for this sale. Stop sale on negative stock is on in Settings.';

  @override
  String get authForgotLink => 'Forgot password?';

  @override
  String get authForgotTitle => 'Reset your password';

  @override
  String get authForgotSubtitle =>
      'Enter your account email and we\'ll send you a link to choose a new password.';

  @override
  String get authSendLink => 'Send reset link';

  @override
  String authForgotSent(String email) {
    return 'If an account exists for $email, a reset link is on its way. It works once and expires in an hour.';
  }

  @override
  String get authBackToLogin => 'Back to sign in';

  @override
  String get authResetTitle => 'Choose a new password';

  @override
  String get authNewPassword => 'New password';

  @override
  String get authConfirmPassword => 'Repeat new password';

  @override
  String get authSetPassword => 'Set password';

  @override
  String get authResetDone =>
      'Your password has been changed and you have been signed out everywhere. Sign in with the new password.';

  @override
  String get authShowPassword => 'Show password';

  @override
  String get authHidePassword => 'Hide password';

  @override
  String get shellGoTo => 'Go to…';

  @override
  String get shellGoToPlaceholder => 'Go to a screen or start an entry';

  @override
  String shellNoMatch(String query) {
    return 'Nothing matches “$query”.';
  }

  @override
  String get shellTallyKeys =>
      'Tally keys work anywhere outside a text field: F4 contra, F5 payment, F6 receipt, F7 journal, F8 sales, F9 purchase.';

  @override
  String get shellCreate => 'New';

  @override
  String get shellEntries => 'Start an entry';

  @override
  String get shellScreens => 'Screens';

  @override
  String get shellMenu => 'Menu';

  @override
  String shellFy(String years) {
    return 'FY $years';
  }

  @override
  String shellNewVoucher(String type) {
    return '$type voucher';
  }

  @override
  String get shellFold => 'Fold the menu';

  @override
  String get shellUnfold => 'Open the menu';

  @override
  String get accountTitle => 'My account';

  @override
  String get accountSubtitle =>
      'Your name and password, used for every business you belong to.';

  @override
  String get accountProfile => 'Profile';

  @override
  String get accountSave => 'Save';

  @override
  String get accountSaved => 'Saved';

  @override
  String get accountPasswordTitle => 'Change password';

  @override
  String get accountCurrentPassword => 'Current password';

  @override
  String get accountPasswordChanged =>
      'Password changed. Your other devices have been signed out.';

  @override
  String get industryApparel => 'Apparel and textiles';

  @override
  String get industryGeneral => 'General';

  @override
  String get industryTrading => 'Trading / distribution';

  @override
  String get industryManufacturing => 'Manufacturing';

  @override
  String get industryRetail => 'Retail shop';

  @override
  String get industryServices => 'Services';

  @override
  String get navDashboard => 'Dashboard';

  @override
  String get navSales => 'Sales';

  @override
  String get navPurchase => 'Purchase';

  @override
  String get navInventory => 'Inventory';

  @override
  String get navAccounts => 'Accounts';

  @override
  String get navGst => 'GST';

  @override
  String get navHr => 'HR & payroll';

  @override
  String get navReports => 'Reports';

  @override
  String get navSettings => 'Settings';

  @override
  String get navCompany => 'Company & branches';

  @override
  String get navNumberSeries => 'Number series';

  @override
  String get navAuditLog => 'Audit trail';

  @override
  String get navTools => 'Tools';

  @override
  String get navTeam => 'Team & roles';

  @override
  String get navChart => 'Chart of accounts';

  @override
  String get navVouchers => 'Vouchers and coupons';

  @override
  String get navTrialBalance => 'Trial balance';

  @override
  String get navProfitLoss => 'Profit & loss';

  @override
  String get navBalanceSheet => 'Balance sheet';

  @override
  String get navFinancialYears => 'Financial years';

  @override
  String get navItems => 'Items';

  @override
  String get navStock => 'Stock summary';

  @override
  String get navStockJournals => 'Stock journals';

  @override
  String get navReorder => 'Reorder';

  @override
  String get navPurchaseOrders => 'Purchase orders';

  @override
  String get navGoodsReceipts => 'Inward challans';

  @override
  String get navPurchaseBills => 'Purchase bills';

  @override
  String get navPurchaseReturns => 'Purchase returns';

  @override
  String get navSalesOrders => 'Sales orders';

  @override
  String get navDeliveryNotes => 'Delivery challans';

  @override
  String get navSalesInvoices => 'Sales invoices';

  @override
  String get navCreditNotes => 'Credit notes';

  @override
  String get navReceivables => 'Receivables';

  @override
  String get navPayables => 'Payables';

  @override
  String get navGstReturns => 'GST returns';

  @override
  String get navGstSettings => 'GST & invoicing';

  @override
  String get navImport => 'Import data';

  @override
  String get navQuotations => 'Quotations';

  @override
  String get navEmployees => 'Employees';

  @override
  String get navAttendance => 'Attendance';

  @override
  String get navLeave => 'Leave';

  @override
  String get navPayroll => 'Payroll';

  @override
  String get navPayrollSettings => 'Payroll';

  @override
  String get navStatutory => 'Statutory & TDS';

  @override
  String get navManufacturing => 'Manufacturing';

  @override
  String get navBoms => 'Bills of materials';

  @override
  String get navProduction => 'Production orders';

  @override
  String get navMrp => 'Material planning';

  @override
  String get navJobWork => 'Job work';

  @override
  String get navPos => 'Point of sale';

  @override
  String get navPosBilling => 'Billing';

  @override
  String get navPosBills => 'Bills';

  @override
  String get navPosSettings => 'Counter settings';

  @override
  String get navBanking => 'Banking';

  @override
  String get navBankAccounts => 'Bank reconciliation';

  @override
  String get navBankRules => 'Bank rules';

  @override
  String get navSettlements => 'Gateway settlements';

  @override
  String get navAssets => 'Fixed assets';

  @override
  String get navAssetRegister => 'Asset register';

  @override
  String get navDepreciation => 'Depreciation';

  @override
  String get navItDepreciation => 'Income-tax depreciation';

  @override
  String get navExpenses => 'Expenses';

  @override
  String get navExpenseClaims => 'Expense claims';

  @override
  String get navExpenseCategories => 'Expense categories';

  @override
  String get navProjects => 'Projects';

  @override
  String get navProjectList => 'Projects';

  @override
  String get navTimesheets => 'Timesheets';

  @override
  String get navAssistant => 'Assistant';

  @override
  String get navCrm => 'CRM';

  @override
  String get navLeads => 'Leads';

  @override
  String get navFollowUps => 'Follow-ups';

  @override
  String get navMessageTemplates => 'Message templates';

  @override
  String get navReportBuilder => 'Report builder';

  @override
  String get navSavedReports => 'Saved reports';

  @override
  String get navChecks => 'Checks';

  @override
  String get navStyles => 'Styles';

  @override
  String get navProformas => 'Proforma invoices';

  @override
  String get navApprovals => 'Goods on approval';

  @override
  String get navPriceLists => 'Price lists';

  @override
  String get navInterest => 'Interest on overdue';

  @override
  String get navAgents => 'Agent commission';

  @override
  String get navTargets => 'Salesman targets';

  @override
  String get navSchemes => 'Schemes and offers';

  @override
  String get navPosReturns => 'Returns and exchanges';

  @override
  String get navAlterations => 'Alterations';

  @override
  String get navTailoring => 'Tailoring';

  @override
  String get navConsignment => 'Consignment';

  @override
  String get navCatalogue => 'Image catalogue';

  @override
  String get navInsights => 'Business insights';

  @override
  String get navSalesRegister => 'Sales register';

  @override
  String get navColourSize => 'Colour-size report';

  @override
  String get navStockAgeing => 'Stock ageing';

  @override
  String get navLabels => 'Barcode labels';

  @override
  String get navMessageLog => 'WhatsApp log';

  @override
  String get navMyMenu => 'My Menu';

  @override
  String get navAllActions => 'All actions';

  @override
  String get navStockCounts => 'Stock counts';

  @override
  String get navWorkspace => 'Workspace';

  @override
  String get navSalesPos => 'Sales and counter';

  @override
  String get navPromotions => 'Offers and pricing';

  @override
  String get navFinance => 'Accounts and banking';

  @override
  String get navOperations => 'Expenses, projects and assets';

  @override
  String get navMasters => 'Masters';

  @override
  String get navReportsHub => 'All reports';

  @override
  String get navMastersHub => 'All masters';

  @override
  String get navSizesColours => 'Sizes and colours';

  @override
  String get navBandWorkspace => 'Workspace';

  @override
  String get navBandCommerce => 'Selling';

  @override
  String get navBandSupply => 'Buying and stock';

  @override
  String get navBandProduction => 'Making and running';

  @override
  String get navBandMoney => 'Money and people';

  @override
  String get navBandInsight => 'Reports';

  @override
  String get navBandAdmin => 'Set-up';

  @override
  String get navIntegrity => 'Integrity check';

  @override
  String get navCfoView => 'Owner\'s view';

  @override
  String get navStockMovement => 'Fast and slow movers';

  @override
  String get navDatedAvailability => 'Dated availability';

  @override
  String get navShortcuts => 'Keyboard shortcuts';

  @override
  String get workQueueTitle => 'Waiting for you';

  @override
  String get workQueueSubtitle =>
      'The work that is open for your role. Each line opens the screen where it is done.';

  @override
  String get workQueueEmpty => 'Nothing is waiting.';

  @override
  String get workQueueUrgencyError => 'Urgent';

  @override
  String get workQueueUrgencyWarn => 'Soon';

  @override
  String get workQueueUrgencyInfo => 'To do';

  @override
  String workQueueItemsOrdersToPick(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count orders are ready to pick',
      one: '$count order is ready to pick',
    );
    return '$_temp0';
  }

  @override
  String workQueueItemsOrdersShort(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count orders are short of stock',
      one: '$count order is short of stock',
    );
    return '$_temp0';
  }

  @override
  String workQueueItemsCreditHeldOrders(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count orders are on credit hold',
      one: '$count order is on credit hold',
    );
    return '$_temp0';
  }

  @override
  String workQueueItemsOpenPickLists(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count pick lists are being picked',
      one: '$count pick list is being picked',
    );
    return '$_temp0';
  }

  @override
  String workQueueItemsPickedNotPacked(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count picked lists have not been packed',
      one: '$count picked list has not been packed',
    );
    return '$_temp0';
  }

  @override
  String workQueueItemsChallansNoProof(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count challans have no proof of delivery',
      one: '$count challan has no proof of delivery',
    );
    return '$_temp0';
  }

  @override
  String workQueueItemsClaimsDue(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count delivery claims are open',
      one: '$count delivery claim is open',
    );
    return '$_temp0';
  }

  @override
  String workQueueItemsLatePurchaseOrders(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count purchase orders are late',
      one: '$count purchase order is late',
    );
    return '$_temp0';
  }

  @override
  String workQueueItemsSupplierClaimsOpen(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count supplier claims are open',
      one: '$count supplier claim is open',
    );
    return '$_temp0';
  }

  @override
  String workQueueItemsBillsOnHold(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count supplier bills are held for payment',
      one: '$count supplier bill is held for payment',
    );
    return '$_temp0';
  }

  @override
  String workQueueItemsReceivablesOverdue(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count customers owe past the due date',
      one: '$count customer owes past the due date',
    );
    return '$_temp0';
  }

  @override
  String workQueueItemsCheckFailures(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count record checks are failing',
      one: '$count record check is failing',
    );
    return '$_temp0';
  }

  @override
  String workQueueItemsUnmatchedBank(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count bank lines are not matched',
      one: '$count bank line is not matched',
    );
    return '$_temp0';
  }

  @override
  String get workQueueItemsGstNotFiled =>
      'GSTR-3B for last month is not recorded as filed';

  @override
  String workQueueItemsMyDeliveryClaims(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other:
          '$count delivery claims of yours are due within three days or late',
      one: '$count delivery claim of yours is due within three days or late',
    );
    return '$_temp0';
  }

  @override
  String workQueueItemsMySupplierClaims(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other:
          '$count supplier claims of yours are due within three days or late',
      one: '$count supplier claim of yours is due within three days or late',
    );
    return '$_temp0';
  }

  @override
  String workQueueItemsSupplierStatementDiffs(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count differences with supplier statements are open',
      one: '$count difference with a supplier statement is open',
    );
    return '$_temp0';
  }

  @override
  String dashboardGreeting(String name) {
    return 'Namaste, $name';
  }

  @override
  String dashboardSubtitle(String business) {
    return 'Here\'s where $business stands today.';
  }

  @override
  String get dashboardSetupTitle => 'Finish setting up';

  @override
  String get dashboardSetupCompany => 'Add your company details and PAN';

  @override
  String get dashboardSetupBranch => 'Add a GSTIN for each branch';

  @override
  String get dashboardSetupSeries => 'Check your invoice number series';

  @override
  String get dashboardRoadmapTitle => 'What\'s coming';

  @override
  String get dashboardCalcTitle => 'Quick GST calculator';

  @override
  String get dashboardCalcSubtitle =>
      'Works out CGST/SGST or IGST from the place of supply.';

  @override
  String get dashboardKSalesToday => 'Sales today';

  @override
  String dashboardKVsYesterday(String amount) {
    return 'Yesterday $amount';
  }

  @override
  String get dashboardKSalesMonth => 'Sales this month';

  @override
  String dashboardKVsLastMonth(String amount) {
    return 'Same days last month $amount';
  }

  @override
  String get dashboardKReceivables => 'Receivables';

  @override
  String dashboardKOverdue(String amount) {
    return '$amount overdue';
  }

  @override
  String get dashboardKPayables => 'Payables';

  @override
  String dashboardKDueSoon(String amount) {
    return '$amount due in 7 days';
  }

  @override
  String get dashboardKProfit => 'Profit this month';

  @override
  String dashboardKGrossProfit(String amount) {
    return 'Gross profit $amount';
  }

  @override
  String get dashboardKStockValue => 'Stock value';

  @override
  String dashboardKLowStock(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count items',
      one: '$count item',
    );
    return '$_temp0 below reorder level';
  }

  @override
  String get dashboardKPipeline => 'Sales pipeline';

  @override
  String dashboardKWeighted(String count, String amount) {
    return '$count open leads · weighted $amount';
  }

  @override
  String get dashboardKApprovals => 'Waiting for you';

  @override
  String get dashboardKClaims => 'expense claims';

  @override
  String get dashboardKTimesheets => 'timesheets';

  @override
  String get dashboardKLeave => 'leave requests';

  @override
  String get dashboardKNothingWaiting => 'Nothing waiting.';

  @override
  String get dashboardKSalesTrend => 'Sales, last 30 days';

  @override
  String get dashboardKCashBank => 'Cash and bank';

  @override
  String get dashboardKTopCustomers => 'Top customers this month';

  @override
  String get dashboardKTopItems => 'Best sellers this month';

  @override
  String get dashboardKTopDebtors => 'Largest amounts to collect';

  @override
  String get dashboardKAlerts => 'Needs attention';

  @override
  String get dashboardKNoAlerts => 'All clear.';

  @override
  String get dashboardKAsk => 'Ask the assistant';

  @override
  String dashboardKYesterday(String amount) {
    return 'Yesterday $amount';
  }

  @override
  String get dashboardPosition => 'Money position';

  @override
  String dashboardAccounts(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count accounts',
      one: '$count account',
    );
    return '$_temp0';
  }

  @override
  String get insightsTitle => 'Business insights';

  @override
  String get insightsSubtitle =>
      'Sales, profit, stock and money for any period, against the same period last year.';

  @override
  String get insightsNoLastYear => 'new this year';

  @override
  String get insightsPts => 'pts';

  @override
  String get insightsVsLastYear => 'vs last year';

  @override
  String get insightsNoSales => 'No sales in this period.';

  @override
  String get insightsHideTable => 'Hide table';

  @override
  String get insightsShowTable => 'Show as a table';

  @override
  String get insightsPresetsThisMonth => 'This month';

  @override
  String get insightsPresetsLastMonth => 'Last month';

  @override
  String get insightsPresetsThisFy => 'This financial year';

  @override
  String get insightsPresetsLastFy => 'Last financial year';

  @override
  String get insightsPresetsLast12 => 'Last 12 months';

  @override
  String get insightsFrom => 'From';

  @override
  String get insightsTo => 'To';

  @override
  String get insightsApply => 'Show';

  @override
  String insightsCompared(String from, String to) {
    return 'Changes are against $from to $to.';
  }

  @override
  String get insightsKpiSales => 'Sales';

  @override
  String get insightsKpiPieces => 'Pieces sold';

  @override
  String get insightsKpiAvgBill => 'Average bill';

  @override
  String get insightsKpiProfit => 'Margin';

  @override
  String get insightsKpiPurchases => 'Purchases';

  @override
  String get insightsKpiStock => 'Stock now';

  @override
  String get insightsKpiReceivable => 'To collect';

  @override
  String get insightsKpiPayable => 'To pay';

  @override
  String get insightsBeforeTax => 'before GST, after returns';

  @override
  String insightsBillsCount(String n) {
    return '$n bills';
  }

  @override
  String insightsAvgRate(String v) {
    return '$v a piece';
  }

  @override
  String insightsPiecesCount(String n) {
    return '$n pieces';
  }

  @override
  String get insightsOwedToUs => 'owed by customers';

  @override
  String get insightsWeOwe => 'owed to suppliers';

  @override
  String get insightsTrend => 'Sales trend';

  @override
  String get insightsByMonth => 'By month, before GST';

  @override
  String get insightsByDay => 'By day, before GST';

  @override
  String get insightsWeekday => 'Busy days';

  @override
  String get insightsWeekdaySub => 'Sales by day of the week';

  @override
  String get insightsDaysD1 => 'Mon';

  @override
  String get insightsDaysD2 => 'Tue';

  @override
  String get insightsDaysD3 => 'Wed';

  @override
  String get insightsDaysD4 => 'Thu';

  @override
  String get insightsDaysD5 => 'Fri';

  @override
  String get insightsDaysD6 => 'Sat';

  @override
  String get insightsDaysD7 => 'Sun';

  @override
  String get insightsDesigns => 'Best designs';

  @override
  String get insightsByValue => 'By sales value';

  @override
  String get insightsSalesmen => 'Top salesmen';

  @override
  String get insightsSalesmenSub => 'Counter lines and invoices they sold';

  @override
  String get insightsNoSalesmen => 'No sales name a salesman yet.';

  @override
  String get insightsCustomers => 'Top customers';

  @override
  String get insightsCustomersSub => 'Invoiced customers, after returns';

  @override
  String get insightsBrands => 'Brands';

  @override
  String get insightsTenders => 'How customers paid';

  @override
  String get insightsTendersSub =>
      'With GST: counter payments and invoices on account';

  @override
  String get insightsModesCash => 'Cash';

  @override
  String get insightsModesUpi => 'UPI';

  @override
  String get insightsModesCard => 'Card';

  @override
  String get insightsModesCredit => 'Counter on account';

  @override
  String get insightsModesInvoice => 'Invoices';

  @override
  String get insightsAgeing => 'Sales ageing';

  @override
  String get insightsAgeingSub =>
      'How long goods were with us before they sold';

  @override
  String get insightsAge => 'Age';

  @override
  String get insightsPieces => 'Pieces';

  @override
  String get insightsValue => 'Value';

  @override
  String get insightsAgesD030 => '0 to 30 days';

  @override
  String get insightsAgesD3160 => '31 to 60 days';

  @override
  String get insightsAgesD6190 => '61 to 90 days';

  @override
  String get insightsAgesD91180 => '91 to 180 days';

  @override
  String get insightsAgesD181365 => '6 to 12 months';

  @override
  String get insightsAgesY12 => '1 to 2 years';

  @override
  String get insightsAgesY2plus => 'Over 2 years';

  @override
  String get insightsErrorsInvalidPeriod =>
      'The start date is after the end date.';

  @override
  String insightsOnCost(String v) {
    return '$v over standard cost';
  }

  @override
  String get insightsHourly => 'Busy hours';

  @override
  String get insightsHourlySub => 'Counter sales by the hour of the day';

  @override
  String get insightsAsDots => 'Show as dots';

  @override
  String get insightsAsBars => 'Show as bars';

  @override
  String get calcFrom => 'Supplier state';

  @override
  String get calcTo => 'Place of supply';

  @override
  String get calcQty => 'Quantity';

  @override
  String get calcRate => 'Rate (₹)';

  @override
  String get calcGstRate => 'GST %';

  @override
  String get calcTaxable => 'Taxable value';

  @override
  String get calcCgst => 'CGST';

  @override
  String get calcSgst => 'SGST';

  @override
  String get calcUtgst => 'UTGST';

  @override
  String get calcIgst => 'IGST';

  @override
  String get calcRoundOff => 'Round off';

  @override
  String get calcTotal => 'Total';

  @override
  String get calcInWords => 'In words';

  @override
  String get calcCess => 'Cess';

  @override
  String get companyTitle => 'Company & branches';

  @override
  String get companySubtitle =>
      'Legal details and one branch per GSTIN or location.';

  @override
  String get companyName => 'Display name';

  @override
  String get companyLegalName => 'Legal name';

  @override
  String get companyPan => 'PAN';

  @override
  String get companyBooksBegin => 'Books begin on';

  @override
  String get companyBranches => 'Branches';

  @override
  String get companyAddBranch => 'Add branch';

  @override
  String get companyBranchName => 'Branch name';

  @override
  String get companyHeadOffice => 'Head office';

  @override
  String get companyUnregistered => 'Not registered';

  @override
  String get companyCity => 'City';

  @override
  String get companyPincode => 'PIN code';

  @override
  String get seriesTitle => 'Number series';

  @override
  String get seriesSubtitle =>
      'How invoices and vouchers are numbered. GST allows at most 16 characters: letters, digits, - and /.';

  @override
  String get seriesDocType => 'Document';

  @override
  String get seriesPattern => 'Pattern';

  @override
  String get seriesNext => 'Next number';

  @override
  String get seriesFy => 'Financial year';

  @override
  String get seriesTokens =>
      'Tokens: FY = 25-26, FYL = 2025-26, SEQ:5 = 00001, DEV = device code (offline app)';

  @override
  String get seriesTypesSalesInvoice => 'Sales invoice';

  @override
  String get seriesTypesCreditNote => 'Credit note';

  @override
  String get seriesTypesDebitNote => 'Debit note';

  @override
  String get seriesTypesPurchaseBill => 'Purchase bill';

  @override
  String get seriesTypesReceipt => 'Receipt';

  @override
  String get seriesTypesPayment => 'Payment';

  @override
  String get seriesTypesJournal => 'Journal voucher';

  @override
  String get seriesErrorsSeriesTooLong =>
      'Numbers from this pattern would exceed 16 characters.';

  @override
  String get seriesErrorsSeriesBadChars =>
      'Only letters, digits, - and / are allowed.';

  @override
  String get seriesErrorsSeriesEmpty => 'The pattern must include a SEQ token.';

  @override
  String get seriesErrorsSeriesCannotGoBack =>
      'The next number can\'t be lower than numbers already issued.';

  @override
  String get auditTitle => 'Audit trail';

  @override
  String get auditSubtitle =>
      'Every change, who made it and when. Entries can\'t be edited or deleted.';

  @override
  String get auditWhen => 'When';

  @override
  String get auditWho => 'Who';

  @override
  String get auditWhat => 'What';

  @override
  String get auditDetails => 'Details';

  @override
  String get auditLoadMore => 'Load older entries';

  @override
  String get auditActionsCreate => 'created';

  @override
  String get auditActionsUpdate => 'updated';

  @override
  String get auditActionsLogin => 'signed in';

  @override
  String get auditActionsDelete => 'deleted';

  @override
  String get auditActionsCancel => 'cancelled';

  @override
  String get auditVerify => 'Check the audit trail';

  @override
  String get auditVerifying => 'Checking...';

  @override
  String auditVerifyOk(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: 'All $n entries are intact. Nothing has been changed or removed.',
      one: 'All $n entry is intact. Nothing has been changed or removed.',
    );
    return '$_temp0';
  }

  @override
  String auditVerifyBroken(String seq, String reason) {
    return 'Entry number $seq does not match the entries before it ($reason). The audit trail has been altered or damaged. Keep a copy and contact support.';
  }

  @override
  String get auditReasonGap => 'an entry is missing';

  @override
  String get auditReasonLink => 'the order was broken';

  @override
  String get auditReasonContent => 'the entry was edited';

  @override
  String get auditReasonAnchor =>
      'the saved copy no longer matches: an entry at or after it was removed or changed';

  @override
  String get auditVerifyFailed => 'The check could not run. Try again.';

  @override
  String get auditSavedAnchor => 'Saved copy to check (optional)';

  @override
  String get auditShowAnchor => 'Show latest hash to keep';

  @override
  String get auditAnchorHelp =>
      'Copy this line and keep it outside the system (a note, an email to yourself). Later, paste it in the box above and check: it proves nothing at or before this point was deleted.';

  @override
  String get auditAnchorNone => 'The audit trail has no entries yet.';

  @override
  String get backupTitle => 'Backup and export';

  @override
  String get backupSubtitle =>
      'Your data is yours. Download all of it, any time, in files you can open without Varchasv.';

  @override
  String get backupDownload => 'Download everything (ZIP)';

  @override
  String get backupWhat => 'What you get';

  @override
  String get backupItem1 =>
      'Every table as a CSV file for Excel and as a JSON file with exact values.';

  @override
  String get backupItem2 => 'Every document you uploaded, as it was.';

  @override
  String get backupItem3 =>
      'A README that explains each table, and a list of checksums so you can show later that nothing changed.';

  @override
  String get backupLeftOut =>
      'Passwords, login and share tokens, tax-portal sessions, the backup passphrase and employee bank account numbers are left out. Your encrypted backup keeps the bank account numbers, so a restore puts them back.';

  @override
  String get backupKeep =>
      'Keep the file somewhere safe. It holds your customers, suppliers, prices and books.';

  @override
  String get backupSlow => 'A large business can take a minute to prepare.';

  @override
  String get backupAuditLink => 'Check that your audit trail is untouched';

  @override
  String get backupEncTitle => 'Locked backup for off-site storage';

  @override
  String get backupEncHelp =>
      'The same data, locked with a passphrase, so the file is safe to keep in email, a drive or a pen drive. Without the passphrase nobody can open it, including us.';

  @override
  String get backupPassphrase => 'Passphrase (at least 12 characters)';

  @override
  String get backupEncDownload => 'Download locked backup';

  @override
  String get backupEncWarning =>
      'Write the passphrase down somewhere safe. If it is lost, the backup cannot be opened.';

  @override
  String get backupEncFailed =>
      'The backup could not be made. Check the passphrase and try again.';

  @override
  String get backupDrillTitle => 'Check a saved backup (restore drill)';

  @override
  String get backupDrillHelp =>
      'Choose a locked backup and enter its passphrase. We open it and check every file against its checksum. Nothing in your business changes.';

  @override
  String get backupDrillChoose => 'Choose backup file';

  @override
  String get backupChecking => 'Checking...';

  @override
  String backupDrillOk(
    String business,
    String date,
    String tables,
    String rows,
  ) {
    return 'This backup is whole: $business, made on $date, $tables tables and $rows rows, every file matches its checksum.';
  }

  @override
  String get backupDrillBad => 'This backup has problems:';

  @override
  String get backupErrorsWrongPassphrase =>
      'That passphrase does not open this file, or the file is damaged.';

  @override
  String get backupErrorsNotABackup => 'That is not a Varchasv locked backup.';

  @override
  String get backupErrorsDamagedBackup =>
      'That file is damaged and cannot be read.';

  @override
  String get backupErrorsBackupDamaged =>
      'This backup is damaged or incomplete, so it was not restored.';

  @override
  String get backupErrorsStepUpRequired => 'Confirm your password to continue.';

  @override
  String get backupScheduleTitle => 'Scheduled backups';

  @override
  String get backupScheduleHelp =>
      'A locked copy of everything is emailed to the people below on the schedule you choose. Keep the passphrase safe: without it a copy cannot be opened, and it cannot be recovered from here.';

  @override
  String get backupScheduleEnabled => 'Send backups on a schedule';

  @override
  String get backupScheduleFrequency => 'How often';

  @override
  String get backupScheduleDaily => 'Every day';

  @override
  String get backupScheduleWeekly => 'Every week';

  @override
  String get backupScheduleHour => 'At (India time)';

  @override
  String get backupScheduleWeekday => 'On';

  @override
  String get backupScheduleRecipients => 'Send to (separate with commas)';

  @override
  String get backupSchedulePassphrase => 'Backup passphrase';

  @override
  String get backupSchedulePassphraseSet =>
      'A passphrase is saved. Type a new one only to change it.';

  @override
  String get backupSchedulePassphraseHint => 'At least 12 characters.';

  @override
  String get backupScheduleSave => 'Save schedule';

  @override
  String get backupScheduleSaved => 'Schedule saved.';

  @override
  String get backupScheduleRunNow => 'Back up now';

  @override
  String get backupScheduleRunning => 'Backing up';

  @override
  String get backupScheduleRanOk => 'Backup sent.';

  @override
  String backupScheduleNext(String when) {
    return 'Next backup: $when';
  }

  @override
  String backupScheduleLastOk(String when) {
    return 'Last good copy: $when';
  }

  @override
  String get backupScheduleNever => 'none yet';

  @override
  String get backupScheduleOverdue =>
      'No good backup for more than two cycles. Check the failures below or download a copy by hand.';

  @override
  String get backupScheduleHistory => 'Recent backups';

  @override
  String get backupScheduleOk => 'Sent';

  @override
  String get backupScheduleFailed => 'Failed';

  @override
  String get backupScheduleManual => 'By hand';

  @override
  String get backupScheduleScheduled => 'Scheduled';

  @override
  String backupScheduleSizeKb(String n) {
    return '$n KB';
  }

  @override
  String backupScheduleSentTo(String who) {
    return 'to $who';
  }

  @override
  String get backupScheduleNone => 'No backups yet.';

  @override
  String get backupScheduleErrorsRecipientsRequired =>
      'Add at least one email address to send backups to.';

  @override
  String get backupScheduleErrorsPassphraseRequired =>
      'Set a backup passphrase before switching this on.';

  @override
  String get backupScheduleErrorsPassphraseShort =>
      'The passphrase must be at least 12 characters.';

  @override
  String get backupScheduleErrorsInvalidRecipients =>
      'Check the email addresses. Up to 5, separated by commas.';

  @override
  String get backupScheduleErrorsBackupNotSetUp =>
      'Save the schedule, with a passphrase and an address, first.';

  @override
  String get backupScheduleErrorsTooLargeToEmail =>
      'The copy is too large to email. Download it by hand from this page.';

  @override
  String get backupScheduleErrorsSmtpDown =>
      'The email could not be sent. Check the mail settings.';

  @override
  String get backupRestoreTitle => 'Restore into a test business';

  @override
  String get backupRestoreHelp =>
      'Rebuilds a saved backup as a new, separate business so you can look at your data as it was. It uses the passphrase above, asks for your password again, and never touches your real books. Messages, scheduled reports and backups are not carried into the copy.';

  @override
  String get backupRestoreChoose => 'Choose a backup and restore';

  @override
  String get backupRestoring => 'Restoring';

  @override
  String backupRestoreOk(String name, String tables, String rows) {
    return 'Restored as $name: $tables tables, $rows rows, and the ledger totals match. Switch to it from the business list to look around.';
  }

  @override
  String get backupRestoreBad => 'The copy did not match the backup:';

  @override
  String get roadmapAccounts => 'Accounting & GST filing';

  @override
  String get roadmapInventory => 'Inventory & purchasing';

  @override
  String get roadmapSales => 'Sales, e-invoice & e-way bill';

  @override
  String get roadmapOffline =>
      'Offline app for Windows, Mac, Linux, Android & iOS';

  @override
  String get roadmapPayroll => 'HR & payroll';

  @override
  String get switcherTitle => 'Your businesses';

  @override
  String get switcherAddBusiness => 'Add a business';

  @override
  String get switcherCreate => 'Create business';

  @override
  String get teamTitle => 'Team & roles';

  @override
  String get teamSubtitle =>
      'Who can use this business and what each person can do.';

  @override
  String get teamMembers => 'Members';

  @override
  String get teamInvite => 'Invite';

  @override
  String get teamInviteTitle => 'Invite someone';

  @override
  String get teamEmail => 'Email';

  @override
  String get teamRole => 'Role';

  @override
  String get teamStatus => 'Status';

  @override
  String get teamActive => 'Active';

  @override
  String get teamSuspended => 'Suspended';

  @override
  String get teamYou => 'you';

  @override
  String get teamPendingInvites => 'Pending invitations';

  @override
  String get teamExpires => 'Expires';

  @override
  String get teamRevoke => 'Revoke';

  @override
  String get teamSuspend => 'Suspend';

  @override
  String get teamReactivate => 'Reactivate';

  @override
  String get teamRemove => 'Remove';

  @override
  String get teamInviteLink => 'Invitation link';

  @override
  String get teamInviteLinkHint =>
      'We\'ve emailed it. You can also share it on WhatsApp: it works once and expires in 7 days.';

  @override
  String get teamRoles => 'Roles';

  @override
  String get teamNewRole => 'New role';

  @override
  String get teamRoleName => 'Role name';

  @override
  String get teamPermissions => 'Permissions';

  @override
  String get teamSystemRole => 'Built-in';

  @override
  String teamMembersCount(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count members',
      one: '$count member',
    );
    return '$_temp0';
  }

  @override
  String get teamModulesCompany => 'Company';

  @override
  String get teamModulesUsers => 'Team';

  @override
  String get teamModulesAccounts => 'Accounts';

  @override
  String get teamModulesSales => 'Sales';

  @override
  String get teamModulesPurchase => 'Purchase';

  @override
  String get teamModulesInventory => 'Inventory';

  @override
  String get teamModulesGst => 'GST';

  @override
  String get teamModulesHr => 'HR';

  @override
  String get teamModulesPayroll => 'Payroll';

  @override
  String get teamModulesReports => 'Reports';

  @override
  String get teamModulesSettings => 'Settings';

  @override
  String get teamModulesBanking => 'Banking';

  @override
  String get teamModulesAssets => 'Fixed assets';

  @override
  String get teamModulesExpenses => 'Expenses';

  @override
  String get teamModulesProjects => 'Projects';

  @override
  String get teamModulesCrm => 'CRM';

  @override
  String get teamPermView => 'View';

  @override
  String get teamPermCreate => 'Create';

  @override
  String get teamPermEdit => 'Edit';

  @override
  String get teamPermSubmit => 'Submit';

  @override
  String get teamPermCancel => 'Cancel';

  @override
  String get teamPermDelete => 'Delete';

  @override
  String get teamPermExport => 'Export';

  @override
  String get teamPermApprove => 'Approve';

  @override
  String get teamPermPrint => 'Print';

  @override
  String get teamPermReprint => 'Reprint';

  @override
  String get teamErrorsCannotChangeSelf => 'You can\'t change your own access.';

  @override
  String get teamErrorsLastOwner =>
      'A business needs at least one active owner.';

  @override
  String get teamErrorsOwnerOnly => 'Only an owner can do this.';

  @override
  String get teamErrorsAlreadyMember => 'This person is already a member.';

  @override
  String get teamErrorsPermissionEscalation =>
      'You can\'t give permissions you don\'t have yourself.';

  @override
  String get teamErrorsSystemRole => 'Built-in roles can\'t be changed.';

  @override
  String get teamErrorsRoleInUse =>
      'Move members off this role before deleting it.';

  @override
  String get teamErrorsUnknownRole => 'That role no longer exists.';

  @override
  String get teamErrorsOutsideStoreScope =>
      'This person is limited to other stores.';

  @override
  String get teamErrorsOwnerHasAllStores => 'An owner always has every store.';

  @override
  String get teamErrorsUnknownWarehouse =>
      'One of those stores does not exist.';

  @override
  String get teamErrorsInvitationReplayReviewRequired =>
      'This older request cannot recover its invite link. Review the existing invitation before creating another.';

  @override
  String get teamErrorsProviderOutcomeUncertain =>
      'Email delivery may already have been accepted. Another send is blocked until an administrator reviews its status.';

  @override
  String get teamSpecialTitle => 'Special rights';

  @override
  String get teamSpecialHelp =>
      'Single powers beyond the grid above. Someone can enter bills without being allowed to back-date them or sell below cost.';

  @override
  String get teamSpecialChangeDate => 'Back-date documents';

  @override
  String get teamSpecialFutureDate => 'Future-date documents';

  @override
  String get teamSpecialSellBelowCost => 'Sell below cost';

  @override
  String get teamSpecialSeeAgentCommission => 'See agent commission';

  @override
  String get teamSpecialImportData => 'Import data';

  @override
  String get teamSpecialApproveBankChange => 'Approve bank detail changes';

  @override
  String get teamSpecialChangeSaleRate => 'Change a sale rate at the counter';

  @override
  String get teamSpecialPostBankDirect =>
      'Post from a bank line without a second approval';

  @override
  String get teamAllStores => 'All stores';

  @override
  String get teamLimitStores => 'Limit to stores';

  @override
  String get teamStoresHelp =>
      'Tick the stores this person may work in. Leave all unticked for every store.';

  @override
  String get teamSaveStores => 'Save stores';

  @override
  String inviteTitle(String business) {
    return 'Join $business';
  }

  @override
  String inviteSubtitle(String email, String role) {
    return '$email has been invited as $role.';
  }

  @override
  String get inviteCreateAccount => 'Create your account to accept.';

  @override
  String get inviteSignInToAccept => 'Enter your Varchasv password to accept.';

  @override
  String get inviteAccept => 'Accept invitation';

  @override
  String get inviteInvalid =>
      'This invitation link is invalid, already used or expired. Ask for a new one.';

  @override
  String get accountsTitle => 'Chart of accounts';

  @override
  String get accountsSubtitle =>
      'Ledgers grouped the way your accountant expects. Customers go under Sundry Debtors, suppliers under Sundry Creditors.';

  @override
  String get accountsNewAccount => 'New account';

  @override
  String get accountsName => 'Account name';

  @override
  String get accountsNameHi => 'Name in Hindi';

  @override
  String get accountsGroup => 'Group';

  @override
  String get accountsBalance => 'Balance';

  @override
  String get accountsOpeningBalance => 'Opening balance';

  @override
  String get accountsOpeningHint =>
      'Positive for debit (cash, bank, debtors); negative for credit (capital, loans, creditors).';

  @override
  String get accountsCode => 'Code';

  @override
  String get accountsParty => 'Party details';

  @override
  String get accountsPhone => 'Phone';

  @override
  String get accountsIfsc => 'IFSC';

  @override
  String get accountsAccountNumber => 'Account number';

  @override
  String get accountsAllGroups => 'All groups';

  @override
  String get accountsEmpty => 'No accounts match.';

  @override
  String get accountsErrorsAccountNameTaken =>
      'An account with this name already exists.';

  @override
  String get accountsErrorsUnknownGroup => 'Choose a group.';

  @override
  String get accountsErrorsInvalidIfsc => 'An IFSC looks like HDFC0001234.';

  @override
  String get accountsErrorsInvalidPan => 'A PAN looks like ABCDE1234F.';

  @override
  String get accountsErrorsSystemAccountGroup =>
      'Built-in accounts stay in their group.';

  @override
  String get accountsErrorsNotAnAgent =>
      'Choose a ledger marked as a broker or agent.';

  @override
  String get accountsErrorsUnknownSalesman =>
      'Choose a salesman from your employees.';

  @override
  String get accountsErrorsInvalidUdyam =>
      'Enter the Udyam number like UDYAM-MH-00-0000000.';

  @override
  String get accountsCreditLimit => 'Credit limit (₹)';

  @override
  String get accountsCreditDays => 'Credit days';

  @override
  String get accountsCreditControl => 'Over the limit or overdue';

  @override
  String get accountsCreditControlHint =>
      'Block stops new sales until an owner or admin overrides.';

  @override
  String get accountsCreditWarn => 'Warn and allow';

  @override
  String get accountsCreditBlock => 'Block';

  @override
  String get accountsBlockOverdueDays => 'Overdue days allowed';

  @override
  String get accountsInterestRate => 'Interest on overdue (% a year)';

  @override
  String get accountsUdyam => 'Udyam registration number';

  @override
  String get accountsMsmeClass => 'MSME class';

  @override
  String get accountsNotMsme => 'Not an MSME';

  @override
  String get accountsMsmeMicro => 'Micro';

  @override
  String get accountsMsmeSmall => 'Small';

  @override
  String get accountsMsmeMedium => 'Medium';

  @override
  String get accountsCustomersTitle => 'Customers';

  @override
  String get accountsCustomersSubtitle =>
      'The shops and people you sell to. Each one is an account under Sundry debtors, so bills and receipts already use them.';

  @override
  String get accountsSuppliersTitle => 'Suppliers';

  @override
  String get accountsSuppliersSubtitle =>
      'The mills, wholesalers and vendors you buy from. Each one is an account under Sundry creditors, so bills and payments already use them.';

  @override
  String get accountsNewCustomer => 'New customer';

  @override
  String get accountsNewSupplier => 'New supplier';

  @override
  String get vouchersTitle => 'Vouchers';

  @override
  String get vouchersSubtitle =>
      'Every entry in your books. Posted vouchers are never edited: cancel and re-enter instead.';

  @override
  String get vouchersNew => 'New voucher';

  @override
  String get vouchersTypesJournal => 'Journal';

  @override
  String get vouchersTypesPayment => 'Payment';

  @override
  String get vouchersTypesReceipt => 'Receipt';

  @override
  String get vouchersTypesContra => 'Contra';

  @override
  String get vouchersTypesPurchase => 'Purchase';

  @override
  String get vouchersTypesDebitNote => 'Debit note';

  @override
  String get vouchersTypesSales => 'Sales';

  @override
  String get vouchersTypesCreditNote => 'Credit note';

  @override
  String get vouchersTypesGatewaySettlement => 'Gateway settlement';

  @override
  String get vouchersTypesAssetPurchase => 'Asset purchase';

  @override
  String get vouchersTypesDepreciation => 'Depreciation';

  @override
  String get vouchersTypesAssetDisposal => 'Asset sale';

  @override
  String get vouchersTypesExpenseClaim => 'Expense claim';

  @override
  String get vouchersTypesBrokerage => 'Brokerage bill';

  @override
  String get vouchersTypeHintsJournal =>
      'Adjustments, credit sales and purchases, provisions.';

  @override
  String get vouchersTypeHintsPayment => 'Money going out of cash or bank.';

  @override
  String get vouchersTypeHintsReceipt => 'Money coming into cash or bank.';

  @override
  String get vouchersTypeHintsContra => 'Between cash and bank accounts only.';

  @override
  String get vouchersNumber => 'Number';

  @override
  String get vouchersReference => 'Reference';

  @override
  String get vouchersAccount => 'Account';

  @override
  String get vouchersAccounts => 'Accounts';

  @override
  String get vouchersAmount => 'Amount';

  @override
  String get vouchersAddLine => 'Add line';

  @override
  String get vouchersDifference => 'Difference';

  @override
  String get vouchersPost => 'Post voucher';

  @override
  String get vouchersCancel => 'Cancel voucher';

  @override
  String get vouchersCancelReason => 'Reason for cancelling';

  @override
  String get vouchersCancelled => 'Cancelled';

  @override
  String get vouchersPosted => 'Posted';

  @override
  String get vouchersStatus => 'Status';

  @override
  String get vouchersEmpty => 'No vouchers in this period.';

  @override
  String get vouchersChooseAccount => 'Choose account…';

  @override
  String get vouchersErrorsUnbalanced => 'Debits and credits must be equal.';

  @override
  String get vouchersErrorsTooFewLines => 'A voucher needs at least two lines.';

  @override
  String get vouchersErrorsZeroLine => 'Every line needs an amount.';

  @override
  String get vouchersErrorsBothSides =>
      'A line can be a debit or a credit, not both.';

  @override
  String get vouchersErrorsNegativeAmount => 'Amounts can\'t be negative.';

  @override
  String get vouchersErrorsPaymentNeedsCashBankCredit =>
      'A payment must credit a cash or bank account.';

  @override
  String get vouchersErrorsReceiptNeedsCashBankDebit =>
      'A receipt must debit a cash or bank account.';

  @override
  String get vouchersErrorsContraOnlyCashBank =>
      'A contra voucher can only use cash and bank accounts.';

  @override
  String get vouchersErrorsPeriodLocked => 'This date is in a locked period.';

  @override
  String get vouchersErrorsPeriodClosed => 'This financial year is closed.';

  @override
  String get vouchersErrorsBeforeBooksBegin =>
      'This date is before your books begin.';

  @override
  String get vouchersErrorsAlreadyCancelled =>
      'This voucher is already cancelled.';

  @override
  String get vouchersErrorsUnknownAccount =>
      'One of the accounts no longer exists.';

  @override
  String get vouchersErrorsAccountArchived =>
      'One of the accounts is archived.';

  @override
  String get vouchersErrorsDeviceNumberMismatch =>
      'The offline number does not match the registered device series and sequence.';

  @override
  String get vouchersErrorsIdempotencyConflict =>
      'This saved request was already used with different details. Check the original entry.';

  @override
  String get vouchersErrorsReplayPayloadMismatch =>
      'This saved request belongs to a different voucher or payload. Keep the original record and review the new entry separately.';

  @override
  String get vouchersErrorsDeviceSeriesReviewRequired =>
      'This device has duplicate numbering series for the year. An administrator must review them before more vouchers can be synced.';

  @override
  String vouchersNegativeWarning(String account, String amount) {
    return '$account will go below zero: $amount. You can still post it.';
  }

  @override
  String get vouchersPrintAll => 'Print all as PDF';

  @override
  String get promosTitle => 'Vouchers and coupons';

  @override
  String get promosSubtitle =>
      'Gift vouchers, coupon codes, discount cards and lucky draws for the counter.';

  @override
  String get promosStatusesActive => 'Active';

  @override
  String get promosStatusesUsed => 'Used up';

  @override
  String get promosStatusesExpired => 'Expired';

  @override
  String get promosGiftTitle => 'Gift vouchers';

  @override
  String promosGiftHint(String amount) {
    return '$amount is still owed on active vouchers. GST is charged on the goods when a voucher is spent, not when it is sold.';
  }

  @override
  String get promosGiftCode => 'Code';

  @override
  String get promosGiftFor => 'For';

  @override
  String get promosGiftValue => 'Value (₹)';

  @override
  String get promosGiftBalance => 'Balance';

  @override
  String get promosGiftExpires => 'Expires on';

  @override
  String get promosGiftEmpty => 'No gift vouchers sold yet.';

  @override
  String get promosGiftCount => 'How many';

  @override
  String get promosGiftPaidBy => 'Paid by';

  @override
  String get promosGiftSell => 'Sell vouchers';

  @override
  String get promosGiftIssued => 'Sold. Codes:';

  @override
  String get promosGiftExpire => 'Write back expired vouchers';

  @override
  String get promosGiftExpireHint =>
      'What is left on vouchers past their date becomes income.';

  @override
  String promosGiftExpiredDone(String n, String amount) {
    return '$n vouchers expired, $amount written back.';
  }

  @override
  String get promosCouponsTitle => 'Coupon codes';

  @override
  String get promosCouponsNew => 'New coupon';

  @override
  String get promosCouponsCode => 'Code';

  @override
  String get promosCouponsOff => 'Discount';

  @override
  String get promosCouponsValid => 'Valid';

  @override
  String get promosCouponsUsed => 'Used';

  @override
  String get promosCouponsEmpty => 'No coupons yet.';

  @override
  String promosCouponsUpTo(String amount) {
    return 'up to $amount';
  }

  @override
  String get promosCouponsMaxDiscount => 'Most it can take off (₹)';

  @override
  String get promosCouponsMinBill => 'Minimum bill (₹)';

  @override
  String get promosCouponsMaxUses => 'Uses allowed';

  @override
  String get promosCouponsMaxUsesHint => 'Blank for no limit';

  @override
  String get promosCardsTitle => 'Discount cards';

  @override
  String get promosCardsNew => 'New card';

  @override
  String get promosCardsNumber => 'Card number';

  @override
  String get promosCardsHolder => 'Holder';

  @override
  String get promosCardsValidUntil => 'Valid until';

  @override
  String get promosCardsEmpty => 'No discount cards yet.';

  @override
  String get promosDrawTitle => 'Lucky draw';

  @override
  String promosDrawSummary(String from, String to, String entries) {
    return '$from to $to · $entries entries';
  }

  @override
  String get promosDrawEmpty => 'No draws yet.';

  @override
  String get promosDrawWinners => 'Winners';

  @override
  String get promosDrawHint =>
      'Every bill with a customer mobile in the period is one entry; each mobile can win once.';

  @override
  String get promosDrawRun => 'Pick winners';

  @override
  String get promosStatus => 'Status';

  @override
  String get promosErrorsInvalidAmount => 'Enter an amount in rupees.';

  @override
  String get promosErrorsInvalidPercent => 'Enter a percent from 0 to 100.';

  @override
  String get promosErrorsCodeTaken => 'That code is already in use.';

  @override
  String get promosErrorsExpiryBeforeIssue =>
      'The expiry date must be after today.';

  @override
  String get promosErrorsEndsBeforeStart =>
      'The end date is before the start date.';

  @override
  String get promosErrorsNoEntries =>
      'No bills with a customer mobile in that period.';

  @override
  String get promosErrorsInvalidCode => 'Use letters, digits and hyphens only.';

  @override
  String get promosErrorsInvalidPhone => 'Enter a 10 digit mobile number.';

  @override
  String get posReturnsTitle => 'Returns and exchanges';

  @override
  String get posReturnsSubtitle =>
      'Take goods back against a bill. For a size or colour swap, give store credit and bill the new piece with it.';

  @override
  String get posReturnsReturn => 'Return';

  @override
  String posReturnsSaved(String number) {
    return 'Return $number saved';
  }

  @override
  String get posReturnsCreditCode => 'Store credit code:';

  @override
  String get posReturnsExchangeNow => 'Bill the exchange now';

  @override
  String posReturnsRefunded(String mode) {
    return 'Refunded by $mode.';
  }

  @override
  String posReturnsAgainst(String number) {
    return 'Return against $number';
  }

  @override
  String get posReturnsCanReturn => 'Can return';

  @override
  String get posReturnsQty => 'Qty back';

  @override
  String get posReturnsReason => 'Reason';

  @override
  String get posReturnsCondition => 'Condition';

  @override
  String get posReturnsCounter => 'Counter';

  @override
  String get posReturnsNoShift => 'Open a shift at a counter first.';

  @override
  String get posReturnsGive => 'Give back as';

  @override
  String get posReturnsVoucherHint =>
      'A voucher code to pay for the exchange now or later';

  @override
  String get posReturnsStoreCredit => 'Store credit (exchange)';

  @override
  String posReturnsAbout(String amount) {
    return 'About $amount';
  }

  @override
  String get posReturnsTake => 'Take back';

  @override
  String get posReturnsNumber => 'Return';

  @override
  String get posReturnsBill => 'Bill';

  @override
  String get posReturnsWhat => 'What came back';

  @override
  String get posReturnsNone => 'No returns on this day.';

  @override
  String get posReturnsByReason => 'By reason';

  @override
  String get posReturnsByCondition => 'By condition';

  @override
  String get posReturnsBillNumber => 'Bill number';

  @override
  String get posReturnsFind => 'Find bill';

  @override
  String get posReturnsNotFound => 'No bill with that number.';

  @override
  String get posReturnsDate => 'Date';

  @override
  String get posReturnsShow => 'Show';

  @override
  String get posReturnsReasonsSize => 'Size';

  @override
  String get posReturnsReasonsColour => 'Colour';

  @override
  String get posReturnsReasonsDefect => 'Manufacturing defect';

  @override
  String get posReturnsReasonsDamaged => 'Damaged';

  @override
  String get posReturnsReasonsNotLiked => 'Did not like it';

  @override
  String get posReturnsReasonsOther => 'Other';

  @override
  String get posReturnsGradesA => 'A: as new, back on the shelf';

  @override
  String get posReturnsGradesB => 'B: minor fault, sell as second';

  @override
  String get posReturnsGradesC => 'C: cannot be sold';

  @override
  String get posReturnsErrorsBillVoid =>
      'This bill was voided; nothing can be returned against it.';

  @override
  String get posReturnsErrorsOverReturn =>
      'That is more than is left to return on the line.';

  @override
  String get posReturnsErrorsSessionNotOpen =>
      'Open a shift at this counter first.';

  @override
  String get posReturnsErrorsDuplicateLine => 'A line is listed twice.';

  @override
  String get posReturnsErrorsOfferNoReturn =>
      'Goods bought on an offer that does not allow returns cannot be returned.';

  @override
  String get alterationsTitle => 'Alterations and repairs';

  @override
  String get alterationsSubtitle =>
      'Take garments in for fitting, give them to a karigar, and hand them back on the promised day.';

  @override
  String get alterationsNewSlip => 'New alteration slip';

  @override
  String get alterationsSetUpFirst =>
      'Add the kinds of alteration you do (below) to start taking slips.';

  @override
  String get alterationsStatusReceived => 'Taken in';

  @override
  String get alterationsStatusWithKarigar => 'With the karigar';

  @override
  String get alterationsStatusReady => 'Ready for the customer';

  @override
  String get alterationsNone => 'Nothing here.';

  @override
  String alterationsLabour(String from, String to) {
    return 'Karigar labour, $from to $to';
  }

  @override
  String get alterationsKarigar => 'Karigar';

  @override
  String get alterationsKarigars => 'Karigars';

  @override
  String get alterationsKarigarHint =>
      'Outside karigars get their own ledger; their labour is credited when the work comes back. In-house karigars are paid through salary.';

  @override
  String get alterationsNoKarigars => 'No karigars yet.';

  @override
  String get alterationsOutside => 'Outside karigar';

  @override
  String get alterationsInHouse => 'In-house';

  @override
  String get alterationsPhone => 'Mobile';

  @override
  String get alterationsSlips => 'Slips';

  @override
  String get alterationsPieces => 'Pieces';

  @override
  String get alterationsLabourCol => 'Labour';

  @override
  String get alterationsNoLabour =>
      'Nothing came back from karigars this month.';

  @override
  String get alterationsOverdue => 'Overdue';

  @override
  String alterationsDue(String date) {
    return 'Due $date';
  }

  @override
  String alterationsTrial(String date) {
    return 'Trial $date';
  }

  @override
  String alterationsWith(String name) {
    return 'With $name';
  }

  @override
  String get alterationsFree => 'Free';

  @override
  String get alterationsGive => 'Give';

  @override
  String get alterationsBack => 'Back from karigar';

  @override
  String get alterationsDeliver => 'Hand over';

  @override
  String alterationsDeliverCollect(String amount) {
    return 'Hand over and collect $amount';
  }

  @override
  String get alterationsCancelSlip => 'Cancel slip';

  @override
  String get alterationsAgainstBill => 'Against bill';

  @override
  String get alterationsTrialOn => 'Trial on';

  @override
  String get alterationsDeliveryOn => 'Deliver on';

  @override
  String get alterationsComplimentary => 'Free with the purchase';

  @override
  String get alterationsGarment => 'Garment';

  @override
  String get alterationsWork => 'Work';

  @override
  String get alterationsNotes => 'Measurements and notes';

  @override
  String get alterationsAddWork => 'Add work';

  @override
  String get alterationsTakeIn => 'Take in';

  @override
  String alterationsCharge(String amount) {
    return 'Charge $amount';
  }

  @override
  String get alterationsTypes => 'Alterations and repairs offered';

  @override
  String get alterationsCustomerCharge => 'Customer pays';

  @override
  String get alterationsKindsAlteration => 'Alteration';

  @override
  String get alterationsKindsRepair => 'Repair';

  @override
  String get alterationsErrorsNameTaken => 'That name is already in use.';

  @override
  String get alterationsErrorsNotReceived =>
      'This slip has already gone to a karigar.';

  @override
  String get alterationsErrorsNotWithKarigar =>
      'This slip is not with a karigar.';

  @override
  String get alterationsErrorsNotReady => 'This slip is not ready yet.';

  @override
  String get alterationsErrorsTerminalRequired =>
      'Choose the counter to collect the charge at.';

  @override
  String get alterationsErrorsDeliveryBeforeDate =>
      'The delivery date is before the slip date.';

  @override
  String get alterationsErrorsTrialOutOfRange =>
      'The trial must fall between the slip date and delivery.';

  @override
  String get alterationsErrorsCannotCancel =>
      'A delivered or cancelled slip can\'t be cancelled.';

  @override
  String get alterationsErrorsServiceItemNameConflict =>
      'The charge name belongs to a goods item. Choose a distinct service item before billing labour.';

  @override
  String get alterationsErrorsServiceItemArchived =>
      'The service item used for these charges is archived. Review it before billing.';

  @override
  String get tailoringTitle => 'Made-to-order tailoring';

  @override
  String get tailoringSubtitle =>
      'Measurements, an advance, each process through a karigar, and the tailoring bill at delivery.';

  @override
  String get tailoringNewOrder => 'New tailoring order';

  @override
  String get tailoringTakeMeasurements => 'Take measurements';

  @override
  String get tailoringStatusBooked => 'Booked';

  @override
  String get tailoringStatusInWork => 'In the workroom';

  @override
  String get tailoringStatusReady => 'Ready for delivery';

  @override
  String get tailoringTrialDue => 'Trial due';

  @override
  String get tailoringToday => 'Due today';

  @override
  String get tailoringMarkDone => 'Done';

  @override
  String get tailoringMarkReady => 'Mark ready';

  @override
  String tailoringTotalAdvance(String total, String advance) {
    return 'Total $total, advance $advance';
  }

  @override
  String tailoringDeliver(String amount) {
    return 'Deliver and collect $amount';
  }

  @override
  String get tailoringCancelOrder => 'Cancel order';

  @override
  String tailoringCardsFound(String n) {
    return '$n measurement cards on file';
  }

  @override
  String get tailoringStitchingPrice => 'Stitching price';

  @override
  String get tailoringMeasurements => 'Measurement card';

  @override
  String get tailoringNoCard => 'No card';

  @override
  String get tailoringFabric => 'Fabric';

  @override
  String get tailoringOwnFabric => 'Customer\'s own fabric';

  @override
  String get tailoringMetres => 'Metres';

  @override
  String get tailoringStyleNotes =>
      'Style notes (collar, pockets, fit, lining...)';

  @override
  String get tailoringAddGarment => 'Add garment';

  @override
  String get tailoringAdvance => 'Advance (₹)';

  @override
  String get tailoringAdvanceHint =>
      'Kept as credit for this order; it comes off the bill at delivery';

  @override
  String get tailoringBook => 'Book order';

  @override
  String tailoringEstimate(String amount) {
    return 'Estimate $amount';
  }

  @override
  String get tailoringInches =>
      'Measurements in inches. Leave blank what you don\'t need.';

  @override
  String get tailoringOtherMeasure => 'Other measurement';

  @override
  String get tailoringValue => 'Value';

  @override
  String get tailoringPhoto => 'Add a photo';

  @override
  String get tailoringRates => 'Karigar rates by process';

  @override
  String get tailoringRatesHint =>
      'Labour per piece for each process of a garment, in the order they are done. New orders take these processes.';

  @override
  String get tailoringProcess => 'Process';

  @override
  String get tailoringNoRates =>
      'No rates yet: orders will have no processes until you add them.';

  @override
  String get tailoringAddRate => 'Add process';

  @override
  String get tailoringKeysChest => 'Chest';

  @override
  String get tailoringKeysWaist => 'Waist';

  @override
  String get tailoringKeysHip => 'Hip';

  @override
  String get tailoringKeysShoulder => 'Shoulder';

  @override
  String get tailoringKeysLength => 'Length';

  @override
  String get tailoringKeysSleeve => 'Sleeve';

  @override
  String get tailoringKeysNeck => 'Neck';

  @override
  String get tailoringKeysInseam => 'Inseam';

  @override
  String get tailoringErrorsPhotoTooBig =>
      'The photo is too large (6 MB at most).';

  @override
  String get tailoringErrorsAdvanceMoreThanTotal =>
      'The advance is more than the order total.';

  @override
  String get tailoringErrorsAssignFirst =>
      'Give the process to a karigar first.';

  @override
  String get tailoringErrorsProcessDone => 'That process is already done.';

  @override
  String get tailoringErrorsProcessesPending =>
      'Some processes are not done yet.';

  @override
  String get tailoringErrorsNotReady => 'This order is not ready yet.';

  @override
  String get tailoringErrorsOrderClosed =>
      'This order is already delivered or cancelled.';

  @override
  String get tailoringErrorsFabricQtyRequired =>
      'Enter how many metres of fabric.';

  @override
  String get tailoringErrorsNoMeasurements => 'Enter at least one measurement.';

  @override
  String get tailoringErrorsDuplicateRate =>
      'The same garment and process is listed twice.';

  @override
  String get consignmentTitle => 'Consignment and shop-in-shop';

  @override
  String get consignmentSubtitle =>
      'Goods kept at other stores stay yours until they sell. Send stock, take it back, and bill what their sales report says was sold.';

  @override
  String get consignmentSend => 'Send goods';

  @override
  String get consignmentBillSales => 'Bill their sales';

  @override
  String get consignmentTakeBack => 'Take goods back';

  @override
  String get consignmentConsignee => 'Consignee';

  @override
  String get consignmentHeld => 'With them';

  @override
  String get consignmentValueAtCost => 'Value at cost';

  @override
  String get consignmentSold => 'Sold';

  @override
  String get consignmentAgeing => 'Ageing';

  @override
  String consignmentItemsAgeing(String n) {
    return 'Items past 150 days: $n';
  }

  @override
  String get consignmentFine => 'All fresh';

  @override
  String get consignmentNone => 'No goods are out on consignment yet.';

  @override
  String consignmentReconcileTitle(String name) {
    return 'Reconciliation: $name';
  }

  @override
  String get consignmentReconcileHint =>
      'Enter what you counted at their store. Pieces short are billed to them as sold. Goods must be billed within six months of going out.';

  @override
  String get consignmentSent => 'Sent';

  @override
  String get consignmentReturned => 'Taken back';

  @override
  String get consignmentCounted => 'Counted';

  @override
  String get consignmentInvoiceBy => 'Bill by';

  @override
  String consignmentMismatch(String n) {
    return 'off by $n';
  }

  @override
  String consignmentShortage(String n) {
    return 'Pieces short in the count: $n';
  }

  @override
  String get consignmentShortageNarration =>
      'Sold, as found in the stock count';

  @override
  String get consignmentBillShortage => 'Bill the shortage as sold';

  @override
  String get consignmentRegister => 'Movements';

  @override
  String get consignmentKindsSend => 'Sent';

  @override
  String get consignmentKindsReturn => 'Taken back';

  @override
  String get consignmentKindsSale => 'Sold and billed';

  @override
  String get consignmentFormsSend => 'Send goods on consignment';

  @override
  String get consignmentFormsReturn => 'Take goods back';

  @override
  String get consignmentFormsSales => 'Their sales report';

  @override
  String get consignmentFormHintsSend =>
      'Stock moves to their store and stays in your books. Leave the rate blank to use their price list or the item\'s sale rate.';

  @override
  String get consignmentFormHintsReturn =>
      'Unsold pieces come back to your main store.';

  @override
  String get consignmentFormHintsSales =>
      'Each sales report becomes a tax invoice to them, from the stock at their store. It goes through even over their credit limit, with a warning.';

  @override
  String get consignmentAgreedRate => 'Agreed rate';

  @override
  String get consignmentAddLine => 'Add item';

  @override
  String get consignmentSaveSend => 'Send';

  @override
  String get consignmentSaveReturn => 'Take back';

  @override
  String get consignmentSaveSales => 'Make the invoice';

  @override
  String get consignmentErrorsMoreThanHeld => 'That is more than they hold.';

  @override
  String get consignmentErrorsNotACustomer => 'Pick a customer account.';

  @override
  String get consignmentErrorsDuplicateItem => 'The same item is listed twice.';

  @override
  String get consignmentErrorsUnknownItem =>
      'One of the items no longer exists.';

  @override
  String get consignmentErrorsInvalidDays =>
      'Enter a number of days from 1 to 365.';

  @override
  String get consignmentErrorsStatementNeedsEmail =>
      'Give an email address for the statement.';

  @override
  String get consignmentSettlement => 'Settlement';

  @override
  String consignmentDueOn(String date) {
    return 'due $date';
  }

  @override
  String get consignmentNothingOut => 'nothing is out with them';

  @override
  String get consignmentSettlementLate => 'Settlement late';

  @override
  String consignmentDifferences(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n items differ',
      one: '$n item differs',
    );
    return '$_temp0';
  }

  @override
  String consignmentFollowedBy(String name) {
    return 'differences followed up by $name';
  }

  @override
  String get consignmentDays => 'Days to settle';

  @override
  String get consignmentOwner => 'Follows up differences';

  @override
  String get consignmentStatementFrequency => 'Email a statement';

  @override
  String get consignmentStatementNone => 'Never';

  @override
  String get consignmentStatementWeekly => 'Every week';

  @override
  String get consignmentStatementMonthly => 'Every month';

  @override
  String get consignmentStatementEmail => 'Send to';

  @override
  String get reportsParticulars => 'Particulars';

  @override
  String get reportsTradingIncome => 'Sales & direct income';

  @override
  String get reportsTradingExpense => 'Purchases & direct expenses';

  @override
  String get reportsGrossProfit => 'Gross profit';

  @override
  String get reportsOtherIncome => 'Indirect income';

  @override
  String get reportsOtherExpense => 'Indirect expenses';

  @override
  String get reportsNetProfit => 'Net profit';

  @override
  String get reportsNetLoss => 'Net loss';

  @override
  String get reportsAssets => 'Assets';

  @override
  String get reportsLiabilities => 'Liabilities & capital';

  @override
  String get reportsProfitAndLoss => 'Profit & loss account';

  @override
  String get reportsDifference => 'Difference';

  @override
  String get reportsOpeningDifference => 'Difference in opening balances';

  @override
  String get reportsOpening => 'Opening balance';

  @override
  String get reportsClosing => 'Closing balance';

  @override
  String get reportsNoData => 'Nothing to show for this period.';

  @override
  String reportsLedgerTitle(String account) {
    return 'Ledger: $account';
  }

  @override
  String get reportsStockNote =>
      'Closing stock is added once inventory arrives in phase 3.';

  @override
  String get reportsOpeningStock => 'Opening stock';

  @override
  String get reportsClosingStock => 'Closing stock';

  @override
  String get reportsBuilderTitle => 'Report builder';

  @override
  String get reportsBuilderSubtitle =>
      'Group and total sales, purchases, expenses, ledger entries or time any way you need; save it, or have it emailed.';

  @override
  String get reportsBuilderDataset => 'Data';

  @override
  String get reportsBuilderDatasetsSales => 'Sales';

  @override
  String get reportsBuilderDatasetsPurchases => 'Purchases';

  @override
  String get reportsBuilderDatasetsExpenses => 'Expenses';

  @override
  String get reportsBuilderDatasetsLedger => 'Ledger entries';

  @override
  String get reportsBuilderDatasetsTime => 'Timesheets';

  @override
  String get reportsBuilderGroupBy => 'Group by (up to 3)';

  @override
  String get reportsBuilderMeasures => 'Show';

  @override
  String get reportsBuilderDimsMonth => 'Month';

  @override
  String get reportsBuilderDimsDay => 'Day';

  @override
  String get reportsBuilderDimsCustomer => 'Customer';

  @override
  String get reportsBuilderDimsItem => 'Item';

  @override
  String get reportsBuilderDimsHsn => 'HSN';

  @override
  String get reportsBuilderDimsState => 'State';

  @override
  String get reportsBuilderDimsSupplier => 'Supplier';

  @override
  String get reportsBuilderDimsCategory => 'Category';

  @override
  String get reportsBuilderDimsEmployee => 'Employee';

  @override
  String get reportsBuilderDimsProject => 'Project';

  @override
  String get reportsBuilderDimsAccount => 'Ledger';

  @override
  String get reportsBuilderDimsGroup => 'Group';

  @override
  String get reportsBuilderDimsType => 'Voucher type';

  @override
  String get reportsBuilderMeasureNamesQty => 'Quantity';

  @override
  String get reportsBuilderMeasureNamesTaxable => 'Taxable value';

  @override
  String get reportsBuilderMeasureNamesTax => 'GST';

  @override
  String get reportsBuilderMeasureNamesTotal => 'Total';

  @override
  String get reportsBuilderMeasureNamesDocuments => 'Documents';

  @override
  String get reportsBuilderMeasureNamesAmount => 'Amount';

  @override
  String get reportsBuilderMeasureNamesItc => 'GST credit';

  @override
  String get reportsBuilderMeasureNamesDebit => 'Debit';

  @override
  String get reportsBuilderMeasureNamesCredit => 'Credit';

  @override
  String get reportsBuilderMeasureNamesNet => 'Net';

  @override
  String get reportsBuilderMeasureNamesHours => 'Hours';

  @override
  String get reportsBuilderMeasureNamesCost => 'Cost';

  @override
  String get reportsBuilderMeasureNamesBillableValue => 'Billable value';

  @override
  String get reportsBuilderPeriod => 'Period';

  @override
  String get reportsBuilderPresetsToday => 'Today';

  @override
  String get reportsBuilderPresetsYesterday => 'Yesterday';

  @override
  String get reportsBuilderPresetsThisMonth => 'This month';

  @override
  String get reportsBuilderPresetsLastMonth => 'Last month';

  @override
  String get reportsBuilderPresetsThisQuarter => 'This quarter';

  @override
  String get reportsBuilderPresetsLastQuarter => 'Last quarter';

  @override
  String get reportsBuilderPresetsThisFy => 'This financial year';

  @override
  String get reportsBuilderPresetsLastFy => 'Last financial year';

  @override
  String get reportsBuilderPresetsCustom => 'Choose dates';

  @override
  String get reportsBuilderRun => 'Run';

  @override
  String get reportsBuilderCsv => 'Download CSV';

  @override
  String get reportsBuilderSave => 'Save report';

  @override
  String get reportsBuilderName => 'Report name';

  @override
  String get reportsBuilderSchedule => 'Email it';

  @override
  String get reportsBuilderFrequenciesNone => 'Don\'t email';

  @override
  String get reportsBuilderFrequenciesDaily =>
      'Every day (yesterday\'s figures)';

  @override
  String get reportsBuilderFrequenciesWeekly =>
      'Every week (last Monday to Sunday)';

  @override
  String get reportsBuilderFrequenciesMonthly => 'Every month (last month)';

  @override
  String get reportsBuilderHour => 'At';

  @override
  String get reportsBuilderWeekday => 'On';

  @override
  String get reportsBuilderWeekdays0 => 'Sunday';

  @override
  String get reportsBuilderWeekdays1 => 'Monday';

  @override
  String get reportsBuilderWeekdays2 => 'Tuesday';

  @override
  String get reportsBuilderWeekdays3 => 'Wednesday';

  @override
  String get reportsBuilderWeekdays4 => 'Thursday';

  @override
  String get reportsBuilderWeekdays5 => 'Friday';

  @override
  String get reportsBuilderWeekdays6 => 'Saturday';

  @override
  String get reportsBuilderDay => 'On day (1–28)';

  @override
  String get reportsBuilderRecipients => 'Email to (separate with commas)';

  @override
  String get reportsBuilderSaved => 'Saved.';

  @override
  String get reportsBuilderTotal => 'Total';

  @override
  String get reportsBuilderNoRows => 'No data for this period.';

  @override
  String get reportsBuilderSavedTitle => 'Saved reports';

  @override
  String reportsBuilderNextRun(String date) {
    return 'Next email: $date';
  }

  @override
  String reportsBuilderLastError(String error) {
    return 'Last run failed: $error';
  }

  @override
  String get reportsBuilderDelete => 'Delete';

  @override
  String get reportsBuilderNone => 'No saved reports yet.';

  @override
  String get reportsBuilderColumnsShown => 'Columns shown, in this order';

  @override
  String get reportsBuilderMoveLeft => 'Move left';

  @override
  String get reportsBuilderMoveRight => 'Move right';

  @override
  String get reportsBuilderHideColumn => 'Hide this column';

  @override
  String get reportsBuilderMailTo => 'Email addresses';

  @override
  String get reportsBuilderMailNow => 'Email it now';

  @override
  String get reportsBuilderMailed => 'Sent.';

  @override
  String get reportsErrorsUnknownDataset => 'Choose what to report on.';

  @override
  String get reportsErrorsUnknownMeasure =>
      'Choose at least one figure to show.';

  @override
  String get reportsErrorsUnknownDimension =>
      'That grouping isn\'t available here.';

  @override
  String get reportsErrorsInvalidPeriod => 'Check the dates.';

  @override
  String get reportsErrorsRecipientsRequired =>
      'Add at least one email address.';

  @override
  String get reportsErrorsInvalidHour => 'Choose a time.';

  @override
  String get reportsErrorsInvalidWeekday => 'Choose a day of the week.';

  @override
  String get reportsErrorsInvalidDay => 'Choose a day from 1 to 28.';

  @override
  String get reportsErrorsUnknownFilter => 'That filter isn\'t available here.';

  @override
  String get reportsErrorsInvalidLayout =>
      'The column choice does not match the report.';

  @override
  String get reportsErrorsInvalidRecipients =>
      'Give between one and five email addresses.';

  @override
  String get reportsLastYear => 'Same day last year';

  @override
  String get reportsChange => 'Change';

  @override
  String get reportsDr => 'Dr';

  @override
  String get reportsCr => 'Cr';

  @override
  String get ownerReportsColourSizeTitle => 'Colour and size report';

  @override
  String get ownerReportsColourSizeSubtitle =>
      'Each design as a grid of colours and sizes, with stock or pieces sold.';

  @override
  String get ownerReportsAgeingTitle => 'Stock ageing and dead stock';

  @override
  String get ownerReportsAgeingSubtitle =>
      'How long today\'s stock has been with you (oldest received sells first), and what has stopped selling.';

  @override
  String get ownerReportsRegisterTitle => 'Sales register';

  @override
  String get ownerReportsRegisterSubtitle =>
      'Every invoice, counter bill and return in the period, with how each was paid.';

  @override
  String get ownerReportsDesign => 'Design';

  @override
  String get ownerReportsName => 'Name';

  @override
  String get ownerReportsBrand => 'Brand';

  @override
  String get ownerReportsColour => 'Colour';

  @override
  String get ownerReportsSize => 'Size';

  @override
  String get ownerReportsSold => 'Sold';

  @override
  String get ownerReportsStock => 'Stock';

  @override
  String get ownerReportsSales => 'Sales';

  @override
  String get ownerReportsReportType => 'Show';

  @override
  String get ownerReportsFrom => 'From';

  @override
  String get ownerReportsTo => 'To';

  @override
  String get ownerReportsAsOf => 'As of';

  @override
  String get ownerReportsStore => 'Store';

  @override
  String get ownerReportsAllStores => 'All our stores';

  @override
  String get ownerReportsAllBrands => 'All brands';

  @override
  String get ownerReportsCategory => 'Category';

  @override
  String get ownerReportsAllCategories => 'All categories';

  @override
  String get ownerReportsSearchDesign => 'Design no. or name';

  @override
  String ownerReportsTotalSold(String n) {
    return 'Pieces sold: $n';
  }

  @override
  String ownerReportsTotalStock(String n) {
    return 'Pieces in stock: $n';
  }

  @override
  String get ownerReportsExcel => 'Excel';

  @override
  String ownerReportsMrp(String v) {
    return 'MRP $v';
  }

  @override
  String get ownerReportsTotal => 'Total';

  @override
  String get ownerReportsNoPhoto => 'No photo';

  @override
  String get ownerReportsNothing => 'Nothing to show for these choices.';

  @override
  String get ownerReportsItem => 'Item';

  @override
  String get ownerReportsValue => 'Value';

  @override
  String get ownerReportsDeadAfter => 'Dead after';

  @override
  String ownerReportsDeadAfterDays(String n) {
    return 'Dead: no sale for $n days';
  }

  @override
  String get ownerReportsOnlyDead => 'Only dead stock';

  @override
  String ownerReportsByAge(String v, String n) {
    return 'Stock by age: $v, $n pieces';
  }

  @override
  String ownerReportsDeadTitle(String n) {
    return 'Dead stock (no sale for $n days)';
  }

  @override
  String ownerReportsDeadDetail(String items, String qty) {
    return 'Items: $items, pieces: $qty';
  }

  @override
  String get ownerReportsDeadHint =>
      'Candidates for a markdown, a return to the supplier or a transfer to another store.';

  @override
  String get ownerReportsDead => 'dead';

  @override
  String get ownerReportsLastSold => 'Last sold';

  @override
  String get ownerReportsIdleDays => 'Days without a sale';

  @override
  String ownerReportsIdle(String date, String n) {
    return '$date ($n days ago)';
  }

  @override
  String get ownerReportsNeverSold => 'Never sold';

  @override
  String get ownerReportsDate => 'Date';

  @override
  String get ownerReportsNumber => 'No.';

  @override
  String get ownerReportsKind => 'Document';

  @override
  String get ownerReportsParty => 'Customer';

  @override
  String get ownerReportsColsPieces => 'Pcs';

  @override
  String get ownerReportsColsGross => 'Gross';

  @override
  String get ownerReportsColsDiscount => 'Discount';

  @override
  String get ownerReportsColsTaxable => 'Taxable';

  @override
  String get ownerReportsColsTax => 'GST';

  @override
  String get ownerReportsColsTotal => 'Bill amount';

  @override
  String get ownerReportsColsCash => 'Cash';

  @override
  String get ownerReportsColsUpi => 'UPI';

  @override
  String get ownerReportsColsCard => 'Card';

  @override
  String get ownerReportsColsCredit => 'On account';

  @override
  String get ownerReportsKindsInvoice => 'Invoice';

  @override
  String get ownerReportsKindsBill => 'Counter bill';

  @override
  String get ownerReportsKindsCreditNote => 'Credit note';

  @override
  String get ownerReportsKindsCounterReturn => 'Counter return';

  @override
  String get ownerReportsSearchRegister => 'Number or customer';

  @override
  String get ownerReportsAllKinds => 'All documents';

  @override
  String ownerReportsDocuments(String n) {
    return 'Documents: $n';
  }

  @override
  String get ownerReportsRegisterHint =>
      'Returns show as minus rows. Shaded rows had a discount; struck-through rows were cancelled and are left out of the totals.';

  @override
  String get ownerReportsCompareLastYear => 'Compare to last year';

  @override
  String get ownerReportsThisPeriod => 'This period';

  @override
  String get ownerReportsSameLastYear => 'Same period last year';

  @override
  String get ownerReportsChange => 'Change';

  @override
  String get ownerReportsErrorsInvalidPeriod =>
      'The start date is after the end date.';

  @override
  String get ownerReportsWithMaterials => 'Include fabric and trims';

  @override
  String get ownerReportsAvgBill => 'Average bill';

  @override
  String get ownerReportsPercentOfSales => '% of sales';

  @override
  String get fyTitle => 'Financial years';

  @override
  String get fySubtitle =>
      'Lock a period once its books are final: for example after filing GST returns. Nobody can post or cancel entries on or before the lock date.';

  @override
  String get fyYear => 'Year';

  @override
  String get fyPeriod => 'Period';

  @override
  String get fyLockedUpTo => 'Locked up to';

  @override
  String get fyOpen => 'Open';

  @override
  String get fyLock => 'Lock';

  @override
  String get fyUnlock => 'Remove lock';

  @override
  String get fyErrorsLockOutsideYear =>
      'The lock date must fall inside this financial year.';

  @override
  String get appConnectTitle => 'Connect this device';

  @override
  String get appConnectSubtitle =>
      'Sign in once with your Varchasv account. After that the app works without internet and syncs whenever you\'re online.';

  @override
  String get appServer => 'Server address';

  @override
  String get appConnect => 'Connect';

  @override
  String get appConnecting => 'Connecting…';

  @override
  String get appNoBusiness =>
      'This account isn\'t part of any business yet. Create one on the website first.';

  @override
  String get appCantReach =>
      'Can\'t reach the server. Check the address and your internet connection.';

  @override
  String get appSyncTitle => 'Sync';

  @override
  String get appSyncNow => 'Sync now';

  @override
  String appLastSync(String time) {
    return 'Last synced $time';
  }

  @override
  String get appNeverSynced => 'Not synced yet';

  @override
  String appPending(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count changes waiting to upload',
      one: '$count change waiting to upload',
      zero: 'Everything is uploaded',
    );
    return '$_temp0';
  }

  @override
  String appRefused(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count changes were refused by the server',
      one: '$count change was refused by the server',
    );
    return '$_temp0';
  }

  @override
  String get appRetry => 'Try refused changes again';

  @override
  String get appOffline =>
      'Offline: your work is saved on this device and will upload later.';

  @override
  String get appSyncing => 'Syncing…';

  @override
  String get appDevice => 'This device';

  @override
  String appDeviceCode(String code) {
    return 'Device code $code';
  }

  @override
  String get appBusiness => 'Business';

  @override
  String get appSignOut => 'Sign out of this device';

  @override
  String appSignOutWarning(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count changes haven\'t uploaded yet and will be lost.',
      one: '$count change hasn\'t uploaded yet and will be lost.',
      zero: 'This removes the local copy of your books from this device.',
    );
    return '$_temp0';
  }

  @override
  String get appBadgePending => 'Waiting to upload';

  @override
  String get appBadgeFailed => 'Refused';

  @override
  String get appBadgeSynced => 'Uploaded';

  @override
  String get appNoVouchers => 'No vouchers yet. Tap + to add one.';

  @override
  String get appAddAccount => 'Add account';

  @override
  String get appNoPermission => 'You don\'t have permission to do this.';

  @override
  String get appToday => 'Today';

  @override
  String get appPreviousDay => 'Previous day';

  @override
  String get appNextDay => 'Next day';

  @override
  String get appNotSyncedYet => 'Waiting to sync';

  @override
  String get appFieldTitle => 'Field work';

  @override
  String get appFieldNewOrder => 'New order';

  @override
  String get appFieldNewClaim => 'New expense claim';

  @override
  String get appFieldOrders => 'Orders from this device';

  @override
  String get appFieldClaims => 'Claims from this device';

  @override
  String appFieldSentAs(String number) {
    return 'Uploaded as $number';
  }

  @override
  String appFieldApprox(String amount) {
    return 'About ₹$amount with GST; the final amount is worked out on upload';
  }

  @override
  String get appFieldAddItem => 'Add item';

  @override
  String get appFieldQty => 'Qty';

  @override
  String get appFieldRate => 'Rate';

  @override
  String get appFieldSave => 'Save';

  @override
  String get appFieldSaved =>
      'Saved on this device; it uploads when you\'re online.';

  @override
  String get appFieldNone => 'Nothing yet.';

  @override
  String get appOverviewTitle => 'Overview';

  @override
  String appOverviewAsOf(String time) {
    return 'Figures as of $time';
  }

  @override
  String appOverviewOffline(String time) {
    return 'Showing the figures from $time. Connect to the internet to refresh.';
  }

  @override
  String get appOverviewNever =>
      'Connect to the internet to see today\'s figures.';

  @override
  String get appOverviewRefresh => 'Refresh';

  @override
  String get appApprovalsTitle => 'Approvals';

  @override
  String get appApprovalsNone => 'Nothing waiting for you.';

  @override
  String appApprovalsHours(String project, String hours) {
    return '$project · $hours h';
  }

  @override
  String get appApprovalsNeedOnline => 'Approvals need the internet.';

  @override
  String get itemsTitle => 'Items';

  @override
  String get itemsSubtitle =>
      'Goods you stock and services you buy or sell, with HSN/SAC and GST rate.';

  @override
  String get itemsNew => 'New item';

  @override
  String get itemsName => 'Item name';

  @override
  String get itemsKind => 'Type';

  @override
  String get itemsGoods => 'Goods';

  @override
  String get itemsService => 'Service';

  @override
  String get itemsSku => 'SKU / code';

  @override
  String get itemsBarcode => 'Barcode';

  @override
  String get itemsHsn => 'HSN / SAC';

  @override
  String get itemsGstRate => 'GST rate';

  @override
  String get itemsUom => 'Unit';

  @override
  String get itemsPurchaseRate => 'Purchase rate';

  @override
  String get itemsSaleRate => 'Sale rate';

  @override
  String get itemsMrp => 'MRP';

  @override
  String get itemsReorderLevel => 'Reorder level';

  @override
  String get itemsReorderQty => 'Reorder quantity';

  @override
  String get itemsTrackBatches => 'Track batch numbers and expiry';

  @override
  String get itemsInStock => 'In stock';

  @override
  String get itemsEmpty => 'No items yet.';

  @override
  String get itemsErrorsInvalidHsn => 'An HSN code has 4, 6 or 8 digits.';

  @override
  String get itemsErrorsInvalidSac =>
      'A SAC code has 6 digits starting with 99.';

  @override
  String get itemsErrorsItemNameTaken =>
      'An item with this name already exists.';

  @override
  String get itemsErrorsSkuTaken => 'Another item already uses this code.';

  @override
  String get itemsErrorsUnknownUom => 'Choose a unit.';

  @override
  String get itemsErrorsSameAsBaseUnit =>
      'This is already the item\'s own unit.';

  @override
  String get itemsErrorsDuplicateUnit => 'Each unit can be added once.';

  @override
  String get itemsErrorsInvalidFactor =>
      'Enter how many base units it holds, more than 0.';

  @override
  String get itemsErrorsShortCodeTaken =>
      'Another item already has this short code.';

  @override
  String get itemsErrorsInvalidShortCode =>
      'A short code is letters and numbers only, up to 12.';

  @override
  String get itemsLeadTimeDays => 'Lead time (days)';

  @override
  String get itemsWeightG => 'Weight of one piece (grams)';

  @override
  String get itemsVolumeCc => 'Volume of one piece (cubic cm)';

  @override
  String get itemsWeightVolumeHint =>
      'Used to share freight over a delivery by weight or volume.';

  @override
  String get itemsGstSlab => 'GST rate';

  @override
  String get itemsSlabNone => 'Fixed rate';

  @override
  String get itemsSlabApparelKey48e2b717 => 'Garments: by price per piece';

  @override
  String get itemsSlabFootwearKey38729277 => 'Footwear: by price per pair';

  @override
  String get itemsSlabPieces => 'Pieces in one unit';

  @override
  String get itemsSlabPiecesHint =>
      'For a set sold as one unit, its price is split across this many pieces for the GST test. Enter 1 to treat the set as one piece.';

  @override
  String get itemsByPrice => 'By price';

  @override
  String get itemsSlabApparel =>
      '5% up to ₹2,500 a piece after discount, 18% above (from 22 Sep 2025)';

  @override
  String get itemsSlabFootwear =>
      '5% up to ₹2,500 a pair after discount, 18% above (from 22 Sep 2025)';

  @override
  String get itemsOtherUnits => 'Other units';

  @override
  String get itemsUnitFactor => 'How many in the base unit';

  @override
  String get itemsOfBaseUnit => 'of the base unit';

  @override
  String get itemsAddUnit => 'Add a unit';

  @override
  String get itemsCodesTitle => 'Other codes';

  @override
  String get itemsCodesHelp =>
      'A supplier\'s barcode or an old label. Scanning any of these finds this item. Documents already made are not changed.';

  @override
  String get itemsCodesCode => 'Code';

  @override
  String get itemsCodesKindLabel => 'Kind';

  @override
  String get itemsCodesAdd => 'Add code';

  @override
  String get itemsCodesKindAlternate => 'Other code';

  @override
  String get itemsCodesKindSupplier => 'Supplier\'s code';

  @override
  String get itemsCodesKindMerged => 'From a merged duplicate';

  @override
  String get itemsCodesErrorsCodeInUse =>
      'That code already belongs to another item.';

  @override
  String get itemsCodesErrorsCodeAlreadyOnItem =>
      'This item already has that code.';

  @override
  String get itemsCodesErrorsInvalidCode =>
      'Use letters, digits and common symbols only, up to 40 characters.';

  @override
  String get itemsDefaultQty => 'Pieces per scan';

  @override
  String get itemsDefaultQtyHint =>
      'A pack sold as six: each scan or tap at the counter adds this many. Empty means one.';

  @override
  String get itemsShortCode => 'Short code';

  @override
  String get itemsShortCodeHint =>
      'Letters and numbers, up to 12; typed or scanned in place of the barcode';

  @override
  String get itemsTrackSerials => 'Track each piece by serial number';

  @override
  String get stylesTitle => 'Styles';

  @override
  String get stylesSubtitle =>
      'Designs sold in colours and sizes. Each colour and size is its own item, with its own barcode and stock.';

  @override
  String get stylesSizesAndColors => 'Sizes and colours';

  @override
  String get stylesSizesAndColorsSubtitle =>
      'The size scales and colours you pick from when you add a style.';

  @override
  String get stylesNew => 'New style';

  @override
  String get stylesCreate => 'Create style';

  @override
  String get stylesCode => 'Design no.';

  @override
  String get stylesCodeHint => 'Used in every SKU, for example KT-101-NVY-M.';

  @override
  String get stylesName => 'Name';

  @override
  String get stylesBrand => 'Brand';

  @override
  String get stylesCategory => 'Category';

  @override
  String get stylesSeason => 'Season';

  @override
  String get stylesSeasonExample => 'Festive 2026';

  @override
  String get stylesCollection => 'Collection';

  @override
  String get stylesSizeScale => 'Size scale';

  @override
  String get stylesSizes => 'Sizes';

  @override
  String get stylesSizesExample => 'S, M, L, XL';

  @override
  String get stylesColors => 'Colours';

  @override
  String get stylesColor => 'Colour';

  @override
  String get stylesFits => 'Fits';

  @override
  String get stylesFitsHint =>
      'A third choice besides colour and size, separated by commas.';

  @override
  String get stylesFitsExample => 'Slim, Regular';

  @override
  String get stylesVariants => 'Variants';

  @override
  String get stylesSaleRate => 'Sale rate';

  @override
  String stylesWillCreate(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'This creates $count items, one for each colour and size.',
      one: 'This creates $count item.',
      zero: 'Pick sizes and colours.',
    );
    return '$_temp0';
  }

  @override
  String get stylesEmpty =>
      'No styles yet. Add one to create its colours and sizes in one go.';

  @override
  String get stylesNoMatch => 'No style matches your search.';

  @override
  String get stylesSearchStyles => 'Search by design no., name or brand';

  @override
  String get stylesNoStyles => 'No styles found.';

  @override
  String get stylesChooseStyle => 'Choose a style';

  @override
  String get stylesOtherStyle => 'Another style';

  @override
  String get stylesAddBySize => 'Add by size';

  @override
  String stylesAddPieces(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'Add $count pieces',
      one: 'Add $count piece',
    );
    return '$_temp0';
  }

  @override
  String get stylesStockUnder =>
      'The small number under each box is the stock in hand.';

  @override
  String get stylesFreeUnder =>
      'Under each box: pieces free to promise, then pieces on order from suppliers (+).';

  @override
  String get stylesStockGrid => 'Stock by colour and size';

  @override
  String get stylesAllWarehouses => 'All warehouses';

  @override
  String get stylesDetails => 'Style details';

  @override
  String get stylesApplyPrices => 'Apply these prices to every size';

  @override
  String get stylesAddVariants => 'Add colours or sizes';

  @override
  String get stylesAddVariantsHint =>
      'Pick new colours, sizes, or both. Variants the style already has are left as they are.';

  @override
  String get stylesSets => 'Sets';

  @override
  String get stylesNoSets => 'No sets yet.';

  @override
  String get stylesNewSet => 'New set';

  @override
  String get stylesNewSetHint =>
      'A set of one colour in a size ratio, sold as one unit. Stock moves as its pieces.';

  @override
  String get stylesRatio => 'Pieces of size';

  @override
  String get stylesSetAsOnePiece => 'Count the whole set as one piece for GST';

  @override
  String stylesCreateSet(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'Create set of $count pieces',
      one: 'Create set of $count piece',
    );
    return '$_temp0';
  }

  @override
  String get stylesSizeScales => 'Size scales';

  @override
  String get stylesScaleName => 'Scale name';

  @override
  String get stylesColorName => 'Colour name';

  @override
  String get stylesColorCode => 'Code';

  @override
  String get stylesSwatch => 'Swatch';

  @override
  String get stylesArchive => 'Archive';

  @override
  String get stylesRestore => 'Restore';

  @override
  String get stylesErrorsStyleCodeTaken =>
      'Another style already uses this design no.';

  @override
  String get stylesErrorsColorsAndSizesRequired =>
      'Pick at least one colour and one size.';

  @override
  String get stylesErrorsUnknownColor => 'That colour is not in your list.';

  @override
  String get stylesErrorsVariantMissing =>
      'This style has no item for one of those sizes in that colour. Add it first.';

  @override
  String get stylesErrorsRatioRequired =>
      'Enter how many pieces of at least one size go in the set.';

  @override
  String get stylesErrorsPackExists => 'This set already exists.';

  @override
  String get stylesErrorsScaleNameTaken =>
      'Another size scale already has this name.';

  @override
  String get stylesErrorsColorTaken =>
      'Another colour already has this name or code.';

  @override
  String get stylesErrorsSizesRequired => 'Enter at least one size.';

  @override
  String get stylesErrorsColorCodeRequired => 'Enter a code for the colour.';

  @override
  String get stylesSummaryTaxonomy => 'Design';

  @override
  String get stylesSummaryCode => 'Design no.';

  @override
  String get stylesSummaryName => 'Name';

  @override
  String get stylesSummaryBrand => 'Brand';

  @override
  String get stylesSummaryCategory => 'Category';

  @override
  String get stylesSummarySeason => 'Season';

  @override
  String get stylesSummaryCollection => 'Collection';

  @override
  String get stylesSummarySizes => 'Sizes';

  @override
  String get stylesSummaryColours => 'Colours';

  @override
  String get stylesSummaryPricing => 'Price and cost';

  @override
  String stylesSummaryMarkup(String pct) {
    return 'Mark-up $pct%';
  }

  @override
  String get stylesSummaryCost => 'Purchase rate';

  @override
  String get stylesSummarySaleRate => 'Sale rate';

  @override
  String stylesSummaryRange(String from, String to) {
    return '$from to $to';
  }

  @override
  String get stylesSummaryPieces => 'Pieces in stock';

  @override
  String get stylesSummarySkus => 'Colour and size pieces';

  @override
  String get stylesSummaryValueAtCost => 'Stock at cost';

  @override
  String get stylesSummaryMedia => 'Photos';

  @override
  String stylesSummaryPhotos(String n) {
    return '$n on file';
  }

  @override
  String get stylesSummaryNoPhotos => 'No photos yet.';

  @override
  String get stylesSummaryManagePhotos => 'Add or change photos';

  @override
  String get stylesAttributes => 'Describe the style (from your lists)';

  @override
  String get catalogueTitle => 'Image catalogue';

  @override
  String get catalogueSubtitle =>
      'Every design and colour with its photo, rate, stock and sales. Pick designs for a party, then print, export or share them.';

  @override
  String get catalogueAllColours => 'All colours';

  @override
  String get cataloguePhotos => 'Photos';

  @override
  String get catalogueView => 'View';

  @override
  String get catalogueViewsFront => 'Front';

  @override
  String get catalogueViewsBack => 'Back';

  @override
  String get catalogueViewsDetail => 'Detail';

  @override
  String get catalogueViewsModel => 'On model';

  @override
  String get catalogueViewsOther => 'Other';

  @override
  String get catalogueUploading => 'Uploading…';

  @override
  String get catalogueAddPhotos => 'Add photos';

  @override
  String get cataloguePhotoHint =>
      'Photos are made smaller on this device before upload. On a phone you can take them with the camera.';

  @override
  String get catalogueShownFirst => 'Shown first';

  @override
  String get catalogueShowFirst => 'Show first';

  @override
  String get catalogueNoPhotos => 'No photos yet.';

  @override
  String catalogueRecords(String n) {
    return 'Designs shown: $n';
  }

  @override
  String get catalogueTileSize => 'Tile size';

  @override
  String get catalogueSort => 'Sort';

  @override
  String get catalogueSortsCode => 'By design no.';

  @override
  String get catalogueSortsNewest => 'Newest first';

  @override
  String get catalogueSortsBest => 'Best sellers';

  @override
  String get catalogueSortsPriceLow => 'Price: low to high';

  @override
  String get catalogueSortsPriceHigh => 'Price: high to low';

  @override
  String get catalogueSortsStock => 'Most stock';

  @override
  String catalogueCart(String n) {
    return 'Cart ($n)';
  }

  @override
  String get catalogueNoPhoto => 'No photo';

  @override
  String catalogueStock(String n) {
    return 'Stock: $n';
  }

  @override
  String catalogueSold(String n) {
    return 'Sold in 90 days: $n';
  }

  @override
  String get catalogueAdded => 'In cart';

  @override
  String get catalogueAdd => 'Add';

  @override
  String get catalogueNone => 'No designs match these filters.';

  @override
  String get cataloguePrevious => 'Previous';

  @override
  String get catalogueNext => 'Next';

  @override
  String catalogueShowing(String from, String to, String total) {
    return '$from to $to of $total';
  }

  @override
  String get catalogueSelections => 'Saved selections';

  @override
  String catalogueDesigns(String n) {
    return 'Designs: $n';
  }

  @override
  String get catalogueSharedBadge => 'link live';

  @override
  String get catalogueNoSelections =>
      'No selections yet. Add designs to the cart and save them.';

  @override
  String get catalogueSearch => 'Barcode, design or name';

  @override
  String get cataloguePriceFor => 'Prices for';

  @override
  String get catalogueSaleRate => 'Sale rate';

  @override
  String get catalogueInStockOnly => 'In stock only';

  @override
  String get catalogueWithPhotoOnly => 'With photo only';

  @override
  String get catalogueRate => 'Rate';

  @override
  String get catalogueRateFrom => 'Rate from';

  @override
  String get catalogueRateTo => 'Rate up to';

  @override
  String get catalogueReceived => 'Received between';

  @override
  String get catalogueReceivedFrom => 'Received from';

  @override
  String get catalogueReceivedTo => 'Received up to';

  @override
  String get catalogueApply => 'Apply';

  @override
  String get catalogueBrand => 'Brand';

  @override
  String get catalogueCategory => 'Category';

  @override
  String get catalogueSeason => 'Season';

  @override
  String get catalogueClear => 'Clear filters';

  @override
  String catalogueDefaultName(String party) {
    return 'For $party';
  }

  @override
  String get catalogueUntitled => 'New selection';

  @override
  String get catalogueCartTitle => 'Cart';

  @override
  String get catalogueCartEmpty => 'The cart is empty. Press Add on a design.';

  @override
  String get catalogueSelectionName => 'Selection name';

  @override
  String get catalogueForParty => 'For party';

  @override
  String get catalogueAnyone => 'Anyone';

  @override
  String get catalogueSaveSelection => 'Save selection';

  @override
  String get catalogueEmptyCart => 'Empty cart';

  @override
  String get catalogueColsCode => 'Design no.';

  @override
  String get catalogueColsName => 'Name';

  @override
  String get catalogueColsSize => 'Size';

  @override
  String get catalogueColsRate => 'Rate';

  @override
  String get catalogueColsMrp => 'MRP';

  @override
  String get catalogueColsStock => 'Stock';

  @override
  String get cataloguePrintPdf => 'Print or PDF';

  @override
  String get catalogueExportExcel => 'Export to Excel';

  @override
  String get catalogueShowPrices => 'Show prices';

  @override
  String get catalogueShowStock => 'Show sizes in stock';

  @override
  String get catalogueDeleteConfirm =>
      'Delete this selection? A shared link stops working.';

  @override
  String get catalogueDelete => 'Delete selection';

  @override
  String get catalogueShareTitle => 'Share';

  @override
  String catalogueSharedUntil(String date) {
    return 'A link is live until $date. Making a new one stops the old one.';
  }

  @override
  String get catalogueShareHint =>
      'Make a link that opens this catalogue without signing in, then copy it or send it on WhatsApp.';

  @override
  String get catalogueLinkWorksFor => 'Link works for';

  @override
  String catalogueDays(String n) {
    return '$n days';
  }

  @override
  String get catalogueNewLink => 'Make a new link';

  @override
  String get catalogueMakeLink => 'Make a link';

  @override
  String get catalogueStopSharing => 'Stop sharing';

  @override
  String get catalogueLink => 'Link';

  @override
  String get catalogueCopied => 'Link copied.';

  @override
  String get catalogueCopy => 'Copy';

  @override
  String get catalogueWhatsappTo => 'WhatsApp number';

  @override
  String catalogueSentDemo(String to) {
    return 'Recorded as sent to $to (demo: no WhatsApp provider is set up yet).';
  }

  @override
  String catalogueSent(String to) {
    return 'Sent to $to on WhatsApp.';
  }

  @override
  String get catalogueSendWhatsapp => 'Send on WhatsApp';

  @override
  String catalogueOrderHint(String party) {
    return 'Type quantities by size to make a sales order for $party.';
  }

  @override
  String catalogueMrp(String v) {
    return 'MRP $v';
  }

  @override
  String catalogueOrderTotal(String pieces, String value) {
    return 'Pieces: $pieces, value $value before tax';
  }

  @override
  String catalogueOrderNarration(String name) {
    return 'From catalogue selection $name';
  }

  @override
  String get catalogueMakeOrder => 'Make sales order';

  @override
  String catalogueForPartyLine(String party) {
    return 'For $party';
  }

  @override
  String get catalogueSelectionSubtitle => 'A catalogue selection';

  @override
  String get catalogueLinkExpiredTitle => 'This catalogue is no longer shared';

  @override
  String get catalogueLinkExpired =>
      'The link has expired or was replaced. Ask the sender for a new one.';

  @override
  String get catalogueErrorsUnknownStyle => 'That design no longer exists.';

  @override
  String get catalogueErrorsUnknownColor => 'This design has no such colour.';

  @override
  String get catalogueErrorsUnknownFile =>
      'The photo did not upload. Try again.';

  @override
  String get catalogueErrorsFileType => 'Use a JPEG, PNG or WebP photo.';

  @override
  String get catalogueErrorsFileTooLarge => 'The photo is too large.';

  @override
  String get catalogueErrorsFileEmpty => 'The photo is empty.';

  @override
  String get catalogueErrorsDuplicateImage =>
      'This photo is already on this design and colour.';

  @override
  String get catalogueErrorsNoLines => 'Add at least one design.';

  @override
  String get catalogueErrorsDuplicateLine =>
      'A design and colour is in the list twice.';

  @override
  String get catalogueErrorsUnknownAccount => 'Pick a party from the list.';

  @override
  String get catalogueErrorsInvalidDays => 'A link can last 1 to 90 days.';

  @override
  String get catalogueErrorsShareLinkStale =>
      'That link is no longer live. Make a new link first.';

  @override
  String get catalogueErrorsInvalidPhone =>
      'Enter a 10-digit Indian mobile number.';

  @override
  String get catalogueErrorsSendFailed =>
      'WhatsApp did not accept the message. Try again later.';

  @override
  String get labelsTitle => 'Barcode and price labels';

  @override
  String get labelsSubtitle =>
      'Print tags with the barcode, MRP and size on label rolls, A4 sheets or hang tags.';

  @override
  String get labelsSearch => 'Scan a barcode or type a name';

  @override
  String get labelsWholeDesign => 'A whole design';

  @override
  String get labelsAddOneEach => 'One of each size';

  @override
  String get labelsAddStock => 'One per piece in stock';

  @override
  String get labelsItem => 'Item';

  @override
  String get labelsBarcode => 'Barcode';

  @override
  String get labelsMrp => 'MRP';

  @override
  String get labelsPrice => 'Price';

  @override
  String get labelsLabels => 'Labels';

  @override
  String get labelsNoBarcode => 'none';

  @override
  String get labelsRemove => 'Remove';

  @override
  String get labelsEmpty =>
      'Scan or search items, or pick a design, to add labels.';

  @override
  String get labelsStock => 'Label stock';

  @override
  String get labelsTemplatesRoll50x25 => 'Roll, 50 x 25 mm, one across';

  @override
  String get labelsTemplatesRoll38x25x2 => 'Roll, 38 x 25 mm, two across';

  @override
  String get labelsTemplatesA4x65 => 'A4 sheet, 65 labels (38.1 x 21.2 mm)';

  @override
  String get labelsTemplatesTag50x75 => 'Hang tag, 50 x 75 mm';

  @override
  String get labelsTemplatesA4x48 => 'A4 sheet, 48 labels (45.7 x 21.2 mm)';

  @override
  String get labelsTemplatesA4x40 => 'A4 sheet, 40 labels (45.7 x 25.4 mm)';

  @override
  String get labelsTemplatesA4x24 => 'A4 sheet, 24 labels (63.5 x 33.9 mm)';

  @override
  String get labelsFieldsBusiness => 'Business name';

  @override
  String get labelsFieldsName => 'Item name';

  @override
  String get labelsFieldsDesign => 'Design no.';

  @override
  String get labelsFieldsColourSize => 'Colour and size';

  @override
  String get labelsFieldsMrp => 'MRP';

  @override
  String get labelsFieldsPrice => 'Selling price';

  @override
  String get labelsFieldsExtra => 'Extra line';

  @override
  String get labelsFieldsPhoto => 'Item photo';

  @override
  String get labelsExtraText => 'Extra line text';

  @override
  String get labelsExtraHint =>
      'For example the month of manufacture or the maker\'s address.';

  @override
  String get labelsPreview => 'Preview at actual size';

  @override
  String get labelsPreviewEmpty => 'Add an item to see a label.';

  @override
  String labelsPrint(String n) {
    return 'Print $n labels';
  }

  @override
  String get labelsPrintHint =>
      'The print window opens at the label size; choose the label printer and set margins to none.';

  @override
  String get labelsNothingToPrint =>
      'Nothing to print. Choose the labels in Inventory, then press Print.';

  @override
  String get labelsForBill => 'Print labels for these goods';

  @override
  String get labelsPrintLabels => 'Print labels';

  @override
  String get labelsCopies => 'Copies of each label';

  @override
  String get labelsSkipUsed => 'Labels already used on the first sheet';

  @override
  String get labelsSkipHint =>
      'Leaves that many places blank on a part-used sheet.';

  @override
  String get labelsMode => 'Labels';

  @override
  String get labelsModeSingle => 'One label for each barcode';

  @override
  String get labelsModeSizes =>
      'One label for each design and colour, listing its sizes';

  @override
  String get labelsGiveBarcodes => 'Give barcodes to items that have none';

  @override
  String labelsGiveBarcodesDone(String n) {
    return '$n items now have a barcode.';
  }

  @override
  String get labelsGiveBarcodesFailed => 'Could not give barcodes.';

  @override
  String get labelsAttrsOnLabel => 'Print on the label';

  @override
  String get shareSendWhatsApp => 'Send on WhatsApp';

  @override
  String get shareSend => 'Send';

  @override
  String get shareMobile => 'Mobile number';

  @override
  String shareSentTo(String to) {
    return 'Sent on WhatsApp to $to';
  }

  @override
  String get shareAgain => 'Send again';

  @override
  String get shareFailed => 'Not sent. Check the number and try again.';

  @override
  String get shareAutoFailed =>
      'The bill could not go on WhatsApp by itself. Send it again.';

  @override
  String get shareRemind => 'Remind';

  @override
  String get shareRemindAll => 'Remind everyone overdue';

  @override
  String get shareRemindAllConfirm =>
      'Send a payment reminder on WhatsApp to every customer with overdue bills?';

  @override
  String get shareReminded => 'Reminder sent';

  @override
  String shareRemindedAll(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n reminders sent',
      one: '$n reminder sent',
      zero: 'No reminders sent',
    );
    return '$_temp0';
  }

  @override
  String shareNoPhone(String names) {
    return 'No mobile number, call them: $names';
  }

  @override
  String get shareLogTitle => 'WhatsApp log';

  @override
  String get shareLogSubtitle =>
      'Every bill, invoice, reminder and message sent to customers, newest first.';

  @override
  String get shareFilterAll => 'All';

  @override
  String get shareFilterSent => 'Sent';

  @override
  String get shareFilterFailed => 'Failed';

  @override
  String get shareThisMonth => 'Counts are for this month';

  @override
  String get shareWhen => 'When';

  @override
  String get shareToCol => 'To';

  @override
  String get shareKind => 'Type';

  @override
  String get shareMessage => 'Message';

  @override
  String get shareStatus => 'Status';

  @override
  String shareBy(String name) {
    return 'by $name';
  }

  @override
  String get shareNone =>
      'No messages yet. Bills, invoices and reminders you send on WhatsApp will show here.';

  @override
  String get shareKindsBillShare => 'Counter bill';

  @override
  String get shareKindsInvoiceShare => 'Invoice';

  @override
  String get shareKindsPaymentReminderLink => 'Payment reminder';

  @override
  String get shareKindsPaymentReminder => 'Payment reminder';

  @override
  String get shareKindsOrderConfirmation => 'Order confirmation';

  @override
  String get shareKindsFollowUp => 'Follow-up';

  @override
  String get shareExpiredTitle => 'This link is no longer active';

  @override
  String get shareExpired =>
      'The link has expired. Ask the shop to send it again.';

  @override
  String get shareStatement => 'Statement';

  @override
  String shareStatementFor(String name) {
    return 'Statement for $name';
  }

  @override
  String shareAsOf(String date) {
    return 'As on $date';
  }

  @override
  String get shareBalance => 'Balance due';

  @override
  String shareOverdue(String amount) {
    return '₹$amount overdue';
  }

  @override
  String get shareBill => 'Bill';

  @override
  String get shareDate => 'Date';

  @override
  String get shareDue => 'Due on';

  @override
  String get shareLate => 'Late by';

  @override
  String get shareAmount => 'Amount';

  @override
  String shareDays(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n days',
      one: '$n day',
    );
    return '$_temp0';
  }

  @override
  String get shareNotDue => 'Not due';

  @override
  String get shareNothingOpen => 'Nothing is due. Thank you.';

  @override
  String shareAdvance(String amount) {
    return 'Less advance paid: ₹$amount';
  }

  @override
  String get sharePayTo => 'Pay to';

  @override
  String get shareStatementNote =>
      'If you have already paid, please ignore this statement or share the payment details with us.';

  @override
  String get shareErrorsInvalidPhone => 'Enter a 10-digit mobile number.';

  @override
  String get shareErrorsNothingOutstanding => 'Nothing is outstanding.';

  @override
  String get shareErrorsSendFailed =>
      'WhatsApp did not accept the message. Try again.';

  @override
  String get shareErrorsOutside24hWindow =>
      'This customer has not messaged in 24 hours, so WhatsApp needs an approved template. Add its approved name under Message templates.';

  @override
  String get shareErrorsBillVoid => 'This bill was cancelled.';

  @override
  String get shareErrorsInvoiceCancelled => 'This invoice was cancelled.';

  @override
  String get shareErrorsUnknownTemplate =>
      'The message template was archived. Restore it under Message templates.';

  @override
  String get launcherTitle => 'All actions';

  @override
  String get launcherSubtitle =>
      'Every entry, screen and report in one place. The star pins a tile to My Menu.';

  @override
  String get launcherFilter => 'Type to find an action';

  @override
  String get launcherPin => 'Add to My Menu';

  @override
  String get launcherUnpin => 'Remove from My Menu';

  @override
  String get launcherSaveFailed => 'Could not save My Menu. Try again.';

  @override
  String get launcherNoMatch => 'Nothing matches that.';

  @override
  String get launcherDone => 'Done';

  @override
  String get launcherEdit => 'Edit tiles';

  @override
  String get launcherAddTiles => 'Add tiles';

  @override
  String get launcherReset => 'Back to the default tiles';

  @override
  String get launcherMoveLeft => 'Move earlier';

  @override
  String get launcherMoveRight => 'Move later';

  @override
  String get launcherEmpty => 'No tiles yet. Add some from All actions.';

  @override
  String get launcherMyMenu => 'My Menu';

  @override
  String launcherMyMenuSubtitle(String name) {
    return 'Hello $name. Your own tiles; change them with Edit tiles.';
  }

  @override
  String get launcherWaiting => 'Waiting for you';

  @override
  String get launcherSalesToday => 'Sales today';

  @override
  String get launcherToCollect => 'To collect';

  @override
  String get launcherToPay => 'To pay';

  @override
  String launcherOverdue(String amount) {
    return '$amount overdue';
  }

  @override
  String get launcherFullDashboard => 'Full dashboard';

  @override
  String get launcherGroupsEntries => 'New entry';

  @override
  String get launcherGroupsPos => 'Showroom counter';

  @override
  String get launcherGroupsSales => 'Sales';

  @override
  String get launcherGroupsPurchase => 'Purchase';

  @override
  String get launcherGroupsInventory => 'Stock';

  @override
  String get launcherGroupsManufacturing => 'Production and job work';

  @override
  String get launcherGroupsAccounts => 'Accounts and GST';

  @override
  String get launcherGroupsBanking => 'Banking';

  @override
  String get launcherGroupsReports => 'Reports';

  @override
  String get launcherGroupsCrm => 'Customers and WhatsApp';

  @override
  String get launcherGroupsHr => 'Staff and payroll';

  @override
  String get launcherGroupsExpenses => 'Expenses';

  @override
  String get launcherGroupsAssets => 'Fixed assets';

  @override
  String get launcherGroupsProjects => 'Projects';

  @override
  String get launcherGroupsHome => 'Home';

  @override
  String get launcherGroupsSettings => 'Settings';

  @override
  String get launcherLaunchpad => 'Launchpad';

  @override
  String launcherPinned(String n) {
    return '$n pinned';
  }

  @override
  String get launcherRecent => 'Recently opened';

  @override
  String get launcherMoney => 'Today\'s money';

  @override
  String launcherVsYesterday(String pct) {
    return '$pct% on yesterday';
  }

  @override
  String launcherCounterBills(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n counter bills',
      one: '$n counter bill',
    );
    return '$_temp0';
  }

  @override
  String get launcherCashToday => 'Cash at the counters';

  @override
  String get launcherUpiToday => 'UPI at the counters';

  @override
  String get launcherCardToday => 'Card at the counters';

  @override
  String get launcherOverdueToCollect => 'Overdue to collect';

  @override
  String get launcherAllTab => 'Everything';

  @override
  String get launcherGridView => 'Tiles';

  @override
  String get launcherListView => 'List';

  @override
  String get launcherOpen => 'Open';

  @override
  String launcherCount(String n) {
    return '$n screens and entries you can open';
  }

  @override
  String get menuHMasters => 'Masters';

  @override
  String get menuHTransaction => 'Transaction';

  @override
  String get menuHReports => 'Reports';

  @override
  String get menuHAccountReports => 'Account Reports';

  @override
  String get menuHPayroll => 'Payroll';

  @override
  String get menuHUtility => 'Utility';

  @override
  String get menuHChat => 'Chat';

  @override
  String get menuHExit => 'Exit';

  @override
  String get menuSoon => 'Soon';

  @override
  String get menuNotBuilt => 'Not built yet; on the build list.';

  @override
  String get menuFilter => 'Filter';

  @override
  String get menuHome => 'Home';

  @override
  String get menuOpenScreens => 'Open screens';

  @override
  String get menuGAccount => 'Account';

  @override
  String get menuGStock => 'Stock';

  @override
  String get menuGParameters => 'Parameters';

  @override
  String get menuGPromotion => 'Promotion Master';

  @override
  String get menuGSales => 'Sales Transaction';

  @override
  String get menuGAccounting => 'Accounting Transaction';

  @override
  String get menuGPurchase => 'Purchase Transaction';

  @override
  String get menuGJobwork => 'Jobwork Transaction';

  @override
  String get menuGOther => 'Other Transaction';

  @override
  String get menuGSalesReports => 'Sales Reports';

  @override
  String get menuGStockReports => 'Stock Reports';

  @override
  String get menuGCustomReports => 'Custom Reports and Checks';

  @override
  String get menuGAccountReportsGroup => 'Account Reports Group';

  @override
  String get menuGFinalReportGroup => 'Final Report Group';

  @override
  String get menuGMasterGroup => 'Master Group';

  @override
  String get menuGPayrollTransactionGroup => 'Payroll Transaction Group';

  @override
  String get menuGReportGroup => 'Report Group';

  @override
  String get menuGUtilityGroup => 'Utility Group';

  @override
  String get menuGBarcodeGroup => 'Barcode Group';

  @override
  String get menuGExtraUtility => 'Extra Utility';

  @override
  String get menuGUserManagement => 'User Management';

  @override
  String get menuGSoftwareUtility => 'Software Utility';

  @override
  String get menuGChatGroup => 'Chat and Customers';

  @override
  String get menuIAccountMaster => 'Account Master';

  @override
  String get menuIBankMaster => 'Bank Master';

  @override
  String get menuIOpeningBalance => 'Opening Balance';

  @override
  String get menuIBalanceSheetGroup => 'Balance Sheet Group';

  @override
  String get menuIAccountGroup => 'Account Group';

  @override
  String get menuIAccountCategory => 'Account Category';

  @override
  String get menuIRegionMaster => 'Region Master';

  @override
  String get menuICustomerSubCategory => 'Customer Sub Category';

  @override
  String get menuIRemarksMaster => 'Remarks Master';

  @override
  String get menuICompanyMaster => 'Company Master';

  @override
  String get menuICountryMaster => 'Country Master';

  @override
  String get menuIDepartmentMaster => 'Department Master';

  @override
  String get menuIManufactureCompany => 'Manufacture Company';

  @override
  String get menuIBrandMaster => 'Brand Master';

  @override
  String get menuIProductMaster => 'Product Master';

  @override
  String get menuIStyleMaster => 'Style Master';

  @override
  String get menuIItemGroup => 'Item Group';

  @override
  String get menuIItemMaster => 'Item Master';

  @override
  String get menuIDesignMaster => 'Design Master';

  @override
  String get menuIColorMaster => 'Color Master';

  @override
  String get menuISizeGroupMaster => 'Size Group Master';

  @override
  String get menuISizeMaster => 'Size Master';

  @override
  String get menuIFabric => 'Fabric';

  @override
  String get menuISleeves => 'Sleeves';

  @override
  String get menuINeck => 'Neck';

  @override
  String get menuIFit => 'Fit';

  @override
  String get menuISeason => 'Season';

  @override
  String get menuIStyleAttr => 'Style';

  @override
  String get menuIGender => 'Gender';

  @override
  String get menuITypeMaster => 'Type Master';

  @override
  String get menuISubCategory9 => 'Sub Category 9';

  @override
  String get menuISubCategory10 => 'Sub Category 10';

  @override
  String get menuIMaterialMaster => 'Material Master';

  @override
  String get menuIFixedBarcode => 'Fixed Barcode';

  @override
  String get menuIMinMaxStock => 'Min Max Stock Define';

  @override
  String get menuIOpeningStock => 'Opening Stock';

  @override
  String get menuISeasonMaster => 'Season Master';

  @override
  String get menuIProcessMaster => 'Process Master';

  @override
  String get menuIOrderType => 'Order Type';

  @override
  String get menuIWarehouses => 'Godowns and Stores';

  @override
  String get menuIDayBookMaster => 'DayBook Master';

  @override
  String get menuILedgerParameter => 'Ledger Parameter';

  @override
  String get menuISalesmanMaster => 'Salesman Master';

  @override
  String get menuITaxMaster => 'Tax Master';

  @override
  String get menuITdsMaster => 'TDS Master';

  @override
  String get menuITcsTaxMaster => 'TCS Tax Master';

  @override
  String get menuIFinanceYearMaster => 'Finance Year Master';

  @override
  String get menuIHsnCodeMaster => 'HSN Code Master';

  @override
  String get menuISalesReturnReason => 'Sales Return Reason';

  @override
  String get menuISalesmanCommTarget => 'Salesman Comm Target';

  @override
  String get menuIItemDiscountSetup => 'Item Discount SetUp';

  @override
  String get menuIPromoMaster => 'Promo Master';

  @override
  String get menuISisSetup => 'SIS Setup';

  @override
  String get menuIItemCommissionSetup => 'Item Commission SetUp';

  @override
  String get menuISourceMaster => 'Source Master';

  @override
  String get menuISalesOrderWh => 'Sales Order (Wh)';

  @override
  String get menuIWhSalesOrderCancel => 'WhSales Order Cancel';

  @override
  String get menuIDeliveryOrder => 'Delivery Order (D.O)';

  @override
  String get menuIDeliveryChallan => 'Delivery Challan';

  @override
  String get menuISalesBillWh => 'Sales Bill (Wh)';

  @override
  String get menuIDeliveryChallanReturnWh => 'Delivery Challan Return (Wh)';

  @override
  String get menuICreditNoteWh => 'Credit Note (Wh)';

  @override
  String get menuIAdvanceReceipt => 'Advance Receipt';

  @override
  String get menuICashPayRec => 'Cash Pay/Rec';

  @override
  String get menuIBankPayRec => 'Bank Pay/Rec';

  @override
  String get menuIBillWiseReceipt => 'Bill Wise Receipt';

  @override
  String get menuICardReceipt => 'Card Receipt';

  @override
  String get menuIJournalVoucher => 'Journal Voucher';

  @override
  String get menuIContraVoucher => 'Contra Voucher';

  @override
  String get menuIPurchaseOrder => 'Purchase Order';

  @override
  String get menuIInwardChallan => 'Inward Challan';

  @override
  String get menuIPurchase => 'Purchase';

  @override
  String get menuIGoodsReturn => 'Goods Return';

  @override
  String get menuIDebitNote => 'Debit Note';

  @override
  String get menuIGstJv => 'GST JV';

  @override
  String get menuIJobIssue => 'Job Issue';

  @override
  String get menuIJobReceipt => 'Job Receipt';

  @override
  String get menuIJobWorkIssue => 'JobWork Issue';

  @override
  String get menuIJobWorkReceipt => 'JobWork Receipt';

  @override
  String get menuIStockAdjustment => 'Stock Adjustment';

  @override
  String get menuISampleIssue => 'Sample Issue';

  @override
  String get menuISampleReceive => 'Sample Receive';

  @override
  String get menuIQuotation => 'Quotation';

  @override
  String get menuILrTransportEntry => 'LR/Transport Entry';

  @override
  String get menuIEWayBill => 'E-Way Bill';

  @override
  String get menuIRePackingBox => 'RePacking Box';

  @override
  String get menuIReOpenBox => 'ReOpen Box';

  @override
  String get menuILedgerReport => 'Ledger Report';

  @override
  String get menuICashBookReport => 'Cash Book Report';

  @override
  String get menuIBankReport => 'Bank Report';

  @override
  String get menuIBankReconciliation => 'Bank Reconciliation';

  @override
  String get menuIGroupMonthSummary => 'Group/Month Summary';

  @override
  String get menuICashBankExpense => 'Cash Bank Expense';

  @override
  String get menuICashFlowReportGroup => 'Cash Flow Report Group';

  @override
  String get menuIBillToBillAdjustment => 'Bill To Bill Adjustment';

  @override
  String get menuIMsmeReport => 'MSME Report';

  @override
  String get menuIOutstandingPayable => 'OutStanding Payable';

  @override
  String get menuIOutstandingReceivable => 'OutStanding Receivable';

  @override
  String get menuIDebtorsList => 'Debtors List';

  @override
  String get menuICreditorList => 'Creditor List';

  @override
  String get menuIInterestReport => 'Interest Report';

  @override
  String get menuIDepreciationAssetReport => 'Depreciation Asset Report';

  @override
  String get menuIJournalVoucherReport => 'Journal Voucher Report';

  @override
  String get menuIGstReport => 'GST Report';

  @override
  String get menuITdsReport => 'TDS Report';

  @override
  String get menuITdsForm26q => 'TDS Form26Q';

  @override
  String get menuIFinalReport => 'Final Report';

  @override
  String get menuIRcmRegister => 'RCM Register';

  @override
  String get menuITcsReport => 'TCS Report';

  @override
  String get menuIEmployee => 'Employee';

  @override
  String get menuIEmployeeKyc => 'Employee KYC Update';

  @override
  String get menuISalaryDeduction => 'Salary Deduction';

  @override
  String get menuIWeekOff => 'Week Off';

  @override
  String get menuIWeekOffCancel => 'Week Off Cancel';

  @override
  String get menuIHolidays => 'Holidays';

  @override
  String get menuIDesignation => 'Designation';

  @override
  String get menuIDepartment => 'Department';

  @override
  String get menuIShiftMaster => 'Shift Master';

  @override
  String get menuIDailyAttendance => 'Daily Attendance';

  @override
  String get menuILeaveApplication => 'Leave Application';

  @override
  String get menuIAdvanceSalary => 'Advance Salary (Upad)';

  @override
  String get menuILoanIssue => 'Loan Issue';

  @override
  String get menuILoanReceipt => 'Loan Receipt';

  @override
  String get menuIMonthlySalary => 'Monthly Salary';

  @override
  String get menuIStipend => 'Stipend';

  @override
  String get menuISalaryPayment => 'Salary Payment';

  @override
  String get menuIStipendPayment => 'Stipend Payment';

  @override
  String get menuIIncentive => 'Incentive';

  @override
  String get menuIOtherDeduction => 'Other Deduction';

  @override
  String get menuIAdvanceLoanRequest => 'Advance And Loan Request';

  @override
  String get menuIMonthlyAttendanceRegister => 'Monthly Attendance Register';

  @override
  String get menuIDayWiseAttendanceRegister => 'Day Wise Attendance Register';

  @override
  String get menuISalarySlipRegister => 'SalarySlip Register Report';

  @override
  String get menuIPtReport => 'PT Report';

  @override
  String get menuILeaveReport => 'Leave Report';

  @override
  String get menuIMenuLogSessionReport => 'Menu Log Session Report';

  @override
  String get menuIPayrollParameter => 'PayRoll Parameter';

  @override
  String get menuIDeviceSettings => 'Device Settings';

  @override
  String get menuIBarcodePrint => 'Barcode Print';

  @override
  String get menuIBarcodeSearch => 'Barcode Search';

  @override
  String get menuIBarcodeDesignImage => 'Barcode/Design Image';

  @override
  String get menuIRateUpdation => 'Rate Updation';

  @override
  String get menuIImageCatalogue => 'Image Catalogue';

  @override
  String get menuISalesDiscountMaster => 'Sales Discount Master';

  @override
  String get menuISalesDiscountDesignWise => 'Sales Discount Design Wise';

  @override
  String get menuISalesmanCommission => 'Salesman Commission';

  @override
  String get menuIDayClose => 'Day Close';

  @override
  String get menuISms => 'SMS';

  @override
  String get menuIEmail => 'Email';

  @override
  String get menuIBulkMessenger => 'Bulk Messenger';

  @override
  String get menuILogHistoryReport => 'Log History Report';

  @override
  String get menuIOutstandingAdj => 'Out Standing Adj';

  @override
  String get menuIResetPhysicalStock => 'Reset Physical Stock';

  @override
  String get menuIPhysicalStockVerification => 'Physical Stock Verification';

  @override
  String get menuIMerge => 'Merge';

  @override
  String get menuISalesStockLedgerDiff => 'Sales Stock Ledger Diff';

  @override
  String get menuINoteReport => 'Note Report';

  @override
  String get menuIEInvoiceUpload => 'E-Invoice Upload';

  @override
  String get menuIEWayBillUpload => 'E-WayBill Upload';

  @override
  String get menuIAutoOutstandingReminder => 'Auto Outstanding Reminder';

  @override
  String get menuIUsers => 'Users';

  @override
  String get menuIUserGroup => 'User Group';

  @override
  String get menuICurrentDateSetting => 'Current Date Setting';

  @override
  String get menuIDataLockTillDate => 'Data Lock Till Date';

  @override
  String get menuIMyDevices => 'My Devices';

  @override
  String get menuILedgerStockPosting => 'Ledger And Stock Posting';

  @override
  String get menuIReportType => 'Report Type';

  @override
  String get menuIUserParameter => 'User Parameter';

  @override
  String get menuIBalanceTransfer => 'Balance Transfer';

  @override
  String get menuIDatabaseBackup => 'Database Backup';

  @override
  String get menuISoftwareUpdate => 'Software Update';

  @override
  String get menuIDbUpdates => 'DB Updates';

  @override
  String get menuIScheduleBackup => 'Schedule Backup';

  @override
  String get menuIExportVouchersPdf => 'Export Vouchers to PDF';

  @override
  String get menuIEmployeeDepartment => 'Department';

  @override
  String get menuISensitiveChanges => 'Sensitive changes';

  @override
  String get menuIDatedChanges => 'Dated Changes';

  @override
  String get menuIStockLosses => 'Stock Losses';

  @override
  String get menuIMonthEndClose => 'Month-End Close';

  @override
  String get menuIGstWorkspace => 'GST Workspace';

  @override
  String get menuIWorkingCapital => 'Working Capital';

  @override
  String get menuIStockFinance => 'Stock Finance';

  @override
  String get menuIProfitability => 'Profitability';

  @override
  String get menuIInternalControls => 'Internal Controls';

  @override
  String get menuIReconciliation => 'Reconciliation';

  @override
  String get menuITransporterMaster => 'Transporter Master';

  @override
  String get menuIStockTransfer => 'Stock Transfer';

  @override
  String get menuILoyaltyMembers => 'Loyalty Members';

  @override
  String get menuICommissionRules => 'Commission Rules';

  @override
  String get menuIChat => 'Chat';

  @override
  String get menuIApprovals => 'Approvals';

  @override
  String get menuIYearEndCheck => 'Year-End Check';

  @override
  String get menuIServiceDesk => 'Service Desk';

  @override
  String get menuIUserActivity => 'User Activity';

  @override
  String get menuIDailySales => 'Daily Sales';

  @override
  String get menuIDiscountRegister => 'Discount Register';

  @override
  String get menuISalesOrderRegister => 'Sales Order Register';

  @override
  String get menuIAttendanceAlerts => 'Absent and Late';

  @override
  String get menuIAttendanceMachines => 'Attendance Machines';

  @override
  String get menuIScenarios => 'What-if planning';

  @override
  String get menuIExports => 'Exports';

  @override
  String get menuIOwnerRegisters => 'Registers and ratios';

  @override
  String get menuICommunications => 'Communication centre';

  @override
  String get menuIReceivingDesk => 'Receiving and inspection';

  @override
  String get menuIStockAudit => 'Stock audit report';

  @override
  String get menuIBranchDistribution => 'Branches and share-out';

  @override
  String get menuITravelRegister => 'Travel claims';

  @override
  String get menuIInquiryLog => 'Inquiry log';

  @override
  String get menuIServiceCustomers => 'Repair and tailoring customers';

  @override
  String get menuIConsignmentSales => 'Shop-in-shop sales';

  @override
  String get menuIMarginBands => 'Mark-up bands';

  @override
  String get menuIRelabel => 'Re-labelling';

  @override
  String get menuIProcessLocks => 'Lock by document kind';

  @override
  String get menuIResetStock => 'Reset physical stock';

  @override
  String get menuIStockPostingCheck => 'Stock posting check';

  @override
  String get menuISlabCheck => 'GST slab exceptions';

  @override
  String get menuIStoreResults => 'Store results';

  @override
  String get menuIGstCompliance => 'GST compliance';

  @override
  String get menuIBranchPrices => 'Store prices';

  @override
  String get menuISerials => 'Serial numbers';

  @override
  String get menuIApprovalMemos => 'Goods on approval';

  @override
  String get listsSubtitle =>
      'A list kept for this business. Archive an entry instead of deleting it, so old documents keep their value.';

  @override
  String get listsName => 'Name';

  @override
  String get listsCode => 'Code';

  @override
  String get listsNote => 'Note';

  @override
  String get listsNewEntry => 'New entry';

  @override
  String listsShowArchived(String n) {
    return 'Show archived ($n)';
  }

  @override
  String listsEntries(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n entries',
      one: '$n entry',
    );
    return '$_temp0';
  }

  @override
  String get listsArchive => 'Archive';

  @override
  String get listsRestore => 'Restore';

  @override
  String get listsNoMatch => 'No entries match the search.';

  @override
  String get listsEmpty =>
      'Nothing in this list yet. Type the first entry on the top line.';

  @override
  String get listsEmptyReadOnly => 'Nothing in this list yet.';

  @override
  String get listsOtherLists => 'Lists';

  @override
  String get listsErrorsLookupTaken =>
      'This list already has an entry with that name.';

  @override
  String get listsErrorsEndBeforeStart =>
      'The end date is before the start date.';

  @override
  String get limitsTitle => 'Minimum and maximum stock';

  @override
  String get limitsSubtitle =>
      'Set how little and how much of each item a warehouse should hold. Items under their minimum are flagged so you know what to order.';

  @override
  String get limitsWarehouse => 'Warehouse';

  @override
  String limitsOnlyBelow(String n) {
    return 'Only below minimum ($n)';
  }

  @override
  String limitsSaved(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: 'Saved $n rows',
      one: 'Saved $n row',
    );
    return '$_temp0';
  }

  @override
  String limitsSaveN(String n) {
    return 'Save $n changed';
  }

  @override
  String get limitsItem => 'Item';

  @override
  String get limitsInStock => 'In stock';

  @override
  String get limitsMin => 'Minimum';

  @override
  String get limitsMax => 'Maximum';

  @override
  String get limitsToOrder => 'To order';

  @override
  String get limitsBelow => 'Below minimum';

  @override
  String get limitsNoMatch => 'No items match.';

  @override
  String get limitsEmpty =>
      'No items yet. Add items or styles first, then set their limits here.';

  @override
  String get limitsErrorsMaxBelowMin =>
      'The maximum cannot be less than the minimum.';

  @override
  String get billReceiptTitleReceivable => 'Bill wise receipt';

  @override
  String get billReceiptTitlePayable => 'Bill wise payment';

  @override
  String get billReceiptSubtitleReceivable =>
      'Record money received and choose the bills it pays. Anything left over stays on account and clears the oldest bills.';

  @override
  String get billReceiptSubtitlePayable =>
      'Record a payment to a supplier and choose the bills it pays. Anything left over stays on account and clears the oldest bills.';

  @override
  String get billReceiptTabReceipt => 'Receipt';

  @override
  String get billReceiptTabPayment => 'Payment';

  @override
  String get billReceiptCustomer => 'Customer';

  @override
  String get billReceiptSupplier => 'Supplier';

  @override
  String get billReceiptChoose => 'Choose a party';

  @override
  String get billReceiptAccount => 'Cash or bank account';

  @override
  String get billReceiptAmountReceived => 'Amount received';

  @override
  String get billReceiptAmountPaid => 'Amount paid';

  @override
  String get billReceiptReference => 'Reference (cheque, UPI id)';

  @override
  String get billReceiptOpenBills => 'Open bills';

  @override
  String billReceiptAdvance(String amount) {
    return 'Already on account: $amount';
  }

  @override
  String get billReceiptFillOldest => 'Fill oldest first';

  @override
  String get billReceiptClear => 'Clear';

  @override
  String get billReceiptBill => 'Bill';

  @override
  String get billReceiptDueOn => 'Due';

  @override
  String get billReceiptPending => 'Pending';

  @override
  String get billReceiptPayNow => 'Pay now';

  @override
  String billReceiptLate(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n days late',
      one: '$n day late',
    );
    return '$_temp0';
  }

  @override
  String get billReceiptNoBills => 'No open bills for this party.';

  @override
  String get billReceiptOnBills => 'On bills';

  @override
  String get billReceiptOnAccount => 'On account';

  @override
  String get billReceiptSaveReceipt => 'Save receipt';

  @override
  String get billReceiptSavePayment => 'Save payment';

  @override
  String billReceiptSaved(String number) {
    return 'Saved as $number';
  }

  @override
  String get billReceiptErrorsOverAllocated =>
      'The bills add up to more than the amount.';

  @override
  String get billReceiptErrorsBillNotOpen =>
      'One of the bills is no longer open. Reload and try again.';

  @override
  String get billReceiptErrorsOverBill =>
      'An amount is more than the bill still owes.';

  @override
  String get billReceiptErrorsAmountRequired => 'Enter the amount.';

  @override
  String get billReceiptErrorsBillTwice => 'The same bill is listed twice.';

  @override
  String get gstjvTitle => 'GST journal voucher';

  @override
  String get gstjvSubtitle =>
      'Adjust GST on its own: pay tax out of credit, reverse or claim credit, or raise or cut tax payable. No goods or party bill is involved.';

  @override
  String get gstjvTax => 'Tax';

  @override
  String get gstjvCreditAvailable => 'Credit available';

  @override
  String get gstjvLiabilityOwed => 'Tax payable';

  @override
  String get gstjvHeadCgst => 'CGST';

  @override
  String get gstjvHeadSgst => 'SGST';

  @override
  String get gstjvHeadIgst => 'IGST';

  @override
  String get gstjvHeadCess => 'Cess';

  @override
  String get gstjvKind => 'What you are adjusting';

  @override
  String get gstjvKindsSetoff => 'Pay tax out of credit';

  @override
  String get gstjvKindsItcReverse => 'Reverse input credit';

  @override
  String get gstjvKindsItcClaim => 'Claim input credit';

  @override
  String get gstjvKindsLiabilityAdd => 'Add to tax payable';

  @override
  String get gstjvKindsLiabilityCut => 'Reduce tax payable';

  @override
  String get gstjvHelpSetoff =>
      'Uses input credit to pay output tax. IGST credit pays IGST, CGST and SGST; CGST and SGST credit pay their own tax and IGST.';

  @override
  String get gstjvHelpItcReverse =>
      'Takes credit back out of the input tax accounts, for example blocked credit or credit on lost goods. The other side goes to the account you choose.';

  @override
  String get gstjvHelpItcClaim =>
      'Adds credit to the input tax accounts, for example credit missed in an earlier month. The other side comes from the account you choose.';

  @override
  String get gstjvHelpLiabilityAdd =>
      'Adds to tax payable, for example tax on reverse charge or a demand. The other side is charged to the account you choose.';

  @override
  String get gstjvHelpLiabilityCut =>
      'Reduces tax payable, for example a tax-only credit note. The other side goes to the account you choose.';

  @override
  String get gstjvPay => 'Tax to pay';

  @override
  String get gstjvUsing => 'Credit to use';

  @override
  String get gstjvAmount => 'Amount';

  @override
  String get gstjvAddRow => 'Add a row';

  @override
  String get gstjvRemoveRow => 'Remove this row';

  @override
  String get gstjvCounter => 'Other side of the entry';

  @override
  String get gstjvChooseCounter => 'Choose an account';

  @override
  String get gstjvPost => 'Post voucher';

  @override
  String gstjvPosted(String number) {
    return 'Posted $number';
  }

  @override
  String get gstjvErrorsSetoffNotAllowed => 'That credit cannot pay that tax.';

  @override
  String get gstjvErrorsAmountRequired => 'Enter an amount.';

  @override
  String get gstjvErrorsCounterAccountRequired =>
      'Choose the account for the other side of the entry.';

  @override
  String get gstjvErrorsInvalidAmount => 'Enter a valid amount.';

  @override
  String get deliveryOrdersTitle => 'Delivery orders';

  @override
  String get deliveryOrdersSubtitle =>
      'Tell the warehouse what to send. No stock moves until a challan is made against the order.';

  @override
  String get deliveryOrdersNew => 'New delivery order';

  @override
  String get deliveryOrdersDate => 'Date';

  @override
  String get deliveryOrdersNumber => 'Number';

  @override
  String get deliveryOrdersCustomer => 'Customer';

  @override
  String get deliveryOrdersStatusLabel => 'Status';

  @override
  String get deliveryOrdersPieces => 'Pieces';

  @override
  String get deliveryOrdersSent => 'Sent';

  @override
  String get deliveryOrdersBilled => 'Billed';

  @override
  String get deliveryOrdersEmpty => 'No delivery orders yet.';

  @override
  String get deliveryOrdersStatusOpen => 'Open';

  @override
  String get deliveryOrdersStatusClosed => 'Closed';

  @override
  String get deliveryOrdersStatusCancelled => 'Cancelled';

  @override
  String get deliveryOrdersDeliverBy => 'Deliver by';

  @override
  String get deliveryOrdersTransporter => 'Transporter';

  @override
  String get deliveryOrdersItem => 'Item';

  @override
  String get deliveryOrdersQty => 'Quantity';

  @override
  String get deliveryOrdersChooseItem => 'Choose an item';

  @override
  String get deliveryOrdersRemoveLine => 'Remove this line';

  @override
  String get deliveryOrdersSave => 'Save delivery order';

  @override
  String deliveryOrdersFromOrder(String number) {
    return 'Against sales order $number';
  }

  @override
  String deliveryOrdersFromDeliveryOrder(String number) {
    return 'Against delivery order $number';
  }

  @override
  String get deliveryOrdersFromOrderButton => 'Delivery order';

  @override
  String get deliveryOrdersOrdered => 'Ordered';

  @override
  String get deliveryOrdersToSend => 'Still to send';

  @override
  String get deliveryOrdersNotBilled => 'Not yet billed';

  @override
  String get deliveryOrdersChallans => 'Challans made';

  @override
  String get deliveryOrdersNoChallans => 'No challan made yet.';

  @override
  String get deliveryOrdersMakeChallan => 'Make challan';

  @override
  String get deliveryOrdersClose => 'Close order';

  @override
  String get deliveryOrdersCancel => 'Cancel order';

  @override
  String deliveryOrdersDeliverByOn(String date) {
    return 'deliver by $date';
  }

  @override
  String get deliveryOrdersErrorsOverDelivery =>
      'That is more than the sales order still has to deliver.';

  @override
  String get deliveryOrdersErrorsOverDispatch =>
      'That is more than this delivery order still has to send.';

  @override
  String get deliveryOrdersErrorsDeliveryOrderNotOpen =>
      'This delivery order is closed or cancelled.';

  @override
  String get deliveryOrdersErrorsDeliveryOrderHasDispatch =>
      'Goods have already gone out against this order, so it cannot be cancelled. Close it instead.';

  @override
  String get deliveryOrdersErrorsDeliveryOrderCustomerMismatch =>
      'This delivery order is for a different customer.';

  @override
  String get deliveryOrdersErrorsDeliveryOrderItemMismatch =>
      'That item is not on the delivery order.';

  @override
  String get deliveryOrdersErrorsUnknownDeliveryOrderLine =>
      'That delivery order line was not found.';

  @override
  String get loanRequestsTitle => 'Advance and loan requests';

  @override
  String get loanRequestsSubtitle =>
      'Ask for an advance or loan on an employee\'s behalf. Nothing is paid until someone with approval rights approves it.';

  @override
  String get loanRequestsEmployee => 'Employee';

  @override
  String get loanRequestsChooseEmployee => 'Choose an employee';

  @override
  String get loanRequestsKind => 'Type';

  @override
  String get loanRequestsKindsAdvance => 'Salary advance';

  @override
  String get loanRequestsKindsLoan => 'Loan';

  @override
  String get loanRequestsAmount => 'Amount';

  @override
  String get loanRequestsInstalment => 'Recovery per month';

  @override
  String get loanRequestsReason => 'Reason';

  @override
  String get loanRequestsSend => 'Send request';

  @override
  String get loanRequestsWaiting => 'Waiting for a decision';

  @override
  String get loanRequestsNonePending => 'No requests waiting.';

  @override
  String get loanRequestsHistory => 'Decided';

  @override
  String loanRequestsPerMonth(String amount) {
    return '$amount a month';
  }

  @override
  String get loanRequestsDecide => 'Decide';

  @override
  String get loanRequestsPaidFrom => 'Pay from';

  @override
  String get loanRequestsNote => 'Note';

  @override
  String get loanRequestsApprove => 'Approve and pay';

  @override
  String get loanRequestsReject => 'Reject';

  @override
  String get loanRequestsStatusApproved => 'Approved';

  @override
  String get loanRequestsStatusRejected => 'Rejected';

  @override
  String get loanRequestsErrorsRequestAlreadyDecided =>
      'This request has already been decided.';

  @override
  String get loanRequestsErrorsPaymentDetailsRequired =>
      'Choose the account and the date to pay it from.';

  @override
  String get stipendsTitle => 'Stipend';

  @override
  String get stipendsSubtitle =>
      'Pay a trainee or apprentice a monthly stipend. One payment per person per month, with no PF or ESI.';

  @override
  String get stipendsMonth => 'Month';

  @override
  String get stipendsShow => 'Show';

  @override
  String get stipendsEmployee => 'Employee';

  @override
  String get stipendsChooseEmployee => 'Choose an employee';

  @override
  String get stipendsAmount => 'Amount';

  @override
  String get stipendsPaidFrom => 'Pay from';

  @override
  String get stipendsRemarks => 'Remarks';

  @override
  String get stipendsPay => 'Pay stipend';

  @override
  String get stipendsCancel => 'Cancel';

  @override
  String get stipendsCancelled => 'Cancelled';

  @override
  String get stipendsTotal => 'Paid this month';

  @override
  String get stipendsEmpty => 'No stipend paid for this month.';

  @override
  String get stipendsErrorsStipendAlreadyPaid =>
      'A stipend has already been paid to this person for that month. Cancel it first to pay again.';

  @override
  String get rateUpdateTitle => 'Rate updation';

  @override
  String get rateUpdateSubtitle =>
      'Change sale rate, MRP or purchase rate for a group of items at once. Preview first; nothing changes until you apply.';

  @override
  String get rateUpdateWho => 'Which items';

  @override
  String get rateUpdateHow => 'What to change';

  @override
  String get rateUpdateAny => 'Any';

  @override
  String get rateUpdateBrand => 'Brand';

  @override
  String get rateUpdateCategory => 'Category';

  @override
  String get rateUpdateSeason => 'Season';

  @override
  String get rateUpdateStyle => 'Style';

  @override
  String get rateUpdateEverything =>
      'Every item (no brand, category, season or style chosen)';

  @override
  String get rateUpdateField => 'Rate';

  @override
  String get rateUpdateFieldsSaleRate => 'Sale rate';

  @override
  String get rateUpdateFieldsMrp => 'MRP';

  @override
  String get rateUpdateFieldsPurchaseRate => 'Purchase rate';

  @override
  String get rateUpdateMode => 'Change by';

  @override
  String get rateUpdateModesPercent => 'Percent';

  @override
  String get rateUpdateModesAmount => 'Amount';

  @override
  String get rateUpdateModesSet => 'Set to a rate';

  @override
  String get rateUpdateValuePercent => 'Percent (use minus for a markdown)';

  @override
  String get rateUpdateValueAmount => 'Rupees (use minus to reduce)';

  @override
  String get rateUpdateValueSet => 'New rate';

  @override
  String get rateUpdateRound => 'Round to';

  @override
  String get rateUpdateRounds1 => 'Nearest rupee';

  @override
  String get rateUpdateRounds5 => 'Nearest 5';

  @override
  String get rateUpdateRounds10 => 'Nearest 10';

  @override
  String get rateUpdateRoundsNone => 'No rounding';

  @override
  String get rateUpdateRoundsEnds9 => 'Next price ending in 9';

  @override
  String get rateUpdatePreview => 'Preview';

  @override
  String get rateUpdateApply => 'Apply change';

  @override
  String rateUpdateSummary(String matched, String changed) {
    return '$matched items match, $changed would change.';
  }

  @override
  String rateUpdateApplied(String n) {
    return 'Done: $n items changed.';
  }

  @override
  String rateUpdateAboveMrp(String n) {
    return '$n would go above the MRP, so this cannot be applied.';
  }

  @override
  String get rateUpdateItem => 'Item';

  @override
  String get rateUpdateWas => 'Was';

  @override
  String get rateUpdateNow => 'Now';

  @override
  String get rateUpdateErrorsScopeRequired =>
      'Choose a brand, category, season or style, or tick every item.';

  @override
  String get rateUpdateErrorsInvalidValue => 'Enter a valid value.';

  @override
  String get rateUpdateErrorsAboveMrp =>
      'Some sale rates would go above the MRP. Raise the MRP first or use a smaller change.';

  @override
  String get rateUpdateErrorsTooManyItems =>
      'That is more than 5,000 items. Narrow it down.';

  @override
  String get rateUpdateErrorsNeedsApproval =>
      'Applying a bulk change needs the approve right. Ask for approval instead.';

  @override
  String get rateUpdateErrorsCannotApproveOwn =>
      'You cannot approve a change you asked for.';

  @override
  String get rateUpdateErrorsAlreadyDecided =>
      'This request has already been decided.';

  @override
  String get rateUpdateErrorsNoteRequired => 'Say why it is rejected.';

  @override
  String get rateUpdateErrorsNothingChanged => 'Nothing would change.';

  @override
  String get rateUpdateAskApproval => 'Ask for approval';

  @override
  String get rateUpdateAsked =>
      'Asked. Someone with the approve right will see it below.';

  @override
  String rateUpdateValuation(String before, String after, String change) {
    return 'Stock in hand now: $before at the old rates, $after at the new, a change of $change.';
  }

  @override
  String get rateUpdateRequests => 'Requests';

  @override
  String rateUpdateItems(String n) {
    return '$n items';
  }

  @override
  String get rateUpdateApprove => 'Approve and apply';

  @override
  String get rateUpdateReject => 'Reject';

  @override
  String get rateUpdateRejectWhy => 'Why is this being rejected?';

  @override
  String get rateUpdateStatusesPending => 'Waiting';

  @override
  String get rateUpdateStatusesApproved => 'Approved';

  @override
  String get rateUpdateStatusesRejected => 'Rejected';

  @override
  String get barcodeSearchTitle => 'Barcode search';

  @override
  String get barcodeSearchSubtitle =>
      'Scan or type a barcode, SKU or part of a name to see the item, its rates and stock.';

  @override
  String get barcodeSearchScan => 'Barcode, SKU or name';

  @override
  String get barcodeSearchFind => 'Find';

  @override
  String get barcodeSearchItem => 'Item';

  @override
  String get barcodeSearchBarcode => 'Barcode';

  @override
  String get barcodeSearchSaleRate => 'Sale rate';

  @override
  String get barcodeSearchMrp => 'MRP';

  @override
  String get barcodeSearchStock => 'In stock';

  @override
  String get barcodeSearchNone => 'No item matches.';

  @override
  String get transfersTitle => 'Stock transfer';

  @override
  String get transfersSubtitle =>
      'Stock sent between warehouses. It leaves the source now and shows as in transit until the other side counts it in.';

  @override
  String get transfersNew => 'New transfer';

  @override
  String get transfersDate => 'Date';

  @override
  String get transfersNumber => 'Number';

  @override
  String get transfersFrom => 'From';

  @override
  String get transfersTo => 'To';

  @override
  String get transfersStatusLabel => 'Status';

  @override
  String get transfersSent => 'Sent';

  @override
  String get transfersReceived => 'Received';

  @override
  String get transfersShort => 'Short';

  @override
  String get transfersEmpty => 'No transfers yet.';

  @override
  String get transfersStatusInTransit => 'In transit';

  @override
  String get transfersStatusReceived => 'Received';

  @override
  String get transfersStatusCancelled => 'Called back';

  @override
  String get transfersChooseWarehouse => 'Choose a warehouse';

  @override
  String get transfersTransporter => 'Transporter';

  @override
  String get transfersVehicle => 'Vehicle number';

  @override
  String get transfersItem => 'Item';

  @override
  String get transfersQty => 'Quantity';

  @override
  String get transfersChooseItem => 'Choose an item';

  @override
  String get transfersRemoveLine => 'Remove this line';

  @override
  String get transfersSend => 'Send stock';

  @override
  String get transfersReceive => 'Receive stock';

  @override
  String get transfersCallBack => 'Call back';

  @override
  String get transfersReceivedOnLabel => 'Received on';

  @override
  String transfersReceivedOn(String date) {
    return 'Received on $date';
  }

  @override
  String transfersShortNote(String n) {
    return '$n pieces short. The shortage is recorded and leaves the stock.';
  }

  @override
  String get transfersErrorsTransferNotInTransit =>
      'This transfer has already been received or called back.';

  @override
  String get transfersErrorsTransferAlreadyReceived =>
      'It has been received, so it cannot be called back.';

  @override
  String get transfersErrorsReceivedMoreThanSent =>
      'More was received than was sent.';

  @override
  String get transfersErrorsReceivedBeforeSent =>
      'The receiving date is before the sending date.';

  @override
  String get transfersErrorsReceiptLineMissing =>
      'Enter the received quantity for every line.';

  @override
  String get transfersErrorsItemTwice => 'An item is on the list twice.';

  @override
  String get transfersErrorsUnknownWarehouse =>
      'Choose two ordinary warehouses.';

  @override
  String get loyaltyTitle => 'Loyalty members';

  @override
  String get loyaltySubtitle =>
      'The points the shop owes, who to wish this fortnight, and each member\'s birthday and anniversary.';

  @override
  String get loyaltyNotEnabled =>
      'Loyalty points are switched off in the counter settings. Members listed here were earned while it was on.';

  @override
  String get loyaltyMembers => 'Members';

  @override
  String get loyaltyPointsHeld => 'Points held';

  @override
  String get loyaltyOwed => 'Owed to members';

  @override
  String get loyaltyThisMonth => 'Earned / redeemed this month';

  @override
  String get loyaltyWishSoon => 'To wish in the next 14 days';

  @override
  String get loyaltyNoneSoon =>
      'No birthdays or anniversaries in the next 14 days.';

  @override
  String get loyaltyToday => 'today';

  @override
  String loyaltyInDays(String n) {
    return 'in $n days';
  }

  @override
  String get loyaltyKindsBirthday => 'Birthday';

  @override
  String get loyaltyKindsAnniversary => 'Anniversary';

  @override
  String get loyaltySearch => 'Name or phone';

  @override
  String get loyaltyFind => 'Find';

  @override
  String get loyaltyMember => 'Member';

  @override
  String get loyaltyPoints => 'Points';

  @override
  String get loyaltyLifetime => 'Lifetime points';

  @override
  String get loyaltyBirthday => 'Birthday';

  @override
  String get loyaltyAnniversary => 'Anniversary';

  @override
  String get loyaltyName => 'Name';

  @override
  String get loyaltyEdit => 'Edit';

  @override
  String get loyaltyEmpty => 'No members yet.';

  @override
  String get loyaltyErrorsInvalidPhone => 'That phone number is not valid.';

  @override
  String get commissionRulesTitle => 'Salesman commission rules';

  @override
  String get commissionRulesSubtitle =>
      'Commission by item, brand, category or MRP range. For each sale the most specific matching rule decides the percentage.';

  @override
  String get commissionRulesName => 'Rule name';

  @override
  String get commissionRulesAppliesTo => 'Applies to';

  @override
  String get commissionRulesKindsAll => 'Everything';

  @override
  String get commissionRulesKindsBrand => 'Brand';

  @override
  String get commissionRulesKindsCategory => 'Category';

  @override
  String get commissionRulesKindsItem => 'One item';

  @override
  String get commissionRulesKindsMrpRange => 'MRP range';

  @override
  String get commissionRulesKindsMargin => 'Margin earned';

  @override
  String get commissionRulesKindsAge => 'Stock age';

  @override
  String get commissionRulesMatchName => 'Name';

  @override
  String get commissionRulesItem => 'Item';

  @override
  String get commissionRulesChooseItem => 'Choose an item';

  @override
  String get commissionRulesMrpFrom => 'MRP from';

  @override
  String get commissionRulesMrpTo => 'MRP up to';

  @override
  String get commissionRulesNoLimit => 'no limit';

  @override
  String get commissionRulesRate => 'Commission %';

  @override
  String get commissionRulesAdd => 'Add rule';

  @override
  String get commissionRulesRules => 'Rules';

  @override
  String get commissionRulesNoRules =>
      'No rules yet. Sales earn no commission until you add one.';

  @override
  String get commissionRulesSwitchOff => 'Switch off';

  @override
  String get commissionRulesSwitchOn => 'Switch on';

  @override
  String get commissionRulesRemove => 'Remove rule';

  @override
  String get commissionRulesMonth => 'Month';

  @override
  String get commissionRulesShow => 'Show';

  @override
  String get commissionRulesSalesman => 'Salesman';

  @override
  String get commissionRulesSales => 'Sales (net of returns)';

  @override
  String get commissionRulesNotCovered => 'Not covered by a rule';

  @override
  String get commissionRulesCommission => 'Commission';

  @override
  String get commissionRulesTotal => 'Total commission';

  @override
  String get commissionRulesNoSales => 'No sales with a salesman this month.';

  @override
  String get commissionRulesErrorsInvalidRate =>
      'Enter a percentage from 0 to 100.';

  @override
  String get commissionRulesErrorsMatchRequired =>
      'Enter the brand or category name.';

  @override
  String get commissionRulesErrorsItemRequired => 'Choose an item.';

  @override
  String get commissionRulesErrorsRangeRequired =>
      'Enter at least one end of the MRP range.';

  @override
  String get commissionRulesErrorsRangeReversed =>
      'The MRP range starts above where it ends.';

  @override
  String get commissionRulesErrorsUnknownItem => 'That item was not found.';

  @override
  String get commissionRulesErrorsHelperIsSalesman =>
      'The helper cannot be the salesman on the same bill.';

  @override
  String get commissionRulesMarginFrom => 'Margin from (%)';

  @override
  String get commissionRulesMarginTo => 'Margin up to (%)';

  @override
  String get commissionRulesAgeFrom => 'Age from (days)';

  @override
  String get commissionRulesAgeTo => 'Age up to (days)';

  @override
  String get commissionRulesChart => 'Sales by salesman';

  @override
  String commissionRulesHelpers(String pct) {
    return 'Helpers (share of $pct% of the commission on their lines)';
  }

  @override
  String get commissionRulesHelper => 'Helper';

  @override
  String get commissionRulesDaysWorked => 'Days worked';

  @override
  String get reviewsTitle => 'Performance reviews';

  @override
  String reviewsAverage(String n) {
    return 'average $n of 5';
  }

  @override
  String get reviewsAdd => 'Add review';

  @override
  String get reviewsPeriod => 'Period';

  @override
  String get reviewsDate => 'Reviewed on';

  @override
  String get reviewsRating => 'Rating';

  @override
  String get reviewsScale1 => 'Needs improvement';

  @override
  String get reviewsScale2 => 'Below expectations';

  @override
  String get reviewsScale3 => 'Meets expectations';

  @override
  String get reviewsScale4 => 'Good';

  @override
  String get reviewsScale5 => 'Outstanding';

  @override
  String get reviewsStrengths => 'What went well';

  @override
  String get reviewsImprovements => 'What to improve';

  @override
  String get reviewsStrengthsLabel => 'Went well';

  @override
  String get reviewsImprovementsLabel => 'To improve';

  @override
  String get reviewsSave => 'Save review';

  @override
  String get reviewsRemove => 'Delete review';

  @override
  String get reviewsNone => 'No reviews yet.';

  @override
  String reviewsOutOf(String n) {
    return '$n out of 5';
  }

  @override
  String get reviewsErrorsInvalidRating => 'Choose a rating from 1 to 5.';

  @override
  String get chatTitle => 'Chat';

  @override
  String get chatSubtitle =>
      'Messages with the other people in this business. Only you and the other person can read a conversation.';

  @override
  String get chatPick => 'Choose a person to start a conversation.';

  @override
  String get chatNobody => 'No one else is in this business yet.';

  @override
  String get chatNoMessages => 'No messages yet. Say hello.';

  @override
  String get chatMessage => 'Type a message';

  @override
  String get chatSend => 'Send';

  @override
  String chatUnread(String n) {
    return '$n unread';
  }

  @override
  String get chatErrorsEmptyMessage => 'Type a message first.';

  @override
  String get chatErrorsCannotMessageSelf => 'You cannot message yourself.';

  @override
  String get booksTitle => 'Account books';

  @override
  String get booksSubtitle =>
      'Cash and bank movements, a group month by month, what was spent from cash and bank, and where the money came from and went.';

  @override
  String get booksCash => 'Cash book';

  @override
  String get booksBank => 'Bank book';

  @override
  String get booksGroup => 'Group by month';

  @override
  String get booksExpense => 'Cash and bank expense';

  @override
  String get booksFlow => 'Cash flow';

  @override
  String get booksShow => 'Show';

  @override
  String get booksPickGroup => 'Account group';

  @override
  String get booksOpening => 'Opening';

  @override
  String get booksReceipts => 'Receipts';

  @override
  String get booksPayments => 'Payments';

  @override
  String get booksClosing => 'Closing';

  @override
  String get booksAccounts => 'Accounts';

  @override
  String get booksByDay => 'By day';

  @override
  String get booksMonth => 'Month';

  @override
  String get booksDebit => 'Debit';

  @override
  String get booksCredit => 'Credit';

  @override
  String get booksExpenseAccount => 'Expense account';

  @override
  String get booksVouchers => 'Vouchers';

  @override
  String get booksOtherSide => 'Other side of the entry';

  @override
  String get booksMoneyIn => 'Money in';

  @override
  String get booksMoneyOut => 'Money out';

  @override
  String get booksNet => 'Net';

  @override
  String get booksTotal => 'Total';

  @override
  String get booksEmpty => 'Nothing in this period.';

  @override
  String get booksNoAccounts => 'No accounts in this group yet.';

  @override
  String get booksRcm => 'RCM register';

  @override
  String get booksAdjust => 'Bill to bill adjustment';

  @override
  String get booksVoucher => 'Voucher';

  @override
  String get booksBill => 'Bill settled';

  @override
  String get booksParty => 'Party';

  @override
  String get booksAmount => 'Amount';

  @override
  String get booksSupplier => 'Supplier';

  @override
  String get booksInvoice => 'Supplier invoice';

  @override
  String get booksTaxable => 'Taxable';

  @override
  String get booksCgst => 'CGST';

  @override
  String get booksSgst => 'SGST / UTGST';

  @override
  String get booksIgst => 'IGST';

  @override
  String get booksCess => 'Cess';

  @override
  String get booksStatementLink =>
      'See the cash flow statement: operating, investing and financing';

  @override
  String get hubReportsTitle => 'Reports';

  @override
  String get hubReportsSubtitle =>
      'Every report in one place, grouped by the question it answers.';

  @override
  String get hubMastersTitle => 'Masters';

  @override
  String get hubMastersSubtitle =>
      'The records every bill and voucher draws on: what you sell, who you deal with, prices and rules, stores and counters.';

  @override
  String get hubGroupsMerchandise => 'Merchandise';

  @override
  String get hubGroupsParties => 'Parties and people';

  @override
  String get hubGroupsCommercial => 'Prices, offers and tax';

  @override
  String get hubGroupsOperational => 'Stores, counters and rules';

  @override
  String get hubGroupsSales => 'Sales';

  @override
  String get hubGroupsStock => 'Stock';

  @override
  String get hubGroupsAccounts => 'Account reports';

  @override
  String get hubGroupsTax => 'Tax and statutory';

  @override
  String get hubGroupsAudit => 'Checks and audit';

  @override
  String get hubGroupsCustom => 'Your own reports';

  @override
  String get hubAboutMerchandise => 'Designs, sizes, colours and photos';

  @override
  String get hubAboutParties => 'Customers, suppliers and every ledger; staff';

  @override
  String get hubAboutCommercial =>
      'What things sell for and the GST that applies';

  @override
  String get hubAboutOperational =>
      'Where stock sits and how counters and numbers behave';

  @override
  String get hubAboutSales => 'What sold, where and to whom';

  @override
  String get hubAboutStock => 'What is on the shelves and how long it has sat';

  @override
  String get hubAboutAccounts => 'Who owes what, profit and the books';

  @override
  String get hubAboutTax =>
      'GST returns, payroll statutory and tax depreciation';

  @override
  String get hubAboutAudit => 'Exceptions to look at and who changed what';

  @override
  String get hubAboutCustom => 'Build, save and schedule your own';

  @override
  String get hubFindReport => 'Find a report';

  @override
  String get hubFindUtility => 'Find a utility';

  @override
  String get hubUtilitiesTitle => 'Utilities';

  @override
  String get hubUtilitiesSubtitle =>
      'Backups, imports, devices, number series and other tools for looking after the business.';

  @override
  String get hubFindMaster => 'Find a master';

  @override
  String get exchangeOpen => 'Return or exchange';

  @override
  String get exchangeTitle => 'Goods coming back on this bill';

  @override
  String exchangeTaking(num pieces, String number) {
    String _temp0 = intl.Intl.pluralLogic(
      pieces,
      locale: localeName,
      other: '$pieces pieces',
      one: '$pieces piece',
    );
    return '$_temp0 back from $number';
  }

  @override
  String get exchangeCredit => 'Credit';

  @override
  String get exchangeAdd => 'Take back on this bill';

  @override
  String exchangeCreditUsed(String number) {
    return 'Return against $number';
  }

  @override
  String exchangeCreditLeft(String amount) {
    return '$amount of credit is left; it stays as store credit.';
  }

  @override
  String exchangeDone(String number, String amount) {
    return 'Return $number took $amount off this bill.';
  }

  @override
  String exchangeLeftCode(String amount) {
    return 'Store credit of $amount left, code:';
  }

  @override
  String exchangeReceiptReturned(String number) {
    return 'Returned (bill $number)';
  }

  @override
  String exchangeReceiptCredit(String amount, String code) {
    return 'Store credit $amount, code $code';
  }

  @override
  String get inwardTransporter => 'Transporter';

  @override
  String get inwardLrNumber => 'LR no.';

  @override
  String get inwardLrDate => 'LR date';

  @override
  String get inwardMarkup => 'Mark-up %';

  @override
  String get inwardMarkupHint => 'Fills MRP from cost';

  @override
  String get inwardRounding => 'Round MRP to';

  @override
  String get inwardRound1 => 'nearest rupee';

  @override
  String get inwardRound9 => 'ends in 9 (1,299)';

  @override
  String get inwardRound10 => 'next 10';

  @override
  String get inwardRound50 => 'next 50';

  @override
  String get inwardCost => 'Cost';

  @override
  String get inwardMrp => 'MRP';

  @override
  String get inwardMarkupCol => 'Mark-up';

  @override
  String get inwardMarkupTitle => 'MRP over cost, as % of cost';

  @override
  String get inwardMarginCol => 'Margin';

  @override
  String get inwardMarginTitle => 'Mark-down from MRP to cost, as % of MRP';

  @override
  String inwardTotals(String pieces, String value) {
    return '$pieces pieces, cost $value';
  }

  @override
  String get inwardLastPurchases => 'Last purchases';

  @override
  String get inwardPickLine => 'Pick a line to see what this item cost before.';

  @override
  String get inwardCurrentMrp => 'MRP now';

  @override
  String get inwardInStock => 'In stock';

  @override
  String get inwardDate => 'Date';

  @override
  String get inwardNeverBought => 'Not bought before.';

  @override
  String get inwardPrintLabels => 'Print labels for these pieces';

  @override
  String get inwardDocument => 'Challan';

  @override
  String get inwardState => 'State';

  @override
  String get inwardTransport => 'Transport';

  @override
  String get inwardSizeCurve => 'Pieces by size';

  @override
  String get inwardTotalQty => 'Pieces';

  @override
  String get inwardAtCost => 'At cost';

  @override
  String get inwardAvgMarkup => 'Mark-up';

  @override
  String get inwardSerials => 'Serial numbers, one for each piece';

  @override
  String get countsTitle => 'Stock counts';

  @override
  String get countsSubtitle =>
      'Count a store by scanning barcodes. An approver sees the differences and their value, and approving puts the books right.';

  @override
  String get countsWholeStore => 'Whole store';

  @override
  String get countsWhat => 'What to count';

  @override
  String get countsByAll => 'All goods in the store';

  @override
  String get countsByBrand => 'One brand';

  @override
  String get countsByCategory => 'One category';

  @override
  String get countsByStyleId => 'One design';

  @override
  String get countsName => 'Name';

  @override
  String get countsNamePlaceholder => 'e.g. Kurta wall';

  @override
  String get countsBlind =>
      'Blind count (counters do not see the book figures)';

  @override
  String get countsBlindShort => 'blind count';

  @override
  String get countsStart => 'Start counting';

  @override
  String get countsScanHere => 'Scan a barcode';

  @override
  String get countsAdd => 'Add';

  @override
  String get countsScanHint =>
      'Each scan adds one piece. Type 5*barcode for five, or type the count in the table below.';

  @override
  String get countsOutOfScope => 'not in this count, added';

  @override
  String get countsStatusCounting => 'Counting';

  @override
  String get countsStatusSubmitted => 'Waiting for approval';

  @override
  String get countsStatusApproved => 'Approved, books adjusted';

  @override
  String get countsStatusCancelled => 'Cancelled';

  @override
  String get countsJournal => 'See the stock adjustment';

  @override
  String get countsPiecesCounted => 'Pieces counted';

  @override
  String get countsItemsCounted => 'Items counted';

  @override
  String get countsInBooks => 'In the books';

  @override
  String get countsShort => 'Short (value)';

  @override
  String get countsExcess => 'Extra (value)';

  @override
  String get countsNet => 'Net difference';

  @override
  String get countsBlindNote =>
      'Blind count: the book figures show after you submit.';

  @override
  String get countsSubmit => 'Finish counting';

  @override
  String get countsReason => 'Reason for the differences';

  @override
  String countsApproveAdjust(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n items',
      one: '$n item',
    );
    return 'Approve and adjust $_temp0';
  }

  @override
  String get countsApproveNone => 'Approve (no differences)';

  @override
  String get countsRecount => 'Send back to count again';

  @override
  String get countsWaitingApproval =>
      'An owner or admin approves the differences.';

  @override
  String get countsCancelConfirm =>
      'Cancel this count? Nothing in the books changes.';

  @override
  String get countsCancel => 'Cancel count';

  @override
  String get countsOnlyDiff => 'Show only items that differ';

  @override
  String get countsItem => 'Item';

  @override
  String get countsCounted => 'Counted';

  @override
  String get countsDiff => 'Difference';

  @override
  String get countsValue => 'Value';

  @override
  String get countsNoDiff => 'Nothing differs from the books.';

  @override
  String get countsNumber => 'Count';

  @override
  String get countsStarted => 'Started';

  @override
  String get countsState => 'Stage';

  @override
  String get countsNone => 'No counts yet.';

  @override
  String get countsErrorsCountClosed =>
      'This count is no longer open for counting.';

  @override
  String get countsErrorsCountNotSubmitted => 'Finish counting first.';

  @override
  String get countsErrorsReasonRequired => 'Give a reason for the differences.';

  @override
  String get countsErrorsUnknownBarcode => 'No item has this barcode.';

  @override
  String get countsErrorsNothingToCount => 'No goods match that choice.';

  @override
  String get countsErrorsUnknownWarehouse => 'Choose a store.';

  @override
  String get countsErrorsTooManyCodes =>
      'The file has more than 5,000 different barcodes. Split it and import in parts.';

  @override
  String get countsImportTitle => 'Import a scanner file';

  @override
  String get countsImportHelp =>
      'A text file from a handheld scanner: one barcode per line, or a barcode and a quantity (\"8901234567890,3\"). Repeated barcodes add up.';

  @override
  String get countsImportMode => 'What to do with the numbers';

  @override
  String get countsImportAdd => 'Add to what is already counted';

  @override
  String get countsImportReplace => 'Replace the count for these barcodes';

  @override
  String get countsImportChoose => 'Choose file';

  @override
  String get countsImportReading => 'Reading...';

  @override
  String get countsImportTooBig => 'That file is too large (over 2 MB).';

  @override
  String countsImportDone(num matched, String pieces) {
    String _temp0 = intl.Intl.pluralLogic(
      matched,
      locale: localeName,
      other: '$matched items counted',
      one: '$matched item counted',
    );
    return '$_temp0, $pieces pieces';
  }

  @override
  String countsImportExtra(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n items were not on this count\'s list and were added.',
      one: '$n item was not on this count\'s list and was added.',
    );
    return '$_temp0';
  }

  @override
  String countsImportUnknown(num n, String list) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n codes are not items: $list',
      one: '$n code is not an item: $list',
    );
    return '$_temp0';
  }

  @override
  String countsImportSkipped(num n, String list) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n lines could not be read (lines $list)',
      one: '$n line could not be read (line $list)',
    );
    return '$_temp0';
  }

  @override
  String get countsReset => 'Reset count';

  @override
  String get countsResetConfirm =>
      'Set every counted quantity back to zero and start this count again?';

  @override
  String get countsSpotCheck =>
      'Spot check (record the difference, do not adjust stock)';

  @override
  String get countsPrintSheet => 'Print count sheet';

  @override
  String get stockTitle => 'Stock summary';

  @override
  String stockSubtitle(String method) {
    return 'Quantity and value of every item. Valued by $method.';
  }

  @override
  String get stockMethodAverage => 'moving average';

  @override
  String get stockMethodFifo => 'FIFO (first in, first out)';

  @override
  String get stockWarehouse => 'Warehouse';

  @override
  String get stockAllWarehouses => 'All warehouses';

  @override
  String get stockQty => 'Quantity';

  @override
  String get stockRate => 'Rate';

  @override
  String get stockValue => 'Value';

  @override
  String get stockTotalValue => 'Total stock value';

  @override
  String get stockBelowReorder => 'Below reorder level';

  @override
  String get stockReorderTitle => 'Items to reorder';

  @override
  String get stockReorderEmpty => 'Nothing is below its reorder level.';

  @override
  String get stockSuggested => 'Suggested order';

  @override
  String stockLedgerTitle(String item) {
    return 'Stock ledger: $item';
  }

  @override
  String get stockIn => 'In';

  @override
  String get stockOut => 'Out';

  @override
  String get stockSourceStockJournal => 'Stock journal';

  @override
  String get stockSourceGrn => 'Goods receipt';

  @override
  String get stockSourcePurchaseBill => 'Purchase bill';

  @override
  String get stockSourcePurchaseReturn => 'Purchase return';

  @override
  String get stockNegativeWarning =>
      'Stock of an item went below zero. Check for a missing purchase entry.';

  @override
  String get stockHeld => 'On hold';

  @override
  String get stockPromised => 'Promised on orders';

  @override
  String get stockAvailable => 'Available to promise';

  @override
  String get stockIncoming => 'Coming on purchase orders';

  @override
  String get stockOversold => 'Oversold';

  @override
  String get stockAvailabilityNote =>
      'Available to promise is what is in stock, less what is on quality hold, less what open sales orders still need. Orders are counted for the whole business, not for one godown, and they do not reserve stock yet.';

  @override
  String get stockReserved => 'Set aside';

  @override
  String get sjTitle => 'Stock journals';

  @override
  String get sjSubtitle =>
      'Opening stock, physical-count adjustments, transfers between warehouses, and consumption.';

  @override
  String get sjNew => 'New stock journal';

  @override
  String get sjKindsOpening => 'Opening stock';

  @override
  String get sjKindsAdjustment => 'Adjustment';

  @override
  String get sjKindsTransfer => 'Transfer';

  @override
  String get sjKindsIssue => 'Issue / consumption';

  @override
  String get sjKindHintsOpening =>
      'Stock you had when your books began. Enter the quantity and cost.';

  @override
  String get sjKindHintsAdjustment =>
      'Correct stock after a physical count: add or remove quantity.';

  @override
  String get sjKindHintsTransfer =>
      'Move goods between warehouses at their current cost.';

  @override
  String get sjKindHintsIssue =>
      'Goods used up in the business (samples, own use, production).';

  @override
  String get sjDirection => 'Add / remove';

  @override
  String get sjAdd => 'Add';

  @override
  String get sjRemove => 'Remove';

  @override
  String get sjToWarehouse => 'To warehouse';

  @override
  String get sjBatch => 'Batch';

  @override
  String get sjExpiry => 'Expiry';

  @override
  String get sjPost => 'Post stock journal';

  @override
  String get sjErrorsRateRequired => 'Enter the cost rate for opening stock.';

  @override
  String get sjErrorsServiceHasNoStock => 'Services don\'t have stock.';

  @override
  String get sjErrorsTransferNeedsTwoWarehouses =>
      'Choose two different warehouses.';

  @override
  String get sjErrorsBatchRequired =>
      'This item tracks batches: enter a batch number.';

  @override
  String get sjErrorsQtyMustBePositive => 'Quantities must be more than zero.';

  @override
  String get purchaseSupplier => 'Supplier';

  @override
  String get purchaseChooseSupplier => 'Choose supplier…';

  @override
  String get purchaseItem => 'Item';

  @override
  String get purchaseChooseItem => 'Choose item…';

  @override
  String get purchaseQty => 'Qty';

  @override
  String get purchaseRate => 'Rate';

  @override
  String get purchaseDiscount => 'Discount';

  @override
  String get purchaseGst => 'GST %';

  @override
  String get purchaseAmount => 'Amount';

  @override
  String get purchaseTaxable => 'Taxable value';

  @override
  String get purchaseTotal => 'Total';

  @override
  String get purchaseStatus => 'Status';

  @override
  String get purchaseStatusesOpen => 'Open';

  @override
  String get purchaseStatusesPartial => 'Partly received';

  @override
  String get purchaseStatusesReceived => 'Received';

  @override
  String get purchaseStatusesClosed => 'Closed';

  @override
  String get purchaseStatusesCancelled => 'Cancelled';

  @override
  String get purchaseStatusesPosted => 'Posted';

  @override
  String get purchaseStatusesBilled => 'Billed';

  @override
  String get purchaseOrdersTitle => 'Purchase orders';

  @override
  String get purchaseOrdersSubtitle =>
      'What you\'ve ordered from suppliers and how much has arrived.';

  @override
  String get purchaseOrdersNew => 'New purchase order';

  @override
  String get purchaseOrdersExpectedOn => 'Expected by';

  @override
  String get purchaseOrdersOrdered => 'Ordered';

  @override
  String get purchaseOrdersReceived => 'Received';

  @override
  String get purchaseOrdersBilled => 'Billed';

  @override
  String get purchaseOrdersReceive => 'Receive goods';

  @override
  String get purchaseOrdersBill => 'Record bill';

  @override
  String get purchaseOrdersClose => 'Close order';

  @override
  String get purchaseReceiptsTitle => 'Inward challans';

  @override
  String get purchaseReceiptsSubtitle =>
      'Goods that arrived (GRN). Stock goes up on receipt; the bill comes later.';

  @override
  String get purchaseReceiptsNew => 'New inward challan';

  @override
  String get purchaseReceiptsChallan => 'Supplier challan no.';

  @override
  String get purchaseReceiptsBill => 'Record bill';

  @override
  String purchaseReceiptsFromOrder(String number) {
    return 'Against order $number';
  }

  @override
  String get purchaseBillsTitle => 'Purchase bills';

  @override
  String get purchaseBillsSubtitle =>
      'Supplier invoices. Each one posts to purchases, input GST and the supplier\'s account.';

  @override
  String get purchaseBillsNew => 'New purchase bill';

  @override
  String get purchaseBillsInvoiceNo => 'Supplier invoice no.';

  @override
  String get purchaseBillsInvoiceDate => 'Supplier invoice date';

  @override
  String get purchaseBillsPostingDate => 'Posting date';

  @override
  String get purchaseBillsDueOn => 'Due on';

  @override
  String get purchaseBillsReverseCharge => 'Reverse charge (tax paid by us)';

  @override
  String get purchaseBillsReturn => 'Return goods';

  @override
  String get purchaseBillsReturned => 'Returned';

  @override
  String get purchaseBillsPost => 'Post bill';

  @override
  String purchaseBillsRateWarning(String line) {
    return 'The bill rate differs from the goods receipt on line $line. Stock stays at the receipt rate.';
  }

  @override
  String purchaseBillsFromStatement(String amount) {
    return 'From a supplier statement: the bill shows $amount. The supplier, number and date are filled in; enter the items and check the total against it.';
  }

  @override
  String purchaseBillsCreditNoteHint(String ref, String amount) {
    return 'Choose the bill that credit note $ref for $amount is against. The return form opens with its number filled in.';
  }

  @override
  String get purchaseReturnsTitle => 'Purchase returns';

  @override
  String get purchaseReturnsSubtitle =>
      'Goods sent back to suppliers (debit notes).';

  @override
  String get purchaseReturnsNew => 'Return goods';

  @override
  String get purchaseReturnsReason => 'Reason';

  @override
  String get purchaseReturnsPost => 'Post debit note';

  @override
  String purchaseReturnsBillNo(String number) {
    return 'Against bill $number';
  }

  @override
  String get purchaseReturnsShortageButton => 'Debit note for shortage';

  @override
  String get purchaseReturnsShortageTitle =>
      'Debit note for goods that never arrived';

  @override
  String get purchaseReturnsShortageHelp =>
      'The bill charged for goods the receipt recorded as short. This lowers what you owe the supplier. No stock moves, because the goods never came in.';

  @override
  String get purchaseReturnsSupplierNoteNo => 'Supplier\'s credit note number';

  @override
  String get purchaseReturnsSupplierNoteNoHint =>
      'If the supplier sent one. Their statement is matched to this return by it.';

  @override
  String get purchaseErrorsNotASupplier =>
      'Choose an account under Sundry Creditors.';

  @override
  String get purchaseErrorsUnknownSupplier => 'Choose a supplier.';

  @override
  String get purchaseErrorsOverReceipt =>
      'That\'s more than is still due on the order.';

  @override
  String get purchaseErrorsOverBilling =>
      'That\'s more than was received and not yet billed.';

  @override
  String get purchaseErrorsOverReturn =>
      'That\'s more than was billed and not yet returned.';

  @override
  String get purchaseErrorsDuplicateSupplierInvoice =>
      'This supplier invoice has already been booked.';

  @override
  String get purchaseErrorsBillHasReturns =>
      'Cancel the returns against this bill first.';

  @override
  String get purchaseErrorsReceiptIsBilled =>
      'This receipt has been billed; cancel the bill first.';

  @override
  String get purchaseErrorsOrderHasReceipts =>
      'Goods were received against this order; close it instead.';

  @override
  String get purchaseErrorsOrderNotOpen => 'This order is closed.';

  @override
  String get purchaseErrorsInvoiceAfterPostingDate =>
      'The supplier\'s invoice date can\'t be after the posting date.';

  @override
  String get purchaseErrorsNoLines => 'Add at least one line.';

  @override
  String get purchaseErrorsItemArchived => 'One of the items is archived.';

  @override
  String get purchaseErrorsOverShortage =>
      'That is more than the shortage recorded on the receipt, less earlier shortage notes.';

  @override
  String get purchaseErrorsSupplierMinimumNotMet =>
      'This order is below the supplier\'s minimum net value or quantity. Check the supplier profile and increase the order.';

  @override
  String get purchaseErrorsSupplierMinimumMixedUnits =>
      'This supplier has a quantity minimum, but the order mixes base units. Split the order into compatible units or correct the supplier\'s minimum.';

  @override
  String get purchaseReadButton => 'Read bill';

  @override
  String get purchaseReadHint =>
      'Photo or PDF of the supplier\'s bill: the form is filled in for you to check.';

  @override
  String get purchaseReadReading => 'Reading the bill…';

  @override
  String get purchaseReadDone =>
      'Filled in from the bill. Please check every line before saving.';

  @override
  String purchaseReadUnmatched(String items) {
    return 'Choose the item for: $items.';
  }

  @override
  String get purchaseReadDemo =>
      'Automatic reading isn\'t set up; please type the bill.';

  @override
  String get purchaseReadNone => 'Couldn\'t read this bill; please type it.';

  @override
  String get inventorySettingsTitle => 'Inventory settings';

  @override
  String get inventorySettingsValuation => 'Stock valuation method';

  @override
  String get inventorySettingsValuationHint =>
      'Choose a consistent cost formula before the first stock movement. Moving average is the default for interchangeable goods.';

  @override
  String get inventorySettingsWarehouses => 'Warehouses';

  @override
  String get inventorySettingsAddWarehouse => 'Add warehouse';

  @override
  String get inventorySettingsWarehouseName => 'Warehouse name';

  @override
  String get inventorySettingsDefault => 'Default';

  @override
  String get inventorySettingsNameTaken =>
      'A warehouse with this name already exists.';

  @override
  String get salesCustomer => 'Customer';

  @override
  String get salesChooseCustomer => 'Choose customer…';

  @override
  String get salesPlaceOfSupply => 'Place of supply';

  @override
  String get salesExport => 'Export';

  @override
  String get salesSez => 'SEZ customer';

  @override
  String get salesLut => 'Under LUT (without tax)';

  @override
  String get salesStatusesDelivered => 'Delivered';

  @override
  String get salesStatusesInvoiced => 'Invoiced';

  @override
  String get salesStatusesAccepted => 'Accepted';

  @override
  String get salesStatusesDeclined => 'Declined';

  @override
  String get salesStatusesConverted => 'Converted';

  @override
  String get salesStatusesExpired => 'Expired';

  @override
  String get salesOrdersTitle => 'Sales orders';

  @override
  String get salesOrdersSubtitle =>
      'What customers have ordered and how much has gone out.';

  @override
  String get salesOrdersNew => 'New sales order';

  @override
  String get salesOrdersDeliverBy => 'Deliver by';

  @override
  String get salesOrdersCustomerRef => 'Customer\'s PO no.';

  @override
  String get salesOrdersOrdered => 'Ordered';

  @override
  String get salesOrdersDelivered => 'Delivered';

  @override
  String get salesOrdersInvoiced => 'Invoiced';

  @override
  String get salesOrdersDeliver => 'Deliver goods';

  @override
  String get salesOrdersInvoice => 'Create invoice';

  @override
  String get salesOrdersClose => 'Close order';

  @override
  String get salesDeliveriesPackOverride => 'Send before packing';

  @override
  String get salesDeliveriesPackOverrideReason =>
      'Why is it going out before it is packed?';

  @override
  String get salesDeliveriesTitle => 'Delivery challans';

  @override
  String get salesDeliveriesSubtitle =>
      'Goods sent out before (or without) an invoice. Stock goes down on delivery.';

  @override
  String get salesDeliveriesNew => 'New delivery challan';

  @override
  String get salesDeliveriesInvoice => 'Create invoice';

  @override
  String salesDeliveriesFromOrder(String number) {
    return 'Against order $number';
  }

  @override
  String get salesDeliveriesReason => 'Reason';

  @override
  String get salesDeliveriesValue => 'Value';

  @override
  String get salesDeliveriesTransporter => 'Transporter';

  @override
  String get salesDeliveriesVehicleNo => 'Vehicle no.';

  @override
  String get salesDeliveriesPrint => 'Print challan (3 copies)';

  @override
  String salesDeliveriesInvoiceBy(String date) {
    return 'invoice by $date';
  }

  @override
  String salesDeliveriesReturnsMade(num count, String dates) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'Goods came back $count times',
      one: 'Goods came back once',
    );
    return '$_temp0: $dates';
  }

  @override
  String get salesDeliveriesTakeBack => 'Take goods back';

  @override
  String get salesDeliveriesStillOut => 'Still out';

  @override
  String get salesDeliveriesCameBack => 'Came back';

  @override
  String get salesDeliveriesSaveReturn => 'Save return';

  @override
  String get salesDeliveriesNewApproval => 'New approval memo';

  @override
  String get salesDeliveriesReasonsSupply => 'Supply, invoice to follow';

  @override
  String get salesDeliveriesReasonsApproval => 'Sale on approval';

  @override
  String get salesDeliveriesReasonsJobWork => 'Job work';

  @override
  String get salesDeliveriesReasonsNotSupply =>
      'Not a supply (own use, repair)';

  @override
  String get salesDeliveriesReasonsLots => 'Supply in lots';

  @override
  String get salesDeliveriesReasonsExhibition => 'Exhibition or fair';

  @override
  String get salesDeliveriesReasonsOther => 'Other';

  @override
  String get salesDeliveriesReasonsSample => 'Samples';

  @override
  String get salesDeliveriesReasonHintsSupply =>
      'Goods sold; the tax invoice follows.';

  @override
  String get salesDeliveriesReasonHintsApproval =>
      'The customer keeps what sells. Invoice within six months or take the goods back.';

  @override
  String get salesDeliveriesReasonHintsJobWork =>
      'Sent for processing; the goods come back.';

  @override
  String get salesDeliveriesReasonHintsNotSupply =>
      'Goods move without a sale, so no tax is shown.';

  @override
  String get salesDeliveriesReasonHintsLots =>
      'One supply sent in several lots.';

  @override
  String get salesDeliveriesReasonHintsExhibition =>
      'Shown at an exhibition; unsold goods come back.';

  @override
  String get salesDeliveriesReasonHintsOther => 'Any other movement of goods.';

  @override
  String get salesDeliveriesReasonHintsSample =>
      'Sent to show or try; not a sale, so no tax is shown. Unkept pieces come back on a return.';

  @override
  String get salesInvoicesTitle => 'Sales invoices';

  @override
  String get salesInvoicesSubtitle =>
      'Tax invoices. Each one posts to sales, output GST and the customer\'s account.';

  @override
  String get salesInvoicesNew => 'New invoice';

  @override
  String get salesInvoicesDueOn => 'Due on';

  @override
  String get salesInvoicesPost => 'Save invoice';

  @override
  String get salesInvoicesPrint => 'Print';

  @override
  String get salesInvoicesCreditNote => 'Credit note / return';

  @override
  String get salesInvoicesReturned => 'Returned';

  @override
  String salesInvoicesWarningsCreditLimitExceeded(String detail) {
    return 'This takes the customer over their credit limit ($detail outstanding).';
  }

  @override
  String salesInvoicesWarningsEwayBillRequired(String detail) {
    return 'Goods worth $detail: an e-way bill is needed before they move.';
  }

  @override
  String salesInvoicesWarningsMissingHsn(String lineNo) {
    return 'Line $lineNo has no HSN code; it\'s required on tax invoices.';
  }

  @override
  String get salesInvoicesWarningsNegativeStock =>
      'Some stock went below zero. Check for a missing purchase entry.';

  @override
  String salesInvoicesWarningsOverdueBills(String days) {
    return 'This customer has a bill $days days overdue.';
  }

  @override
  String get salesInvoicesPackingSlip => 'Packing slip';

  @override
  String get salesCreditNotesTitle => 'Credit notes';

  @override
  String get salesCreditNotesSubtitle =>
      'Sales returns and price reductions after sale.';

  @override
  String get salesCreditNotesNew => 'Credit note';

  @override
  String get salesCreditNotesReason => 'Reason';

  @override
  String get salesCreditNotesGoodsReturned => 'Goods returned to stock';

  @override
  String get salesCreditNotesPriceReduction =>
      'Price reduction only (no goods back)';

  @override
  String get salesCreditNotesCreditRate => 'Credit per unit';

  @override
  String get salesCreditNotesPost => 'Post credit note';

  @override
  String salesCreditNotesAgainstInvoice(String number) {
    return 'Against invoice $number';
  }

  @override
  String get salesErrorsDispatchBeforePack =>
      'This order has a pick list, and its pieces are not all packed in sealed cartons yet. Pack them first.';

  @override
  String get salesErrorsPackOverrideNotAllowed =>
      'This business does not allow sending before packing. Turn on Allow dispatch before packing in Settings, or pack the order.';

  @override
  String get salesErrorsReasonRequired =>
      'Give a reason for sending before packing.';

  @override
  String get salesErrorsNotACustomer =>
      'Choose an account under Sundry Debtors.';

  @override
  String get salesErrorsUnknownCustomer => 'Choose a customer.';

  @override
  String get salesErrorsOverDelivery =>
      'That\'s more than is still due on the order.';

  @override
  String get salesErrorsOverInvoicing =>
      'That\'s more than was delivered and not yet invoiced.';

  @override
  String get salesErrorsOverReturn => 'More is coming back than is still out.';

  @override
  String get salesErrorsInvoiceHasCreditNotes =>
      'Cancel the credit notes against this invoice first.';

  @override
  String get salesErrorsDeliveryIsInvoiced =>
      'This challan has been invoiced; cancel the invoice first.';

  @override
  String get salesErrorsOrderHasDeliveries =>
      'Goods went out against this order; close it instead.';

  @override
  String get salesErrorsCancelIrnFirst => 'Cancel the e-invoice (IRN) first.';

  @override
  String get salesErrorsCreditAboveInvoiceRate =>
      'The credit can\'t be more than the invoiced rate.';

  @override
  String get salesErrorsRateRequired => 'Enter the credit per unit.';

  @override
  String get salesErrorsQuotationNotOpen =>
      'This quotation has already been converted or closed.';

  @override
  String get salesErrorsQuotationConverted =>
      'This quotation has been converted; cancel the order or invoice made from it first.';

  @override
  String get salesErrorsQuotationCustomerMismatch =>
      'The quotation is for a different customer.';

  @override
  String get salesErrorsValidUntilBeforeDate =>
      '“Valid until” can\'t be before the quotation date.';

  @override
  String get salesErrorsCancelEwbFirst => 'Cancel the e-way bill first.';

  @override
  String get salesErrorsGstr1FiledForPeriod =>
      'GSTR-1 for this month is already filed. Date it in the current month, or amend on the GST portal.';

  @override
  String get salesErrorsAdvanceMoreThanTotal =>
      'The advance can\'t be more than the total.';

  @override
  String get salesErrorsDeliveryHasReturns =>
      'Goods have come back on this challan, so it can\'t be cancelled.';

  @override
  String get salesErrorsReturnBeforeChallan =>
      'The return date is before the challan date.';

  @override
  String get salesErrorsDeliveryCancelled => 'This challan is cancelled.';

  @override
  String get salesErrorsUnknownDeliveryLine =>
      'That line is not on this challan.';

  @override
  String get salesErrorsCreditBlocked =>
      'This sale takes the customer over their credit limit, and their account is set to block.';

  @override
  String get salesErrorsOverdueBlocked =>
      'This customer has a bill overdue longer than allowed, and their account is set to block.';

  @override
  String get salesErrorsOverrideNotAllowed =>
      'Only an owner or admin can override a credit block.';

  @override
  String get salesErrorsNotAnAgent =>
      'Choose a ledger marked as a broker or agent.';

  @override
  String get salesErrorsUnknownSalesman =>
      'Choose a salesman from your employees.';

  @override
  String get salesErrorsUnknownOrder => 'That order was not found.';

  @override
  String get salesErrorsOverrideReasonRequired =>
      'Give a reason for letting this sale through the credit block.';

  @override
  String get salesErrorsInvalidEarlyPay =>
      'The early payment discount needs a percent above 0 and a number of days.';

  @override
  String get salesErrorsInvalidPercent =>
      'A discount percent must be between 0 and 100.';

  @override
  String get salesQuotationsTitle => 'Quotations';

  @override
  String get salesQuotationsSubtitle =>
      'Price quotes for customers. No stock or accounts effect until converted.';

  @override
  String get salesQuotationsNew => 'New quotation';

  @override
  String get salesQuotationsSave => 'Save quotation';

  @override
  String get salesQuotationsValidUntil => 'Valid until';

  @override
  String get salesQuotationsToOrder => 'Convert to order';

  @override
  String get salesQuotationsToInvoice => 'Convert to invoice';

  @override
  String get salesQuotationsAccept => 'Mark accepted';

  @override
  String get salesQuotationsDecline => 'Mark declined';

  @override
  String get salesQuotationsPrint => 'Print / PDF';

  @override
  String salesQuotationsConvertedTo(String kind) {
    String _temp0 = intl.Intl.selectLogic(kind, {
      'order': 'order',
      'other': 'invoice',
    });
    return 'Converted to $_temp0';
  }

  @override
  String salesQuotationsFromQuotation(String number) {
    return 'From quotation $number';
  }

  @override
  String get salesQuotationsTerms => 'Terms';

  @override
  String get salesProformasTitle => 'Proforma invoices';

  @override
  String get salesProformasSubtitle =>
      'Ask for payment or an advance before the goods go. No tax or stock effect until the invoice.';

  @override
  String get salesProformasNew => 'New proforma invoice';

  @override
  String get salesProformasSave => 'Save proforma';

  @override
  String get salesProformasAdvanceDue => 'Advance requested';

  @override
  String get salesProformasAdvanceHint =>
      'Leave empty to ask for the full amount';

  @override
  String get salesApprovalsTitle => 'Goods on approval';

  @override
  String get salesApprovalsSubtitle =>
      'Approval memos with goods still with the customer. Take back what didn\'t sell; invoice the rest within six months.';

  @override
  String salesApprovalsSummary(num count, String value) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count memos',
      one: '$count memo',
    );
    return '$_temp0 open, worth $value';
  }

  @override
  String get salesApprovalsDaysOut => 'Days out';

  @override
  String salesApprovalsDaysLeft(num days) {
    String _temp0 = intl.Intl.pluralLogic(
      days,
      locale: localeName,
      other: '$days days left',
      one: '$days day left',
    );
    return '$_temp0';
  }

  @override
  String get salesApprovalsEmpty => 'No goods out on approval.';

  @override
  String get salesOverrideCredit => 'Override and save';

  @override
  String get salesSamplesTitle => 'Samples out';

  @override
  String get salesSamplesSubtitle =>
      'Samples sent to parties and not yet back. They are not a sale and carry no tax. Take back what is not kept.';

  @override
  String salesSamplesSummary(num count, String pieces) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count challans',
      one: '$count challan',
    );
    return '$_temp0 with $pieces pieces still out';
  }

  @override
  String get salesSamplesNew => 'New sample challan';

  @override
  String get salesSamplesEmpty => 'No samples are out.';

  @override
  String get salesCartons => 'Cartons or bales';

  @override
  String get salesRateBasis => 'Rate basis';

  @override
  String get salesBasisWholesale => 'Wholesale rate';

  @override
  String get salesBasisMrp => 'MRP';

  @override
  String get salesImportLines => 'Import lines from a file';

  @override
  String get salesImportTooBig => 'That file is too large (over 1 MB).';

  @override
  String salesImportDone(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n items added',
      one: '$n item added',
    );
    return '$_temp0 from the file.';
  }

  @override
  String salesImportUnknown(num n, String list) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n codes are not items: $list.',
      one: '$n code is not an item: $list.',
    );
    return '$_temp0';
  }

  @override
  String salesImportBad(num n, String list) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n lines could not be read (lines $list).',
      one: '$n line could not be read (line $list).',
    );
    return '$_temp0';
  }

  @override
  String get salesOverrideReasonPrompt =>
      'Why is this sale being let through the credit block? The reason is kept in the audit trail.';

  @override
  String get salesOverrideReasonLabel =>
      'Why is this being let through the credit block?';

  @override
  String get salesOverrideReasonHint =>
      'Kept on the order and in the audit trail. Needs the approve right.';

  @override
  String salesCreditRoom(String limit, String exposure, String room) {
    return 'Limit $limit · counted $exposure · room $room';
  }

  @override
  String salesCreditBreakdown(String owed, String orders) {
    return 'Bills owed $owed, orders not yet invoiced $orders, less receipts not yet set against a bill.';
  }

  @override
  String get salesSpecialDiscount => 'Special discount %';

  @override
  String get salesCashDiscount => 'Cash discount %';

  @override
  String get salesBillDiscountHint =>
      'Taken off every line before tax and shown as its own line on the bill.';

  @override
  String get salesEarlyPay => 'Discount for early payment';

  @override
  String get salesEarlyPayHint =>
      'Printed as terms. Given at payment, not taken off the tax.';

  @override
  String get salesEarlyPayPct => 'Early payment discount percent';

  @override
  String get salesEarlyPayDays => 'Days to pay within';

  @override
  String get salesDays => 'days';

  @override
  String get salesMoreOptions => 'More options';

  @override
  String get salesDiscounts => 'Discounts';

  @override
  String get salesVoucherQuotation => 'Quotation';

  @override
  String get salesVoucherProforma => 'Proforma invoice';

  @override
  String get salesVoucherOrder => 'Sales order';

  @override
  String get salesVoucherInvoice => 'Sales invoice';

  @override
  String get salesNumberOnSave => 'Number assigned on save';

  @override
  String get salesDispatchTerms => 'Dispatch and terms';

  @override
  String salesNSet(String count) {
    return '$count set';
  }

  @override
  String get salesDrawerTeam => 'Sales team';

  @override
  String get salesDrawerDispatch => 'Dispatch';

  @override
  String get salesDrawerTerms => 'Terms';

  @override
  String get salesDrawerDone => 'Done';

  @override
  String get salesTransporter => 'Transporter';

  @override
  String get salesVehicleNo => 'Vehicle number';

  @override
  String get salesLrNumber => 'LR number';

  @override
  String get salesLrDate => 'LR date';

  @override
  String get salesEwbNo => 'E-way bill number';

  @override
  String get salesEwbHint => '12 digits, if made on the portal';

  @override
  String get salesDispatchFrom => 'Dispatch from godown';

  @override
  String get salesDefaultGodown => 'Default godown';

  @override
  String salesOwes(String amount) {
    return 'Owes $amount';
  }

  @override
  String get salesNothingDue => 'Nothing due';

  @override
  String salesOverdueAmount(String amount) {
    return '$amount overdue';
  }

  @override
  String get salesUnregistered => 'Unregistered customer';

  @override
  String get salesNoAddress => 'No address on file';

  @override
  String get salesPickCustomer => 'Choose a customer to see what they owe';

  @override
  String get salesShipElsewhere => 'Ship to another address';

  @override
  String get salesShipSame => 'Goods go to the billing address';

  @override
  String get salesShipLine => 'Address';

  @override
  String get salesShipCity => 'City';

  @override
  String get salesShipPin => 'Pincode';

  @override
  String get salesSaveAndPrint => 'Save and print';

  @override
  String get salesSaveAndNew => 'Save and new';

  @override
  String salesSavedToast(String doc) {
    return '$doc saved';
  }

  @override
  String get salesOpenIt => 'Open it';

  @override
  String get salesColHsn => 'HSN';

  @override
  String get salesColUnit => 'Unit';

  @override
  String get salesColDiscPct => 'Disc %';

  @override
  String get salesColTaxable => 'Taxable value';

  @override
  String salesNarrationCount(String n) {
    return '$n of 300';
  }

  @override
  String get salesNumberMayChange =>
      'The next number. It changes if someone else saves first.';

  @override
  String get einvoiceTitle => 'e-Invoice';

  @override
  String get einvoiceStatusNotRequired => 'Not required';

  @override
  String get einvoiceStatusPending => 'IRN pending';

  @override
  String get einvoiceStatusGenerated => 'IRN generated';

  @override
  String get einvoiceStatusCancelled => 'IRN cancelled';

  @override
  String get einvoiceStatusFailed => 'IRN failed';

  @override
  String get einvoiceGenerate => 'Generate IRN';

  @override
  String get einvoiceCancel => 'Cancel IRN';

  @override
  String get einvoiceCancelHint =>
      'An IRN can only be cancelled within 24 hours of generation.';

  @override
  String get einvoiceReasons1 => 'Duplicate';

  @override
  String get einvoiceReasons2 => 'Data entry mistake';

  @override
  String get einvoiceReasons3 => 'Order cancelled';

  @override
  String get einvoiceReasons4 => 'Other';

  @override
  String get einvoiceRemark => 'Remark';

  @override
  String get einvoiceIrn => 'IRN';

  @override
  String get einvoiceAckNo => 'Ack. no.';

  @override
  String get einvoiceAckDate => 'Ack. date';

  @override
  String get einvoiceSimulator =>
      'Test mode: IRNs come from the built-in simulator until a GST provider is connected.';

  @override
  String get einvoiceErrorsEinvoiceBuyerGstinRequired =>
      'The customer has no GSTIN; e-invoices are only for registered buyers and exports.';

  @override
  String get einvoiceErrorsEinvoiceInvalidDocNumber =>
      'The invoice number isn\'t valid for the IRP.';

  @override
  String get einvoiceErrorsEinvoiceInvalidPincode =>
      'Add a valid PIN code for the customer and your branch.';

  @override
  String get einvoiceErrorsEinvoiceAddressRequired =>
      'Add addresses for the customer and your branch.';

  @override
  String get einvoiceErrorsEinvoiceInvalidHsn =>
      'Every item needs an HSN code.';

  @override
  String get einvoiceErrorsEinvoiceTotalsMismatch =>
      'The totals don\'t add up.';

  @override
  String get einvoiceErrorsBranchGstinRequired =>
      'Add your branch\'s GSTIN first.';

  @override
  String get einvoiceErrorsDuplicateIrn => 'The IRP already has this invoice.';

  @override
  String get einvoiceErrorsIrnCancelWindowPassed =>
      'The 24 hours for cancelling this IRN have passed. Issue a credit note instead.';

  @override
  String get einvoiceErrorsIrnAlreadyGenerated =>
      'The IRN has already been generated.';

  @override
  String get einvoiceErrorsCancelEwbFirst => 'Cancel the e-way bill first.';

  @override
  String get einvoiceErrorsProviderOutcomeUncertain =>
      'The provider may have accepted this request. Sending again is blocked. Check the submission review list and verify the provider status.';

  @override
  String get einvoiceErrorsProviderResourceAlreadyAccepted =>
      'The provider already accepted a different version of this operation. Reconcile its reference before trying another submission.';

  @override
  String get ewbTitle => 'e-Way bill';

  @override
  String get ewbGenerate => 'Generate e-way bill';

  @override
  String get ewbVehicleNo => 'Vehicle no.';

  @override
  String get ewbDistance => 'Distance (km)';

  @override
  String get ewbNumber => 'EWB no.';

  @override
  String get ewbValidUpto => 'Valid until';

  @override
  String get ewbErrorsInvalidVehicleNo =>
      'That doesn\'t look like a vehicle number (e.g. MH12AB1234).';

  @override
  String get ewbErrorsInvalidDistance => 'Enter the distance in km.';

  @override
  String get ewbErrorsEwbExtensionWindow =>
      'An e-way bill can only be extended from 8 hours before to 8 hours after it expires.';

  @override
  String get ewbErrorsEwbCancelWindowPassed =>
      'The 24 hours for cancelling this e-way bill have passed.';

  @override
  String get ewbErrorsEwbExpired =>
      'This e-way bill has expired; extend it instead.';

  @override
  String get ewbErrorsNoActiveEwb =>
      'There\'s no active e-way bill on this invoice.';

  @override
  String get ewbErrorsEwbAlreadyGenerated =>
      'An e-way bill is already active on this invoice.';

  @override
  String get ewbErrorsInvalidPincode => 'Enter a 6-digit PIN code.';

  @override
  String get ewbErrorsProviderOutcomeUncertain =>
      'The provider may have accepted this request. Sending again is blocked. Check the submission review list and verify the provider status.';

  @override
  String get ewbErrorsProviderResourceAlreadyAccepted =>
      'The provider already accepted a different version of this operation. Reconcile its reference before trying another submission.';

  @override
  String get ewbStatusActive => 'Active';

  @override
  String get ewbStatusCancelled => 'Cancelled';

  @override
  String get ewbChangeVehicle => 'Change vehicle';

  @override
  String get ewbExtend => 'Extend validity';

  @override
  String get ewbCancel => 'Cancel e-way bill';

  @override
  String get ewbNewVehicle => 'New vehicle no.';

  @override
  String get ewbCurrentPlace => 'Current place';

  @override
  String get ewbCurrentPincode => 'Current PIN code';

  @override
  String get ewbRemainingKm => 'Distance left (km)';

  @override
  String get ewbReason => 'Reason';

  @override
  String get ewbRemark => 'Remark';

  @override
  String get ewbSave => 'Save';

  @override
  String get ewbExtendHint =>
      'Allowed from 8 hours before to 8 hours after the e-way bill expires.';

  @override
  String get ewbCancelHint =>
      'Allowed within 24 hours of generation, if the goods haven\'t moved.';

  @override
  String ewbCancelledNote(String number) {
    return 'E-way bill $number was cancelled. You can generate a new one.';
  }

  @override
  String get ewbVehicleReasons1 => 'Vehicle breakdown';

  @override
  String get ewbVehicleReasons2 => 'Transshipment';

  @override
  String get ewbVehicleReasons3 => 'Other';

  @override
  String get ewbVehicleReasons4 => 'First time';

  @override
  String get ewbExtendReasons1 => 'Natural calamity';

  @override
  String get ewbExtendReasons2 => 'Law and order';

  @override
  String get ewbExtendReasons4 => 'Transshipment';

  @override
  String get ewbExtendReasons5 => 'Accident';

  @override
  String get ewbExtendReasons99 => 'Other';

  @override
  String get ewbCancelReasons1 => 'Duplicate';

  @override
  String get ewbCancelReasons2 => 'Order cancelled';

  @override
  String get ewbCancelReasons3 => 'Data entry mistake';

  @override
  String get ewbCancelReasons4 => 'Other';

  @override
  String get ewbPrint => 'Print e-way bill';

  @override
  String get printTaxInvoice => 'Tax Invoice';

  @override
  String get printCreditNote => 'Credit Note';

  @override
  String get printOriginal => 'Original for recipient';

  @override
  String get printBillTo => 'Bill to';

  @override
  String get printShipTo => 'Ship to';

  @override
  String get printInvoiceNo => 'Invoice no.';

  @override
  String get printInvoiceDate => 'Invoice date';

  @override
  String get printSno => '#';

  @override
  String get printHsn => 'HSN/SAC';

  @override
  String get printTaxSummary => 'Tax summary';

  @override
  String get printRate => 'Rate';

  @override
  String get printAmountInWords => 'Amount in words';

  @override
  String get printBank => 'Bank details';

  @override
  String get printTerms => 'Terms & conditions';

  @override
  String printForCompany(String company) {
    return 'For $company';
  }

  @override
  String get printSignatory => 'Authorised signatory';

  @override
  String get printComputerGenerated => 'This is a computer-generated invoice.';

  @override
  String get printReverseCharge => 'Tax payable on reverse charge';

  @override
  String get printExportLut =>
      'Supply meant for export under LUT without payment of IGST';

  @override
  String get printQuotation => 'Quotation';

  @override
  String get printQuotationNo => 'Quotation no.';

  @override
  String get printQuotationDate => 'Quotation date';

  @override
  String get printQuotedTo => 'Quoted to';

  @override
  String get printComputerGeneratedQuote =>
      'This is a computer-generated quotation. Prices are valid until the date shown.';

  @override
  String get printProforma => 'Proforma invoice';

  @override
  String get printProformaNo => 'Proforma no.';

  @override
  String get printProformaDate => 'Proforma date';

  @override
  String get printComputerGeneratedProforma =>
      'This is a proforma invoice, not a tax invoice. The tax invoice will be issued on supply.';

  @override
  String get printDeliveryChallan => 'Delivery challan';

  @override
  String get printApprovalMemo => 'Approval memo';

  @override
  String get printCopyConsignee => 'Original for consignee';

  @override
  String get printCopyTransporter => 'Duplicate for transporter';

  @override
  String get printCopyConsignor => 'Triplicate for consignor';

  @override
  String get printConsignee => 'Consignee';

  @override
  String get printChallanNo => 'Challan no.';

  @override
  String get printChallanDate => 'Challan date';

  @override
  String get printInvoiceBy => 'Invoice by';

  @override
  String get printValue => 'Value';

  @override
  String get printNotASupply =>
      'Goods moved for a reason other than a supply. No tax is charged on this challan.';

  @override
  String get printReceivedBy => 'Received by';

  @override
  String get printSignatureAndDate => 'Signature and date';

  @override
  String get printCartons => 'Cartons';

  @override
  String printBillDiscountSpecial(String pct) {
    return 'Special discount $pct% (included above)';
  }

  @override
  String printBillDiscountCash(String pct) {
    return 'Cash discount $pct% (included above)';
  }

  @override
  String printEarlyPay(String pct, String days) {
    return '$pct% discount if paid within $days days of the bill date.';
  }

  @override
  String get printTaxAmount => 'Tax';

  @override
  String get printPhone => 'Phone';

  @override
  String get printEmail => 'Email';

  @override
  String get printMrp => 'MRP';

  @override
  String get printSize => 'Size';

  @override
  String get printColour => 'Colour';

  @override
  String get printReceived => 'Received';

  @override
  String get printBalance => 'Balance';

  @override
  String get printCurrentBalance => 'Current balance';

  @override
  String get printYouSaved => 'You saved';

  @override
  String get printDescription => 'Description';

  @override
  String get printTotalQty => 'Qty';

  @override
  String get printItems => 'Items';

  @override
  String get printSubTotal => 'Sub total';

  @override
  String get printTax => 'Tax';

  @override
  String get printFinalAmount => 'Final amount';

  @override
  String get printBatch => 'Batch';

  @override
  String get printExpiry => 'Exp. date';

  @override
  String get printModel => 'Model';

  @override
  String get printSerial => 'Serial';

  @override
  String get printPayNow => 'Pay now (UPI)';

  @override
  String get printDirect => 'Print to receipt printer';

  @override
  String get printSent => 'Sent to the printer.';

  @override
  String get printAgentDown =>
      'The print agent is not running on this computer. Start it (see tools/print-agent) and try again.';

  @override
  String get printUseRegular => 'Print on the regular printer instead';

  @override
  String get outstandingReceivablesTitle => 'Receivables';

  @override
  String get outstandingReceivablesSubtitle =>
      'What customers owe you, by age. Receipts settle the oldest bills first.';

  @override
  String get outstandingPayablesTitle => 'Payables';

  @override
  String get outstandingPayablesSubtitle =>
      'What you owe suppliers, by age. Payments settle the oldest bills first.';

  @override
  String get outstandingParty => 'Party';

  @override
  String get outstandingBalance => 'Balance';

  @override
  String get outstandingNotDue => 'Not yet due';

  @override
  String get outstandingD030 => '1 to 30 days';

  @override
  String get outstandingD3160 => '31 to 60 days';

  @override
  String get outstandingD6190 => '61 to 90 days';

  @override
  String get outstandingAdvance => 'Advance';

  @override
  String get outstandingOpenItems => 'Open bills';

  @override
  String outstandingOverdue(num days) {
    String _temp0 = intl.Intl.pluralLogic(
      days,
      locale: localeName,
      other: '$days days overdue',
      one: '$days day overdue',
      zero: 'due',
    );
    return '$_temp0';
  }

  @override
  String get outstandingNone => 'Nothing outstanding.';

  @override
  String get outstandingD91180 => '91 to 180 days';

  @override
  String get outstandingD180plus => 'Over 180 days';

  @override
  String get returnsTitle => 'GST returns';

  @override
  String get returnsSubtitle =>
      'GSTR-1 and GSTR-3B prepared from your invoices and bills.';

  @override
  String get returnsPeriod => 'Tax period';

  @override
  String get returnsGstr1 => 'GSTR-1';

  @override
  String get returnsGstr3b => 'GSTR-3B';

  @override
  String get returnsDownload => 'Download JSON';

  @override
  String get returnsSection => 'Section';

  @override
  String get returnsCount => 'Invoices';

  @override
  String get returnsTaxable => 'Taxable value';

  @override
  String get returnsTax => 'Tax';

  @override
  String get returnsB2b => 'B2B: registered customers';

  @override
  String get returnsB2cl => 'B2C large: other state, over ₹1 lakh';

  @override
  String get returnsB2cs => 'B2C small';

  @override
  String get returnsExp => 'Exports';

  @override
  String get returnsCdn => 'Credit notes';

  @override
  String get returnsCancelled => 'Cancelled invoices (in document summary)';

  @override
  String get returnsOutward => '3.1(a) Outward taxable supplies';

  @override
  String get returnsZeroRated => '3.1(b) Zero-rated (exports, SEZ)';

  @override
  String get returnsNil => '3.1(c) Nil-rated / exempt';

  @override
  String get returnsRcm => '3.1(d) Inward supplies on reverse charge';

  @override
  String get returnsItc => '4. Input tax credit';

  @override
  String get returnsSetOff => '6.1 Payment of tax';

  @override
  String get returnsHead => 'Tax head';

  @override
  String get returnsLiability => 'Tax due';

  @override
  String get returnsPaidByCredit => 'Paid by credit';

  @override
  String get returnsCash => 'Pay in cash';

  @override
  String get returnsCarryForward => 'Credit carried forward';

  @override
  String get returnsFilingNote =>
      'Filing goes through your GST provider. Test mode uses the built-in simulator until a provider is connected.';

  @override
  String get returnsDownloadExcel => 'Download workings (Excel)';

  @override
  String get gstSettingsTitle => 'GST & invoicing';

  @override
  String get gstSettingsFilingMethod => 'GST filing method';

  @override
  String get gstSettingsManualFiling => 'Manual filing (accountant)';

  @override
  String get gstSettingsSimulatorProvider => 'GSP simulator (demo only)';

  @override
  String get gstSettingsManualHint =>
      'Your accountant files on the GST portal. This page prepares and records the workpaper; it does not file.';

  @override
  String get gstSettingsProviderHint =>
      'Demo mode only: this connection uses a simulator and sends nothing to GSTN.';

  @override
  String get gstSettingsEinvoice => 'Generate e-invoices (IRN)';

  @override
  String get gstSettingsEinvoiceHint =>
      'Compulsory once your turnover has crossed ₹5 crore in any year since 2017-18.';

  @override
  String get gstSettingsEwbThreshold => 'E-way bill needed above (₹)';

  @override
  String get gstSettingsBilingual =>
      'Print invoices, payslips and Form 16 in two languages';

  @override
  String get gstSettingsPrintLanguage => 'Second language on prints';

  @override
  String get gstSettingsTerms => 'Invoice terms & conditions';

  @override
  String get gstSettingsBank => 'Bank details on invoices';

  @override
  String get importTitle => 'Import data';

  @override
  String get importSubtitle =>
      'Bring customers, suppliers and items across from a spreadsheet or from Tally.';

  @override
  String get importParties => 'Customers & suppliers (CSV)';

  @override
  String get importItems => 'Items (CSV)';

  @override
  String get importTally => 'Tally XML';

  @override
  String get importTemplate => 'Download sample CSV';

  @override
  String get importTallyHint =>
      'In Tally: Display → List of Accounts → Alt+E (Export), format XML. Include stock items.';

  @override
  String get importChoose => 'Choose file';

  @override
  String get importPreview => 'Check file';

  @override
  String importCommit(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count rows',
      one: '$count row',
    );
    return 'Import $_temp0';
  }

  @override
  String get importRow => 'Row';

  @override
  String get importStatus => 'Result';

  @override
  String get importCreate => 'Will be created';

  @override
  String get importExists => 'Already exists: skipped';

  @override
  String get importDone => 'Imported.';

  @override
  String get importOpening => 'Opening balances';

  @override
  String get importUpdate => 'Will be set';

  @override
  String importControlTotals(String debit, String credit) {
    return 'Debits $debit, credits $credit.';
  }

  @override
  String get importBalanced => 'They agree.';

  @override
  String importDifference(String amount) {
    return 'They differ by $amount: check the sheet before importing.';
  }

  @override
  String get importAccountNotFound => 'No ledger has this name.';

  @override
  String get importDuplicateRow => 'This ledger appears twice in the sheet.';

  @override
  String get importOneSideOnly => 'Give a debit or a credit, not both.';

  @override
  String get importAmountRequired => 'Give a debit or a credit.';

  @override
  String get importFixErrorsFirst => 'Fix the rows marked as errors first.';

  @override
  String get filingTitle => 'File on the GST portal';

  @override
  String get filingPortal => 'GST portal connection';

  @override
  String get filingPortalHint =>
      'Turn on “API access” in your GST portal profile first. The session lasts about 6 hours.';

  @override
  String get filingUsername => 'GST portal username';

  @override
  String get filingSendOtp => 'Send OTP';

  @override
  String get filingOtp => 'OTP';

  @override
  String get filingConnect => 'Connect';

  @override
  String filingConnected(String username, String time) {
    return 'Connected as $username until $time';
  }

  @override
  String get filingDisconnect => 'Disconnect';

  @override
  String filingSimulatorOtp(String otp) {
    return 'Test mode: the OTP is $otp.';
  }

  @override
  String get filingUpload => 'Upload';

  @override
  String get filingUploadAgain => 'Upload again';

  @override
  String filingUploaded(String time) {
    return 'Uploaded $time';
  }

  @override
  String get filingGetOtp => 'Send EVC OTP';

  @override
  String get filingEvcHint =>
      'The OTP goes to your authorised signatory\'s mobile.';

  @override
  String get filingFile => 'File with EVC';

  @override
  String filingFiled(String time) {
    return 'Filed $time';
  }

  @override
  String get filingArn => 'ARN';

  @override
  String get filingNotUploaded => 'Not uploaded';

  @override
  String get filingLocked =>
      'Invoices and credit notes for a month are locked once its GSTR-1 is filed.';

  @override
  String filingCashNote(String amount) {
    return 'Keep $amount in your electronic cash ledger before filing (challan on the GST portal).';
  }

  @override
  String get filingErrorsGstSessionRequired =>
      'Connect to the GST portal first.';

  @override
  String get filingErrorsGstSessionExpired =>
      'The GST portal session expired. Connect again.';

  @override
  String get filingErrorsInvalidOtp => 'That OTP isn\'t right.';

  @override
  String get filingErrorsInvalidPortalUsername =>
      'Enter your GST portal username.';

  @override
  String get filingErrorsUploadFirst => 'Upload the return first.';

  @override
  String get filingErrorsBooksChangedSinceUpload =>
      'Your books changed after the upload. Upload again, then file.';

  @override
  String get filingErrorsReturnAlreadyFiled => 'This return is already filed.';

  @override
  String get filingErrorsCompanyPanRequired =>
      'Add your business PAN under Company & branches.';

  @override
  String get filingErrorsInvalidPan => 'The business PAN isn\'t valid.';

  @override
  String get filingErrorsBranchGstinRequired =>
      'Add your head office\'s GSTIN first.';

  @override
  String get filingErrorsProviderOutcomeUncertain =>
      'The provider may have accepted this request. Sending again is blocked. Check the submission review list and verify the provider status.';

  @override
  String get filingErrorsProviderResourceAlreadyAccepted =>
      'The provider already accepted a different version of this operation. Reconcile its reference before trying another submission.';

  @override
  String get hrEmployeesTitle => 'Employees';

  @override
  String get hrEmployeesSubtitle =>
      'Your team, their pay and statutory details.';

  @override
  String get hrEmployeesNew => 'Add employee';

  @override
  String get hrEmployeesNone => 'No employees yet.';

  @override
  String get hrSectionsPersonal => 'Personal';

  @override
  String get hrSectionsJob => 'Job';

  @override
  String get hrSectionsStatutory => 'PF, ESI and tax';

  @override
  String get hrSectionsBank => 'Salary payment';

  @override
  String get hrSectionsSalary => 'Salary structure';

  @override
  String get hrCode => 'Employee code';

  @override
  String get hrCodeHint => 'Leave blank to number automatically';

  @override
  String get hrName => 'Full name';

  @override
  String get hrNameHi => 'Name in Hindi (optional)';

  @override
  String get hrGender => 'Gender';

  @override
  String get hrGendersMale => 'Male';

  @override
  String get hrGendersFemale => 'Female';

  @override
  String get hrGendersOther => 'Other';

  @override
  String get hrDob => 'Date of birth';

  @override
  String get hrJoinedOn => 'Joined on';

  @override
  String get hrLeftOn => 'Left on';

  @override
  String get hrFixedTerm => 'Fixed-term employee';

  @override
  String get hrDepartment => 'Department';

  @override
  String get hrDesignation => 'Designation';

  @override
  String get hrWorkState => 'Works in (state)';

  @override
  String get hrWorkStateHint => 'Decides professional tax';

  @override
  String get hrPhone => 'Mobile';

  @override
  String get hrEmail => 'Email';

  @override
  String get hrAddress => 'Address';

  @override
  String get hrCity => 'City';

  @override
  String get hrPincode => 'PIN code';

  @override
  String get hrPan => 'PAN';

  @override
  String get hrAadhaarLast4 => 'Aadhaar (last 4 digits only)';

  @override
  String get hrUan => 'UAN';

  @override
  String get hrEsiNumber => 'ESI IP number';

  @override
  String get hrPfMember => 'PF member';

  @override
  String get hrEpsEligible => 'In the pension scheme (EPS)';

  @override
  String get hrPfOnActual => 'PF on full wages (above ₹15,000)';

  @override
  String get hrDisabled => 'Person with disability (ESI up to ₹25,000)';

  @override
  String get hrTaxRegime => 'Tax regime';

  @override
  String get hrRegimesNew => 'New regime';

  @override
  String get hrRegimesOld => 'Old regime';

  @override
  String get hrMetro => 'Lives in a metro city (for HRA)';

  @override
  String get hrPaymentMode => 'Paid by';

  @override
  String get hrPaymentModesBank => 'Bank transfer';

  @override
  String get hrPaymentModesCash => 'Cash';

  @override
  String get hrPaymentModesCheque => 'Cheque';

  @override
  String get hrBankName => 'Bank';

  @override
  String get hrBankIfsc => 'IFSC';

  @override
  String get hrBankAccount => 'Account number';

  @override
  String hrBankAccountHint(String last4) {
    return 'Stored encrypted. On file: ending $last4';
  }

  @override
  String get hrMonthlyGross => 'Monthly gross';

  @override
  String get hrStatus => 'Status';

  @override
  String get hrStatusesActive => 'Active';

  @override
  String get hrStatusesLeft => 'Left';

  @override
  String get hrSave => 'Save';

  @override
  String get hrSaved => 'Saved';

  @override
  String get hrCreate => 'Add employee';

  @override
  String get hrSalaryTitle => 'Salary structure';

  @override
  String get hrSalaryEffectiveFrom => 'Effective from';

  @override
  String get hrSalaryComponent => 'Component';

  @override
  String get hrSalaryMonthly => 'Monthly (₹)';

  @override
  String get hrSalaryPfWage => 'Basic/DA (PF wage)';

  @override
  String get hrSalaryHra => 'HRA';

  @override
  String get hrSalaryEsiExcluded => 'Not ESI wages';

  @override
  String get hrSalaryAdd => 'Add component';

  @override
  String get hrSalaryRevise => 'Save revision';

  @override
  String get hrSalaryHistory => 'Earlier structures';

  @override
  String get hrSalaryGross => 'Monthly gross';

  @override
  String get hrSalaryAnnual => 'Yearly';

  @override
  String get hrSalaryDefaultsBasic => 'Basic';

  @override
  String get hrSalaryDefaultsHra => 'HRA';

  @override
  String get hrSalaryDefaultsSpecial => 'Special allowance';

  @override
  String get hrDeclarationTitle => 'Tax declaration';

  @override
  String get hrDeclarationHint =>
      'Used for TDS. Deductions other than the standard deduction apply only in the old regime.';

  @override
  String get hrDeclarationFy => 'Financial year';

  @override
  String get hrDeclarationRentPaid => 'Rent paid in the year';

  @override
  String get hrDeclarationC80 => '80C investments (PF is added automatically)';

  @override
  String get hrDeclarationCcd1b => '80CCD(1B) NPS';

  @override
  String get hrDeclarationD80 => '80D health insurance';

  @override
  String get hrDeclarationHomeLoanInterest => 'Home loan interest';

  @override
  String get hrDeclarationOtherDeductions => 'Other deductions (80E, 80G…)';

  @override
  String get hrDeclarationOtherIncome => 'Other income';

  @override
  String get hrDeclarationPreviousEmployerSalary =>
      'Salary from previous employer this year';

  @override
  String get hrDeclarationPreviousEmployerTds =>
      'TDS already deducted this year (previous employer, or before Varchasv)';

  @override
  String get hrDeclarationSave => 'Save declaration';

  @override
  String get hrAttendanceTitle => 'Attendance';

  @override
  String get hrAttendanceSubtitle =>
      'Unmarked working days count as present. Click a day to mark it absent, then half day, then present again.';

  @override
  String get hrAttendanceLegendPresent => 'Present';

  @override
  String get hrAttendanceLegendAbsent => 'Absent';

  @override
  String get hrAttendanceLegendHalfDay => 'Half day';

  @override
  String get hrAttendanceLegendLeave => 'On leave';

  @override
  String get hrAttendanceLegendWeekOff => 'Weekly off';

  @override
  String get hrAttendanceLegendHoliday => 'Holiday';

  @override
  String get hrAttendanceLegendLate => 'Late';

  @override
  String get hrAttendanceLop => 'Loss of pay';

  @override
  String get hrAttendanceLocked =>
      'Payroll for this month is final, so attendance can\'t change.';

  @override
  String get hrAttendanceHolidays => 'Holidays';

  @override
  String get hrAttendanceAddHoliday => 'Add holiday';

  @override
  String get hrAttendanceHolidayName => 'Holiday';

  @override
  String get hrAttendanceNoEmployees => 'No one was employed this month.';

  @override
  String get hrAttendanceSaving => 'Saving…';

  @override
  String get hrLeaveTitle => 'Leave';

  @override
  String get hrLeaveSubtitle => 'Requests, approvals and balances.';

  @override
  String get hrLeaveNew => 'Apply for leave';

  @override
  String get hrLeaveEmployee => 'Employee';

  @override
  String get hrLeaveType => 'Leave type';

  @override
  String get hrLeaveFrom => 'From';

  @override
  String get hrLeaveTo => 'To';

  @override
  String get hrLeaveHalfDay => 'Half day';

  @override
  String get hrLeaveReason => 'Reason';

  @override
  String get hrLeaveDays => 'Days';

  @override
  String get hrLeaveSubmit => 'Submit request';

  @override
  String get hrLeaveApprove => 'Approve';

  @override
  String get hrLeaveReject => 'Reject';

  @override
  String get hrLeaveCancel => 'Cancel';

  @override
  String get hrLeavePending => 'Waiting for approval';

  @override
  String get hrLeaveAll => 'All requests';

  @override
  String get hrLeaveBalances => 'Leave balances';

  @override
  String get hrLeaveOpening => 'Brought forward';

  @override
  String get hrLeaveQuota => 'This year';

  @override
  String get hrLeaveTaken => 'Taken';

  @override
  String get hrLeaveBalance => 'Balance';

  @override
  String get hrLeaveNone => 'No leave requests.';

  @override
  String get hrLeaveStatusesPending => 'Pending';

  @override
  String get hrLeaveStatusesApproved => 'Approved';

  @override
  String get hrLeaveStatusesRejected => 'Rejected';

  @override
  String get hrLeaveStatusesCancelled => 'Cancelled';

  @override
  String get hrSettleTitle => 'Full and final settlement';

  @override
  String get hrSettleHint =>
      'Marks the employee as left, and pays gratuity and leave encashment. The last month\'s salary comes through payroll.';

  @override
  String get hrSettleLeftOn => 'Last working day';

  @override
  String get hrSettleServiceYears => 'Service (years)';

  @override
  String get hrSettleGratuity => 'Gratuity';

  @override
  String get hrSettleNotEligible => 'Not due (under 5 years)';

  @override
  String get hrSettleLeaveDays => 'Leave to encash (days)';

  @override
  String get hrSettleEncashment => 'Leave encashment';

  @override
  String get hrSettleOtherEarnings => 'Other dues (bonus, notice pay)';

  @override
  String get hrSettleRecoveries => 'Recoveries (advances)';

  @override
  String get hrSettleRemarks => 'Remarks';

  @override
  String get hrSettleTotal => 'Net payable';

  @override
  String get hrSettleConfirm => 'Settle and mark as left';

  @override
  String hrSettleDone(String date, String amount) {
    return 'Settled on $date: $amount';
  }

  @override
  String get hrPayslips => 'Payslips';

  @override
  String get hrErrorsInvalidPan => 'That PAN isn\'t valid (e.g. ABCDE1234F).';

  @override
  String get hrErrorsInvalidIfsc =>
      'That IFSC isn\'t valid (e.g. HDFC0001234).';

  @override
  String get hrErrorsInvalidBankAccount => 'Enter 6 to 18 digits.';

  @override
  String get hrErrorsBasicRequired =>
      'Mark at least one component as Basic/DA.';

  @override
  String get hrErrorsNoComponents => 'Add at least one salary component.';

  @override
  String get hrErrorsDuplicateComponent => 'Two components have the same code.';

  @override
  String get hrErrorsEmployeeCodeTaken =>
      'Another employee already has that code.';

  @override
  String get hrErrorsDobAfterJoining => 'Date of birth must be before joining.';

  @override
  String get hrErrorsBeforeJoining => 'That\'s before the joining date.';

  @override
  String get hrErrorsLeaveOverlap => 'This overlaps another leave request.';

  @override
  String get hrErrorsInsufficientLeaveBalance => 'Not enough leave balance.';

  @override
  String get hrErrorsNoWorkingDays =>
      'Those dates are all holidays or weekly offs.';

  @override
  String get hrErrorsHalfDaySingleDate => 'A half day must be a single date.';

  @override
  String get hrErrorsLeaveCrossesYear => 'Split leave that runs past 31 March.';

  @override
  String get hrErrorsNotEmployedOnDate => 'Not employed on that date.';

  @override
  String get hrErrorsDayOnLeave =>
      'That day is on approved leave; cancel the leave first.';

  @override
  String get hrErrorsPayrollFinalized =>
      'Payroll for that month is already final.';

  @override
  String get hrErrorsLeaveNotPending =>
      'This request has already been decided.';

  @override
  String get hrErrorsLeaveNotOpen => 'This request is already closed.';

  @override
  String get hrErrorsLeftBeforeJoining => 'That\'s before the joining date.';

  @override
  String get hrErrorsNoSalaryStructure => 'Add a salary structure first.';

  @override
  String get hrErrorsAlreadyLeft => 'This employee has already been settled.';

  @override
  String get hrErrorsRecoveriesExceedDues =>
      'Recoveries can\'t be more than the dues.';

  @override
  String get hrErrorsInvalidUan => 'UAN has 12 digits.';

  @override
  String get hrErrorsInvalidEsiNumber => 'ESI IP number has 10 to 17 digits.';

  @override
  String get hrErrorsInvalidAadhaarLast4 => 'Enter only the last 4 digits.';

  @override
  String get hrErrorsInvalidPhone => 'Enter a 10-digit mobile number.';

  @override
  String get hrErrorsToBeforeFrom => '“To” can\'t be before “From”.';

  @override
  String get hrErrorsUnknownLeaveType => 'Choose a leave type.';

  @override
  String get hrErrorsUnknownEmployee => 'Choose an employee.';

  @override
  String get hrErrorsLoanNotActive =>
      'This loan is already fully paid back or cancelled.';

  @override
  String get hrErrorsOverRecovery =>
      'The amount is more than what is still owed on this loan.';

  @override
  String get hrErrorsReceiptBeforeLoan =>
      'The repayment date is before the date the loan was given.';

  @override
  String get hrErrorsExpiryBeforeIssue =>
      'The expiry date is before the issue date.';

  @override
  String get hrErrorsNotAWeekOff =>
      'That date is not a week off for this person, so there is nothing to cancel.';

  @override
  String get hrErrorsAlreadyAWeekOff =>
      'That date is already a week off for this person.';

  @override
  String get hrLoansTitle => 'Advances and loans';

  @override
  String get hrLoansNew => 'Give an advance or loan';

  @override
  String get hrLoansKind => 'Type';

  @override
  String get hrLoansKindsAdvance => 'Salary advance';

  @override
  String get hrLoansKindsLoan => 'Loan';

  @override
  String get hrLoansDate => 'Paid on';

  @override
  String get hrLoansAmount => 'Amount';

  @override
  String get hrLoansInstalment => 'Monthly instalment';

  @override
  String get hrLoansStartPeriod => 'Recover from';

  @override
  String get hrLoansPaidFrom => 'Paid from';

  @override
  String get hrLoansRemarks => 'Remarks';

  @override
  String get hrLoansRecovered => 'Recovered';

  @override
  String get hrLoansBalance => 'Balance';

  @override
  String get hrLoansStatusesActive => 'Recovering';

  @override
  String get hrLoansStatusesClosed => 'Recovered';

  @override
  String get hrLoansStatusesCancelled => 'Cancelled';

  @override
  String get hrLoansNone => 'No advances or loans.';

  @override
  String get hrLoansCreate => 'Pay out';

  @override
  String get hrLoansCancel => 'Cancel';

  @override
  String get hrLoansReceive => 'Receive repayment';

  @override
  String get hrLoansReceiveAmount => 'Amount received';

  @override
  String get hrLoansReceivedInto => 'Received into';

  @override
  String get hrLoansReceiveSave => 'Save repayment';

  @override
  String get hrShiftsTitle => 'Shifts';

  @override
  String get hrShiftsName => 'Shift';

  @override
  String get hrShiftsStart => 'Starts';

  @override
  String get hrShiftsEnd => 'Ends';

  @override
  String get hrShiftsGrace => 'Grace (min)';

  @override
  String get hrShiftsFullDay => 'Full day (min)';

  @override
  String get hrShiftsHalfDay => 'Half day (min)';

  @override
  String get hrShiftsIsDefault => 'Default';

  @override
  String get hrShiftsAdd => 'Add shift';

  @override
  String get hrShiftsSave => 'Save';

  @override
  String get hrShiftsNone =>
      'No shifts yet. Punches are read against 09:30–18:30.';

  @override
  String get hrShiftsShift => 'Shift';

  @override
  String get hrShiftsNoShift => 'Company default';

  @override
  String get hrPunchesTitle => 'Import punches';

  @override
  String get hrPunchesHint =>
      'A CSV from the biometric machine with columns: code, date (YYYY-MM-DD), in, out (24-hour HH:MM). Each day is read against the employee\'s shift.';

  @override
  String get hrPunchesTemplate => 'Download sample CSV';

  @override
  String get hrPunchesChoose => 'Choose CSV file';

  @override
  String hrPunchesImport(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count days',
      one: '$count day',
    );
    return 'Import $_temp0';
  }

  @override
  String hrPunchesDone(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count days',
      one: '$count day',
    );
    return '$_temp0 imported.';
  }

  @override
  String get hrPunchesRow => 'Row';

  @override
  String get hrPunchesCode => 'Code';

  @override
  String get hrPunchesDate => 'Date';

  @override
  String get hrPunchesWorked => 'Worked';

  @override
  String get hrPunchesStatus => 'Result';

  @override
  String get hrPunchesLate => 'late';

  @override
  String get hrDocumentsTitle => 'Documents and KYC';

  @override
  String get hrDocumentsHelp =>
      'Identity and compliance documents. Only the last four characters of a number are shown. Add an expiry to be reminded before it lapses.';

  @override
  String get hrDocumentsNone => 'No documents on file yet.';

  @override
  String hrDocumentsExpires(String date) {
    return 'Expires $date';
  }

  @override
  String get hrDocumentsNoExpiry => 'No expiry';

  @override
  String get hrDocumentsExpired => 'Expired';

  @override
  String hrDocumentsDaysLeft(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n days left',
      one: '$n day left',
    );
    return '$_temp0';
  }

  @override
  String get hrDocumentsRemove => 'Remove';

  @override
  String get hrDocumentsKind => 'Document';

  @override
  String get hrDocumentsNumber => 'Number';

  @override
  String get hrDocumentsIssuedOn => 'Issued on';

  @override
  String get hrDocumentsExpiresOnLabel => 'Expires on';

  @override
  String get hrDocumentsAdd => 'Add document';

  @override
  String get hrDocumentsKindsAadhaar => 'Aadhaar';

  @override
  String get hrDocumentsKindsPan => 'PAN';

  @override
  String get hrDocumentsKindsPassport => 'Passport';

  @override
  String get hrDocumentsKindsDrivingLicence => 'Driving licence';

  @override
  String get hrDocumentsKindsVoterId => 'Voter ID';

  @override
  String get hrDocumentsKindsBankProof => 'Bank proof';

  @override
  String get hrDocumentsKindsPoliceVerification => 'Police verification';

  @override
  String get hrDocumentsKindsMedicalFitness => 'Medical fitness';

  @override
  String get hrDocumentsKindsContract => 'Contract';

  @override
  String get hrDocumentsKindsOther => 'Other';

  @override
  String get hrDocumentsExpiringTitle => 'Documents expiring';

  @override
  String get hrDocumentsExpiringSubtitle =>
      'Documents of working employees that have lapsed or will lapse soon, soonest first.';

  @override
  String get hrDocumentsWithin => 'Expiring within';

  @override
  String hrDocumentsWindowDays(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n days',
      one: '$n day',
    );
    return '$_temp0';
  }

  @override
  String get hrDocumentsShow => 'Show';

  @override
  String get hrDocumentsEmployee => 'Employee';

  @override
  String get hrDocumentsNoneExpiring => 'Nothing expires in this window.';

  @override
  String get hrPunchPin => 'Number on the attendance machine';

  @override
  String get hrPunchPinHint =>
      'Only if it differs from the employee code. Leave blank when the machine uses the code\'s digits.';

  @override
  String get hrWeeklyOffs => 'Week off days';

  @override
  String get hrWeeklyOffsHint =>
      'Leave on \"same as the business\" unless this person has different off days.';

  @override
  String get hrWeeklyOffsSame => 'Same as the business';

  @override
  String get hrWeekOffTitle => 'Week off changes';

  @override
  String get hrWeekOffHelp =>
      'Mark a day this person came in on their week off, or a day given off in place of a working day.';

  @override
  String get hrWeekOffEmployee => 'Employee';

  @override
  String get hrWeekOffDate => 'Date';

  @override
  String get hrWeekOffKind => 'What happened';

  @override
  String get hrWeekOffWorked => 'Came in on a week off';

  @override
  String get hrWeekOffOff => 'Day off in place of a working day';

  @override
  String get hrWeekOffNote => 'Note';

  @override
  String get hrWeekOffAdd => 'Save change';

  @override
  String get hrWeekOffNone => 'No changes this month.';

  @override
  String get hrWeekOffRemove => 'Remove';

  @override
  String get hrWeekOffKindWorked => 'Worked on week off';

  @override
  String get hrWeekOffKindOff => 'Extra day off';

  @override
  String get payrollTitle => 'Payroll';

  @override
  String get payrollSubtitle =>
      'Monthly salary with PF, ESI, professional tax and TDS worked out, posted to your books.';

  @override
  String get payrollRun => 'Run payroll';

  @override
  String get payrollMonth => 'Month';

  @override
  String get payrollNone => 'No payroll runs yet.';

  @override
  String payrollEmployees(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count employees',
      one: '$count employee',
    );
    return '$_temp0';
  }

  @override
  String get payrollStatusesDraft => 'Draft';

  @override
  String get payrollStatusesFinalized => 'Final';

  @override
  String get payrollStatusesPaid => 'Paid';

  @override
  String get payrollStatusesCancelled => 'Cancelled';

  @override
  String get payrollColsEmployee => 'Employee';

  @override
  String get payrollColsPaidDays => 'Paid days';

  @override
  String get payrollColsLop => 'LOP days';

  @override
  String get payrollColsGross => 'Gross';

  @override
  String get payrollColsPf => 'PF';

  @override
  String get payrollColsEsi => 'ESI';

  @override
  String get payrollColsPt => 'PT';

  @override
  String get payrollColsLwf => 'LWF';

  @override
  String get payrollColsTds => 'TDS';

  @override
  String get payrollColsOther => 'Other';

  @override
  String get payrollColsNet => 'Net pay';

  @override
  String get payrollRefresh => 'Refresh from attendance';

  @override
  String get payrollFinalize => 'Finalize and post';

  @override
  String get payrollFinalizeHint =>
      'Posts salary, PF, ESI, PT and TDS payable to your books. Attendance for the month is then locked.';

  @override
  String get payrollPay => 'Record payment';

  @override
  String get payrollPayFrom => 'Paid from';

  @override
  String get payrollPayDate => 'Payment date';

  @override
  String get payrollCancel => 'Cancel run';

  @override
  String get payrollFilesTitle => 'Files for filing and payment';

  @override
  String get payrollFilesEcr => 'EPF ECR';

  @override
  String get payrollFilesEsi => 'ESI contribution';

  @override
  String get payrollFilesBank => 'Bank transfer';

  @override
  String payrollFilesMissing(String codes) {
    return 'Left out (details missing): $codes';
  }

  @override
  String get payrollTotalsGross => 'Gross pay';

  @override
  String get payrollTotalsDeductions => 'Deductions';

  @override
  String get payrollTotalsNet => 'Net pay';

  @override
  String get payrollTotalsEmployer => 'Employer PF/ESI/LWF';

  @override
  String get payrollLopEdited => 'typed in';

  @override
  String get payrollLopReset => 'Use attendance';

  @override
  String get payrollAddDeduction => 'Add deduction';

  @override
  String get payrollDeductionName => 'Deduction';

  @override
  String get payrollDeductionAmount => 'Amount';

  @override
  String get payrollEdit => 'Edit';

  @override
  String get payrollView => 'Payslip';

  @override
  String get payrollErrorsRunExists => 'Payroll for that month already exists.';

  @override
  String get payrollErrorsEarlierRunOpen =>
      'Finalize or cancel the earlier month\'s draft first.';

  @override
  String get payrollErrorsRunNotDraft => 'Only a draft can be changed.';

  @override
  String get payrollErrorsRunEmpty => 'No payslips to finalize.';

  @override
  String get payrollErrorsRunNotFinalized => 'Finalize the run first.';

  @override
  String get payrollErrorsRunPaid => 'A paid run can\'t be cancelled.';

  @override
  String get payrollErrorsLaterRunFinal =>
      'A later month is already final; cancel that first.';

  @override
  String get payrollErrorsLopExceedsDays =>
      'More loss-of-pay days than days in the month.';

  @override
  String get payrollErrorsDeductionsExceedPay =>
      'Deductions are more than the pay.';

  @override
  String get payrollErrorsInvalidPeriod => 'Choose a month.';

  @override
  String get payrollErrorsInvalidSettings => 'Check the settings.';

  @override
  String get payrollErrorsReservedCode =>
      'That code is kept for arrears worked out automatically.';

  @override
  String get payrollErrorsInvalidInstalment =>
      'The instalment must be more than 0 and not more than the amount.';

  @override
  String get payrollErrorsRecoveryBeforeLoan =>
      'Recovery can\'t start before the loan is paid.';

  @override
  String get payrollErrorsEmployeeNotActive => 'This employee has left.';

  @override
  String get payrollErrorsLoanPartlyRecovered =>
      'Part of this has been recovered already; it can\'t be cancelled.';

  @override
  String get payrollErrorsChallanDetailsRequired =>
      'Enter the BSR code and challan serial number.';

  @override
  String get payrollErrorsInvalidBsrCode => 'The BSR code has 7 digits.';

  @override
  String get payrollErrorsInvalidChallanSerial =>
      'The challan serial has up to 5 digits.';

  @override
  String get payrollErrorsInvalidTan =>
      'That TAN isn\'t valid (e.g. MUMA12345B).';

  @override
  String get payrollErrorsNoFinalPayslips => 'No final payslips for that year.';

  @override
  String get payrollErrorsInvalidTime => 'Use 24-hour time like 09:30.';

  @override
  String get payrollErrorsHalfDayLongerThanFull =>
      'A half day can\'t be longer than a full day.';

  @override
  String get payrollErrorsInvalidAmount => 'Enter an amount.';

  @override
  String get payrollErrorsPayrollJurisdictionUnsupported =>
      'Professional tax rules for this jurisdiction require review before payroll can be finalized.';

  @override
  String get payrollErrorsPayrollDraftStale =>
      'Employee or tax declaration details changed. Refresh and review this payroll before finalizing.';

  @override
  String get payrollErrorsPayrollTaxFactsReviewRequired =>
      'Historical payroll tax facts need accountant review before this output can be produced.';

  @override
  String get payrollErrorsLoanRecoveryStale =>
      'A loan balance changed after this draft was prepared. Refresh and review payroll before finalizing.';

  @override
  String get payrollSettingsTitle => 'Payroll settings';

  @override
  String get payrollSettingsSubtitle =>
      'Registration codes, weekly offs and state levies.';

  @override
  String get payrollSettingsPfCode => 'EPF establishment code';

  @override
  String get payrollSettingsEsiCode => 'ESI employer code';

  @override
  String get payrollSettingsLabourCode =>
      'Apply the labour codes\' 50% wage rule';

  @override
  String get payrollSettingsLabourCodeHint =>
      'Under the Code on Social Security (from 21 Nov 2025), if allowances are more than half of pay, the excess counts as PF wages.';

  @override
  String get payrollSettingsWeeklyOffs => 'Weekly offs';

  @override
  String get payrollSettingsLwf => 'Labour welfare fund';

  @override
  String get payrollSettingsLwfEmployee => 'Employee share (₹)';

  @override
  String get payrollSettingsLwfEmployer => 'Employer share (₹)';

  @override
  String get payrollSettingsLwfMonths => 'Deducted in';

  @override
  String get payrollSettingsEncashment => 'Leave encashment per day';

  @override
  String payrollSettingsDivisor(String n) {
    return 'Monthly wages ÷ $n';
  }

  @override
  String get payrollSettingsSave => 'Save';

  @override
  String get payrollSettingsTan => 'TAN (tax deduction account number)';

  @override
  String get payrollSlipTitle => 'Payslip';

  @override
  String payrollSlipFor(String month) {
    return 'Payslip for $month';
  }

  @override
  String get payrollSlipEarnings => 'Earnings';

  @override
  String get payrollSlipDeductions => 'Deductions';

  @override
  String get payrollSlipNetPay => 'Net pay';

  @override
  String get payrollSlipInWords => 'In words';

  @override
  String get payrollSlipEmployer => 'Employer contributions (not deducted)';

  @override
  String get payrollSlipTax => 'Income tax working';

  @override
  String get payrollSlipAnnualSalary => 'Estimated salary for the year';

  @override
  String get payrollSlipTaxableIncome => 'Taxable income';

  @override
  String get payrollSlipAnnualTax => 'Tax for the year';

  @override
  String get payrollSlipDeductedSoFar => 'Deducted so far';

  @override
  String get payrollSlipPfEmployee => 'Provident fund';

  @override
  String get payrollSlipEsiEmployee => 'ESI';

  @override
  String get payrollSlipPt => 'Professional tax';

  @override
  String get payrollSlipLwf => 'Labour welfare fund';

  @override
  String get payrollSlipTds => 'Income tax (TDS)';

  @override
  String get payrollSlipEps => 'Pension (EPS)';

  @override
  String get payrollSlipEpf => 'PF (employer)';

  @override
  String get payrollSlipEdli => 'EDLI';

  @override
  String get payrollSlipAdmin => 'PF admin';

  @override
  String get payrollSlipEsiEmployer => 'ESI (employer)';

  @override
  String get payrollSlipComputerGenerated =>
      'This is a computer-generated payslip and needs no signature.';

  @override
  String payrollSlipEstimated(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count earlier months',
      one: '$count earlier month',
    );
    return 'Includes $_temp0 estimated from the salary structure (paid before Varchasv).';
  }

  @override
  String get payrollExtraTitle => 'Extra earnings (this month only)';

  @override
  String get payrollExtraName => 'Earning';

  @override
  String get payrollExtraAmount => 'Amount';

  @override
  String get payrollExtraAdd => 'Add earning';

  @override
  String get payrollExtraEsiExcluded => 'Not ESI wages (e.g. bonus)';

  @override
  String get payrollLoanRecoveryTitle => 'Loan and advance instalments';

  @override
  String get payrollLoanRecoveryHint =>
      'Type 0 to skip this month; clear to use the instalment.';

  @override
  String get payrollRegister => 'Salary register';

  @override
  String get payrollEmail => 'Email payslips';

  @override
  String payrollEmailed(String sent) {
    return 'Emailed $sent.';
  }

  @override
  String payrollNoEmail(String codes) {
    return 'No email address: $codes';
  }

  @override
  String get statutoryTitle => 'Statutory dues & TDS';

  @override
  String get statutorySubtitle =>
      'PF, ESI, professional tax, LWF and TDS from final payroll, what\'s been paid, the quarterly TDS return and Form 16.';

  @override
  String get statutoryFy => 'Financial year';

  @override
  String get statutoryDues => 'Dues and payments';

  @override
  String get statutoryKind => 'Type';

  @override
  String get statutoryKindsPf => 'PF';

  @override
  String get statutoryKindsEsi => 'ESI';

  @override
  String get statutoryKindsPt => 'Professional tax';

  @override
  String get statutoryKindsLwf => 'LWF';

  @override
  String get statutoryKindsTds => 'TDS';

  @override
  String get statutoryPeriod => 'Wage month';

  @override
  String get statutoryDue => 'Due';

  @override
  String get statutoryPaid => 'Paid';

  @override
  String get statutoryBalance => 'Balance';

  @override
  String get statutoryDueDate => 'Pay by';

  @override
  String get statutoryPay => 'Record payment';

  @override
  String get statutoryPaidOn => 'Paid on';

  @override
  String get statutoryAccount => 'Paid from';

  @override
  String get statutoryReference => 'Challan / TRRN no.';

  @override
  String get statutoryBsrCode => 'BSR code';

  @override
  String get statutoryChallanSerial => 'Challan serial no.';

  @override
  String get statutoryRecord => 'Save payment';

  @override
  String get statutoryNone => 'No final payroll in this year yet.';

  @override
  String get statutoryOverdue => 'overdue';

  @override
  String get statutoryQ24Title => 'Quarterly TDS return (Form 24Q)';

  @override
  String get statutoryQ24Quarter => 'Quarter';

  @override
  String get statutoryQ24Quarters1 => 'Q1 · Apr–Jun';

  @override
  String get statutoryQ24Quarters2 => 'Q2 · Jul–Sep';

  @override
  String get statutoryQ24Quarters3 => 'Q3 · Oct–Dec';

  @override
  String get statutoryQ24Quarters4 => 'Q4 · Jan–Mar';

  @override
  String get statutoryQ24Deductees => 'Deductee rows';

  @override
  String get statutoryQ24Challans => 'Challans';

  @override
  String get statutoryQ24TotalTds => 'TDS';

  @override
  String get statutoryQ24Download => 'Deductee rows (CSV)';

  @override
  String get statutoryQ24DownloadAnnex2 => 'Annexure II (CSV)';

  @override
  String get statutoryQ24RpuHint =>
      'Import these into the NSDL Return Preparation Utility (RPU), check the file with the FVU, then upload it on TIN-NSDL.';

  @override
  String get statutoryQ24WarningsTanMissing =>
      'Add the TAN in Payroll settings.';

  @override
  String statutoryQ24WarningsPanMissing(String detail) {
    return 'No PAN for $detail: tax should be deducted at 20% without it.';
  }

  @override
  String statutoryQ24WarningsDepositMismatch(String detail) {
    return 'Deducted and deposited don\'t match for $detail.';
  }

  @override
  String get statutoryForm16Title => 'Form 16';

  @override
  String get statutoryForm16Hint =>
      'Part B from payroll. Download Part A from TRACES and attach it; both are signed by the employer.';

  @override
  String get statutoryForm16View => 'Part B';

  @override
  String get form16Title => 'Form 16 · Part B';

  @override
  String get form16Subtitle =>
      'Certificate under section 203 for tax deducted at source on salary';

  @override
  String get form16Employer => 'Employer';

  @override
  String get form16Employee => 'Employee';

  @override
  String get form16Tan => 'TAN';

  @override
  String get form16Pan => 'PAN';

  @override
  String get form16Ay => 'Assessment year';

  @override
  String get form16Period => 'Period of employment';

  @override
  String get form16Salary => 'Salary paid';

  @override
  String get form16Gross => 'Gross salary';

  @override
  String get form16Previous => 'Salary from previous employer';

  @override
  String get form16Exemptions =>
      'Less exemptions and deductions under section 16';

  @override
  String get form16HraExempt => 'House rent allowance exempt';

  @override
  String get form16StandardDeduction => 'Standard deduction';

  @override
  String get form16Pt => 'Professional tax';

  @override
  String get form16HouseProperty =>
      'Income from house property (home loan interest)';

  @override
  String get form16ChapterVIA => 'Deductions under Chapter VI-A';

  @override
  String get form16TaxableIncome => 'Total taxable income';

  @override
  String get form16Tax => 'Tax on total income';

  @override
  String get form16Rebate => 'Rebate under section 87A';

  @override
  String get form16Surcharge => 'Surcharge';

  @override
  String get form16Cess => 'Health and education cess';

  @override
  String get form16Total => 'Tax payable';

  @override
  String get form16Regime => 'Tax regime';

  @override
  String get form16TdsQuarterly => 'Tax deducted and deposited';

  @override
  String get form16Quarter => 'Quarter';

  @override
  String get form16Challans => 'Challans (BSR code · date · serial)';

  @override
  String get form16TdsDeducted => 'Total tax deducted';

  @override
  String get form16Balance => 'Tax payable (refundable)';

  @override
  String get form16Verification =>
      'Certified that the information above is true and correct, based on the books of account, documents and records available.';

  @override
  String get form16Signature =>
      'Signature of the person responsible for deducting tax';

  @override
  String get form16PartA => 'Part A (from TRACES) to be attached.';

  @override
  String form16Missing(String months) {
    return 'No payslips here for $months (paid before Varchasv). Add that salary and tax before signing.';
  }

  @override
  String get mfgBomsTitle => 'Bills of materials';

  @override
  String get mfgBomsSubtitle =>
      'What goes into each item you make, with wastage, work-centre time and overheads.';

  @override
  String get mfgBomsNew => 'New BOM';

  @override
  String get mfgBomsItem => 'Item made';

  @override
  String get mfgBomsVersion => 'Version';

  @override
  String get mfgBomsOutputQty => 'Makes (quantity)';

  @override
  String get mfgBomsOverhead => 'Fixed overhead per batch (₹)';

  @override
  String get mfgBomsComponent => 'Material';

  @override
  String get mfgBomsQty => 'Quantity';

  @override
  String get mfgBomsWastage => 'Wastage %';

  @override
  String get mfgBomsOperations => 'Operations';

  @override
  String get mfgBomsOperation => 'Operation';

  @override
  String get mfgBomsWorkCentre => 'Work centre';

  @override
  String get mfgBomsMinutes => 'Minutes';

  @override
  String get mfgBomsAddLine => 'Add material';

  @override
  String get mfgBomsAddOperation => 'Add operation';

  @override
  String get mfgBomsSave => 'Save BOM';

  @override
  String get mfgBomsMakeDefault => 'Use as default';

  @override
  String get mfgBomsDefault => 'Default';

  @override
  String get mfgBomsArchive => 'Archive';

  @override
  String get mfgBomsArchived => 'Archived';

  @override
  String get mfgBomsUnitCost => 'Cost per unit';

  @override
  String get mfgBomsOverheadPerUnit => 'Overheads per unit';

  @override
  String get mfgBomsRate => 'Rate';

  @override
  String get mfgBomsCost => 'Cost';

  @override
  String get mfgBomsNone => 'No BOMs yet.';

  @override
  String get mfgBomsNotes => 'Notes';

  @override
  String mfgBomsLines(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count materials',
      one: '$count material',
    );
    return '$_temp0';
  }

  @override
  String get mfgWorkCentresTitle => 'Work centres';

  @override
  String get mfgWorkCentresName => 'Work centre';

  @override
  String get mfgWorkCentresCostPerHour => 'Cost per hour (₹)';

  @override
  String get mfgWorkCentresAdd => 'Add work centre';

  @override
  String get mfgWorkCentresSave => 'Save';

  @override
  String get mfgOrdersTitle => 'Production orders';

  @override
  String get mfgOrdersSubtitle =>
      'Plan, release and complete production. Materials leave stock and output comes in at cost.';

  @override
  String get mfgOrdersNew => 'New production order';

  @override
  String get mfgOrdersItem => 'Item';

  @override
  String get mfgOrdersQty => 'Quantity';

  @override
  String get mfgOrdersDate => 'Date';

  @override
  String get mfgOrdersStatus => 'Status';

  @override
  String get mfgOrdersStatusesPlanned => 'Planned';

  @override
  String get mfgOrdersStatusesReleased => 'Released';

  @override
  String get mfgOrdersStatusesCompleted => 'Completed';

  @override
  String get mfgOrdersStatusesCancelled => 'Cancelled';

  @override
  String get mfgOrdersProduced => 'Produced';

  @override
  String get mfgOrdersRejected => 'Rejected';

  @override
  String get mfgOrdersRelease => 'Release';

  @override
  String get mfgOrdersIssue => 'Issue extra material';

  @override
  String get mfgOrdersComplete => 'Record output';

  @override
  String get mfgOrdersGoodQty => 'Good quantity';

  @override
  String get mfgOrdersRejectedQty => 'Rejected';

  @override
  String get mfgOrdersClose => 'Close the order after this';

  @override
  String get mfgOrdersRemaining => 'Still to make';

  @override
  String get mfgOrdersMaterials => 'Materials for what\'s left';

  @override
  String get mfgOrdersEntries => 'History';

  @override
  String get mfgOrdersUnitCost => 'Unit cost';

  @override
  String get mfgOrdersMaterialCost => 'Material cost';

  @override
  String get mfgOrdersOverheadCost => 'Overheads';

  @override
  String get mfgOrdersKindsIssue => 'Extra issue';

  @override
  String get mfgOrdersKindsComplete => 'Output';

  @override
  String get mfgOrdersReleaseNow => 'Release straight away';

  @override
  String get mfgOrdersNone => 'No production orders yet.';

  @override
  String get mfgOrdersSave => 'Create order';

  @override
  String get mfgOrdersCancel => 'Cancel order';

  @override
  String get mfgMrpTitle => 'Material planning (MRP)';

  @override
  String get mfgMrpSubtitle =>
      'What to make and buy to meet open sales orders and reorder levels, net of stock and what\'s already on order.';

  @override
  String get mfgMrpAsOf => 'Plan as of';

  @override
  String get mfgMrpAction => 'Action';

  @override
  String get mfgMrpActionsMake => 'Make';

  @override
  String get mfgMrpActionsBuy => 'Buy';

  @override
  String get mfgMrpQty => 'Quantity';

  @override
  String get mfgMrpNeedBy => 'Needed by';

  @override
  String get mfgMrpReleaseBy => 'Start / order by';

  @override
  String get mfgMrpOnHand => 'On hand';

  @override
  String get mfgMrpOnOrder => 'On order';

  @override
  String get mfgMrpSupplier => 'Supplier';

  @override
  String get mfgMrpConvert => 'Create orders for selected';

  @override
  String mfgMrpCreated(String orders) {
    return 'Created $orders.';
  }

  @override
  String get mfgMrpNone =>
      'Nothing to plan: stock and orders cover the demand.';

  @override
  String get mfgJobWorkTitle => 'Job work';

  @override
  String get mfgJobWorkSubtitle =>
      'Goods sent to job workers on a challan and received back processed. Inputs must return within a year (capital goods three).';

  @override
  String get mfgJobWorkSend => 'Send for job work';

  @override
  String get mfgJobWorkReceive => 'Receive back';

  @override
  String get mfgJobWorkJobWorker => 'Job worker';

  @override
  String get mfgJobWorkProcess => 'Process';

  @override
  String get mfgJobWorkSent => 'Sent';

  @override
  String get mfgJobWorkPending => 'Still with job worker';

  @override
  String get mfgJobWorkReturnBy => 'Return by';

  @override
  String get mfgJobWorkOverdue => 'overdue';

  @override
  String get mfgJobWorkReceived => 'Received item';

  @override
  String get mfgJobWorkConsumed => 'Inputs used';

  @override
  String get mfgJobWorkCharges => 'Job charges (₹)';

  @override
  String get mfgJobWorkFrom => 'From challan';

  @override
  String get mfgJobWorkItc04 => 'ITC-04 (half-yearly)';

  @override
  String get mfgJobWorkHalf => 'Half-year';

  @override
  String get mfgJobWorkHalvesH1 => 'April–September';

  @override
  String get mfgJobWorkHalvesH2 => 'October–March';

  @override
  String get mfgJobWorkSentTable => 'Goods sent';

  @override
  String get mfgJobWorkReceivedTable => 'Goods received back';

  @override
  String get mfgJobWorkPendingTable => 'Pending with job workers';

  @override
  String get mfgJobWorkNone => 'No job work yet.';

  @override
  String get mfgJobWorkCapitalGoods => 'Capital goods';

  @override
  String get mfgErrorsBomCycle =>
      'This makes a loop: an item would need itself.';

  @override
  String get mfgErrorsBomEmpty => 'Add at least one material.';

  @override
  String get mfgErrorsInvalidOutputQty => 'Enter how much a batch makes.';

  @override
  String get mfgErrorsDuplicateComponent => 'A material appears twice.';

  @override
  String get mfgErrorsUnknownWorkCentre => 'Choose a work centre.';

  @override
  String get mfgErrorsNoBom => 'This item has no active BOM.';

  @override
  String get mfgErrorsBomArchived => 'That BOM is archived.';

  @override
  String get mfgErrorsOrderNotPlanned =>
      'Only a planned order can be released.';

  @override
  String get mfgErrorsOrderNotReleased => 'Release the order first.';

  @override
  String get mfgErrorsSupplierRequired =>
      'Choose a supplier for the items to buy.';

  @override
  String get mfgErrorsUnknownJobWorker =>
      'Choose a supplier or customer as the job worker.';

  @override
  String get mfgErrorsUnknownChallan => 'Choose a sent challan.';

  @override
  String get mfgErrorsChallanCancelled => 'That challan is cancelled.';

  @override
  String get mfgErrorsItemNotSent => 'That item wasn\'t sent on this challan.';

  @override
  String get mfgErrorsMoreThanSent => 'More than is still with the job worker.';

  @override
  String get mfgErrorsChallanHasReceipts =>
      'Goods have come back on this challan; cancel those first.';

  @override
  String get posBillingTitle => 'Billing';

  @override
  String get posBillingTerminal => 'Counter';

  @override
  String get posBillingChooseTerminal => 'Choose a counter';

  @override
  String get posBillingOpenShift => 'Open shift';

  @override
  String get posBillingOpeningCash => 'Opening cash (₹)';

  @override
  String get posBillingCloseShift => 'Close shift';

  @override
  String get posBillingCountedCash => 'Cash counted (₹)';

  @override
  String get posBillingExpected => 'Expected';

  @override
  String get posBillingDifference => 'Difference';

  @override
  String get posBillingSearch => 'Scan barcode or search items';

  @override
  String get posBillingCart => 'Bill';

  @override
  String get posBillingEmpty => 'Add items to start a bill.';

  @override
  String get posBillingQty => 'Qty';

  @override
  String get posBillingPrice => 'Price';

  @override
  String get posBillingAmount => 'Amount';

  @override
  String get posBillingDiscount => 'Bill discount (₹)';

  @override
  String get posBillingCustomer => 'Customer mobile (for points)';

  @override
  String get posBillingCustomerName => 'Name';

  @override
  String posBillingPoints(String points) {
    return '$points points';
  }

  @override
  String get posBillingRedeem => 'Redeem points';

  @override
  String posBillingRedeemable(String points, String value) {
    return 'Up to $points points (₹$value)';
  }

  @override
  String get posBillingPayments => 'Payment';

  @override
  String get posBillingModesCash => 'Cash';

  @override
  String get posBillingModesUpi => 'UPI';

  @override
  String get posBillingModesCard => 'Card';

  @override
  String get posBillingModesCredit => 'On account';

  @override
  String get posBillingReference => 'Ref.';

  @override
  String get posBillingAddPayment => 'Split payment';

  @override
  String get posBillingPay => 'Complete bill';

  @override
  String get posBillingTotal => 'Total';

  @override
  String get posBillingChange => 'Change to return';

  @override
  String get posBillingDue => 'Still due';

  @override
  String get posBillingTaxable => 'Taxable';

  @override
  String get posBillingTax => 'GST';

  @override
  String get posBillingRoundOff => 'Round off';

  @override
  String posBillingDone(String number) {
    return 'Bill $number saved';
  }

  @override
  String get posBillingPrint => 'Print receipt';

  @override
  String get posBillingNewBill => 'New bill';

  @override
  String get posBillingShiftTotals => 'This shift';

  @override
  String get posBillingBills => 'Bills';

  @override
  String get posBillingDeviceTerminal =>
      'This counter bills from its device (offline app).';

  @override
  String posBillingApplyOffer(String name) {
    return 'Apply $name';
  }

  @override
  String get posBillsTitle => 'POS bills';

  @override
  String get posBillsSubtitle => 'Bills from all counters for a day.';

  @override
  String get posBillsDate => 'Date';

  @override
  String get posBillsNumber => 'Bill no.';

  @override
  String get posBillsTime => 'Time';

  @override
  String get posBillsMode => 'Paid by';

  @override
  String get posBillsVoid => 'Void';

  @override
  String get posBillsVoided => 'Void';

  @override
  String get posBillsReason => 'Reason';

  @override
  String get posBillsSummary => 'Day summary';

  @override
  String get posBillsTopItems => 'Best sellers';

  @override
  String get posBillsMismatch => 'Device total differed';

  @override
  String get posBillsNone => 'No bills on this day.';

  @override
  String get posSettingsTitle => 'Counter settings';

  @override
  String get posSettingsSubtitle =>
      'Pricing, loyalty points, discount limits and counters.';

  @override
  String get posSettingsPricesIncludeTax => 'Prices include GST';

  @override
  String get posSettingsLoyalty => 'Loyalty points';

  @override
  String get posSettingsLoyaltyEnabled => 'Give loyalty points';

  @override
  String get posSettingsPointsPer100 => 'Points per ₹100';

  @override
  String get posSettingsPointValue => 'Value of a point (₹)';

  @override
  String get posSettingsMaxRedeem => 'Most of a bill payable by points (%)';

  @override
  String get posSettingsFooter => 'Receipt footer';

  @override
  String get posSettingsTerminals => 'Counters';

  @override
  String get posSettingsTerminalName => 'Counter name';

  @override
  String get posSettingsWarehouse => 'Sells from';

  @override
  String get posSettingsDevice => 'Offline device';

  @override
  String get posSettingsNoDevice => 'None (web billing)';

  @override
  String get posSettingsAddTerminal => 'Add counter';

  @override
  String get posSettingsSave => 'Save';

  @override
  String get posSettingsMinRedeem => 'Fewest points to use';

  @override
  String get posSettingsMinRedeemHint =>
      'A member with fewer points than this cannot redeem on a bill. 0 for no minimum.';

  @override
  String get posSettingsSlabs => 'Richer bills earn more';

  @override
  String get posSettingsSlabsHint =>
      'Amount:points per 100, separated by commas, for example 5000:2, 20000:3. Leave empty for the one rate above.';

  @override
  String get posSettingsSlabsInvalid =>
      'Write the slabs as amount:points, such as 5000:2, 20000:3.';

  @override
  String get posSettingsValidityDays => 'Points valid for (days)';

  @override
  String get posSettingsValidityDaysHint =>
      'Points lapse this many days after they were earned. Leave empty for points that never lapse.';

  @override
  String get posSettingsExcludeDiscountedBills =>
      'No points on a bill that carried any discount';

  @override
  String get posSettingsExcludeDiscountedItems =>
      'No points on items sold under an offer or discount';

  @override
  String get posSettingsExcludeBrands => 'No points on these brands';

  @override
  String get posSettingsExcludeCategories => 'No points on these categories';

  @override
  String get posSettingsExcludeListHint => 'Separate with commas';

  @override
  String get posSettingsHelperShare => 'Helper\'s share of commission (%)';

  @override
  String get posSettingsHelperShareHint =>
      'When a bill names a helper, this share of the commission on it goes to the helper and the rest stays with the salesman.';

  @override
  String get posReceiptTaxInvoice => 'Tax invoice';

  @override
  String get posReceiptBillOfSupply => 'Cash memo';

  @override
  String get posReceiptThanks => 'Thank you! Visit again.';

  @override
  String posReceiptPointsEarned(String points, String balance) {
    return 'Points earned: $points · Balance $balance';
  }

  @override
  String get posErrorsSessionNotOpen => 'Open a shift on this counter first.';

  @override
  String get posErrorsSessionAlreadyOpen =>
      'A shift is already open on this counter.';

  @override
  String get posErrorsSessionClosed => 'That shift is closed.';

  @override
  String get posErrorsDeviceTerminal => 'This counter bills from its device.';

  @override
  String get posErrorsTerminalOnOtherDevice =>
      'This counter belongs to another device.';

  @override
  String get posErrorsTooManyPoints =>
      'More points than can be used on this bill.';

  @override
  String get posErrorsLoyaltyNotAvailable =>
      'Enter the customer\'s mobile number first.';

  @override
  String get posErrorsOverpaidNonCash =>
      'UPI and card can\'t be more than the amount due.';

  @override
  String get posErrorsUnderpaid => 'The bill isn\'t fully paid.';

  @override
  String get posErrorsInvalidPayment => 'Enter a payment amount.';

  @override
  String get posErrorsCustomerRequiredForCredit =>
      'Choose a customer for an on-account sale.';

  @override
  String get posErrorsDiscountExceedsAmount =>
      'The discount is more than the bill.';

  @override
  String get posErrorsVoidSameDayOnly => 'Only today\'s bills can be voided.';

  @override
  String get posErrorsOrderNotOpen => 'That order is closed.';

  @override
  String get posErrorsBillNumberTaken => 'That bill number is already used.';

  @override
  String get posErrorsInvalidPhone => 'Enter a 10-digit mobile number.';

  @override
  String get posErrorsNoLines => 'Add at least one item.';

  @override
  String get posErrorsHelperIsSalesman =>
      'The helper cannot be the salesman on the same bill.';

  @override
  String get posErrorsOfferNoReturn =>
      'Goods bought on an offer that does not allow returns cannot be returned.';

  @override
  String get posDeviceNoTerminal =>
      'This device has no billing counter. On the web, open POS settings and link a counter to this device, then sync.';

  @override
  String get posDeviceTodayBills => 'Today\'s bills on this device';

  @override
  String get posDeviceWaiting => 'Waiting to upload';

  @override
  String get posDeviceUploaded => 'Uploaded';

  @override
  String posDeviceFailed(String error) {
    return 'Not accepted: $error';
  }

  @override
  String posDeviceMismatch(String total) {
    return 'Server total $total';
  }

  @override
  String get posDeviceOfflineNote =>
      'Bills are numbered on this device and upload when online.';

  @override
  String get posDeviceNoFiscalYear =>
      'No financial year covers today. Sync with the cloud first.';

  @override
  String get posPromoReferredBy => 'Referred by (mobile)';

  @override
  String posPromoReferredHint(String points) {
    return 'They get $points points';
  }

  @override
  String get posPromoCoupon => 'Coupon code';

  @override
  String posPromoCouponOk(String off) {
    return '$off off';
  }

  @override
  String get posPromoCard => 'Discount card';

  @override
  String get posPromoCardOff => 'Discount card';

  @override
  String posPromoCouponOff(String code) {
    return 'Coupon $code';
  }

  @override
  String posPromoVoucher(String code) {
    return 'Gift voucher $code';
  }

  @override
  String get posPromoToPay => 'To pay';

  @override
  String get posPromoVoucherCode => 'Gift voucher code';

  @override
  String get posPromoUseVoucher => 'Use voucher';

  @override
  String get posPromoReferralPoints => 'Referral points';

  @override
  String get posPromoReferralPointsHint =>
      'For a member whose referral joins and buys (0 = off)';

  @override
  String get posPromoErrorsCouponNotFound =>
      'No such coupon, or it is switched off.';

  @override
  String get posPromoErrorsCouponNotValidToday =>
      'This coupon is not valid today.';

  @override
  String get posPromoErrorsCouponUsedUp => 'This coupon has been used up.';

  @override
  String get posPromoErrorsCouponMinBill =>
      'The bill is below this coupon\'s minimum.';

  @override
  String get posPromoErrorsCardNotFound =>
      'No such discount card, or it is switched off.';

  @override
  String get posPromoErrorsCardExpired => 'This discount card has expired.';

  @override
  String get posPromoErrorsVoucherNotFound => 'No gift voucher with that code.';

  @override
  String get posPromoErrorsVoucherNotUsable =>
      'This gift voucher is used up or expired.';

  @override
  String get posPromoErrorsVoucherBalanceLow =>
      'The voucher does not have that much left.';

  @override
  String get posPromoErrorsVoucherMoreThanBill =>
      'Vouchers come to more than the bill.';

  @override
  String get posPromoErrorsVoucherTwice => 'The same voucher is entered twice.';

  @override
  String get posPromoErrorsOnlineOnly =>
      'Coupons, cards and gift vouchers need the online counter.';

  @override
  String get posCounterControls => 'Counter controls';

  @override
  String get posCounterAllowRateChange => 'Cashiers may change a rate';

  @override
  String get posCounterRequireSalesman => 'Every line needs a salesman';

  @override
  String get posCounterMaxLineDiscount => 'Largest line discount, %';

  @override
  String get posCounterMaxBillDiscount => 'Largest bill discount, %';

  @override
  String get posCounterLimitHint =>
      'Blank: no limit. More needs an approver\'s reason.';

  @override
  String get posCounterSalesman => 'Salesman';

  @override
  String get posCounterNoSalesman => 'No salesman';

  @override
  String get posCounterBillSalesman => 'Salesman for the bill';

  @override
  String get posCounterRate => 'Rate';

  @override
  String get posCounterRateLocked => 'Rate locked';

  @override
  String get posCounterDisc => 'Disc ₹';

  @override
  String get posCounterLineDiscount => 'Line discount in rupees';

  @override
  String posCounterVisits(String n) {
    return 'Visits: $n';
  }

  @override
  String posCounterSpent(String v) {
    return 'Spent $v';
  }

  @override
  String posCounterReturned(String v) {
    return 'returned $v';
  }

  @override
  String posCounterLastVisit(String date) {
    return 'last on $date';
  }

  @override
  String get posCounterBuys => 'Usually buys';

  @override
  String get posCounterNewCustomer => 'New customer: they join on this bill.';

  @override
  String get posCounterApprovalReason => 'Reason for approving';

  @override
  String get posCounterBrokenRate => 'rate changed';

  @override
  String get posCounterBrokenLineDiscount => 'line discount over the limit';

  @override
  String get posCounterBrokenBillDiscount => 'bill discount over the limit';

  @override
  String get posCounterNeedsApprover => 'Needs a manager to approve';

  @override
  String get posCounterHold => 'Hold bill';

  @override
  String posCounterHeldBills(String n) {
    return 'Held bills ($n)';
  }

  @override
  String get posCounterHoldLabel => 'Who is it for? (optional)';

  @override
  String get posCounterHoldNow => 'Hold';

  @override
  String get posCounterUnnamed => 'Customer';

  @override
  String posCounterPieces(String n) {
    return 'pieces: $n';
  }

  @override
  String get posCounterResume => 'Bill this';

  @override
  String get posCounterNoneHeld => 'No held bills.';

  @override
  String get posCounterHoldFirst =>
      'Hold or finish the current bill before picking another.';

  @override
  String get posCounterSizeStock => 'stock by size here';

  @override
  String get posCounterAddSize => 'Add this colour and size';

  @override
  String get posCounterKeysSearch => 'scan or search';

  @override
  String get posCounterKeysHold => 'hold bill';

  @override
  String get posCounterKeysHeld => 'held bills';

  @override
  String get posCounterKeysCustomer => 'customer';

  @override
  String get posCounterKeysDiscount => 'discount';

  @override
  String get posCounterKeysCash => 'all cash';

  @override
  String get posCounterKeysUpi => 'all UPI';

  @override
  String get posCounterKeysCard => 'all card';

  @override
  String get posCounterKeysPay => 'finish bill';

  @override
  String get posCounterKeysExchange => 'return or exchange';

  @override
  String get posCounterErrorsRateLocked =>
      'The rate is locked. A manager can allow it with a reason.';

  @override
  String get posCounterErrorsDiscountOverLimit =>
      'A line discount is over the counter limit. A manager can allow it with a reason.';

  @override
  String get posCounterErrorsBillDiscountOverLimit =>
      'The bill discount is over the counter limit. A manager can allow it with a reason.';

  @override
  String get posCounterErrorsSalesmanRequired =>
      'Choose the salesman for every line.';

  @override
  String get posCounterErrorsUnknownSalesman =>
      'That salesman is not on the staff list.';

  @override
  String get posCounterErrorsHeldBillGone =>
      'That held bill was already picked up.';

  @override
  String get posCounterAutoSendBill =>
      'Send the bill on WhatsApp by itself when the customer gives a mobile';

  @override
  String get posCounterBrowse => 'Browse items';

  @override
  String get posCounterItem => 'Item';

  @override
  String posCounterPiecesInBill(String n) {
    return '$n pieces on the bill';
  }

  @override
  String posCounterGrossAtRate(String v) {
    return 'Gross at rate $v';
  }

  @override
  String get posCounterOffers => 'Discount and offers';

  @override
  String get posCounterBreakdown => 'Bill breakdown';

  @override
  String get posCounterInclGst => 'including GST';

  @override
  String get posCounterBillItems => 'Bill items';

  @override
  String get posCounterScanToStart =>
      'Scan a barcode or search to start a bill. Press F4 to pick up a held bill.';

  @override
  String get posCounterBillHelper => 'Helper';

  @override
  String get posCounterSerials => 'Serial numbers, one for each piece';

  @override
  String get bankingAccountsTitle => 'Banks';

  @override
  String get bankingAccountsSubtitle =>
      'Match your bank statements with the books.';

  @override
  String get bankingAccountsBookBalance => 'As per books';

  @override
  String get bankingAccountsStatementBalance => 'As per bank';

  @override
  String bankingAccountsAsOf(String date) {
    return 'on $date';
  }

  @override
  String bankingAccountsUnmatched(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count lines to match',
      one: '$count line to match',
    );
    return '$_temp0';
  }

  @override
  String get bankingAccountsAllMatched => 'All matched';

  @override
  String get bankingAccountsNone =>
      'No bank accounts yet. Add a ledger under Bank Accounts in the chart of accounts.';

  @override
  String get bankingAccountsReconcile => 'Reconcile';

  @override
  String get bankingAccountsNoStatement => 'No statement yet';

  @override
  String get bankingProfileTitle => 'Bank details';

  @override
  String get bankingProfileBankName => 'Bank';

  @override
  String get bankingProfileLast4 => 'Account (last 4 digits)';

  @override
  String get bankingProfileIfsc => 'IFSC';

  @override
  String get bankingProfileSave => 'Save';

  @override
  String get bankingImportTitle => 'Import statement';

  @override
  String get bankingImportHint =>
      'Download the statement from net banking as CSV (from Excel: Save As → CSV). Columns are found by their headings, so most Indian banks work.';

  @override
  String get bankingImportFile => 'Statement file (CSV)';

  @override
  String get bankingImportButton => 'Import';

  @override
  String bankingImportDone(String added, String duplicates, String matched) {
    return '$added lines added, $duplicates already there, $matched matched automatically.';
  }

  @override
  String get bankingFeedTitle => 'Bank feed';

  @override
  String get bankingFeedHint =>
      'Transactions come through the RBI Account Aggregator framework once you approve a consent. Until a provider is signed up, a simulator stands in.';

  @override
  String get bankingFeedConnect => 'Connect';

  @override
  String get bankingFeedFetch => 'Fetch now';

  @override
  String get bankingFeedDisconnect => 'Disconnect';

  @override
  String get bankingFeedStatusesActive => 'Connected';

  @override
  String get bankingFeedStatusesPending => 'Waiting for consent';

  @override
  String get bankingFeedStatusesRevoked => 'Disconnected';

  @override
  String bankingFeedFetched(String date) {
    return 'Fetched up to $date';
  }

  @override
  String bankingFeedDone(String added, String matched) {
    return '$added new transactions, $matched matched.';
  }

  @override
  String get bankingTabsOpen => 'To match';

  @override
  String get bankingTabsMatched => 'Matched';

  @override
  String get bankingTabsIgnored => 'Ignored';

  @override
  String get bankingTabsBrs => 'Reconciliation statement';

  @override
  String get bankingLinesDate => 'Date';

  @override
  String get bankingLinesDescription => 'Narration';

  @override
  String get bankingLinesWithdrawal => 'Withdrawal';

  @override
  String get bankingLinesDeposit => 'Deposit';

  @override
  String get bankingLinesBalance => 'Balance';

  @override
  String get bankingLinesSuggestion => 'Looks like';

  @override
  String get bankingLinesAccept => 'Match';

  @override
  String get bankingLinesCreate => 'Post entry';

  @override
  String get bankingLinesIgnore => 'Ignore';

  @override
  String get bankingLinesByHand => 'Find entry';

  @override
  String get bankingLinesUnmatch => 'Unmatch';

  @override
  String get bankingLinesRestore => 'Restore';

  @override
  String get bankingLinesAccount => 'Post to ledger';

  @override
  String get bankingLinesNarration => 'Narration';

  @override
  String bankingLinesRule(String account) {
    return 'Rule: $account';
  }

  @override
  String get bankingLinesApplyRules => 'Post all rule matches';

  @override
  String bankingLinesRulesDone(String count) {
    return '$count entries posted.';
  }

  @override
  String get bankingLinesNone => 'Nothing here.';

  @override
  String bankingLinesEntries(String from, String to) {
    return 'Unmatched entries from $from to $to';
  }

  @override
  String get bankingLinesMatchSelected => 'Match selected';

  @override
  String bankingLinesSelectedTotal(String total, String amount) {
    return 'Selected $total of $amount';
  }

  @override
  String get bankingLinesReasonsAmount => 'same amount';

  @override
  String get bankingLinesReasonsSameDay => 'same day';

  @override
  String get bankingLinesReasonsReference => 'same reference';

  @override
  String get bankingLinesReasonsParty => 'party named';

  @override
  String get bankingLinesIgnoreReason => 'Why is this line being set aside?';

  @override
  String get bankingLinesIgnoreHint =>
      'The reason and your name are kept. The line stays a difference in the reconciliation until an entry is made for it.';

  @override
  String get bankingLinesIgnoreSubmit => 'Set aside';

  @override
  String get bankingBrsAsOf => 'As on';

  @override
  String get bankingBrsPerBooks => 'Balance as per books';

  @override
  String get bankingBrsNotPresented =>
      'Add: cheques issued but not yet presented';

  @override
  String get bankingBrsNotCredited =>
      'Less: deposits not yet credited by the bank';

  @override
  String get bankingBrsBankDebits => 'Less: bank debits not in the books';

  @override
  String get bankingBrsBankCredits => 'Add: bank credits not in the books';

  @override
  String get bankingBrsPerBank => 'Balance as per bank';

  @override
  String bankingBrsStatement(String date) {
    return 'Statement balance on $date';
  }

  @override
  String get bankingBrsDifference => 'Difference';

  @override
  String get bankingBrsBalanced => 'Reconciled';

  @override
  String get bankingRulesTitle => 'Bank rules';

  @override
  String get bankingRulesSubtitle =>
      'Statement lines with these words are posted to a ledger in one click (bank charges, interest, standing orders).';

  @override
  String get bankingRulesContains => 'Narration contains';

  @override
  String get bankingRulesDirection => 'Money';

  @override
  String get bankingRulesDirectionsIn => 'In';

  @override
  String get bankingRulesDirectionsOut => 'Out';

  @override
  String get bankingRulesDirectionsAny => 'In or out';

  @override
  String get bankingRulesAccount => 'Post to';

  @override
  String get bankingRulesNarration => 'Narration';

  @override
  String get bankingRulesPriority => 'Priority';

  @override
  String get bankingRulesAdd => 'Add rule';

  @override
  String get bankingRulesSave => 'Save';

  @override
  String get bankingSettlementsTitle => 'Gateway settlements';

  @override
  String get bankingSettlementsSubtitle =>
      'Payouts from Razorpay, PhonePe, Paytm and others: collections less refunds, fees and GST on fees, landing in the bank as one credit.';

  @override
  String get bankingSettlementsProvider => 'Gateway';

  @override
  String get bankingSettlementsBank => 'Paid into';

  @override
  String get bankingSettlementsClearing => 'Collections were booked to';

  @override
  String get bankingSettlementsFile => 'Settlement report (CSV)';

  @override
  String get bankingSettlementsImport => 'Import';

  @override
  String bankingSettlementsDone(String posted, String skipped, String matched) {
    return '$posted payouts posted, $skipped already done, $matched matched with the bank.';
  }

  @override
  String get bankingSettlementsSettlementId => 'Settlement';

  @override
  String get bankingSettlementsSettledOn => 'Settled';

  @override
  String get bankingSettlementsPayments => 'Payments';

  @override
  String get bankingSettlementsGross => 'Collected';

  @override
  String get bankingSettlementsRefunds => 'Refunds';

  @override
  String get bankingSettlementsFees => 'Fees';

  @override
  String get bankingSettlementsTax => 'GST on fees';

  @override
  String get bankingSettlementsNet => 'Paid out';

  @override
  String get bankingSettlementsMatched => 'In bank';

  @override
  String get bankingSettlementsNone => 'No settlements yet.';

  @override
  String get bankingErrorsNoHeader =>
      'Couldn\'t find the heading row. Save the statement as CSV with its column headings.';

  @override
  String get bankingErrorsNoRows => 'No transactions found in the file.';

  @override
  String get bankingErrorsBadAmount =>
      'An amount in the file couldn\'t be read.';

  @override
  String get bankingErrorsUnknownFormat =>
      'This doesn\'t look like a settlement report (it needs settlement id, amount and fee columns).';

  @override
  String get bankingErrorsInvalidFile => 'The file couldn\'t be read.';

  @override
  String get bankingErrorsNotABankAccount =>
      'Choose a ledger under Bank Accounts.';

  @override
  String get bankingErrorsFeedNotConnected => 'Connect the bank feed first.';

  @override
  String get bankingErrorsLineAlreadyMatched => 'That line is already matched.';

  @override
  String get bankingErrorsVoucherNotOpen =>
      'That entry is already matched or cancelled.';

  @override
  String get bankingErrorsWrongDirection =>
      'Money in can only match receipts, money out only payments.';

  @override
  String get bankingErrorsAmountsDiffer =>
      'The entries don\'t add up to the line\'s amount.';

  @override
  String get bankingErrorsSameAccount => 'Choose a different ledger.';

  @override
  String get bankingErrorsInvalidIfsc => 'Enter a valid IFSC.';

  @override
  String get bankingErrorsDirectPostNotAllowed =>
      'Posting straight from a bank line needs a special right. Suggest the entry instead, and someone with the approve right will post it.';

  @override
  String get bankingErrorsReasonRequired =>
      'Give a reason of at least three characters.';

  @override
  String get bankingErrorsBankRuleReviewRequired =>
      'Review and save this bank rule before generating proposed entries.';

  @override
  String get bankingErrorsOwnProposal =>
      'A second person must approve this entry.';

  @override
  String get bankingCheckNone =>
      'This statement has no balance column, so it could not be checked line by line.';

  @override
  String bankingCheckAdds(String opening, String closing) {
    return 'Every balance follows from the line before it. The statement opens at $opening and closes at $closing.';
  }

  @override
  String bankingCheckBreak(
    String date,
    String description,
    String expected,
    String found,
  ) {
    return 'On $date ($description) the balance should be $expected but the statement says $found. A line may be missing, repeated or misread.';
  }

  @override
  String bankingCheckContinues(String date) {
    return 'It opens where the statement ending $date closed.';
  }

  @override
  String bankingCheckGap(String previous, String date, String opening) {
    return 'The last balance loaded was $previous on $date, but this statement opens at $opening. A statement between them may be missing.';
  }

  @override
  String get assetsRegisterTitle => 'Fixed assets';

  @override
  String get assetsRegisterSubtitle =>
      'Register, depreciation as per the Companies Act, and the income-tax block schedule.';

  @override
  String get assetsRegisterNew => 'Add asset';

  @override
  String get assetsRegisterCode => 'Code';

  @override
  String get assetsRegisterName => 'Asset';

  @override
  String get assetsRegisterClass => 'Class';

  @override
  String get assetsRegisterPurchased => 'Bought';

  @override
  String get assetsRegisterPutToUse => 'In use from';

  @override
  String get assetsRegisterCost => 'Cost';

  @override
  String get assetsRegisterAccumulated => 'Depreciation to date';

  @override
  String get assetsRegisterBookValue => 'Book value';

  @override
  String get assetsRegisterStatus => 'Status';

  @override
  String get assetsRegisterStatusesActive => 'In use';

  @override
  String get assetsRegisterStatusesDisposed => 'Sold / scrapped';

  @override
  String get assetsRegisterLocation => 'Location';

  @override
  String get assetsRegisterSerialNo => 'Serial no.';

  @override
  String get assetsRegisterCustodian => 'With';

  @override
  String get assetsRegisterNone => 'No assets yet.';

  @override
  String get assetsClassesTitle => 'Asset classes';

  @override
  String get assetsClassesPresets => 'Add a standard class';

  @override
  String get assetsClassesPreset => 'Class';

  @override
  String get assetsClassesAdd => 'Add';

  @override
  String get assetsClassesCustom => 'Or define your own';

  @override
  String get assetsClassesName => 'Name';

  @override
  String get assetsClassesMethod => 'Method';

  @override
  String get assetsClassesMethodsSlm => 'Straight line';

  @override
  String get assetsClassesMethodsWdv => 'Written down value';

  @override
  String get assetsClassesLife => 'Useful life (years)';

  @override
  String get assetsClassesResidual => 'Residual value %';

  @override
  String get assetsClassesItBlock => 'Income-tax block';

  @override
  String get assetsClassesItRate => 'Tax rate %';

  @override
  String get assetsClassesBlocksBuilding => 'Buildings';

  @override
  String get assetsClassesBlocksPlantMachinery => 'Plant & machinery';

  @override
  String get assetsClassesBlocksFurniture => 'Furniture & fittings';

  @override
  String get assetsClassesBlocksComputers => 'Computers & software';

  @override
  String get assetsClassesBlocksIntangibles => 'Intangible assets';

  @override
  String get assetsFormAcquisition => 'How it came in';

  @override
  String get assetsFormAcquisitionsSupplier => 'Bought on credit';

  @override
  String get assetsFormAcquisitionsPaid => 'Paid from cash or bank';

  @override
  String get assetsFormAcquisitionsOpening =>
      'Already in the books (brought forward)';

  @override
  String get assetsFormSupplier => 'Supplier';

  @override
  String get assetsFormPaidFrom => 'Paid from';

  @override
  String get assetsFormGstRate => 'GST rate % (input credit taken)';

  @override
  String get assetsFormSupplierGstin => 'Supplier GSTIN';

  @override
  String get assetsFormInvoiceRef => 'Bill no.';

  @override
  String get assetsFormOpeningAccumulated => 'Depreciation charged before';

  @override
  String get assetsFormNotes => 'Notes';

  @override
  String get assetsFormSave => 'Add asset';

  @override
  String get assetsDetailHistory => 'Depreciation charged';

  @override
  String get assetsDetailPeriod => 'Period';

  @override
  String get assetsDetailDays => 'Days';

  @override
  String get assetsDetailVoucher => 'Entry';

  @override
  String get assetsDetailDispose => 'Sell or scrap';

  @override
  String get assetsDetailDisposeDate => 'Date';

  @override
  String get assetsDetailSaleValue => 'Sale value (₹, 0 if scrapped)';

  @override
  String get assetsDetailReceivedIn => 'Received in';

  @override
  String get assetsDetailSaleGst => 'GST on sale %';

  @override
  String get assetsDetailBuyerState => 'Buyer\'s state (if outside yours)';

  @override
  String get assetsDetailDisposeButton => 'Record sale';

  @override
  String assetsDetailDisposed(String date, String value) {
    return 'Sold on $date for $value';
  }

  @override
  String get assetsDetailProfit => 'Profit on sale';

  @override
  String get assetsDetailLoss => 'Loss on sale';

  @override
  String get assetsDetailPurchase => 'Purchase entry';

  @override
  String get assetsDepreciationTitle => 'Depreciation';

  @override
  String get assetsDepreciationSubtitle =>
      'Charge depreciation for a month, quarter or year. Each asset continues from where it was last charged.';

  @override
  String get assetsDepreciationFrom => 'From';

  @override
  String get assetsDepreciationTo => 'To';

  @override
  String get assetsDepreciationPreview => 'Work it out';

  @override
  String get assetsDepreciationPost => 'Post depreciation';

  @override
  String get assetsDepreciationTotal => 'Total';

  @override
  String get assetsDepreciationRuns => 'Runs';

  @override
  String get assetsDepreciationNone => 'Nothing to charge for this period.';

  @override
  String get assetsDepreciationCancel => 'Cancel run';

  @override
  String assetsDepreciationAssets(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count assets',
      one: '$count asset',
    );
    return '$_temp0';
  }

  @override
  String get assetsItTitle => 'Income-tax depreciation';

  @override
  String get assetsItSubtitle =>
      'Block-wise, as for the tax audit report (Form 3CD, clause 18). Additions used for under 180 days get half the rate.';

  @override
  String get assetsItFy => 'Year';

  @override
  String get assetsItBlock => 'Block';

  @override
  String get assetsItRate => 'Rate';

  @override
  String get assetsItOpening => 'Opening WDV';

  @override
  String get assetsItAddFull => 'Additions (180 days or more)';

  @override
  String get assetsItAddHalf => 'Additions (under 180 days)';

  @override
  String get assetsItSales => 'Sales';

  @override
  String get assetsItDepreciation => 'Depreciation';

  @override
  String get assetsItClosing => 'Closing WDV';

  @override
  String get assetsItGain => 'Short-term gain';

  @override
  String get assetsItLoss => 'Short-term loss';

  @override
  String get assetsItOpeningTitle => 'Opening written down value';

  @override
  String get assetsItOpeningHint =>
      'Enter each block\'s WDV at the start of the first year from your last tax return; later years carry forward.';

  @override
  String get assetsItSave => 'Save';

  @override
  String get assetsItTotal => 'Total';

  @override
  String get assetsItNone => 'No assets in this year.';

  @override
  String get assetsErrorsClassExists => 'That class already exists.';

  @override
  String get assetsErrorsClassIncomplete =>
      'Fill in the name, life and tax block.';

  @override
  String get assetsErrorsUnknownPreset => 'Choose a class.';

  @override
  String get assetsErrorsInvalidLife => 'Enter the useful life in years.';

  @override
  String get assetsErrorsInvalidResidual =>
      'Written down value needs a residual value above 0%.';

  @override
  String get assetsErrorsUnknownClass => 'Choose a class.';

  @override
  String get assetsErrorsClassArchived => 'That class is archived.';

  @override
  String get assetsErrorsInvalidCost => 'Enter the cost.';

  @override
  String get assetsErrorsUsedBeforeBought =>
      'It can\'t be in use before it was bought.';

  @override
  String get assetsErrorsAccountRequired => 'Choose the ledger.';

  @override
  String get assetsErrorsNotASupplier => 'Choose a supplier.';

  @override
  String get assetsErrorsNotCashOrBank => 'Choose a cash or bank ledger.';

  @override
  String get assetsErrorsSupplierGstinRequired =>
      'Enter the supplier\'s GSTIN to take input credit.';

  @override
  String get assetsErrorsPeriodCrossesYear =>
      'The period must be within one financial year.';

  @override
  String get assetsErrorsNothingToDepreciate =>
      'Nothing to charge for this period.';

  @override
  String get assetsErrorsLaterRunExists =>
      'A later run charges these assets; cancel that first.';

  @override
  String get assetsErrorsAssetDisposed => 'An asset in this run has been sold.';

  @override
  String get assetsErrorsAlreadyDisposed => 'This asset is already sold.';

  @override
  String get assetsErrorsSoldBeforeUse =>
      'The sale date is before it was put to use.';

  @override
  String get assetsErrorsDepreciatedPastSale =>
      'Depreciation has been charged beyond the sale date; cancel that run first.';

  @override
  String get assetsErrorsInvalidDepreciation =>
      'Depreciation couldn\'t be worked out.';

  @override
  String get assetsErrorsInvalidFy => 'Choose a year.';

  @override
  String get assetsErrorsInvalidBuyerGstin => 'Enter a valid buyer GSTIN.';

  @override
  String get assetsErrorsBuyerStateMismatch =>
      'The buyer state does not match the GSTIN.';

  @override
  String get assetsErrorsBuyerStateRequired =>
      'Choose the buyer place of supply.';

  @override
  String get assetsErrorsAssetItcReviewRequired =>
      'Choose whether GST is eligible for input credit or must be capitalised, and record the review reason and evidence.';

  @override
  String get assetsErrorsAssetItcEligibilityEvidenceRequired =>
      'Eligible input credit requires GST registration and the supplier invoice reference. It remains pending reconciliation.';

  @override
  String get expensesClaimsTitle => 'Expense claims';

  @override
  String get expensesClaimsSubtitle =>
      'Staff claim what they spent; approving books it (with GST credit where allowed) and paying settles it.';

  @override
  String get expensesClaimsNew => 'New claim';

  @override
  String get expensesClaimsNumber => 'Claim';

  @override
  String get expensesClaimsEmployee => 'Employee';

  @override
  String get expensesClaimsDate => 'Date';

  @override
  String get expensesClaimsClaimTitle => 'Purpose';

  @override
  String get expensesClaimsTotal => 'Amount';

  @override
  String get expensesClaimsItc => 'GST credit';

  @override
  String get expensesClaimsStatus => 'Status';

  @override
  String get expensesClaimsStatusesDraft => 'Draft';

  @override
  String get expensesClaimsStatusesSubmitted => 'Waiting for approval';

  @override
  String get expensesClaimsStatusesApproved => 'Approved';

  @override
  String get expensesClaimsStatusesRejected => 'Rejected';

  @override
  String get expensesClaimsStatusesPaid => 'Paid';

  @override
  String get expensesClaimsStatusesCancelled => 'Cancelled';

  @override
  String get expensesClaimsWaiting => 'Waiting for approval';

  @override
  String get expensesClaimsToPay => 'Approved, to pay';

  @override
  String get expensesClaimsNone => 'No claims yet.';

  @override
  String get expensesClaimsAll => 'All';

  @override
  String get expensesFormTitle => 'Expense claim';

  @override
  String get expensesFormProject => 'Project';

  @override
  String get expensesFormLines => 'Expenses';

  @override
  String get expensesFormCategory => 'Category';

  @override
  String get expensesFormDescription => 'Details';

  @override
  String get expensesFormAmount => 'Amount (₹)';

  @override
  String get expensesFormGstRate => 'GST %';

  @override
  String get expensesFormVendor => 'Vendor';

  @override
  String get expensesFormVendorGstin => 'Vendor GSTIN';

  @override
  String get expensesFormInvoiceNo => 'Bill no.';

  @override
  String get expensesFormReceipt => 'Receipt';

  @override
  String get expensesFormUpload => 'Attach';

  @override
  String get expensesFormRead => 'Read receipt';

  @override
  String get expensesFormReading => 'Reading…';

  @override
  String get expensesFormReadDone =>
      'Filled in from the receipt. Please check it.';

  @override
  String get expensesFormReadNone =>
      'Couldn\'t read this receipt; please type the details.';

  @override
  String get expensesFormReadDemo =>
      'Automatic reading isn\'t set up; please type the details.';

  @override
  String get expensesFormAddLine => 'Add expense';

  @override
  String get expensesFormSaveDraft => 'Save draft';

  @override
  String get expensesFormSubmit => 'Submit for approval';

  @override
  String get expensesFormItcHint =>
      'GST credit is taken when the bill is a tax invoice with the vendor\'s GSTIN in the company\'s name, and the category allows it.';

  @override
  String get expensesFormTripFrom => 'From';

  @override
  String get expensesFormTripTo => 'To';

  @override
  String get expensesFormKm => 'Kilometres';

  @override
  String get expensesFormDays => 'Days away';

  @override
  String expensesFormPolicyPay(String km, String allowance, String amount) {
    return 'Paid by policy: Rs $km a km and Rs $allowance a day away, Rs $amount for this trip.';
  }

  @override
  String get expensesDetailApprove => 'Approve';

  @override
  String get expensesDetailReject => 'Reject';

  @override
  String get expensesDetailReason => 'Reason';

  @override
  String get expensesDetailPay => 'Pay';

  @override
  String get expensesDetailPayFrom => 'Pay from';

  @override
  String get expensesDetailPaidOn => 'Payment date';

  @override
  String get expensesDetailEdit => 'Edit';

  @override
  String get expensesDetailSubmit => 'Submit';

  @override
  String get expensesDetailCancel => 'Cancel claim';

  @override
  String get expensesDetailVoucher => 'Expense entry';

  @override
  String get expensesDetailPaymentVoucher => 'Payment';

  @override
  String expensesDetailRejected(String reason) {
    return 'Rejected: $reason';
  }

  @override
  String get expensesDetailReceipt => 'View receipt';

  @override
  String get expensesCategoriesTitle => 'Expense categories';

  @override
  String get expensesCategoriesSubtitle =>
      'Which ledger each kind of expense goes to, limits, and whether GST credit is blocked (section 17(5)).';

  @override
  String get expensesCategoriesName => 'Category';

  @override
  String get expensesCategoriesAccount => 'Ledger';

  @override
  String get expensesCategoriesBlocked => 'No GST credit';

  @override
  String get expensesCategoriesLimit => 'Limit per claim (₹)';

  @override
  String get expensesCategoriesReceiptAbove => 'Receipt needed above (₹)';

  @override
  String get expensesCategoriesAdd => 'Add category';

  @override
  String get expensesCategoriesSave => 'Save';

  @override
  String get expensesCategoriesPerKm => 'Rs per km';

  @override
  String get expensesCategoriesPerDay => 'Rs per day away';

  @override
  String get expensesErrorsNoLines => 'Add at least one expense.';

  @override
  String get expensesErrorsUnknownCategory => 'Choose a category.';

  @override
  String get expensesErrorsCategoryArchived => 'That category is archived.';

  @override
  String get expensesErrorsInvalidAmount => 'Enter an amount.';

  @override
  String get expensesErrorsReceiptRequired =>
      'Attach the receipt for this expense.';

  @override
  String get expensesErrorsOverLimit =>
      'This is more than the category\'s limit per claim.';

  @override
  String get expensesErrorsInvalidGstin => 'The vendor GSTIN isn\'t valid.';

  @override
  String get expensesErrorsUnknownEmployee => 'Choose an employee.';

  @override
  String get expensesErrorsUnknownProject => 'Choose a project.';

  @override
  String get expensesErrorsClaimLocked =>
      'Only a draft or rejected claim can be changed.';

  @override
  String get expensesErrorsClaimNotSubmitted =>
      'The claim isn\'t waiting for approval.';

  @override
  String get expensesErrorsClaimNotApproved => 'Approve the claim first.';

  @override
  String get expensesErrorsClaimPaid =>
      'A paid claim can\'t be cancelled; cancel the payment first.';

  @override
  String get expensesErrorsPaidBeforeClaim =>
      'The payment date is before the claim.';

  @override
  String get expensesErrorsCategoryExists => 'That category already exists.';

  @override
  String get expensesErrorsNotAnExpenseAccount => 'Choose an expense ledger.';

  @override
  String get expensesErrorsFileType =>
      'Attach a photo (JPG, PNG, WebP) or a PDF.';

  @override
  String get expensesErrorsFileTooLarge => 'The file is over 5 MB.';

  @override
  String get expensesErrorsFileEmpty => 'The file is empty.';

  @override
  String get expensesErrorsTravelAmountMismatch =>
      'A trip is paid by the travel policy, so the amount cannot be typed over it.';

  @override
  String get expensesErrorsKmRequired => 'Enter the kilometres travelled.';

  @override
  String get expensesErrorsTripNeedsPlaces => 'Say where the trip started.';

  @override
  String get projectsListTitle => 'Projects';

  @override
  String get projectsListSubtitle =>
      'Tasks, time, costs and billing for each job.';

  @override
  String get projectsListNew => 'New project';

  @override
  String get projectsListCode => 'Code';

  @override
  String get projectsListName => 'Project';

  @override
  String get projectsListCustomer => 'Customer';

  @override
  String get projectsListBilling => 'Billing';

  @override
  String get projectsListBillingsFixed => 'Fixed price';

  @override
  String get projectsListBillingsTimeMaterial => 'Time & material';

  @override
  String get projectsListBillingsNonBillable => 'Internal';

  @override
  String get projectsListStatus => 'Status';

  @override
  String get projectsListStatusesActive => 'Active';

  @override
  String get projectsListStatusesOnHold => 'On hold';

  @override
  String get projectsListStatusesCompleted => 'Completed';

  @override
  String get projectsListStatusesCancelled => 'Cancelled';

  @override
  String get projectsListRevenue => 'Billed';

  @override
  String get projectsListCost => 'Cost';

  @override
  String get projectsListMargin => 'Margin';

  @override
  String get projectsListHours => 'Hours';

  @override
  String get projectsListNone => 'No projects yet.';

  @override
  String get projectsFormContractValue => 'Contract value (₹)';

  @override
  String get projectsFormBudgetCost => 'Budget cost (₹)';

  @override
  String get projectsFormBudgetHours => 'Budget hours';

  @override
  String get projectsFormBillRate => 'Bill rate per hour (₹)';

  @override
  String get projectsFormBillingItem => 'Invoice as (service item)';

  @override
  String get projectsFormStartOn => 'Start';

  @override
  String get projectsFormEndOn => 'End';

  @override
  String get projectsFormNotes => 'Notes';

  @override
  String get projectsFormSave => 'Save project';

  @override
  String get projectsDetailLabour => 'Labour';

  @override
  String get projectsDetailExpenses => 'Expenses';

  @override
  String get projectsDetailPurchases => 'Purchases';

  @override
  String get projectsDetailUnbilled => 'Unbilled time';

  @override
  String projectsDetailBudgetUsed(String pct) {
    return '$pct% of budget';
  }

  @override
  String projectsDetailHoursUsed(String pct) {
    return '$pct% of hours';
  }

  @override
  String projectsDetailMarginPct(String pct) {
    return '$pct% margin';
  }

  @override
  String get projectsDetailTasks => 'Tasks';

  @override
  String get projectsDetailTask => 'Task';

  @override
  String get projectsDetailAssignee => 'Assigned to';

  @override
  String get projectsDetailEstimate => 'Estimate (h)';

  @override
  String get projectsDetailLogged => 'Logged (h)';

  @override
  String get projectsDetailDue => 'Due';

  @override
  String get projectsDetailTaskStatusesTodo => 'To do';

  @override
  String get projectsDetailTaskStatusesDoing => 'In progress';

  @override
  String get projectsDetailTaskStatusesDone => 'Done';

  @override
  String get projectsDetailAddTask => 'Add task';

  @override
  String get projectsDetailMembers => 'Team and rates';

  @override
  String get projectsDetailMember => 'Person';

  @override
  String get projectsDetailMemberRate => 'Bill rate (₹/h)';

  @override
  String get projectsDetailAddMember => 'Add';

  @override
  String get projectsDetailMilestones => 'Milestones';

  @override
  String get projectsDetailMilestone => 'Milestone';

  @override
  String get projectsDetailAmount => 'Amount (₹)';

  @override
  String get projectsDetailAddMilestone => 'Add milestone';

  @override
  String get projectsDetailBill => 'Invoice';

  @override
  String projectsDetailBilled(String number) {
    return 'Invoiced $number';
  }

  @override
  String get projectsDetailTime => 'Time';

  @override
  String get projectsDetailBillTime => 'Invoice approved hours';

  @override
  String get projectsDetailBillUpTo => 'Up to';

  @override
  String get projectsDetailInvoices => 'Invoices';

  @override
  String get projectsDetailEdit => 'Edit project';

  @override
  String get projectsDetailRemove => 'Remove';

  @override
  String projectsDetailInvoiced(String number) {
    return 'Invoice $number raised.';
  }

  @override
  String get projectsTimeTitle => 'Timesheets';

  @override
  String get projectsTimeSubtitle =>
      'Log hours against projects; approved billable hours can be invoiced.';

  @override
  String get projectsTimeLog => 'Log time';

  @override
  String get projectsTimeEmployee => 'Employee';

  @override
  String get projectsTimeProject => 'Project';

  @override
  String get projectsTimeTask => 'Task';

  @override
  String get projectsTimeDate => 'Date';

  @override
  String get projectsTimeHours => 'Hours';

  @override
  String get projectsTimeBillable => 'Billable';

  @override
  String get projectsTimeNote => 'Note';

  @override
  String get projectsTimeSave => 'Log';

  @override
  String get projectsTimeApprove => 'Approve';

  @override
  String get projectsTimeReject => 'Reject';

  @override
  String projectsTimeSelected(String count) {
    return '$count selected';
  }

  @override
  String get projectsTimeStatusesSubmitted => 'Submitted';

  @override
  String get projectsTimeStatusesApproved => 'Approved';

  @override
  String get projectsTimeStatusesRejected => 'Rejected';

  @override
  String get projectsTimeStatusesBilled => 'Invoiced';

  @override
  String get projectsTimeTotal => 'Total';

  @override
  String get projectsTimeNone => 'No time logged.';

  @override
  String get projectsTimeCostRate => 'Cost/h';

  @override
  String get projectsTimeBillRate => 'Bill/h';

  @override
  String get projectsTimeDelete => 'Delete';

  @override
  String get projectsErrorsNotACustomer => 'Choose a customer.';

  @override
  String get projectsErrorsUnknownItem => 'Choose a service item.';

  @override
  String get projectsErrorsEndsBeforeStart =>
      'The end date is before the start.';

  @override
  String get projectsErrorsProjectCustomerRequired =>
      'Set the project\'s customer first.';

  @override
  String get projectsErrorsBillingItemRequired =>
      'Choose the item to invoice as in the project.';

  @override
  String get projectsErrorsMilestoneBilled =>
      'That milestone is already invoiced.';

  @override
  String get projectsErrorsProjectNotActive => 'The project isn\'t active.';

  @override
  String get projectsErrorsInvalidHours => 'Enter hours between 0 and 24.';

  @override
  String get projectsErrorsTooManyHours => 'More than 24 hours on one day.';

  @override
  String get projectsErrorsUnknownTask => 'Choose a task on this project.';

  @override
  String get projectsErrorsTimesheetLocked =>
      'Approved or invoiced time can\'t be changed.';

  @override
  String get projectsErrorsNothingToBill =>
      'No approved billable hours to invoice.';

  @override
  String get projectsErrorsNotTimeAndMaterial =>
      'Only time-and-material projects bill by the hour.';

  @override
  String get projectsErrorsNotEmployedOnDate =>
      'The employee wasn\'t employed on that date.';

  @override
  String get projectsErrorsUnknownEmployee => 'Choose an employee.';

  @override
  String get supplierCycleErrorsClaimClosed =>
      'This claim is already settled or written off.';

  @override
  String get supplierCycleErrorsClaimNotBilled =>
      'These goods have not been billed yet, so there is no bill to raise a debit note against.';

  @override
  String get supplierCycleErrorsClaimNeedsGoodsDebitNote =>
      'Goods sent back are credited with a debit note from the bill. Settle this claim when the supplier\'s credit arrives.';

  @override
  String get supplierCycleErrorsUnknownOwner =>
      'Pick someone who works in this business.';

  @override
  String get supplierCycleErrorsBillNotOnHold => 'This bill is not on hold.';

  @override
  String get supplierCycleErrorsReasonRequired =>
      'Give a reason of at least three letters.';

  @override
  String get supplierCycleErrorsAboveYourApprovalLimit =>
      'This order is above the most your role may approve. Someone with a higher limit must approve it.';

  @override
  String get supplierCycleErrorsOverReceiptNeedsApproval =>
      'More than was ordered can only be accepted by someone with the approve right.';

  @override
  String get supplierCycleErrorsSubstituteNeedsApproval =>
      'A different item in place of the one ordered can only be accepted by someone with the approve right.';

  @override
  String get supplierCycleErrorsOrderLineItemMismatch =>
      'That is not the item ordered on this line. To accept it instead, add a note saying why.';

  @override
  String get supplierCycleErrorsConfirmationNeedsReferenceOrDate =>
      'Enter the supplier\'s reference or the date they confirmed.';

  @override
  String get supplierCycleErrorsConfirmedBeforeOrder =>
      'The confirmed date cannot be before the order date.';

  @override
  String get supplierCycleErrorsPromisedBeforeOrder =>
      'The promised date cannot be before the order date.';

  @override
  String get supplierCycleErrorsEtaBeforeOrder =>
      'The new date cannot be before the order date.';

  @override
  String get supplierCycleErrorsOrderNotApproved =>
      'This order is waiting for approval, or was rejected.';

  @override
  String get supplierCycleErrorsQuoteExpired => 'This quote has expired.';

  @override
  String get supplierCycleErrorsQuoteArchived => 'This quote was removed.';

  @override
  String get supplierCycleErrorsBelowQuoteMoq =>
      'The quantity is below the minimum this quote allows.';

  @override
  String get supplierCycleErrorsUnknownRole =>
      'That role does not exist in this business.';

  @override
  String get supplierCycleErrorsNotASupplier =>
      'This account is not a supplier.';

  @override
  String get supplierCycleProfileTitle => 'Terms with this supplier';

  @override
  String get supplierCycleProfileEdit => 'Edit terms';

  @override
  String get supplierCycleProfileLeadDays => 'Usual lead time (days)';

  @override
  String get supplierCycleProfileLeadHint =>
      'New orders take their expected date from this.';

  @override
  String get supplierCycleProfilePaymentTermsDays => 'Payment terms (days)';

  @override
  String get supplierCycleProfileTermsHint =>
      'New bills take their due date from this.';

  @override
  String get supplierCycleProfileMinOrderValue => 'Minimum order value';

  @override
  String get supplierCycleProfileMoq => 'Minimum order quantity';

  @override
  String get supplierCycleProfileFreightTerms => 'Freight';

  @override
  String get supplierCycleProfileFreightPaid => 'Supplier pays';

  @override
  String get supplierCycleProfileFreightToPay => 'We pay on delivery';

  @override
  String get supplierCycleProfileFreightIncluded => 'Included in the rate';

  @override
  String get supplierCycleProfileFreightPerUnit => 'Usual freight per piece';

  @override
  String get supplierCycleProfileFreightHint =>
      'Used to estimate the landed cost of a quote that does not give any.';

  @override
  String get supplierCycleProfileDefaultWarehouse => 'Usual store';

  @override
  String get supplierCycleProfileNotes => 'Notes';

  @override
  String get supplierCycleDatesTitle => 'When it is due';

  @override
  String get supplierCycleDatesExpected => 'Asked for';

  @override
  String get supplierCycleDatesConfirmed => 'Supplier confirmed';

  @override
  String get supplierCycleDatesPromised => 'Supplier promised';

  @override
  String get supplierCycleDatesSupplierRef => 'Supplier\'s reference';

  @override
  String get supplierCycleDatesConfirm => 'Record confirmation';

  @override
  String get supplierCycleDatesRevise => 'Change the date';

  @override
  String get supplierCycleDatesConfirmedOn => 'Confirmed for';

  @override
  String get supplierCycleDatesNewDate => 'New date';

  @override
  String get supplierCycleDatesReason => 'Why the date moved';

  @override
  String supplierCycleDatesLate(String date) {
    return 'This order was due on $date and goods are still to come.';
  }

  @override
  String get supplierCycleDatesHistory => 'Changes';

  @override
  String get supplierCycleDatesKindExpected => 'Date asked for';

  @override
  String get supplierCycleDatesKindConfirmed => 'Confirmed date';

  @override
  String get supplierCycleDatesKindPromised => 'Promised date';

  @override
  String get supplierCycleClaimsTitle => 'Supplier claims';

  @override
  String get supplierCycleClaimsSubtitle =>
      'What suppliers owe us for goods that came short or damaged or were sent back.';

  @override
  String supplierCycleClaimsSummary(num count, String value, num overdue) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count claims are open, worth $value.',
      one: '1 claim is open, worth $value.',
      zero: 'Nothing is open.',
    );
    String _temp1 = intl.Intl.pluralLogic(
      overdue,
      locale: localeName,
      other: '$overdue are past their deadline.',
      one: '1 is past its deadline.',
      zero: '',
    );
    return '$_temp0 $_temp1';
  }

  @override
  String get supplierCycleClaimsStatus => 'Show';

  @override
  String get supplierCycleClaimsStatusNameOpen => 'Open';

  @override
  String get supplierCycleClaimsStatusNameSettled => 'Settled';

  @override
  String get supplierCycleClaimsStatusNameWaived => 'Written off';

  @override
  String get supplierCycleClaimsEmpty => 'No claims here.';

  @override
  String get supplierCycleClaimsSupplier => 'Supplier';

  @override
  String get supplierCycleClaimsReceipt => 'Receipt';

  @override
  String get supplierCycleClaimsItem => 'Item';

  @override
  String get supplierCycleClaimsKind => 'What';

  @override
  String get supplierCycleClaimsKindNameShort => 'Short';

  @override
  String get supplierCycleClaimsKindNameDamaged => 'Damaged';

  @override
  String get supplierCycleClaimsKindNameReturned => 'Sent back';

  @override
  String get supplierCycleClaimsQty => 'Pieces';

  @override
  String get supplierCycleClaimsValue => 'With GST';

  @override
  String get supplierCycleClaimsDeadline => 'Claim by';

  @override
  String get supplierCycleClaimsOwner => 'Chasing';

  @override
  String get supplierCycleClaimsStateOpen => 'Open';

  @override
  String get supplierCycleClaimsStateDueSoon => 'Due soon';

  @override
  String get supplierCycleClaimsStateOverdue => 'Overdue';

  @override
  String get supplierCycleClaimsStateClosed => 'Closed';

  @override
  String get supplierCycleClaimsDebitNote => 'Raise debit note';

  @override
  String get supplierCycleClaimsSettle => 'Settled';

  @override
  String get supplierCycleClaimsWaive => 'Write off';

  @override
  String get supplierCycleClaimsSettlePrompt =>
      'How was it settled? (a note is optional)';

  @override
  String get supplierCycleClaimsWaivePrompt =>
      'Why is this claim being written off?';

  @override
  String get supplierCycleLateTitle => 'Late purchase orders';

  @override
  String get supplierCycleLateSubtitle =>
      'Open orders whose date has passed with goods still to come.';

  @override
  String get supplierCycleLateEmpty => 'No order is late.';

  @override
  String get supplierCycleLateNumber => 'Order';

  @override
  String get supplierCycleLateSupplier => 'Supplier';

  @override
  String get supplierCycleLateDue => 'Due on';

  @override
  String get supplierCycleLateDaysLate => 'Days late';

  @override
  String get supplierCycleLateOpenQty => 'Pieces to come';

  @override
  String get supplierCycleLateOpenValue => 'Value to come';

  @override
  String get supplierCycleLateRevisions => 'Date changes';

  @override
  String get supplierCycleLateOrders => 'All orders';

  @override
  String get supplierCycleMatchTitle => 'Bills that do not match';

  @override
  String get supplierCycleMatchSubtitle =>
      'Supplier bills that differ from the order or the goods received.';

  @override
  String get supplierCycleMatchEmpty =>
      'Every bill in this period agrees with its order and receipt.';

  @override
  String supplierCycleMatchHeldSummary(num count, String total) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count bills are on hold for payment, worth $total.',
      one: '1 bill is on hold for payment, worth $total.',
      zero: 'No bill is on hold.',
    );
    return '$_temp0';
  }

  @override
  String get supplierCycleMatchOnHold => 'On hold';

  @override
  String get supplierCycleMatchReleasedBadge => 'Released';

  @override
  String supplierCycleMatchReleased(String reason) {
    return 'Released for payment: $reason';
  }

  @override
  String get supplierCycleMatchRelease => 'Release for payment';

  @override
  String get supplierCycleMatchReleasePrompt =>
      'Why is this bill being released for payment?';

  @override
  String get supplierCycleMatchRecheck => 'Check again';

  @override
  String supplierCycleMatchLine(String n) {
    return 'Line $n';
  }

  @override
  String get supplierCycleMatchStatusUnchecked => 'Not checked';

  @override
  String get supplierCycleMatchStatusMatched => 'Agrees with order and receipt';

  @override
  String get supplierCycleMatchStatusException => 'Does not match';

  @override
  String get supplierCycleMatchFlagBilledMoreThanReceived =>
      'Billed for more than was received';

  @override
  String get supplierCycleMatchFlagRateDiffers => 'Rate differs from the order';

  @override
  String get supplierCycleMatchFlagRateDiffersFromReceipt =>
      'Rate differs from the receipt';

  @override
  String get supplierCycleMatchFlagTaxRateDiffers =>
      'Tax rate differs from the order';

  @override
  String alertsOverdue60(num count, String amount) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count customers are',
      one: '$count customer is',
    );
    return '$_temp0 more than 60 days late paying: $amount';
  }

  @override
  String alertsGstOverdue(String form, String period, String days) {
    return '$form for $period is $days days late';
  }

  @override
  String alertsGstDue(String form, String period, String days) {
    return '$form for $period is due in $days days';
  }

  @override
  String alertsLowStock(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count items are',
      one: '$count item is',
    );
    return '$_temp0 below reorder level';
  }

  @override
  String alertsLatePurchaseOrders(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count purchase orders are',
      one: '$count purchase order is',
    );
    return '$_temp0 past the date the goods were due';
  }

  @override
  String alertsSupplierClaimsOverdue(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count supplier claims are',
      one: '$count supplier claim is',
    );
    return '$_temp0 past the deadline';
  }

  @override
  String alertsBillsOnHold(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count supplier bills are',
      one: '$count supplier bill is',
    );
    return '$_temp0 on hold for payment because they do not match the order';
  }

  @override
  String alertsUnmatchedBank(String count) {
    return '$count bank statement lines have waited over a week to be matched';
  }

  @override
  String alertsClaimsWaiting(String count) {
    return '$count expense claims have waited over 3 days for approval';
  }

  @override
  String alertsDeliveryClaimsDue(num late, num due) {
    String _temp0 = intl.Intl.pluralLogic(
      late,
      locale: localeName,
      other: '$late delivery claims are past their deadline. ',
      one: '1 delivery claim is past its deadline. ',
      zero: '',
    );
    String _temp1 = intl.Intl.pluralLogic(
      due,
      locale: localeName,
      other: '$due delivery claims are due within 2 days',
      one: '1 delivery claim is due within 2 days',
      zero: '',
    );
    return '$_temp0$_temp1';
  }

  @override
  String alertsFollowUpsLate(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count follow-ups are',
      one: '$count follow-up is',
    );
    return '$_temp0 late';
  }

  @override
  String alertsNegativeCash(String name, String amount) {
    return '$name shows a negative balance ($amount): an entry is missing or wrong';
  }

  @override
  String alertsApprovalInvoiceDue(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count approval memos are',
      one: '$count approval memo is',
    );
    return '$_temp0 near the six-month invoicing limit';
  }

  @override
  String alertsApprovalsOut(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count approval memos have',
      one: '$count approval memo has',
    );
    return '$_temp0 had goods out for over 30 days';
  }

  @override
  String alertsSensitiveChanges(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count sensitive changes',
      one: '$count sensitive change',
    );
    return '$_temp0 in the last 7 days (bank details, credit terms, tax settings or permissions)';
  }

  @override
  String alertsKycExpiring(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count employee documents have',
      one: '$count employee document has',
    );
    return '$_temp0 lapsed or lapse within 30 days';
  }

  @override
  String alertsAttendanceToday(String absent, String late) {
    return 'Attendance today: $absent absent, $late came in late';
  }

  @override
  String get alertsBackupProblem =>
      'The scheduled backup is failing or overdue. Open Backup to see why.';

  @override
  String get checksRecordTitle => 'Record checks';

  @override
  String get checksRecordSubtitle =>
      'Do the books, the stock and the documents agree with each other? Each check only reads; a person fixes what it finds.';

  @override
  String get checksRecordRunNow => 'Run and keep this result';

  @override
  String get checksRecordRunning => 'Running';

  @override
  String get checksRecordAllClear => 'Every record check agrees.';

  @override
  String checksRecordFailing(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count checks need a look',
      one: '$count check needs a look',
    );
    return '$_temp0';
  }

  @override
  String checksRecordPassing(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count checks agree',
      one: '$count check agrees',
    );
    return '$_temp0';
  }

  @override
  String checksRecordDifference(String value) {
    return 'Difference $value';
  }

  @override
  String checksRecordMore(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'and $count more',
      one: 'and $count more',
    );
    return '$_temp0';
  }

  @override
  String get checksRecordError => 'Wrong';

  @override
  String get checksRecordWarn => 'Look';

  @override
  String get checksRecordTrend => 'Recent runs';

  @override
  String get checksRecordTrendEmpty =>
      'No run has been kept yet. The checks run by themselves each night, or you can run one now.';

  @override
  String checksRecordTrendRow(num failing) {
    String _temp0 = intl.Intl.pluralLogic(
      failing,
      locale: localeName,
      other: '$failing checks needed a look',
      one: '$failing check needed a look',
      zero: 'Everything agreed',
    );
    return '$_temp0';
  }

  @override
  String checksRecordTrendErrors(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count wrong',
      one: '$count wrong',
    );
    return '$_temp0';
  }

  @override
  String get checksRecordSourceNightly => 'Overnight';

  @override
  String get checksRecordSourceManual => 'Run by hand';

  @override
  String get checksRecordGroupsBooks => 'Books';

  @override
  String get checksRecordGroupsDocuments => 'Documents';

  @override
  String get checksRecordGroupsReconcile => 'Reconciliation';

  @override
  String get checksRecordGroupsCutoff => 'Month end';

  @override
  String get checksRecordGroupsSupply => 'Orders, stock and suppliers';

  @override
  String get checksRecordKeysVouchersBalance => 'Every voucher balances';

  @override
  String get checksRecordKeysTrialBalance => 'Trial balance balances';

  @override
  String get checksRecordKeysInvoicesMatchLedger =>
      'Sales invoices match the ledger';

  @override
  String get checksRecordKeysBillsMatchLedger =>
      'Purchase bills match the ledger';

  @override
  String get checksRecordKeysDocumentsPosted =>
      'Posted documents have a voucher';

  @override
  String get checksRecordKeysCancelledReversed =>
      'Cancelled vouchers net to nothing';

  @override
  String get checksRecordKeysReceivablesMatch =>
      'Customer balances match the ledger';

  @override
  String get checksRecordKeysPayablesMatch =>
      'Supplier balances match the ledger';

  @override
  String get checksRecordKeysGiftVoucherLiability =>
      'Gift voucher liability matches unspent vouchers';

  @override
  String get checksRecordKeysGstMatchesInvoices =>
      'GST on invoices matches the tax accounts';

  @override
  String get checksRecordKeysPayrollMatchesLedger =>
      'Payroll matches the ledger';

  @override
  String get checksRecordKeysNegativeStock => 'Stock below zero';

  @override
  String get checksRecordKeysDraftPayroll => 'Payroll runs still in draft';

  @override
  String get checksRecordKeysOpenClaims => 'Expense claims not settled';

  @override
  String get checksRecordKeysUnpostedInvoices => 'Invoices without a voucher';

  @override
  String get checksRecordKeysUnmatchedBank => 'Bank lines not matched';

  @override
  String get checksRecordKeysSuspense => 'Balance left in suspense';

  @override
  String get checksRecordKeysCashVariance =>
      'Counter cash differences not signed';

  @override
  String get checksRecordKeysOpenShifts => 'Shifts left open';

  @override
  String get checksRecordKeysGoodsInTransit => 'Transfers still on the road';

  @override
  String get checksRecordKeysReceivedNotBilled =>
      'Goods received and not billed';

  @override
  String get checksRecordKeysDispatchedNotBilled => 'Goods sent and not billed';

  @override
  String get checksRecordKeysLatePurchaseOrders =>
      'Purchase orders past their date';

  @override
  String get checksRecordKeysSupplierClaimsOverdue =>
      'Supplier claims past their deadline';

  @override
  String get checksRecordKeysBillsOnHold => 'Supplier bills held for payment';

  @override
  String get checksRecordKeysIntegrity => 'Books agree with themselves';

  @override
  String get checksRecordKeysDepreciation => 'Depreciation run for the month';

  @override
  String get checksRecordKeysDoublePromises => 'Stock promised twice';

  @override
  String get checksRecordKeysReservationIdentity => 'Stock adds up by place';

  @override
  String get checksRecordKeysStaleAvailability =>
      'Dates given that no longer hold';

  @override
  String get checksRecordKeysPickPackVariance =>
      'Picked and packed pieces agree';

  @override
  String get checksRecordKeysFreightMismatch =>
      'Freight charged, recorded and billed agree';

  @override
  String get checksRecordKeysUnbilledDispatchQty =>
      'Pieces sent and not billed';

  @override
  String get checksRecordKeysBilledNotDispatched =>
      'Billed for more than was sent';

  @override
  String get checksRecordKeysThreeWayBreaks =>
      'Supplier bills that do not match the order';

  @override
  String get checksRecordKeysStockPosting =>
      'Stock movements match their documents';

  @override
  String get checksRecordKeysStockVsLedger =>
      'Stock register matches the stock accounts';

  @override
  String get checksRecordKeysBinsMatchStock =>
      'Bins hold what the stock register says';

  @override
  String get checksRecordKeysDuplicatePayments =>
      'Possible duplicate payments or receipts';

  @override
  String get checksRecordKeysBackdatedEntries =>
      'Entries made long after their date';

  @override
  String get checksRecordKeysNumberGaps =>
      'Numbers missing from a voucher series';

  @override
  String get checksRecordKeysAmountOutliers => 'Expenses far above the usual';

  @override
  String get checksRecordKeysNegativeCash => 'Cash balance below zero';

  @override
  String get checksRecordKeysSupplierDifferencesOpen =>
      'Supplier statement differences open for over 30 days';

  @override
  String get checksTitle => 'Checks';

  @override
  String get checksSubtitle =>
      'Entries worth a second look before your CA sees them: cash limits under the Income-tax Act, possible duplicate bills, sales below cost, stock below zero.';

  @override
  String get checksNone => 'Nothing unusual found.';

  @override
  String checksKindsCash40A3(String party, String amount) {
    return 'Cash paid to $party: $amount in one day. Cash expenses over ₹10,000 to one person in a day aren\'t allowed (section 40A(3)); pay by bank.';
  }

  @override
  String checksKindsCash269ST(String party, String amount) {
    return 'Cash received from $party: $amount in one day. Receiving ₹2 lakh or more in cash isn\'t allowed (section 269ST); the penalty equals the amount.';
  }

  @override
  String checksKindsDuplicateBill(
    String supplier,
    String amount,
    String first,
    String second,
  ) {
    return '$supplier billed $amount twice within a week ($first and $second). Is one a duplicate?';
  }

  @override
  String checksKindsBelowCost(
    String number,
    String item,
    String rate,
    String cost,
  ) {
    return '$number: $item sold at $rate, below its purchase rate of $cost.';
  }

  @override
  String checksKindsNegativeStock(String item, String qty, String uom) {
    return '$item is at $qty $uom: more was sold or issued than was in stock.';
  }

  @override
  String get assistantTitle => 'Assistant';

  @override
  String get assistantSubtitle =>
      'Ask about sales, dues, profit, stock or GST. It reads your books; it never changes them.';

  @override
  String get assistantPlaceholder => 'Ask a question…';

  @override
  String get assistantSend => 'Ask';

  @override
  String get assistantThinking => 'Looking it up…';

  @override
  String get assistantClear => 'New conversation';

  @override
  String get assistantDemo =>
      'Built-in assistant: it answers common questions. Connect the AI service to ask anything.';

  @override
  String get assistantClaude =>
      'Answered by Claude from your books, with your access rights.';

  @override
  String get assistantSuggestionsS1 => 'Who owes us the most?';

  @override
  String get assistantSuggestionsS2 => 'How are sales this month?';

  @override
  String get assistantSuggestionsS3 => 'What is our profit this month?';

  @override
  String get assistantSuggestionsS4 => 'Which items are below reorder level?';

  @override
  String get assistantSuggestionsS5 => 'Any entries I should check?';

  @override
  String assistantTools(String tools) {
    return 'Looked at: $tools';
  }

  @override
  String get assistantErrorsAssistantBusy =>
      'The assistant is busy; try again in a minute.';

  @override
  String get assistantErrorsAssistantFailed =>
      'The assistant couldn\'t answer just now.';

  @override
  String get assistantErrorsEmptyQuestion => 'Type a question.';

  @override
  String get crmLeadsTitle => 'Leads';

  @override
  String get crmLeadsSubtitle => 'Prospects from first enquiry to order.';

  @override
  String get crmLeadsNew => 'New lead';

  @override
  String get crmLeadsName => 'Contact person';

  @override
  String get crmLeadsOrganisation => 'Business';

  @override
  String get crmLeadsPhone => 'Mobile';

  @override
  String get crmLeadsEmail => 'Email';

  @override
  String get crmLeadsGstin => 'GSTIN';

  @override
  String get crmLeadsState => 'State';

  @override
  String get crmLeadsCity => 'City';

  @override
  String get crmLeadsSource => 'Source';

  @override
  String get crmLeadsSourcesWalkIn => 'Walk-in';

  @override
  String get crmLeadsSourcesReferral => 'Referral';

  @override
  String get crmLeadsSourcesWebsite => 'Website';

  @override
  String get crmLeadsSourcesIndiamart => 'IndiaMART';

  @override
  String get crmLeadsSourcesJustdial => 'Justdial';

  @override
  String get crmLeadsSourcesWhatsapp => 'WhatsApp';

  @override
  String get crmLeadsSourcesTradeFair => 'Trade fair';

  @override
  String get crmLeadsSourcesOther => 'Other';

  @override
  String get crmLeadsStage => 'Stage';

  @override
  String get crmLeadsStagesNew => 'New';

  @override
  String get crmLeadsStagesContacted => 'Contacted';

  @override
  String get crmLeadsStagesQualified => 'Qualified';

  @override
  String get crmLeadsStagesProposal => 'Proposal sent';

  @override
  String get crmLeadsStagesWon => 'Won';

  @override
  String get crmLeadsStagesLost => 'Lost';

  @override
  String get crmLeadsValue => 'Expected value (₹)';

  @override
  String get crmLeadsExpectedClose => 'Expected to close';

  @override
  String get crmLeadsOwner => 'Owner';

  @override
  String get crmLeadsNotes => 'Notes';

  @override
  String get crmLeadsNextFollowUp => 'Next follow-up';

  @override
  String get crmLeadsSave => 'Save';

  @override
  String get crmLeadsNone => 'No leads yet.';

  @override
  String get crmLeadsSearch => 'Search name, business, mobile or city';

  @override
  String crmLeadsWeighted(String amount) {
    return 'Weighted $amount';
  }

  @override
  String get crmLeadsConvert => 'Won: make a customer';

  @override
  String get crmLeadsLost => 'Mark lost';

  @override
  String get crmLeadsLostReason => 'Why was it lost?';

  @override
  String get crmLeadsEdit => 'Edit lead';

  @override
  String get crmActivitiesTitle => 'Follow-ups';

  @override
  String get crmActivitiesSubtitle =>
      'Calls, meetings and tasks, the earliest due first.';

  @override
  String get crmActivitiesAdd => 'Add';

  @override
  String get crmActivitiesKind => 'Type';

  @override
  String get crmActivitiesKindsCall => 'Call';

  @override
  String get crmActivitiesKindsMeeting => 'Meeting';

  @override
  String get crmActivitiesKindsTask => 'Task';

  @override
  String get crmActivitiesKindsNote => 'Note';

  @override
  String get crmActivitiesKindsWhatsapp => 'WhatsApp';

  @override
  String get crmActivitiesKindsEmail => 'Email';

  @override
  String get crmActivitiesSubject => 'What to do or what happened';

  @override
  String get crmActivitiesDue => 'When';

  @override
  String get crmActivitiesDone => 'Mark done';

  @override
  String get crmActivitiesReopen => 'Mark not done';

  @override
  String get crmActivitiesNotes => 'Notes';

  @override
  String get crmActivitiesNone => 'Nothing here.';

  @override
  String get crmActivitiesOpen => 'Open';

  @override
  String get crmActivitiesAll => 'All';

  @override
  String get crmActivitiesLate => 'Late';

  @override
  String get crmMessagesSend => 'Send WhatsApp';

  @override
  String get crmMessagesTemplate => 'Template';

  @override
  String crmMessagesSent(String to) {
    return 'Sent to $to.';
  }

  @override
  String crmMessagesFailed(String error) {
    return 'Not sent: $error';
  }

  @override
  String get crmMessagesDemo =>
      'Demo mode: messages are recorded but not delivered until WhatsApp Business is connected.';

  @override
  String get crmMessagesRemind => 'Send payment reminder';

  @override
  String get crmTemplatesTitle => 'Message templates';

  @override
  String get crmTemplatesSubtitle =>
      'WhatsApp messages with numbered blanks for names, amounts and dates. To message a customer first, the template must be approved by Meta; enter its approved name.';

  @override
  String get crmTemplatesName => 'Name (a–z, 0–9, _)';

  @override
  String get crmTemplatesBody => 'Text';

  @override
  String get crmTemplatesCategory => 'Category';

  @override
  String get crmTemplatesCategoriesUtility => 'Updates (bills, reminders)';

  @override
  String get crmTemplatesCategoriesMarketing => 'Marketing';

  @override
  String get crmTemplatesProviderName => 'Approved name at Meta';

  @override
  String get crmTemplatesAdd => 'Add template';

  @override
  String get crmTemplatesSave => 'Save';

  @override
  String get crmCustomerTitle => 'Customer';

  @override
  String get crmCustomerBalance => 'Balance';

  @override
  String get crmCustomerSalesThisYear => 'Sales this year';

  @override
  String get crmCustomerSalesLastYear => 'Last year';

  @override
  String get crmCustomerOpenItems => 'Open bills';

  @override
  String get crmCustomerInvoices => 'Recent invoices';

  @override
  String get crmCustomerReceipts => 'Recent payments received';

  @override
  String get crmCustomerOrders => 'Open quotations and orders';

  @override
  String get crmCustomerActivities => 'Activity';

  @override
  String crmCustomerFromLead(String code, String source) {
    return 'From lead $code ($source)';
  }

  @override
  String get crmCustomerLedger => 'Ledger statement';

  @override
  String get crmErrorsInvalidPhone => 'Enter a 10-digit Indian mobile number.';

  @override
  String get crmErrorsInvalidGstin => 'The GSTIN isn\'t valid.';

  @override
  String get crmErrorsConvertToWin =>
      'Use “Won: make a customer” to win a lead.';

  @override
  String get crmErrorsLostReasonRequired => 'Say why it was lost.';

  @override
  String get crmErrorsAlreadyConverted => 'This lead is already a customer.';

  @override
  String get crmErrorsLeadOrCustomerRequired => 'Choose a lead or customer.';

  @override
  String get crmErrorsUnknownTemplate => 'Choose a template.';

  @override
  String get crmErrorsMissingParam => 'Fill in every blank in the template.';

  @override
  String get crmErrorsTemplateTooLong => 'The template is too long.';

  @override
  String get crmErrorsTemplateExists =>
      'A template with this name already exists.';

  @override
  String get crmErrorsNothingOutstanding =>
      'Nothing is outstanding from this customer.';

  @override
  String get crmErrorsInvalidTemplateName =>
      'Use lowercase letters, digits and _ only.';

  @override
  String get crmErrorsUnknownAccount => 'Choose a customer.';

  @override
  String get crmErrorsInvalidStage => 'Choose a stage.';

  @override
  String get priceListsTitle => 'Price lists';

  @override
  String get priceListsSubtitle =>
      'Wholesale, distributor or retailer rates. A customer on a list gets its rates on new orders and invoices.';

  @override
  String get priceListsOne => 'Price list';

  @override
  String get priceListsNone => 'None (sale rate)';

  @override
  String get priceListsNew => 'New price list';

  @override
  String get priceListsName => 'Name';

  @override
  String get priceListsDiscountPct => 'Discount off sale rate (%)';

  @override
  String get priceListsDiscountHint =>
      'Applies to every item without a fixed rate';

  @override
  String get priceListsFixedRates => 'Fixed rates';

  @override
  String get priceListsCustomers => 'Customers';

  @override
  String get priceListsEmpty => 'No price lists yet.';

  @override
  String get priceListsAddRate => 'Add a fixed rate';

  @override
  String get priceListsErrorsPriceListNameTaken =>
      'A price list with this name already exists.';

  @override
  String get priceListsErrorsDuplicateItem => 'An item is listed twice.';

  @override
  String get agentsTitle => 'Brokers and agents';

  @override
  String get agentsSubtitle =>
      'Commission on money received from the customers each agent brought. Goods returned take it back.';

  @override
  String get agentsIsAgent => 'Broker or agent (earns commission)';

  @override
  String get agentsCommissionPct => 'Commission (%)';

  @override
  String get agentsCommissionHint =>
      'On the taxable value, as the customer pays';

  @override
  String get agentsAgent => 'Agent';

  @override
  String get agentsNoAgent => 'No agent';

  @override
  String get agentsSalesman => 'Salesman';

  @override
  String get agentsNoSalesman => 'No salesman';

  @override
  String get agentsEarned => 'Earned';

  @override
  String get agentsBilled => 'Billed';

  @override
  String get agentsDue => 'Due';

  @override
  String get agentsInvoice => 'Invoice';

  @override
  String get agentsBase => 'Taxable value';

  @override
  String get agentsReceived => 'Received';

  @override
  String get agentsNoInvoices => 'No invoices yet.';

  @override
  String get agentsMakeBill => 'Make brokerage bill';

  @override
  String get agentsEmpty =>
      'No agents yet. Mark a ledger as a broker or agent in the chart of accounts.';

  @override
  String get agentsBills => 'Brokerage bills';

  @override
  String get agentsNumber => 'Number';

  @override
  String get agentsCommission => 'Commission';

  @override
  String get agentsTds => 'TDS';

  @override
  String get agentsNet => 'Net payable';

  @override
  String get agentsNoBills => 'No brokerage bills yet.';

  @override
  String agentsBillFor(String name, String amount) {
    return 'Bill $name for the $amount of commission due.';
  }

  @override
  String get agentsTdsRate => 'TDS rate (%)';

  @override
  String get agentsTdsHint =>
      'Blank: 2% under 194H once the year\'s commission passes ₹20,000';

  @override
  String get agentsPost => 'Post bill';

  @override
  String get agentsCancelBill => 'Cancel bill';

  @override
  String get agentsErrorsNothingToBill =>
      'Nothing is due to this agent on that date.';

  @override
  String get agentsErrorsNotAnAgent =>
      'Choose a ledger marked as a broker or agent.';

  @override
  String get targetsTitle => 'Salesman targets';

  @override
  String get targetsSubtitle =>
      'Monthly targets with commission slabs, against each salesman\'s invoiced sales less returns.';

  @override
  String get targetsPrevious => 'Previous month';

  @override
  String get targetsNext => 'Next month';

  @override
  String get targetsEdit => 'Set targets';

  @override
  String get targetsChooseSalesman => 'Choose salesman';

  @override
  String get targetsTarget => 'Target';

  @override
  String get targetsSlabs => 'Slabs';

  @override
  String get targetsSlabsHint =>
      'Slabs are percent of target reached : commission percent. For example 0:1, 100:2 pays 1% below target and 2% at or above it.';

  @override
  String get targetsAdd => 'Add salesman';

  @override
  String get targetsCopyLast => 'Copy last month';

  @override
  String get targetsAchieved => 'Achieved';

  @override
  String get targetsProgress => 'Of target';

  @override
  String get targetsRate => 'Rate';

  @override
  String targetsInvoices(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n invoices',
      one: '$n invoice',
    );
    return '$_temp0';
  }

  @override
  String targetsReturns(String amount) {
    return 'returns $amount';
  }

  @override
  String get targetsNoTarget => 'No target';

  @override
  String get targetsEmpty => 'No targets or salesman sales this month.';

  @override
  String get targetsNote =>
      'Sales are the taxable value of invoices tagged with the salesman, less credit notes issued in the month on those invoices.';

  @override
  String get targetsErrorsInvalid =>
      'Each row needs a salesman, a target in rupees and slabs written like 0:1, 100:2.';

  @override
  String get targetsErrorsDuplicateSalesman => 'A salesman is listed twice.';

  @override
  String get targetsErrorsDuplicateSlab =>
      'Two slabs start at the same percent.';

  @override
  String get targetsErrorsUnknownEmployee =>
      'Choose a salesman from your employees.';

  @override
  String targetsYearTitle(String year) {
    return '$year so far, month by month';
  }

  @override
  String targetsYearChart(String name) {
    return 'Monthly sales of $name';
  }

  @override
  String targetsYearCommission(String amount) {
    return 'Commission $amount';
  }

  @override
  String get schemesTitle => 'Schemes and offers';

  @override
  String get schemesSubtitle =>
      'Offers the counter applies on its own: percent off, amount off, buy X get Y, slabs and combos.';

  @override
  String get schemesNew => 'New scheme';

  @override
  String get schemesName => 'Name';

  @override
  String get schemesOffer => 'Offer';

  @override
  String get schemesOn => 'On';

  @override
  String get schemesDates => 'Dates';

  @override
  String get schemesOff => 'switched off';

  @override
  String get schemesEmpty => 'No schemes yet.';

  @override
  String get schemesRules =>
      'Each line gets one scheme at most, and the bill gets the mix of schemes that saves the customer most. A line with its own discount takes no scheme.';

  @override
  String get schemesEverything => 'Everything';

  @override
  String get schemesAlways => 'Always';

  @override
  String get schemesNow => 'now';

  @override
  String get schemesNoEnd => 'no end date';

  @override
  String schemesRange(String from, String to) {
    return '$from to $to';
  }

  @override
  String get schemesKind => 'Type';

  @override
  String get schemesStartsOn => 'From';

  @override
  String get schemesEndsOn => 'Until';

  @override
  String get schemesPct => 'Discount (%)';

  @override
  String get schemesOffPct => 'Discount on the extra pieces (%)';

  @override
  String get schemesOffPctHint => '100 makes them free';

  @override
  String get schemesAmount => 'Amount off (₹)';

  @override
  String get schemesMinValue => 'Minimum on these items (₹)';

  @override
  String get schemesBuy => 'Buy';

  @override
  String get schemesGet => 'Get';

  @override
  String get schemesSlabs => 'Slabs';

  @override
  String get schemesQtySlabsHint => 'Pieces : percent off, e.g. 3:10, 5:20';

  @override
  String get schemesValueSlabsHint =>
      'Rupees : percent off, e.g. 2000:5, 5000:10';

  @override
  String get schemesComboPrice => 'Combo price (₹)';

  @override
  String get schemesComboItems => 'Items in the combo';

  @override
  String get schemesItem => 'Item';

  @override
  String get schemesQty => 'Qty';

  @override
  String get schemesAddItem => 'Add item';

  @override
  String get schemesAddStyle => 'Add style';

  @override
  String get schemesScopeHint =>
      'Leave all of these empty to cover every item; otherwise an item matching any of them counts.';

  @override
  String get schemesBrands => 'Brands';

  @override
  String get schemesCategories => 'Categories';

  @override
  String get schemesStyles => 'Styles';

  @override
  String get schemesItems => 'Items';

  @override
  String get schemesCommaHint => 'Separate with commas';

  @override
  String get schemesActive => 'Switched on';

  @override
  String get schemesKindsPercent => 'Percent off';

  @override
  String get schemesKindsAmountOff => 'Amount off';

  @override
  String get schemesKindsQtySlab => 'Quantity slabs';

  @override
  String get schemesKindsValueSlab => 'Value slabs';

  @override
  String get schemesKindsBuyGet => 'Buy X get Y';

  @override
  String get schemesKindsCombo => 'Combo or hamper';

  @override
  String get schemesKindHintPercent => 'Same percent off every covered item';

  @override
  String get schemesKindHintAmountOff => 'A fixed amount off, spread by value';

  @override
  String get schemesKindHintQtySlab => 'More pieces, bigger percent';

  @override
  String get schemesKindHintValueSlab => 'Bigger bill, bigger percent';

  @override
  String get schemesKindHintBuyGet =>
      'The cheapest of each group are free or discounted';

  @override
  String get schemesKindHintCombo => 'A set of items at one price';

  @override
  String schemesSumPercent(String pct) {
    return '$pct% off';
  }

  @override
  String schemesSumMin(String amount) {
    return 'on $amount or more';
  }

  @override
  String schemesSumAmountOff(String amount) {
    return '$amount off';
  }

  @override
  String schemesSumQtySlab(String from, String pct) {
    return '$from+ pcs $pct%';
  }

  @override
  String schemesSumValueSlab(String from, String pct) {
    return '$from+ $pct%';
  }

  @override
  String schemesSumBuyGetFree(String buy, String get) {
    return 'Buy $buy get $get free';
  }

  @override
  String schemesSumBuyGetOff(String buy, String get, String pct) {
    return 'Buy $buy get $get at $pct% off';
  }

  @override
  String schemesSumCombo(String n, String price) {
    return '$n items for $price';
  }

  @override
  String get schemesErrorsSchemeIncomplete =>
      'Fill in what this type of scheme needs.';

  @override
  String get schemesErrorsSchemeNameTaken =>
      'A scheme with this name already exists.';

  @override
  String get schemesErrorsEndsBeforeStart =>
      'The end date is before the start date.';

  @override
  String get schemesErrorsDuplicateSlab => 'Two slabs start at the same point.';

  @override
  String get schemesErrorsUnknownItem => 'Choose items from your list.';

  @override
  String get schemesErrorsUnknownStyle => 'Choose styles from your list.';

  @override
  String get schemesErrorsSlabs => 'Write slabs like 3:10, 5:20.';

  @override
  String get schemesErrorsNumber => 'Amounts and percents must be numbers.';

  @override
  String get schemesErrorsHoursNeedBoth =>
      'Enter both the start and the end of the offer hours, or leave both empty.';

  @override
  String get schemesErrorsHoursEmpty =>
      'The offer hours start and end at the same time. Change one of them.';

  @override
  String get schemesErrorsInvalidWeekday => 'Pick days of the week only.';

  @override
  String get schemesHoursFrom => 'Offer hours from';

  @override
  String get schemesHoursTo => 'Offer hours until';

  @override
  String get schemesHoursHint =>
      'Leave both empty for the whole day. Hours are India time; a late-night window such as 22:00 to 02:00 is fine.';

  @override
  String get schemesDays => 'Days of the week';

  @override
  String get schemesDaysHint => 'Tick none to run on every day.';

  @override
  String get schemesBranches => 'Branches';

  @override
  String get schemesBranchesHint => 'Tick none to run in every branch.';

  @override
  String get schemesDayD0 => 'Sun';

  @override
  String get schemesDayD1 => 'Mon';

  @override
  String get schemesDayD2 => 'Tue';

  @override
  String get schemesDayD3 => 'Wed';

  @override
  String get schemesDayD4 => 'Thu';

  @override
  String get schemesDayD5 => 'Fri';

  @override
  String get schemesDayD6 => 'Sat';

  @override
  String schemesOnDays(String days) {
    return 'On $days';
  }

  @override
  String schemesBetween(String from, String to) {
    return '$from to $to';
  }

  @override
  String schemesAtBranches(String n) {
    return '$n branch(es)';
  }

  @override
  String get schemesPriority => 'Rank';

  @override
  String get schemesPriorityHint =>
      'Leave empty to let the till pick whichever saves the customer most. A rank puts this offer first; lowest number goes first.';

  @override
  String schemesRank(String n) {
    return 'Rank $n';
  }

  @override
  String get schemesAttrs => 'Also covers styles with';

  @override
  String get schemesAttrsHint =>
      'Style details as name:value, such as fabric:Cotton, fit:Slim';

  @override
  String get schemesXBrands => 'Leave out these brands';

  @override
  String get schemesXCategories => 'Leave out these categories';

  @override
  String get schemesXAttrs => 'Leave out styles with';

  @override
  String get schemesRulesTitle => 'At the counter';

  @override
  String get schemesConfirmBeforeApply => 'Ask the cashier before applying';

  @override
  String get schemesAllowWithGiftVouchers =>
      'Allow when gift vouchers are used';

  @override
  String get schemesAllowWithCustomerDiscount =>
      'Allow with a discount card or coupon';

  @override
  String get schemesAllowReturns =>
      'Goods bought on this offer can be returned';

  @override
  String get schemesApplyOnDiscounted =>
      'Also apply on items that already have a discount';

  @override
  String get schemesInclusiveOfTax => 'Amounts and minimums include tax';

  @override
  String get schemesCommissionBasis => 'Commission is worked on';

  @override
  String get schemesBasisNet => 'the price paid';

  @override
  String get schemesBasisList => 'the price before this offer';

  @override
  String get schemesBasisNone => 'nothing for these items';

  @override
  String get interestTitle => 'Interest on overdue';

  @override
  String get interestSubtitle =>
      'Simple interest on each bill for the days it is past due, at the customer\'s rate.';

  @override
  String get interestPartyRates => 'Customers with an interest rate set.';

  @override
  String interestUsingRate(String rate) {
    return 'Customers without their own rate are worked out at $rate%.';
  }

  @override
  String get interestPartyRatesOnly => 'Only customers with a rate';

  @override
  String interestTryRate(String rate) {
    return 'Work out everyone at $rate%';
  }

  @override
  String get interestRate => 'Rate';

  @override
  String get interestOverdue => 'Overdue';

  @override
  String get interestInterest => 'Interest';

  @override
  String interestDueOn(String date) {
    return 'due $date';
  }

  @override
  String get interestNone => 'No overdue bills to charge interest on.';

  @override
  String get interestGstNote =>
      'Interest charged for late payment is part of the value of the supply (CGST Act s. 15(2)(d)); bill it with GST at the rate of the goods.';

  @override
  String get integrityTitle => 'Integrity check';

  @override
  String get integritySubtitle =>
      'Do your books agree with themselves? Each check compares two things that must match and lists any difference with the records behind it.';

  @override
  String get integrityAllGood =>
      'All checks pass. Your books agree with themselves.';

  @override
  String integrityProblems(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n checks need attention',
      one: '$n check needs attention',
    );
    return '$_temp0';
  }

  @override
  String get integrityPass => 'Passes';

  @override
  String get integrityFail => 'Difference';

  @override
  String get integrityWarn => 'Look at this';

  @override
  String get integrityRecords => 'Records';

  @override
  String get integrityFirstTwenty => 'Showing the first 20.';

  @override
  String get integrityVouchersBalanceTitle => 'Every voucher balances';

  @override
  String get integrityVouchersBalanceHelp =>
      'Debits equal credits in each voucher. A voucher that does not is listed.';

  @override
  String get integrityTrialBalanceTitle => 'Trial balance balances';

  @override
  String get integrityTrialBalanceHelp =>
      'Opening balances plus every posted entry add up to zero. A difference usually means an opening balance was entered without its other side, such as the owner\'s capital.';

  @override
  String get integrityInvoicesMatchLedgerTitle =>
      'Sales invoices match the ledger';

  @override
  String get integrityInvoicesMatchLedgerHelp =>
      'Each posted invoice put its total into the customer\'s account.';

  @override
  String get integrityBillsMatchLedgerTitle =>
      'Purchase bills match the ledger';

  @override
  String get integrityBillsMatchLedgerHelp =>
      'Each posted bill, except those under reverse charge, put its total into the supplier\'s account.';

  @override
  String get integrityDocumentsPostedTitle =>
      'Posted documents have their ledger entries';

  @override
  String get integrityDocumentsPostedHelp =>
      'A posted invoice or bill with no voucher behind it is listed.';

  @override
  String get integrityCancelledReversedTitle =>
      'Cancelled vouchers net to zero';

  @override
  String get integrityCancelledReversedHelp =>
      'Cancelling a voucher must reverse every account it touched.';

  @override
  String get integrityReceivablesMatchTitle =>
      'Money owed by customers matches the ledger';

  @override
  String get integrityReceivablesMatchHelp =>
      'The outstanding list adds up to the customers\' ledger balances.';

  @override
  String get integrityPayablesMatchTitle =>
      'Money owed to suppliers matches the ledger';

  @override
  String get integrityPayablesMatchHelp =>
      'The outstanding list adds up to the suppliers\' ledger balances.';

  @override
  String get integrityGiftVoucherLiabilityTitle =>
      'Gift voucher liability matches unspent vouchers';

  @override
  String get integrityGiftVoucherLiabilityHelp =>
      'The ledger account for gift vouchers equals the balance left on vouchers still active.';

  @override
  String get integrityNegativeStockTitle => 'No stock below zero';

  @override
  String get integrityNegativeStockHelp =>
      'Items sold or issued beyond what the books show in stock. It can be a real timing gap; record the missing receipt to fix it.';

  @override
  String get integrityChecksGstMatchesInvoicesTitle =>
      'GST on invoices matches the tax accounts';

  @override
  String get integrityChecksGstMatchesInvoicesHelp =>
      'The tax on each posted invoice equals what its voucher credited to the output tax accounts.';

  @override
  String get integrityChecksPayrollMatchesLedgerTitle =>
      'Payroll matches the ledger';

  @override
  String get integrityChecksPayrollMatchesLedgerHelp =>
      'Each finalised run credited Salary payable with its net pay, and each paid run took the same amount out.';

  @override
  String get sensitiveTitle => 'Sensitive changes';

  @override
  String get sensitiveSubtitle =>
      'Changes that can move money or open a door: bank details, credit terms, tax settings, who may do what, period locks and payroll settings. Newest first.';

  @override
  String get sensitiveKindBank => 'Bank details';

  @override
  String get sensitiveKindCredit => 'Credit terms';

  @override
  String get sensitiveKindTax => 'Tax and company settings';

  @override
  String get sensitiveKindPermissions => 'Who may do what';

  @override
  String get sensitiveKindPeriod => 'Period locks and numbering';

  @override
  String get sensitiveKindPayroll => 'Payroll settings';

  @override
  String get sensitiveKindOverride => 'Credit override';

  @override
  String get sensitiveKindDevice => 'Devices';

  @override
  String get sensitiveAll => 'All kinds';

  @override
  String get sensitiveNone => 'No sensitive changes in this period.';

  @override
  String get sensitiveShow => 'Show';

  @override
  String get cfoTitle => 'Owner\'s view';

  @override
  String get cfoSubtitle =>
      'From sales to profit for the period, against the same period last year. Profit before and after tax are the same here unless your books record income tax.';

  @override
  String get cfoThisPeriod => 'This period';

  @override
  String get cfoLastYear => 'Same period last year';

  @override
  String get cfoGrowth => 'Growth';

  @override
  String get cfoRevenue => 'Revenue';

  @override
  String get cfoCostOfGoods => 'Cost of goods sold';

  @override
  String get cfoGrossProfit => 'Gross profit';

  @override
  String get cfoGrossMargin => 'Gross margin';

  @override
  String get cfoOperatingExpenses => 'Operating expenses';

  @override
  String get cfoOtherIncome => 'Other income';

  @override
  String get cfoDepreciation => 'Depreciation';

  @override
  String get cfoEbitda => 'EBITDA (profit before depreciation)';

  @override
  String get cfoNetProfit => 'Net profit';

  @override
  String get cfoMonthly => 'Gross margin by month';

  @override
  String get lrTitle => 'LR and transport entry';

  @override
  String get lrSubtitle =>
      'Goods sent through a transporter: the LR number, the invoice, freight, and whether it has reached the customer.';

  @override
  String get lrTransporter => 'Transporter';

  @override
  String get lrLrNumber => 'LR number';

  @override
  String get lrInvoice => 'Invoice';

  @override
  String get lrNoInvoice => 'No invoice';

  @override
  String get lrDestination => 'Destination';

  @override
  String get lrPackages => 'Packages';

  @override
  String get lrWeight => 'Weight (kg)';

  @override
  String get lrFreight => 'Freight';

  @override
  String get lrFreightBy => 'Who pays the freight';

  @override
  String get lrPaid => 'Paid by us';

  @override
  String get lrToPay => 'To pay by customer';

  @override
  String get lrAdd => 'Add consignment';

  @override
  String get lrStatus => 'Status';

  @override
  String get lrAllStatuses => 'All statuses';

  @override
  String get lrStatusesBooked => 'Booked';

  @override
  String get lrStatusesInTransit => 'In transit';

  @override
  String get lrStatusesDelivered => 'Delivered';

  @override
  String lrDeliveredOn(String date) {
    return 'Delivered on $date';
  }

  @override
  String lrDaysOut(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n days since it was sent',
      one: '$n day since it was sent',
    );
    return '$_temp0';
  }

  @override
  String get lrEmpty => 'No consignments yet. Add the first one above.';

  @override
  String get lrChallan => 'Challan';

  @override
  String get lrNoChallan => 'No challan';

  @override
  String get lrFreightBilled => 'Charged to customer';

  @override
  String get lrTransporterBill => 'Transporter\'s bill';

  @override
  String get lrReconcileTitle => 'Freight check';

  @override
  String get lrReconcileHint =>
      'What the LR says the freight cost, what was charged on to the customer, and what the transporter billed. Cartons are counted against the packages.';

  @override
  String get lrReconcileCost => 'Cost on LR';

  @override
  String get lrReconcileExpected => 'Should be charged';

  @override
  String get lrReconcileBilled => 'Charged';

  @override
  String get lrReconcileDifference => 'Difference';

  @override
  String get lrReconcileBill => 'Transporter\'s bill';

  @override
  String get lrReconcileCartons => 'Cartons / packages';

  @override
  String get lrReconcileAllClear => 'Every consignment agrees.';

  @override
  String get lrReconcileOk => 'Agrees';

  @override
  String get lrReconcileFlagsUnrecovered => 'Freight not fully charged on';

  @override
  String get lrReconcileFlagsOverRecovered =>
      'More charged than the freight cost';

  @override
  String get lrReconcileFlagsTransporterBillDiffers =>
      'Transporter\'s bill differs from the LR';

  @override
  String get lrReconcileFlagsPackagesDiffer =>
      'Cartons packed differ from the packages on the LR';

  @override
  String get lrErrorsLrTaken =>
      'This transporter already has an entry with that LR number.';

  @override
  String get lrErrorsUnknownInvoice => 'That invoice was not found.';

  @override
  String get lrErrorsDeliveredBeforeSent =>
      'The delivery date is before the date it was sent.';

  @override
  String get lrErrorsUnknownDeliveryNote => 'That challan was not found.';

  @override
  String get lrErrorsNoteCancelled => 'That challan is cancelled.';

  @override
  String get lrErrorsInvoiceCancelled => 'That invoice is cancelled.';

  @override
  String get lrErrorsFreightBilledInvalid =>
      'The freight charged on cannot be negative.';

  @override
  String get lrErrorsTransporterBillInvalid =>
      'The transporter\'s bill cannot be negative.';

  @override
  String get lrErrorsFreightInvalid => 'The freight cannot be negative.';

  @override
  String get lrErrorsFreightGstRateInvalid =>
      'The GST rate on freight must be between 0 and 40.';

  @override
  String get lrGstRate => 'GST on freight (%)';

  @override
  String get lrStateCode => 'Transporter state code';

  @override
  String get lrSuggest => 'Suggest freight from rate cards';

  @override
  String lrSuggested(String amount) {
    return 'Rate card says $amount. Change it if the transporter charged something else.';
  }

  @override
  String get lrNoRateCard =>
      'No rate card fits this transporter, destination and load.';

  @override
  String get lrSuggestNeedsTransporter => 'Type the transporter first.';

  @override
  String lrPlusGst(String rate) {
    return 'plus $rate% GST';
  }

  @override
  String get hsnTitle => 'HSN and SAC codes';

  @override
  String get hsnSubtitle =>
      'The codes your business uses, with plain descriptions. Item and style forms suggest from this list. A rate here is only a convenience: apparel and footwear are taxed by price slab.';

  @override
  String get hsnCode => 'Code';

  @override
  String get hsnDescription => 'Description';

  @override
  String get hsnKind => 'Type';

  @override
  String get hsnGoods => 'Goods (HSN)';

  @override
  String get hsnService => 'Service (SAC)';

  @override
  String get hsnRate => 'Rate';

  @override
  String get hsnAddStandard => 'Add standard apparel codes';

  @override
  String hsnStandardAdded(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: 'Added $n codes. Codes you already had were left alone.',
      one: 'Added $n code. Codes you already had were left alone.',
    );
    return '$_temp0';
  }

  @override
  String get hsnShowArchived => 'Show archived';

  @override
  String get hsnEmpty =>
      'No codes yet. Add one above, or add the standard apparel codes.';

  @override
  String get hsnErrorsHsnTaken => 'This code is already in the list.';

  @override
  String get hsnErrorsInvalidHsn =>
      'An HSN code has 4, 6 or 8 digits (a SAC code 6).';

  @override
  String get notesTitle => 'My notes';

  @override
  String get notesPrivate => 'Only you can see these.';

  @override
  String get notesNone => 'Nothing noted. Write a reminder below.';

  @override
  String get notesPlaceholder => 'Write a note or reminder';

  @override
  String get notesRemindOn => 'Remind me on';

  @override
  String get notesAdd => 'Add';

  @override
  String get notesToday => 'Today';

  @override
  String notesOverdue(String date) {
    return 'Was due $date';
  }

  @override
  String notesMarkDone(String note) {
    return 'Mark done: $note';
  }

  @override
  String get notesRemove => 'Delete note';

  @override
  String get movementTitle => 'Fast and slow movers';

  @override
  String movementSubtitle(String days, String fastMin) {
    return 'What sold in the last $days days. Fast means $fastMin or more pieces; slow means some sold, fewer than that; non-moving means none. Non-moving stock is listed first.';
  }

  @override
  String get movementWindow => 'Look back';

  @override
  String movementWindowDays(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n days',
      one: '$n day',
    );
    return '$_temp0';
  }

  @override
  String get movementFastFrom => 'Fast from (pieces)';

  @override
  String get movementIncludeFabric => 'Include fabric and trims';

  @override
  String get movementClassFast => 'Fast';

  @override
  String get movementClassSlow => 'Slow';

  @override
  String get movementClassNone => 'Non-moving';

  @override
  String movementItems(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n items',
      one: '$n item',
    );
    return '$_temp0';
  }

  @override
  String movementPiecesInStock(String n) {
    return '$n pieces in stock';
  }

  @override
  String get movementItem => 'Item';

  @override
  String get movementStatus => 'Movement';

  @override
  String movementSold(String days) {
    return 'Sold in $days days';
  }

  @override
  String get movementInStock => 'In stock';

  @override
  String get movementStockValue => 'Stock value';

  @override
  String get movementLastSold => 'Last sold';

  @override
  String movementDaysAgo(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n days ago',
      one: '$n day ago',
    );
    return '$_temp0';
  }

  @override
  String get movementNever => 'Never';

  @override
  String get movementEmpty => 'No stock to show.';

  @override
  String get movementFirstRows => 'Showing the first 500 items.';

  @override
  String get approvalsTitle => 'Approvals';

  @override
  String get approvalsSubtitle =>
      'Changes that wait for a second person before they take effect.';

  @override
  String get approvalsBankSwitch =>
      'Ask for approval when a party\'s bank details change';

  @override
  String get approvalsBankHelp =>
      'A change made by someone without the approval right is held. A person who has the right, and did not make the change, approves or rejects it. The rest of the edit saves straight away.';

  @override
  String get approvalsWaiting => 'Waiting for a decision';

  @override
  String get approvalsNonePending => 'Nothing is waiting.';

  @override
  String get approvalsHistory => 'Decided';

  @override
  String get approvalsNone => 'none';

  @override
  String get approvalsTo => 'to';

  @override
  String approvalsAskedBy(String name) {
    return 'asked by $name';
  }

  @override
  String get approvalsOwnRequest =>
      'You asked for this change, so someone else has to decide it.';

  @override
  String get approvalsNote => 'Note';

  @override
  String get approvalsApprove => 'Approve';

  @override
  String get approvalsReject => 'Reject';

  @override
  String get approvalsStatusApproved => 'Approved';

  @override
  String get approvalsStatusRejected => 'Rejected';

  @override
  String get approvalsErrorsCannotApproveOwnChange =>
      'You asked for this change, so someone else has to decide it.';

  @override
  String get approvalsErrorsRequestAlreadyDecided =>
      'This request has already been decided.';

  @override
  String get yearEndTitle => 'Year-end check';

  @override
  String get yearEndSubtitle =>
      'What to settle before a financial year is closed and locked. Nothing here changes your books.';

  @override
  String get yearEndYear => 'Financial year';

  @override
  String get yearEndCheck => 'Check';

  @override
  String get yearEndReady => 'Ready to close';

  @override
  String get yearEndNotReady => 'Not ready yet';

  @override
  String get yearEndNetProfit => 'Net profit';

  @override
  String get yearEndIntegrity => 'The books\' own checks';

  @override
  String get yearEndOk => 'All pass';

  @override
  String yearEndFailing(String n) {
    return '$n failing';
  }

  @override
  String get yearEndNone => 'None';

  @override
  String get yearEndOpen => 'Open';

  @override
  String get yearEndLockHelp =>
      'When this is clear, lock the year in Settings, Financial years, so nothing can be back-dated into it.';

  @override
  String get yearEndItemsStockCounts => 'Stock counts not approved';

  @override
  String get yearEndItemsPayrollRuns => 'Payroll runs still in draft';

  @override
  String get yearEndItemsChallansNotBilled => 'Challans sent but not billed';

  @override
  String get yearEndItemsSalesOrdersOpen => 'Sales orders still open';

  @override
  String get yearEndItemsDeliveryOrdersOpen => 'Delivery orders still open';

  @override
  String get yearEndItemsTransfersInTransit => 'Stock transfers in transit';

  @override
  String get yearEndItemsPurchaseOrdersOpen => 'Purchase orders still open';

  @override
  String get yearEndCarryTitle => 'What carries into the next year';

  @override
  String get yearEndCarryHelp =>
      'Balances carry forward on their own: next year opens with these. Check that assets and liabilities agree and that the open bills are the ones you expect.';

  @override
  String get yearEndCarryAssets => 'Assets';

  @override
  String get yearEndCarryLiabilities => 'Liabilities and capital';

  @override
  String get yearEndCarryStock => 'Closing stock';

  @override
  String get yearEndCarryProfit => 'Profit carried';

  @override
  String get yearEndCarryTotal => 'Total';

  @override
  String get yearEndCarryBalanced => 'Assets and liabilities agree';

  @override
  String yearEndCarryGap(String amount) {
    return 'They differ by $amount';
  }

  @override
  String get yearEndCarryProfitYear => 'Profit this year';

  @override
  String get yearEndCarryProfitEarlier => 'Carried from earlier years';

  @override
  String yearEndCarryOpenReceivable(String n) {
    return 'Customers owing ($n)';
  }

  @override
  String yearEndCarryOpenPayable(String n) {
    return 'Owed to suppliers ($n)';
  }

  @override
  String get repairsTitle => 'Service desk';

  @override
  String get repairsSubtitle =>
      'Repairs from intake to hand-back: diagnosis, estimate, approval, the bench and delivery. Deposits and charges are tracked here and are not posted to the books.';

  @override
  String get repairsSearch => 'Customer, phone, item or number';

  @override
  String get repairsStatusLabel => 'Status';

  @override
  String get repairsAll => 'All';

  @override
  String get repairsFind => 'Find';

  @override
  String get repairsNew => 'Take in a repair';

  @override
  String get repairsCustomer => 'Customer';

  @override
  String get repairsPhone => 'Phone';

  @override
  String get repairsItem => 'Item';

  @override
  String get repairsComplaint => 'What is wrong';

  @override
  String get repairsDeposit => 'Deposit';

  @override
  String get repairsPromised => 'Promised by';

  @override
  String get repairsWarranty => 'Under warranty (no charge)';

  @override
  String get repairsTakeIn => 'Take in';

  @override
  String get repairsStatusReceived => 'Received';

  @override
  String get repairsStatusEstimated => 'Estimate given';

  @override
  String get repairsStatusApproved => 'Approved';

  @override
  String get repairsStatusInRepair => 'On the bench';

  @override
  String get repairsStatusReady => 'Ready';

  @override
  String get repairsStatusDelivered => 'Delivered';

  @override
  String get repairsStatusDeclined => 'Declined';

  @override
  String get repairsStatusCancelled => 'Cancelled';

  @override
  String get repairsUnderWarranty => 'Warranty';

  @override
  String repairsPromisedOn(String date) {
    return 'promised $date';
  }

  @override
  String get repairsDiagnosis => 'Diagnosis';

  @override
  String get repairsEstimate => 'Estimate';

  @override
  String get repairsCharge => 'Charge';

  @override
  String get repairsGiveEstimate => 'Give estimate';

  @override
  String get repairsAmount => 'Amount';

  @override
  String get repairsReason => 'Reason';

  @override
  String get repairsDecline => 'Customer declined';

  @override
  String get repairsApprove => 'Customer approved';

  @override
  String get repairsStart => 'Start repair';

  @override
  String get repairsMarkReady => 'Mark ready';

  @override
  String get repairsDeliver => 'Hand over';

  @override
  String get repairsCancelJob => 'Cancel job';

  @override
  String get repairsEmpty => 'No repairs yet.';

  @override
  String get repairsErrorsRepairCannotMove =>
      'That step is not allowed from where this repair is now.';

  @override
  String get repairsErrorsWarrantyNeedsNoEstimate =>
      'A warranty repair needs no estimate. Start the repair.';

  @override
  String get repairsErrorsInvalidPhone => 'Enter a 10-digit mobile number.';

  @override
  String get repairsErrorsInvalidAmount => 'Enter a valid amount.';

  @override
  String get repairsErrorsInvalidSpare =>
      'Each spare needs a quantity above zero and a cost.';

  @override
  String get repairsErrorsDeliveredBeforeReceived =>
      'The hand-over date is before the date it came in.';

  @override
  String get repairsErrorsUnknownSale =>
      'No order, invoice or bill has that number.';

  @override
  String get repairsErrorsNumberRequired => 'Type a document number.';

  @override
  String get repairsGstRate => 'GST (%)';

  @override
  String get repairsFromSale => 'From a sale';

  @override
  String get repairsFromSaleHint =>
      'Type the order, invoice or bill number to fill in the customer and goods.';

  @override
  String repairsLinkedTo(String number) {
    return 'Linked to $number';
  }

  @override
  String get repairsFillIn => 'Fill in';

  @override
  String repairsFromNumber(String number) {
    return 'from $number';
  }

  @override
  String get userActivityTitle => 'User activity';

  @override
  String get userActivitySubtitle =>
      'Who signed in and what they made, changed and cancelled, from the audit trail.';

  @override
  String get userActivityActiveUsers => 'Active users';

  @override
  String get userActivitySignIns => 'Sign-ins';

  @override
  String get userActivityCreated => 'Documents made';

  @override
  String get userActivityChanges => 'Changes';

  @override
  String get userActivityCancellations => 'Cancellations';

  @override
  String get userActivityVouchers => 'Vouchers made';

  @override
  String get userActivityPerson => 'Person';

  @override
  String get userActivityDaysActive => 'Days active';

  @override
  String get userActivityVouchersMadeCancelled => 'Vouchers made / cancelled';

  @override
  String get userActivityLastSeen => 'Last seen';

  @override
  String get userActivityNone => 'Nobody was active in this period.';

  @override
  String get msmeReportTitle => 'MSME payments';

  @override
  String msmeReportSubtitle(String days) {
    return 'What is owed to micro and small suppliers, bill by bill. A bill unpaid after $days days of acceptance cannot be claimed as a cost until it is paid, and interest runs on it.';
  }

  @override
  String get msmeReportOwed => 'Owed to MSME suppliers';

  @override
  String msmeReportPastLimit(String days) {
    return 'Past $days days';
  }

  @override
  String get msmeReportLate => 'late';

  @override
  String get msmeReportNotUnderRule => 'Not under the 45 day rule';

  @override
  String get msmeReportBill => 'Bill';

  @override
  String get msmeReportDate => 'Date';

  @override
  String get msmeReportPayBy => 'Pay by';

  @override
  String get msmeReportAge => 'Days';

  @override
  String get msmeReportAmount => 'Amount';

  @override
  String get msmeReportClassMicro => 'Micro';

  @override
  String get msmeReportClassSmall => 'Small';

  @override
  String get msmeReportClassMedium => 'Medium';

  @override
  String get msmeReportNone =>
      'No MSME supplier has an unpaid bill. Mark a supplier as micro, small or medium on its account to see it here.';

  @override
  String msmeReportDisallowance(String amount, String interest) {
    return 'Add back $amount to profit for tax: bills to micro and small suppliers still unpaid past the limit (section 43B(h)). Interest running on them is at least $interest.';
  }

  @override
  String get dailySalesTitle => 'Daily sales';

  @override
  String get dailySalesSubtitle =>
      'One day of selling: sales net of returns, bills, what moved through cash and the bank, and the best sellers.';

  @override
  String get dailySalesDay => 'Day';

  @override
  String get dailySalesTopN => 'Show top';

  @override
  String get dailySalesShow => 'Show';

  @override
  String get dailySalesSales => 'Sales (before tax)';

  @override
  String dailySalesBillsPieces(String bills, String pieces) {
    return '$bills bills, $pieces pieces';
  }

  @override
  String get dailySalesAverageBill => 'Average bill';

  @override
  String get dailySalesCash => 'Cash movement';

  @override
  String get dailySalesBank => 'Bank movement';

  @override
  String dailySalesInOut(String received, String paid) {
    return 'in $received, out $paid';
  }

  @override
  String dailySalesBest(String n) {
    return 'Top $n sellers';
  }

  @override
  String get dailySalesItem => 'Item';

  @override
  String get dailySalesPieces => 'Pieces';

  @override
  String get dailySalesValue => 'Value';

  @override
  String get dailySalesNone => 'Nothing was sold on this day.';

  @override
  String get dailySalesUnit => 'Show amounts in';

  @override
  String get dailySalesInRupees => 'Rupees';

  @override
  String get dailySalesInLakhs => 'Lakhs';

  @override
  String get dailySalesAgeing => 'How old the goods were when they sold';

  @override
  String get dailySalesAgeBandsD030 => 'Up to 30 days';

  @override
  String get dailySalesAgeBandsD3160 => '31 to 60 days';

  @override
  String get dailySalesAgeBandsD6190 => '61 to 90 days';

  @override
  String get dailySalesAgeBandsD91180 => '91 to 180 days';

  @override
  String get dailySalesAgeBandsD181365 => '6 to 12 months';

  @override
  String get dailySalesAgeBandsY12 => '1 to 2 years';

  @override
  String get dailySalesAgeBandsY23 => '2 to 3 years';

  @override
  String get dailySalesAgeBandsY34 => '3 to 4 years';

  @override
  String get dailySalesAgeBandsY45 => '4 to 5 years';

  @override
  String get dailySalesAgeBandsY5plus => 'Over 5 years';

  @override
  String get discountRegisterTitle => 'Discount register';

  @override
  String get discountRegisterSubtitle =>
      'Every discounted line on invoices and counter bills in the period, and which items are discounted most.';

  @override
  String get discountRegisterGiven => 'Discount given';

  @override
  String get discountRegisterOnGross => 'On sales of';

  @override
  String get discountRegisterAverage => 'Average discount';

  @override
  String get discountRegisterByItem => 'Most discounted items';

  @override
  String get discountRegisterDate => 'Date';

  @override
  String get discountRegisterNumber => 'Document';

  @override
  String get discountRegisterCustomer => 'Customer';

  @override
  String get discountRegisterItem => 'Item';

  @override
  String get discountRegisterGross => 'Before discount';

  @override
  String get discountRegisterDiscount => 'Discount';

  @override
  String get discountRegisterChannelInvoice => 'invoice';

  @override
  String get discountRegisterChannelCounter => 'counter';

  @override
  String get discountRegisterNone => 'No discounts were given in this period.';

  @override
  String discountRegisterFirstLines(String n, String total) {
    return 'Showing the first $n of $total lines.';
  }

  @override
  String get orderRegisterTitle => 'Sales order register';

  @override
  String get orderRegisterSubtitle =>
      'Sales orders still to be fulfilled, with what is pending and its value. Orders past their promised date come first.';

  @override
  String get orderRegisterOpen => 'Open orders';

  @override
  String get orderRegisterLate => 'Late';

  @override
  String get orderRegisterPendingPieces => 'Pieces pending';

  @override
  String get orderRegisterPendingValue => 'Value pending';

  @override
  String get orderRegisterOrder => 'Order';

  @override
  String get orderRegisterCustomer => 'Customer';

  @override
  String get orderRegisterPromised => 'Promised by';

  @override
  String get orderRegisterOrdered => 'Ordered';

  @override
  String get orderRegisterSent => 'Sent';

  @override
  String get orderRegisterPending => 'Pending';

  @override
  String get orderRegisterValue => 'Value';

  @override
  String get orderRegisterLateBadge => 'Late';

  @override
  String get orderRegisterNone => 'No sales orders are waiting.';

  @override
  String get attendanceAlertsTitle => 'Absent and late';

  @override
  String get attendanceAlertsSubtitle =>
      'Who was marked absent or came in late on a day. A day with no entry counts as present.';

  @override
  String get attendanceAlertsDay => 'Day';

  @override
  String get attendanceAlertsShow => 'Show';

  @override
  String get attendanceAlertsNotWorking =>
      'This day is a weekly off or a holiday, so nobody is flagged.';

  @override
  String get attendanceAlertsStaff => 'Staff';

  @override
  String get attendanceAlertsAbsent => 'Absent';

  @override
  String get attendanceAlertsLate => 'Late';

  @override
  String get attendanceAlertsKindsAbsent => 'Absent';

  @override
  String get attendanceAlertsKindsLate => 'Late';

  @override
  String attendanceAlertsCameAt(String time) {
    return 'came at $time';
  }

  @override
  String get attendanceAlertsNone => 'Nobody was absent or late.';

  @override
  String get packingSlipTitle => 'Packing slip';

  @override
  String get packingSlipShipTo => 'Ship to';

  @override
  String get packingSlipCartons => 'Cartons';

  @override
  String get packingSlipItem => 'Item';

  @override
  String get packingSlipHsn => 'HSN';

  @override
  String get packingSlipQty => 'Quantity';

  @override
  String get packingSlipChecked => 'Checked';

  @override
  String get packingSlipTotal => 'Total pieces';

  @override
  String get packingSlipPackedBy => 'Packed by';

  @override
  String get packingSlipCheckedBy => 'Checked by';

  @override
  String get printVouchersTitle => 'Vouchers';

  @override
  String printVouchersCount(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n vouchers',
      one: '$n voucher',
    );
    return '$_temp0, one per page. Choose Save as PDF in the print dialog.';
  }

  @override
  String printVouchersCapped(String n) {
    return 'Only the first $n are included; narrow the dates for the rest.';
  }

  @override
  String get printVouchersAccount => 'Account';

  @override
  String get printVouchersDebit => 'Debit';

  @override
  String get printVouchersCredit => 'Credit';

  @override
  String get printVouchersTotal => 'Total';

  @override
  String get printVouchersNarration => 'Narration';

  @override
  String get printVouchersReference => 'Reference';

  @override
  String get printVouchersPreparedBy => 'Prepared by';

  @override
  String get printVouchersApprovedBy => 'Approved by';

  @override
  String get printVouchersCancelled => 'CANCELLED';

  @override
  String get printVouchersNone => 'No vouchers in this period.';

  @override
  String get lockLock => 'Lock screen (Ctrl+Alt+L)';

  @override
  String get lockTitle => 'Screen locked';

  @override
  String get lockHelp =>
      'Enter your password to carry on. Your open screens are exactly as you left them. The screen also locks after 15 minutes without use.';

  @override
  String get lockUnlock => 'Unlock';

  @override
  String get lockSignOut => 'Sign out instead';

  @override
  String get lockErrorsWrongPassword => 'That is not your password.';

  @override
  String get devicesTitle => 'Attendance machines';

  @override
  String get devicesSubtitle =>
      'Fingerprint, face or card machines that send their punches here on their own. No file to export or import.';

  @override
  String get devicesHowTitle => 'Connect a machine';

  @override
  String get devicesStep1 =>
      'Register it below with the serial number printed on it (also under Menu, System info on the machine).';

  @override
  String devicesStep2(String host) {
    return 'On the machine open Menu, Comm., Cloud Server Setting (or ADMS) and set the server address to $host with port 4100. Turn the server on.';
  }

  @override
  String get devicesStep3 =>
      'Enrol each person on the machine under the same number as their employee code, or save that number on the employee. Punches then arrive within a minute or two.';

  @override
  String get devicesNote =>
      'The machine must be able to reach this server over your network or the internet. Works with ZKTeco machines and the many makes that use the same cloud protocol (eSSL, BioMax, Realtime and others). Machines that cannot push can still export a file for the punch import.';

  @override
  String get devicesName => 'Name';

  @override
  String get devicesNamePlaceholder => 'Front gate';

  @override
  String get devicesSerial => 'Serial number';

  @override
  String get devicesAdd => 'Register machine';

  @override
  String get devicesMachines => 'Machines';

  @override
  String get devicesNone => 'No machine is registered yet.';

  @override
  String get devicesOn => 'On';

  @override
  String get devicesOff => 'Off';

  @override
  String get devicesNever => 'never';

  @override
  String devicesLastSeen(String when) {
    return 'last seen $when';
  }

  @override
  String devicesPunchCount(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n punches',
      one: '$n punch',
    );
    return '$_temp0';
  }

  @override
  String devicesUnmatched(String n) {
    return '$n not matched to a person';
  }

  @override
  String get devicesSwitchOff => 'Switch off';

  @override
  String get devicesSwitchOn => 'Switch on';

  @override
  String get devicesRemove => 'Remove machine';

  @override
  String get devicesRemoveConfirm =>
      'Remove this machine and the punches it sent?';

  @override
  String get devicesRecent => 'Latest punches';

  @override
  String get devicesReprocess => 'Match unmatched punches';

  @override
  String devicesReprocessed(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n days matched and applied',
      one: '$n day matched and applied',
    );
    return '$_temp0.';
  }

  @override
  String get devicesWhen => 'When';

  @override
  String get devicesMachine => 'Machine';

  @override
  String get devicesPin => 'Number';

  @override
  String get devicesPerson => 'Person';

  @override
  String get devicesNotMatched => 'not matched';

  @override
  String get devicesNoPunches => 'No punches yet.';

  @override
  String get devicesErrorsInvalidSerial =>
      'The serial number must be 4 to 40 letters or digits.';

  @override
  String get devicesErrorsSerialInUse =>
      'That serial number is already registered.';

  @override
  String get mergeTitle => 'Merge duplicates';

  @override
  String get mergeSubtitle =>
      'Fold a duplicate customer, supplier or item into the one you want to keep. History stays where it was; the balance or stock moves across.';

  @override
  String get mergeCustomers => 'Customers';

  @override
  String get mergeSuppliers => 'Suppliers';

  @override
  String get mergeItems => 'Items';

  @override
  String get mergeDuplicate => 'Duplicate (will be closed)';

  @override
  String get mergeKeep => 'Keep this one';

  @override
  String get mergeChoose => 'Choose';

  @override
  String get mergeGo => 'Merge';

  @override
  String mergeConfirm(String from, String into) {
    return 'Merge $from into $into? The duplicate is closed to new documents. This cannot be undone.';
  }

  @override
  String get mergePartyHelp =>
      'The duplicate\'s balance moves to the one you keep on a journal voucher, and any details the kept one is missing are copied over.';

  @override
  String get mergeItemHelp =>
      'The duplicate\'s stock moves to the one you keep at its own cost, and its barcode goes across if the kept one has none. Items with batches, sets, or a different unit cannot be merged.';

  @override
  String mergeDoneParty(String amount) {
    return 'Merged. Balance moved: $amount.';
  }

  @override
  String mergeDoneItem(String n) {
    return 'Merged. Stock lines moved: $n.';
  }

  @override
  String get mergeErrorsMergeSame => 'Pick two different records.';

  @override
  String get mergeErrorsAlreadyMerged =>
      'That record was already merged into another.';

  @override
  String get mergeErrorsMergeTargetClosed =>
      'The record to keep is closed or already merged away. Pick another.';

  @override
  String get mergeErrorsMergePartyKind =>
      'Both must be customers, or both suppliers.';

  @override
  String get mergeErrorsMergeOtherCompany =>
      'Both must belong to the same business.';

  @override
  String get mergeErrorsMergeItemKind =>
      'Both items must be the same kind and use the same unit.';

  @override
  String get mergeErrorsMergeItemPack => 'Sets cannot be merged.';

  @override
  String get mergeErrorsMergeItemBatches =>
      'Items that track batches cannot be merged.';

  @override
  String get mergeErrorsMergeNegativeStock =>
      'The duplicate has negative stock. Correct it first.';

  @override
  String get tdsTitle => 'TDS on payments';

  @override
  String get tdsSubtitle =>
      'Tax held back from contractors, professionals, rent, commission and interest, and the quarterly return (Form 26Q).';

  @override
  String get tdsTabsDeduct => 'Deduct';

  @override
  String get tdsTabsChallans => 'Deposit';

  @override
  String get tdsTabsReturn => 'Form 26Q';

  @override
  String get tdsTabsSections => 'Sections';

  @override
  String get tdsTabsTcs => 'TCS';

  @override
  String get tdsTabsTracker => '194Q tracker';

  @override
  String get tdsPayee => 'Paid to';

  @override
  String get tdsSection => 'Section';

  @override
  String get tdsDate => 'Date of payment';

  @override
  String get tdsAmount => 'Amount paid';

  @override
  String get tdsRate => 'Rate % (leave empty for the standard rate)';

  @override
  String get tdsNote => 'Note';

  @override
  String tdsPreview(String tds, String rate, String taxable) {
    return 'Tax to deduct: $tds at $rate% on $taxable';
  }

  @override
  String get tdsPreviewNone =>
      'No tax is due on this payment yet. It still counts toward this payee\'s limit for the year.';

  @override
  String get tdsNoPanWarn =>
      'This payee has no PAN on record, so the higher rate applies.';

  @override
  String get tdsDeduct => 'Deduct TDS';

  @override
  String get tdsDeductions => 'Deductions this year';

  @override
  String get tdsNone => 'Nothing yet.';

  @override
  String get tdsPayeeCol => 'Payee';

  @override
  String get tdsBaseCol => 'Paid';

  @override
  String get tdsTaxedCol => 'Taxed';

  @override
  String get tdsRateCol => 'Rate';

  @override
  String get tdsTdsCol => 'TDS';

  @override
  String get tdsStatusCol => 'Status';

  @override
  String get tdsDeposited => 'Deposited';

  @override
  String get tdsNotDeposited => 'Not deposited yet';

  @override
  String get tdsCancelled => 'Cancelled';

  @override
  String get tdsCancel => 'Cancel';

  @override
  String get tdsCancelReason => 'Why is this being cancelled?';

  @override
  String get tdsPick => 'Tick the deductions this challan covers';

  @override
  String get tdsDepositTitle => 'Record a challan';

  @override
  String get tdsPaidOn => 'Date deposited';

  @override
  String get tdsBank => 'Paid from';

  @override
  String get tdsBsr => 'BSR code (7 digits)';

  @override
  String get tdsSerial => 'Challan serial';

  @override
  String get tdsChallanAmount => 'Challan amount';

  @override
  String get tdsDepositGo => 'Record challan';

  @override
  String get tdsChallansTitle => 'Challans';

  @override
  String get tdsQuarter => 'Quarter';

  @override
  String get tdsYear => 'Financial year';

  @override
  String get tdsDownload => 'Download deductee list';

  @override
  String get tdsDownloadChallans => 'Download challans';

  @override
  String get tdsDeducted => 'Deducted';

  @override
  String get tdsDepositedTotal => 'Deposited';

  @override
  String get tdsHint =>
      'Open the files in the NSDL Return Preparation Utility to make the return file for TIN-NSDL. Rates are the usual ones and can be changed on any entry.';

  @override
  String get tdsSectionsHelp =>
      'The sections the system works out. The limits decide when tax starts; the rate can be changed on any entry.';

  @override
  String get tdsNatureCol => 'Nature of payment';

  @override
  String get tdsIndividualCol => 'Individual or HUF %';

  @override
  String get tdsOtherCol => 'Others %';

  @override
  String get tdsSingleCol => 'Single payment over';

  @override
  String get tdsAnnualCol => 'Year\'s payments over';

  @override
  String get tdsExcess => 'Only the part above the limit is taxed.';

  @override
  String get tdsWarnTanMissing =>
      'Add the business\'s TAN in payroll settings.';

  @override
  String tdsWarnPanMissing(String detail) {
    return 'No PAN on record for $detail.';
  }

  @override
  String tdsWarnDepositMismatch(String detail) {
    return 'Tax deducted and tax deposited differ ($detail).';
  }

  @override
  String get tdsErrorsUnknownSection =>
      'This section is not one the software handles.';

  @override
  String get tdsErrorsNotAParty => 'Pick a customer or supplier.';

  @override
  String get tdsErrorsUnknownDeduction =>
      'One of the deductions is already filed or cancelled.';

  @override
  String get tdsErrorsChallanDetailsRequired =>
      'Enter the 7 digit BSR code and the challan serial.';

  @override
  String get tdsErrorsTdsDeposited =>
      'This tax is already filed under a challan. Cancel the challan first.';

  @override
  String get tdsErrorsInvalidRate =>
      'Enter the rate as a number such as 10 or 2.5.';

  @override
  String get tdsErrorsNoDeductions =>
      'There is no tax deducted from this payee in that quarter.';

  @override
  String get tdsErrorsBadMapLine =>
      'Each line needs an old section and a reference.';

  @override
  String get tdsErrorsEmptyMap => 'Nothing to import.';

  @override
  String get tdsErrorsRentalPeriodDependency =>
      'Later rent deductions depend on this rental month. Review and correct the later deductions before cancelling this one.';

  @override
  String get tdsErrorsLegacyRentalPeriodReviewRequired =>
      'The recorded rent and tax bases do not reconcile. Review the original rental months and prior deductions before continuing.';

  @override
  String get tdsErrorsTaxBasisDependency =>
      'Other posted deductions depend on this payment. Review the affected deductions before cancelling it.';

  @override
  String get tdsErrorsTaxBasisReviewRequired =>
      'Earlier taxable amounts exceed the supported payment basis. Reconcile the original deductions before continuing.';

  @override
  String get tdsTcsHelp =>
      'Tax collected from a buyer on top of a sale, where the law asks for it (scrap, forest produce, and similar). It is held as TCS payable until you deposit it.';

  @override
  String get tdsTcsCustomer => 'Buyer';

  @override
  String get tdsTcsBase => 'Sale amount';

  @override
  String get tdsTcsCollect => 'Collect TCS';

  @override
  String tdsTcsPreview(String tcs, String rate) {
    return 'Tax to collect: $tcs at $rate%';
  }

  @override
  String get tdsTcsCollections => 'Collections';

  @override
  String get tdsTcsCollected => 'Collected';

  @override
  String get tdsTcsDownload => 'Download buyer list';

  @override
  String tdsTrackerHelp(String limit) {
    return 'Purchases from each supplier this year against the limit of $limit under section 194Q. Tax is due on the part above it.';
  }

  @override
  String get tdsTrackerSupplier => 'Supplier';

  @override
  String get tdsTrackerPurchases => 'Purchases';

  @override
  String get tdsTrackerHeadroom => 'Room left';

  @override
  String get tdsTrackerOver => 'Above the limit';

  @override
  String get tdsTrackerDue => 'Tax due';

  @override
  String get tdsTrackerDeducted => 'Deducted';

  @override
  String get tdsTrackerShortfall => 'Still to deduct';

  @override
  String get tdsCertTitle => 'Certificate of tax deducted';

  @override
  String get tdsCertOpen => 'Open certificate';

  @override
  String get tdsMapTitle => 'Section 393 numbering';

  @override
  String get tdsMapHelp =>
      'The Income-tax Act, 2025 files non-salary TDS under section 393. Enter the reference and payment code from the table you follow; they appear in the 26Q file and the certificates beside the old section.';

  @override
  String get tdsMapLegacy => 'Old section';

  @override
  String get tdsMapNewRef => 'Section 393 reference';

  @override
  String get tdsMapCode => 'Payment code';

  @override
  String get tdsMapSave => 'Save';

  @override
  String get tdsMapPaste => 'Paste a list';

  @override
  String get tdsMapPasteHint =>
      'One line per section: old section, reference, payment code, separated by a tab, a comma or a semicolon.';

  @override
  String get tdsMapImport => 'Import list';

  @override
  String get datedTitle => 'Dated changes';

  @override
  String get datedSubtitle =>
      'Set a GST rate, a price or credit terms to change on a chosen day. The old value stays until then, and what changed is kept here.';

  @override
  String get datedKind => 'Change for';

  @override
  String get datedItem => 'An item';

  @override
  String get datedAccount => 'A customer or supplier';

  @override
  String get datedRecord => 'Record';

  @override
  String get datedField => 'What changes';

  @override
  String get datedValue => 'New value';

  @override
  String get datedValueEmpty => 'Leave empty to clear it';

  @override
  String get datedDate => 'Takes effect on';

  @override
  String get datedNote => 'Note';

  @override
  String get datedSchedule => 'Schedule change';

  @override
  String get datedPending => 'Waiting';

  @override
  String get datedHistory => 'Done and cancelled';

  @override
  String get datedNone => 'Nothing scheduled.';

  @override
  String get datedCancel => 'Cancel';

  @override
  String datedFrom(String previous) {
    return 'was $previous';
  }

  @override
  String get datedStatusPending => 'Waiting';

  @override
  String get datedStatusApplied => 'Applied';

  @override
  String get datedStatusCancelled => 'Cancelled';

  @override
  String get datedStatusFailed => 'Failed';

  @override
  String get datedFieldsGstRate => 'GST rate %';

  @override
  String get datedFieldsCessRate => 'Cess rate %';

  @override
  String get datedFieldsSaleRate => 'Sale rate';

  @override
  String get datedFieldsPurchaseRate => 'Purchase rate';

  @override
  String get datedFieldsMrp => 'MRP';

  @override
  String get datedFieldsCreditLimit => 'Credit limit';

  @override
  String get datedFieldsCreditDays => 'Credit days';

  @override
  String get datedFieldsInterestRate => 'Interest rate % a year';

  @override
  String get datedFieldsPermissions => 'Rights';

  @override
  String get datedFieldsPattern => 'Pattern';

  @override
  String get datedErrorsFieldNotSchedulable =>
      'That field cannot be dated ahead.';

  @override
  String get datedErrorsInvalidValue =>
      'This value is not valid for that field.';

  @override
  String get datedErrorsValueRequired => 'A value is needed for this field.';

  @override
  String get datedErrorsDateNotFuture => 'Pick a day after today.';

  @override
  String get datedErrorsChangeAlreadyScheduled =>
      'A change to this field is already set for that day.';

  @override
  String get datedErrorsChangeNotPending => 'That change is no longer waiting.';

  @override
  String get datedErrorsPermissionEscalation =>
      'You cannot give rights you do not hold yourself.';

  @override
  String get datedErrorsOwnerRoleFixed => 'The owner role cannot be changed.';

  @override
  String get datedRole => 'Role rights';

  @override
  String get datedNumberSeries => 'Numbering series';

  @override
  String get datedPatternHint => 'For example INV/{FY}/{SEQ:5}.';

  @override
  String get datedPermsHelp =>
      'Tick the rights the role should have from that day. A box with an outline differs from today.';

  @override
  String datedRights(String n) {
    return '$n rights';
  }

  @override
  String get devicesPageTitle => 'Devices and sync';

  @override
  String get devicesPageSubtitle =>
      'The phones and computers that work offline for this business, when each last synced, and anything the server refused.';

  @override
  String get devicesPageDevices => 'Devices';

  @override
  String get devicesPageNone =>
      'No device has signed in yet. Install the Varchasv app, sign in and it appears here.';

  @override
  String devicesPageLastSeen(String when) {
    return 'Last synced $when';
  }

  @override
  String get devicesPageNeverSeen => 'never';

  @override
  String get devicesPageActive => 'Active';

  @override
  String get devicesPageRevoked => 'Revoked';

  @override
  String get devicesPageRevoke => 'Revoke';

  @override
  String devicesPageRevokeConfirm(String name) {
    return 'Revoke $name? It stops syncing at once and cannot be switched back on. Anything it has not sent yet is lost.';
  }

  @override
  String devicesPageRefused(String n) {
    return '$n refused change(s)';
  }

  @override
  String get devicesPageQueue => 'Refused changes';

  @override
  String get devicesPageQueueHelp =>
      'The device sent these and the server could not accept them. Settle each one by entering it again by hand if it still matters, then mark it done.';

  @override
  String get devicesPageQueueNone => 'Nothing refused.';

  @override
  String get devicesPageWhat => 'What';

  @override
  String get devicesPageWhy => 'Why';

  @override
  String get devicesPageFrom => 'From';

  @override
  String get devicesPageSettle => 'Mark done';

  @override
  String get devicesPageSettleNote => 'What was done about it?';

  @override
  String get devicesPageShowOpen => 'Waiting';

  @override
  String get devicesPageShowDone => 'Settled';

  @override
  String devicesPageDone(String note) {
    return 'Settled: $note';
  }

  @override
  String get devicesPageErrorsValidation =>
      'The change was not in a form the server understands.';

  @override
  String get devicesPageErrorsDuplicateNumber =>
      'The document number was already used.';

  @override
  String get devicesPageErrorsUnbalanced => 'The entry did not balance.';

  @override
  String get devicesPageErrorsMissingPermission =>
      'The person signed in on the device is not allowed to do this.';

  @override
  String get devicesPageErrorsDeviceRevoked => 'The device has been revoked.';

  @override
  String get devicesPageErrorsPeriodLocked => 'The period was locked.';

  @override
  String get devicesPageErrorsUnknownAccount =>
      'A party or account it names does not exist.';

  @override
  String get workingDateTitle => 'Working date';

  @override
  String workingDateChip(String date) {
    return 'Working date: $date';
  }

  @override
  String get workingDateHelp =>
      'New documents start with this date instead of today. The books\' own date rules and period locks still apply to every entry.';

  @override
  String get workingDateDate => 'Working date';

  @override
  String get workingDateSet => 'Use this date';

  @override
  String get workingDateReset => 'Back to today';

  @override
  String get cashflowTitle => 'Cash flow';

  @override
  String get cashflowSubtitle =>
      'Where the cash came from and where it went, from profit to the change in cash and bank.';

  @override
  String get cashflowOperating => 'Operating activities';

  @override
  String get cashflowInvesting => 'Investing activities';

  @override
  String get cashflowFinancing => 'Financing activities';

  @override
  String cashflowTotalOf(String part) {
    return 'Net cash from $part';
  }

  @override
  String get cashflowNone => 'Nothing in this period.';

  @override
  String get cashflowNet => 'Net change in cash and bank';

  @override
  String get cashflowOpening => 'Cash and bank at the start';

  @override
  String get cashflowClosing => 'Cash and bank at the end';

  @override
  String get cashflowDifference => 'Not explained by the three parts';

  @override
  String get cashflowNote =>
      'Worked from the books by the indirect method: profit, adjusted for depreciation, stock and the movement in debtors, creditors and other balances. Bank overdrafts count as loans.';

  @override
  String get lossesTitle => 'Stock losses and damage';

  @override
  String get lossesSubtitle =>
      'Write off stock that is damaged, lost, stolen or expired, with the reason and a photo. A big loss waits for a second person to approve it.';

  @override
  String get lossesWrittenOff => 'Written off this year';

  @override
  String get lossesWaiting => 'Waiting for approval';

  @override
  String get lossesLimit => 'Approval needed above';

  @override
  String get lossesItem => 'Item';

  @override
  String get lossesStore => 'Store';

  @override
  String get lossesQty => 'Pieces';

  @override
  String get lossesReason => 'Reason';

  @override
  String get lossesNote => 'What happened';

  @override
  String get lossesPhoto => 'Photo or paper';

  @override
  String get lossesRecord => 'Record loss';

  @override
  String get lossesLimitLabel => 'Approval limit (value at cost)';

  @override
  String get lossesLimitHint =>
      'A loss above this waits for someone else with the approve right. Whoever has that right can write off any amount.';

  @override
  String get lossesSaveLimit => 'Save limit';

  @override
  String get lossesByReason => 'By reason';

  @override
  String get lossesList => 'Losses';

  @override
  String get lossesNone => 'No losses recorded.';

  @override
  String get lossesViewPhoto => 'View photo';

  @override
  String get lossesApprove => 'Approve';

  @override
  String get lossesReject => 'Reject';

  @override
  String get lossesRejectNote => 'Why is it being rejected?';

  @override
  String get lossesOwnRequest =>
      'You recorded this. Someone else must approve it.';

  @override
  String get lossesReasonsDamaged => 'Damaged';

  @override
  String get lossesReasonsLost => 'Lost';

  @override
  String get lossesReasonsTheft => 'Theft';

  @override
  String get lossesReasonsExpired => 'Expired';

  @override
  String get lossesReasonsSample => 'Sample or gift';

  @override
  String get lossesReasonsOther => 'Other';

  @override
  String get lossesStatusPending => 'Waiting';

  @override
  String get lossesStatusApproved => 'Written off';

  @override
  String get lossesStatusRejected => 'Rejected';

  @override
  String get lossesErrorsInvalidReason => 'Pick a reason from the list.';

  @override
  String get lossesErrorsUnknownItem => 'Pick an item that is kept in stock.';

  @override
  String get lossesErrorsUnknownWarehouse => 'Pick a store.';

  @override
  String get lossesErrorsUnknownFile =>
      'The photo could not be found. Add it again.';

  @override
  String get lossesErrorsLossAlreadyDecided =>
      'This loss has already been decided.';

  @override
  String get lossesErrorsCannotApproveOwnLoss =>
      'You recorded this loss, so someone else must approve it.';

  @override
  String get lossesErrorsPhotoTooBig =>
      'The photo is too large. Use one under 6 MB.';

  @override
  String get closeTitle => 'Close the books';

  @override
  String get closeSubtitle =>
      'Check what is still open before a month ends, sign off what you accept, save the month\'s reports, and settle each day\'s counter cash.';

  @override
  String get closeMonth => 'Month';

  @override
  String closeClosedOn(String when) {
    return 'Closed $when';
  }

  @override
  String get closeReopened => 'Reopened';

  @override
  String get closeReady => 'Ready to close';

  @override
  String closeOpenCount(String n) {
    return '$n lines open';
  }

  @override
  String get closeClear => 'Clear';

  @override
  String closeCount(String n) {
    return '$n found';
  }

  @override
  String get closeSignedOff => 'Signed off';

  @override
  String get closeSignOff => 'Sign off';

  @override
  String get closeUnsign => 'Take back sign-off';

  @override
  String get closeNotePrompt =>
      'Why can this stay open? The note is kept with your name.';

  @override
  String get closeReopenPrompt => 'Why is the month being reopened?';

  @override
  String get closeCashPrompt => 'Why is this cash difference accepted?';

  @override
  String get closeCloseMonth => 'Close the month';

  @override
  String get closeReopen => 'Reopen the month';

  @override
  String get closeCloseHelp =>
      'Closing saves the trial balance, profit and loss and balance sheet. Reopening and closing again saves a new version beside the first and shows what changed.';

  @override
  String get closeSaved => 'Saved reports';

  @override
  String closeVersion(String n) {
    return 'Version $n';
  }

  @override
  String closeRestated(String kind, String to, String from) {
    return '$kind: version $to differs from version $from';
  }

  @override
  String get closeKindsTrialBalance => 'Trial balance';

  @override
  String get closeKindsProfitLoss => 'Profit and loss';

  @override
  String get closeKindsBalanceSheet => 'Balance sheet';

  @override
  String get closeGroupsDocuments => 'Documents';

  @override
  String get closeGroupsReconcile => 'Reconciliation';

  @override
  String get closeGroupsCutoff => 'Cut-off';

  @override
  String get closeGroupsBooks => 'The books';

  @override
  String get closeChecksDraftPayroll => 'Payroll runs still in draft';

  @override
  String get closeChecksOpenClaims => 'Expense claims not yet approved';

  @override
  String get closeChecksUnpostedInvoices =>
      'Invoices with no entry in the books';

  @override
  String get closeChecksUnmatchedBank => 'Bank lines not matched';

  @override
  String get closeChecksSuspense => 'Money parked in suspense';

  @override
  String get closeChecksCashVariance =>
      'Counter cash differences not signed off';

  @override
  String get closeChecksOpenShifts => 'Counter shifts left open';

  @override
  String get closeChecksGoodsInTransit => 'Stock transfers still in transit';

  @override
  String get closeChecksReceivedNotBilled => 'Goods received but not billed';

  @override
  String get closeChecksDispatchedNotBilled => 'Goods sent but not invoiced';

  @override
  String get closeChecksLatePurchaseOrders =>
      'Purchase orders past their due date with goods still to come';

  @override
  String get closeChecksSupplierClaimsOverdue =>
      'Supplier claims past their deadline';

  @override
  String get closeChecksBillsOnHold =>
      'Supplier bills on hold because they do not match';

  @override
  String get closeChecksNegativeStock => 'Stock below zero';

  @override
  String get closeChecksIntegrity => 'Books checks that fail';

  @override
  String get closeChecksDepreciation => 'Depreciation not run for the month';

  @override
  String get closeDayTitle => 'Counter close for a day';

  @override
  String get closeDay => 'Day';

  @override
  String closeDayTotals(String open, String sign) {
    return '$open open, $sign to sign off';
  }

  @override
  String get closeShiftOpen => 'Open';

  @override
  String get closeShiftClosed => 'Closed';

  @override
  String get closeSignCash => 'Sign off difference';

  @override
  String get closeNoShifts => 'No counter shifts that day.';

  @override
  String get closeErrorsChecklistOpen =>
      'Some lines are still open. Fix them or sign them off first.';

  @override
  String get closeErrorsAlreadyClosed => 'This month is already closed.';

  @override
  String get closeErrorsNotClosed => 'This month is not closed.';

  @override
  String get closeErrorsNoteRequired =>
      'Write a note of at least 3 characters.';

  @override
  String get closeErrorsNothingToSign => 'Nothing to sign off on this line.';

  @override
  String get closeErrorsUnknownCheck => 'That line does not exist.';

  @override
  String get closeErrorsCannotSignOwnShift =>
      'You closed this shift, so someone else must sign off its difference.';

  @override
  String get closeErrorsAlreadySigned =>
      'This difference was already signed off.';

  @override
  String get closeErrorsSessionOpen => 'Close the shift first.';

  @override
  String get closeErrorsNoVariance => 'This shift has no cash difference.';

  @override
  String get closeErrorsStepUpRequired =>
      'Type your password again to do this.';

  @override
  String get tdsCertificateTitle => 'Certificate of tax deducted at source';

  @override
  String get tdsCertificateSub =>
      'On payments other than salary (working copy of Form 16A)';

  @override
  String get tdsCertificateDeductor => 'Deducted by';

  @override
  String get tdsCertificateDeductee => 'Deducted from';

  @override
  String tdsCertificatePeriod(String fy, String ay, String q) {
    return 'Financial year $fy (assessment year $ay), quarter $q';
  }

  @override
  String get tdsCertificateDate => 'Date';

  @override
  String get tdsCertificateSection => 'Section';

  @override
  String get tdsCertificatePaid => 'Amount paid';

  @override
  String get tdsCertificateRate => 'Rate';

  @override
  String get tdsCertificateTds => 'Tax deducted';

  @override
  String get tdsCertificateChallan => 'Deposited (BSR / challan / date)';

  @override
  String get tdsCertificateNotDeposited => 'Not deposited yet';

  @override
  String get tdsCertificateTotal => 'Total';

  @override
  String tdsCertificateUndeposited(String n) {
    return '$n deduction(s) above are not deposited yet.';
  }

  @override
  String get tdsCertificateNote =>
      'The official Part A is downloaded from the TRACES portal once the return is filed. Sign this copy as the deductor.';

  @override
  String get tdsCertificateSignature => 'Authorised signatory';

  @override
  String get gstworkTitle => 'GST workspace';

  @override
  String get gstworkSubtitle =>
      'What to file and when, your supplier statement against your books, invoices waiting for an e-invoice, and credit that may have to be paid back.';

  @override
  String get gstworkTabsCalendar => 'Filing calendar';

  @override
  String get gstworkTabsRecon => 'GSTR-2B check';

  @override
  String get gstworkTabsEinvoice => 'E-invoice window';

  @override
  String get gstworkTabsRule37 => 'Rule 37';

  @override
  String get gstworkStatusFiled => 'Filed';

  @override
  String get gstworkStatusUploaded => 'Uploaded, not filed';

  @override
  String get gstworkStatusOverdue => 'Overdue';

  @override
  String get gstworkStatusDue => 'Due soon';

  @override
  String get gstworkStatusUpcoming => 'Upcoming';

  @override
  String get gstworkCalendarTitle => 'Returns';

  @override
  String get gstworkCalendarQrmp =>
      'File GSTR-1 quarterly (quarterly return scheme)';

  @override
  String gstworkCalendarFor(String period) {
    return 'for $period';
  }

  @override
  String gstworkCalendarDue(String date) {
    return 'due $date';
  }

  @override
  String gstworkCalendarDaysLate(String n) {
    return '$n days late';
  }

  @override
  String gstworkCalendarDaysLeft(String n) {
    return '$n days left';
  }

  @override
  String get gstworkReconHelp =>
      'Download GSTR-2B as a JSON file from the GST portal and load it here. Each supplier invoice is matched to your purchase bills by supplier GSTIN and invoice number.';

  @override
  String get gstworkReconLoad => 'Load GSTR-2B (JSON)';

  @override
  String get gstworkReconPeriod => 'Return period';

  @override
  String get gstworkReconMatched => 'Matched';

  @override
  String get gstworkReconClaimable => 'Credit you can claim';

  @override
  String get gstworkReconAtRisk => 'Booked but not in the statement';

  @override
  String get gstworkReconNotAvailable => 'Marked not available';

  @override
  String get gstworkReconExceptions => 'Does not agree';

  @override
  String get gstworkReconNoneException =>
      'Everything in this statement agrees with your books.';

  @override
  String get gstworkReconNone => 'Load a statement to see the check.';

  @override
  String get gstworkReconAmountDiff => 'Amounts differ';

  @override
  String get gstworkReconUnmatched => 'Not in your books';

  @override
  String get gstworkReconAccepted => 'Accepted';

  @override
  String get gstworkReconQueried => 'Queried';

  @override
  String get gstworkReconAccept => 'Accept';

  @override
  String get gstworkReconQuery => 'Query supplier';

  @override
  String get gstworkReconNotInStatement =>
      'In your books for the month, not in the statement';

  @override
  String get gstworkReconIneligible => 'Credit marked not available';

  @override
  String get gstworkReconXlsxEmpty =>
      'No supplier documents were found in this Excel file.';

  @override
  String get gstworkReconXlsxLayout =>
      'This Excel file does not look like a GSTR-2B download. Use the portal Excel or JSON file.';

  @override
  String gstworkReconPreviewTitle(String name) {
    return 'Found in $name';
  }

  @override
  String gstworkReconFound(String invoices, String notes) {
    return '$invoices invoices and $notes credit notes.';
  }

  @override
  String gstworkReconFoundNoItc(String n) {
    return '$n documents are marked as no ITC available.';
  }

  @override
  String gstworkReconDebitSkipped(String n) {
    return '$n debit notes were left out. Enter them in the books by hand.';
  }

  @override
  String get gstworkReconPeriodFromName =>
      'Taken from the file name. Change it if it is wrong.';

  @override
  String get gstworkReconPeriodPick =>
      'The Excel file does not say which month it is for. Choose the month.';

  @override
  String get gstworkReconImportNow => 'Import statement';

  @override
  String get gstworkNotePrompt =>
      'What was decided? The note is kept with your name.';

  @override
  String get gstworkEinvoiceHelp =>
      'A business over the e-invoice turnover limit must report an invoice within 30 days of its date. After that it cannot be reported.';

  @override
  String get gstworkEinvoiceOff =>
      'E-invoicing is not switched on for this business.';

  @override
  String get gstworkEinvoiceNone => 'No invoice is waiting for an e-invoice.';

  @override
  String get gstworkEinvoiceExpired => 'Window closed';

  @override
  String gstworkEinvoiceLeft(String n) {
    return '$n days left';
  }

  @override
  String get gstworkRule37Help =>
      'Credit taken on a purchase must be paid back, with interest, if the supplier is not paid within 180 days of the invoice date. Bills past 120 days are shown as a warning.';

  @override
  String gstworkRule37Age(String n) {
    return '$n days old';
  }

  @override
  String get gstworkRule37Reverse => 'Reverse the credit';

  @override
  String get gstworkRule37Warning => 'Pay soon';

  @override
  String get gstworkRule37Total => 'Credit to reverse';

  @override
  String get gstworkRule37None => 'No unpaid bill is old enough to matter.';

  @override
  String get gstworkErrorsNotAGstr2b => 'That file is not a GSTR-2B statement.';

  @override
  String get gstworkErrorsEmptyStatement =>
      'The statement has no invoices in it.';

  @override
  String get gstworkErrorsPeriodRequired =>
      'The file does not say which period it is for.';

  @override
  String get gstworkErrorsNoStatement =>
      'No statement has been loaded for that period.';

  @override
  String get gstworkErrorsNotJson =>
      'The file could not be read. Download the JSON file from the portal again.';

  @override
  String get gstworkErrorsGstTreatmentReviewRequired =>
      'Historical zero-rate GST classifications need review before this return can be prepared.';

  @override
  String get gstworkErrorsGstItemFactsReviewRequired =>
      'Original HSN and unit evidence is missing for older documents. Accountant review is required before export.';

  @override
  String get gstworkErrorsGstAssetFactsReviewRequired =>
      'An older asset disposal lacks verified tax and buyer evidence. Review its original documents before export.';

  @override
  String gstworkLoadedRead(String igst, String cgst, String sgst) {
    return 'Credit read from the file: IGST $igst, CGST $cgst, SGST $sgst.';
  }

  @override
  String get gstworkLoadedAgrees =>
      'This agrees with the credit total in the file itself.';

  @override
  String gstworkLoadedDiffers(String igst, String cgst, String sgst) {
    return 'This does not agree with the credit total in the file (IGST $igst, CGST $cgst, SGST $sgst). Check the file is whole and the right month.';
  }

  @override
  String gstworkLoadedImports(String count, String igst) {
    return '$count bills of entry for imports (IGST $igst) are in the file. They have no supplier GSTIN, so they are not matched to bills: enter this credit in GSTR-3B table 4(A)(1).';
  }

  @override
  String get workcapTitle => 'Working capital';

  @override
  String get workcapSubtitle =>
      'What customers could owe you, when suppliers must be paid, cheques still to clear, where cash is heading, and the statement a bank asks for.';

  @override
  String get workcapTabsExposure => 'Credit exposure';

  @override
  String get workcapTabsSuppliers => 'Supplier due dates';

  @override
  String get workcapTabsCheques => 'Post-dated cheques';

  @override
  String get workcapTabsForecast => 'Cash forecast';

  @override
  String get workcapTabsPower => 'Bank statement';

  @override
  String get workcapTabsCommitments => 'Loans and purchases';

  @override
  String get workcapCustomer => 'Customer';

  @override
  String get workcapParty => 'Party';

  @override
  String get workcapNone => 'Nothing to show.';

  @override
  String get workcapExposureHelp =>
      'Bills owed, less receipts not yet set against a bill, plus orders accepted but not yet invoiced, against each customer\'s credit limit.';

  @override
  String get workcapExposureOwed => 'Owed';

  @override
  String get workcapExposureOverdue => 'Overdue';

  @override
  String get workcapExposureReceipts => 'Unapplied receipts';

  @override
  String get workcapExposureOrders => 'Orders open';

  @override
  String get workcapExposureTotal => 'Exposure';

  @override
  String get workcapExposureLimit => 'Limit';

  @override
  String workcapExposureOver(String amount) {
    return 'over by $amount';
  }

  @override
  String get workcapSuppliersHelp =>
      'What is owed to suppliers, by the week it falls due.';

  @override
  String get workcapSuppliersOverdue => 'Overdue';

  @override
  String get workcapSuppliersLater => 'Later';

  @override
  String get workcapSuppliersLate => 'Pay first';

  @override
  String get workcapChequesDirection => 'Cheque';

  @override
  String get workcapChequesReceived => 'Received';

  @override
  String get workcapChequesIssued => 'Issued';

  @override
  String get workcapChequesBank => 'Bank account';

  @override
  String get workcapChequesNo => 'Cheque no.';

  @override
  String get workcapChequesDate => 'Cheque date';

  @override
  String get workcapChequesAmount => 'Amount';

  @override
  String get workcapChequesAdd => 'Record cheque';

  @override
  String get workcapChequesStatusPending => 'Waiting';

  @override
  String get workcapChequesStatusCleared => 'Cleared';

  @override
  String get workcapChequesStatusBounced => 'Bounced';

  @override
  String get workcapChequesStatusCancelled => 'Cancelled';

  @override
  String get workcapChequesMarkCleared => 'Cleared';

  @override
  String get workcapChequesMarkBounced => 'Bounced';

  @override
  String get workcapChequesMarkCancelled => 'Cancel';

  @override
  String get workcapForecastOverdue => 'Overdue share that will come in (%)';

  @override
  String get workcapForecastOverdueHint =>
      'Not all overdue money arrives. 50 is a cautious start.';

  @override
  String get workcapForecastOpening => 'Cash and bank now';

  @override
  String workcapForecastShort(String week, String amount) {
    return 'Cash runs short in week $week: $amount';
  }

  @override
  String get workcapForecastOk => 'Cash stays positive';

  @override
  String get workcapForecastWeek => 'Week of';

  @override
  String get workcapForecastIn => 'Collections';

  @override
  String get workcapForecastOut => 'Supplier payments';

  @override
  String get workcapForecastCheques => 'Cheques';

  @override
  String get workcapForecastPayroll => 'Payroll';

  @override
  String get workcapForecastClosing => 'Cash at end';

  @override
  String get workcapForecastCommitments => 'Loans and purchases';

  @override
  String get workcapPowerMargin => 'Bank margin (%)';

  @override
  String get workcapPowerSanctioned => 'Sanctioned limit';

  @override
  String get workcapPowerStock => 'Stock at cost';

  @override
  String get workcapPowerReceivablesUnder90 => 'Receivables under 90 days';

  @override
  String get workcapPowerCreditors => 'Less: creditors';

  @override
  String get workcapPowerBase => 'Base for drawing power';

  @override
  String get workcapPowerDrawingPower => 'Drawing power';

  @override
  String get workcapPowerAllowed => 'Allowed (within the limit)';

  @override
  String get workcapPowerDrawn => 'Drawn from the bank';

  @override
  String get workcapPowerAvailable => 'Available';

  @override
  String get workcapPowerOverdrawn =>
      'The account is drawn above what is allowed.';

  @override
  String workcapPowerNote(String over) {
    return 'Receivables over 90 days ($over) are left out, as banks usually do. Check the margin and the exclusions with your bank.';
  }

  @override
  String get workcapErrorsChequeAlreadyRecorded =>
      'That cheque number is already recorded for this party.';

  @override
  String get workcapErrorsChequeNotPending =>
      'This cheque has already been settled.';

  @override
  String get workcapErrorsUnknownAccount =>
      'Pick a party and a bank account from the list.';

  @override
  String get workcapErrorsUntilNeedsRepeat =>
      'An end date only applies to a monthly commitment.';

  @override
  String get workcapErrorsUntilBeforeStart =>
      'The end date is before the first date.';

  @override
  String get workcapCommitHelp =>
      'Loan instalments, capital purchases and other known amounts that are not bills. The cash forecast counts them on their dates.';

  @override
  String get workcapCommitKind => 'Type';

  @override
  String get workcapCommitLoan => 'Loan instalment';

  @override
  String get workcapCommitCapex => 'Capital purchase';

  @override
  String get workcapCommitOther => 'Other';

  @override
  String get workcapCommitDirection => 'Direction';

  @override
  String get workcapCommitOut => 'Money going out';

  @override
  String get workcapCommitIn => 'Money coming in';

  @override
  String get workcapCommitName => 'Name';

  @override
  String get workcapCommitAmount => 'Amount';

  @override
  String get workcapCommitFirst => 'First date';

  @override
  String get workcapCommitRepeat => 'Repeats';

  @override
  String get workcapCommitOnce => 'Once';

  @override
  String get workcapCommitMonthly => 'Every month';

  @override
  String get workcapCommitUntil => 'Until';

  @override
  String get workcapCommitAdd => 'Add';

  @override
  String get workcapCommitStop => 'Stop';

  @override
  String get workcapCommitNone => 'Nothing added yet.';

  @override
  String get stockfinTitle => 'Stock finance';

  @override
  String get stockfinSubtitle =>
      'Slow stock that may be worth less than it cost, the provision it needs with a second person\'s approval, and stock and sales by store, GSTIN and channel.';

  @override
  String get stockfinTabsReview => 'Slow stock review';

  @override
  String get stockfinTabsProposals => 'Provision proposals';

  @override
  String get stockfinTabsCentres => 'Stores and channels';

  @override
  String get stockfinItem => 'Item';

  @override
  String get stockfinQty => 'Pieces';

  @override
  String get stockfinCost => 'Cost';

  @override
  String get stockfinBandsD91180 => '91 to 180 days (%)';

  @override
  String get stockfinBandsD181365 => '181 to 365 days (%)';

  @override
  String get stockfinBandsY12 => '1 to 2 years (%)';

  @override
  String get stockfinBandsY2plus => 'Over 2 years (%)';

  @override
  String get stockfinReviewHelp =>
      'A write-down is the gap between an item\'s cost and what it could sell for after selling costs. How long stock has sat does not value it down on its own: items the age bands single out are flagged here for someone to look at.';

  @override
  String get stockfinReviewSellingCost => 'Selling cost (%)';

  @override
  String get stockfinReviewPropose => 'Propose this provision';

  @override
  String get stockfinReviewStock => 'Stock at cost';

  @override
  String get stockfinReviewRequired => 'Provision needed';

  @override
  String get stockfinReviewAge => 'By age';

  @override
  String get stockfinReviewNrv => 'Below selling price';

  @override
  String get stockfinReviewWritedown => 'Write-down';

  @override
  String get stockfinReviewNone =>
      'Nothing needs a provision on these settings.';

  @override
  String get stockfinProposalsRequired => 'Needed';

  @override
  String get stockfinProposalsHeld => 'Held';

  @override
  String get stockfinProposalsChange => 'Entry';

  @override
  String get stockfinProposalsApprove => 'Approve and post';

  @override
  String get stockfinProposalsReject => 'Reject';

  @override
  String get stockfinProposalsOwn =>
      'You proposed this. Someone else must approve it.';

  @override
  String get stockfinProposalsNone => 'No proposals yet.';

  @override
  String get stockfinStatusPending => 'Waiting';

  @override
  String get stockfinStatusApproved => 'Posted';

  @override
  String get stockfinStatusRejected => 'Rejected';

  @override
  String get stockfinCentresStores => 'Stock by store';

  @override
  String get stockfinCentresSales => 'Sales this year by channel';

  @override
  String get stockfinCentresGstin => 'By GSTIN';

  @override
  String stockfinCentresBills(String n) {
    return '$n bills';
  }

  @override
  String get stockfinCentresStock => 'Stock';

  @override
  String get stockfinCentresSalesLabel => 'Sales';

  @override
  String get stockfinChannelsCounterWeb => 'Counter (web)';

  @override
  String get stockfinChannelsCounterDevice => 'Counter (device)';

  @override
  String get stockfinChannelsWholesale => 'Wholesale invoices';

  @override
  String get stockfinErrorsInvalidPercent =>
      'Percentages must be between 0 and 100.';

  @override
  String get stockfinErrorsWritedownAlreadyDecided =>
      'This proposal was already decided.';

  @override
  String get stockfinErrorsCannotApproveOwnWritedown =>
      'You proposed this, so someone else must approve it.';

  @override
  String get profitTitle => 'Profitability';

  @override
  String get profitSubtitle =>
      'From gross sales to operating profit, with each figure marked as booked, estimated or shared out.';

  @override
  String get profitByStyle => 'Design';

  @override
  String get profitByBrand => 'Brand';

  @override
  String get profitByItem => 'Item';

  @override
  String get profitBySize => 'Size';

  @override
  String get profitByCustomer => 'Customer';

  @override
  String get profitByStore => 'Store';

  @override
  String get profitByChannel => 'Channel';

  @override
  String get profitLinesGrossSales => 'Gross sales';

  @override
  String get profitLinesDiscounts => 'Less: discounts';

  @override
  String get profitLinesReturns => 'Less: returns';

  @override
  String get profitLinesNetSales => 'Net sales';

  @override
  String get profitLinesCostOfGoods => 'Less: cost of goods';

  @override
  String get profitLinesGrossMargin => 'Gross margin';

  @override
  String get profitLinesCommission => 'Less: agent commission';

  @override
  String get profitLinesContribution => 'Contribution';

  @override
  String get profitLinesOverhead => 'Less: overhead';

  @override
  String get profitLinesOperatingProfit => 'Operating profit';

  @override
  String get profitBasisDirect => 'From documents';

  @override
  String get profitBasisEstimated => 'Estimated';

  @override
  String get profitBasisAllocated => 'Shared out';

  @override
  String get profitMissingFreight => 'freight';

  @override
  String get profitMissingChannelFees => 'channel fees';

  @override
  String get profitMissingWastage => 'wastage';

  @override
  String profitNote(String missing) {
    return 'Cost of goods uses each item\'s standard cost. Commission uses the agent\'s rate on the invoice. Overhead is the period\'s operating expenses shared by net sales. Not yet counted per sale: $missing.';
  }

  @override
  String get profitPieces => 'Pieces';

  @override
  String get profitMarginPct => 'Margin';

  @override
  String profitLoyaltyFunded(String amount) {
    return 'Of the discounts, $amount was paid for by customers with loyalty points.';
  }

  @override
  String get profitCostingTitle => 'Cost of goods from';

  @override
  String get profitCostingStandard => 'Item standard cost';

  @override
  String get profitCostingActual => 'What the goods cost';

  @override
  String get profitCostingLot => 'Cost of the lots sold';

  @override
  String profitCostingCoverage(String pct) {
    return '$pct% of sales have a booked cost; the rest use the standard cost.';
  }

  @override
  String get profitBridgeTitle => 'From sales to profit, step by step';

  @override
  String get profitBridgeGrossSales => 'Gross sales';

  @override
  String get profitBridgeDiscounts => 'Less: discounts';

  @override
  String get profitBridgeReturns => 'Less: returns';

  @override
  String get profitBridgeNetSales => 'Net sales';

  @override
  String get profitBridgeCogsActual =>
      'Less: cost of goods, from what the goods cost';

  @override
  String get profitBridgeCogsEstimated =>
      'Less: cost of goods, estimated at standard cost';

  @override
  String get profitBridgeGrossMargin => 'Gross margin';

  @override
  String get profitBridgeCommission => 'Less: agent commission';

  @override
  String get profitBridgeContribution => 'Contribution';

  @override
  String get profitBridgeOverhead => 'Less: overhead';

  @override
  String get profitBridgeOperatingProfit => 'Operating profit';

  @override
  String get profitFreightNone =>
      'No lorry receipt with freight is linked to this period\'s invoices, so outward freight is not counted.';

  @override
  String profitFreightCoverage(String pct, String amount) {
    return '$pct% of this period\'s sales have freight on a lorry receipt ($amount in all). Freight is shown here and is not taken off the margin.';
  }

  @override
  String get stepUpTitle => 'Confirm it is you';

  @override
  String get stepUpHelp =>
      'This action is high risk. Type your password again to go on. It stays open for five minutes.';

  @override
  String get stepUpConfirm => 'Confirm';

  @override
  String get controlsTitle => 'Internal controls';

  @override
  String get controlsSubtitle =>
      'Who can both do and approve, journals that look unusual, dealings with related parties, and a regular look at who has access.';

  @override
  String get controlsTabsSod => 'Conflicting rights';

  @override
  String get controlsTabsJournals => 'Unusual journals';

  @override
  String get controlsTabsRelated => 'Related parties';

  @override
  String get controlsTabsAccess => 'Access review';

  @override
  String controlsSodHelp(String n) {
    return '$n people checked. Each badge is a pair of rights one person holds that lets them do something and approve it themselves. Owners hold most of these by design.';
  }

  @override
  String get controlsSodNone => 'Nobody holds a conflicting pair.';

  @override
  String get controlsSodPairsBooks => 'Posts and approves entries';

  @override
  String get controlsSodPairsSales => 'Sells and approves sales';

  @override
  String get controlsSodPairsStock => 'Edits and approves stock';

  @override
  String get controlsSodPairsPayroll => 'Edits and approves payroll';

  @override
  String get controlsSodPairsExpenses => 'Claims and approves expenses';

  @override
  String get controlsSodPairsSupplierBank =>
      'Buys and approves supplier bank changes';

  @override
  String get controlsSodPairsPartyBank =>
      'Edits parties and approves bank changes';

  @override
  String get controlsSodPairsBank => 'Handles the bank and posts entries';

  @override
  String get controlsSodPairsAccess => 'Manages users and approves entries';

  @override
  String controlsJournalsHelp(String checked, String flagged) {
    return '$checked manual journals this year checked, $flagged flagged.';
  }

  @override
  String get controlsJournalsNone => 'No journal looks unusual.';

  @override
  String get controlsJournalsFlagsRound => 'Round sum';

  @override
  String get controlsJournalsFlagsWeekend => 'Sunday';

  @override
  String get controlsJournalsFlagsBackdated => 'Entered long after its date';

  @override
  String get controlsJournalsFlagsAfterHours => 'Entered at night';

  @override
  String get controlsJournalsFlagsCashOrBank => 'Touches cash or bank';

  @override
  String get controlsJournalsFlagsDuplicate => 'Repeated';

  @override
  String get controlsRelatedMark =>
      'Mark a customer or supplier as a related party';

  @override
  String get controlsRelatedAdd => 'Mark';

  @override
  String get controlsRelatedHint =>
      'A director, a relative or a group company. Everything booked against them this year is listed here.';

  @override
  String controlsRelatedVouchers(String n) {
    return '$n entries';
  }

  @override
  String get controlsRelatedDebit => 'Debit';

  @override
  String get controlsRelatedCredit => 'Credit';

  @override
  String get controlsRelatedRemove => 'Unmark';

  @override
  String get controlsRelatedNone => 'No related party is marked.';

  @override
  String get controlsAccessNever => 'No access review has been done';

  @override
  String controlsAccessOverdue(String n) {
    return 'Last review $n days ago';
  }

  @override
  String controlsAccessRecent(String n) {
    return 'Reviewed $n days ago';
  }

  @override
  String get controlsAccessStart => 'Start a review';

  @override
  String get controlsAccessComplete => 'Complete the review';

  @override
  String get controlsAccessOpen => 'Review in progress: decide on each person';

  @override
  String get controlsAccessKeep => 'Keep';

  @override
  String get controlsAccessChange => 'Change role';

  @override
  String get controlsAccessRemove => 'Remove';

  @override
  String get controlsAccessNotePrompt => 'What should change, and why?';

  @override
  String controlsAccessDone(String when, String by, String n) {
    return 'Review done $when (started by $by); $n people to change or remove.';
  }

  @override
  String get controlsErrorsReviewOpen => 'A review is already in progress.';

  @override
  String get controlsErrorsReviewClosed => 'This review is already complete.';

  @override
  String get controlsErrorsReviewIncomplete => 'Decide on every person first.';

  @override
  String get controlsErrorsNoteRequired =>
      'Write a note of at least 3 characters.';

  @override
  String get reconTitle => 'Reconciliation';

  @override
  String get reconSubtitle =>
      'Check a customer\'s or supplier\'s statement against your ledger. Matching is done by rules; what does not match becomes an exception with a reason, an owner and a history.';

  @override
  String get reconHelp =>
      'Paste or upload the lines of their statement. An amount is positive when it adds to what is owed (to you for a customer, by you for a supplier) and negative when it reduces it.';

  @override
  String get reconKind => 'Statement from a';

  @override
  String get reconCustomer => 'Customer';

  @override
  String get reconSupplier => 'Supplier';

  @override
  String get reconParty => 'Name';

  @override
  String get reconFrom => 'From';

  @override
  String get reconTo => 'To';

  @override
  String get reconPaste => 'Paste the lines of their statement';

  @override
  String get reconPasteHint =>
      'Commas or tabs between the columns. With a header row (date, document number, debit, credit, balance) the columns are found by name. Without one, the order is date, reference, amount, description, and an amount is positive when it adds to what is owed.';

  @override
  String get reconStart => 'Match';

  @override
  String reconRows(String n) {
    return '$n lines read';
  }

  @override
  String get reconRuns => 'Reconciliations';

  @override
  String get reconNone => 'No reconciliation yet.';

  @override
  String get reconOpen => 'Open';

  @override
  String get reconClosed => 'Closed';

  @override
  String get reconOpenStatus => 'In progress';

  @override
  String reconExceptionsCount(String n) {
    return '$n to look at';
  }

  @override
  String get reconBack => 'Back to the list';

  @override
  String get reconClose => 'Close the reconciliation';

  @override
  String get reconOursTotal => 'Your ledger';

  @override
  String get reconTheirsTotal => 'Their statement';

  @override
  String get reconDifference => 'Difference';

  @override
  String get reconAgeing => 'Exceptions by age (30 / 60 / 90 / over)';

  @override
  String reconExceptions(String n) {
    return 'Exceptions ($n)';
  }

  @override
  String get reconNoExceptions => 'Everything is matched or written off.';

  @override
  String get reconMatchPicked => 'Match the ticked ones';

  @override
  String get reconRequestWriteoff => 'Ask to write off the ticked ones';

  @override
  String get reconReasonPrompt =>
      'Reason code (timing, missing_document, wrong_amount, duplicate, disputed, bank_charge, other)';

  @override
  String get reconWriteoffNote => 'Why is this being written off?';

  @override
  String get reconSideOurs => 'Yours';

  @override
  String get reconSideTheirs => 'Theirs';

  @override
  String reconAge(String n) {
    return '$n days old';
  }

  @override
  String get reconReason => 'Reason';

  @override
  String get reconOwner => 'Owner';

  @override
  String get reconReasonsTiming => 'Timing';

  @override
  String get reconReasonsMissingDocument => 'Missing document';

  @override
  String get reconReasonsWrongAmount => 'Wrong amount';

  @override
  String get reconReasonsDuplicate => 'Duplicate';

  @override
  String get reconReasonsDisputed => 'Disputed';

  @override
  String get reconReasonsBankCharge => 'Bank charge';

  @override
  String get reconReasonsOther => 'Other';

  @override
  String get reconWriteoffs => 'Write-offs';

  @override
  String get reconWstatusPending => 'Waiting';

  @override
  String get reconWstatusApproved => 'Approved';

  @override
  String get reconWstatusRejected => 'Rejected';

  @override
  String get reconOwnRequest =>
      'You asked for this. Someone else must approve.';

  @override
  String get reconApprove => 'Approve and post';

  @override
  String get reconReject => 'Reject';

  @override
  String get reconMatched => 'Matched';

  @override
  String get reconUnmatch => 'Undo';

  @override
  String get reconRulesReference => 'Same reference';

  @override
  String get reconRulesAmountDate => 'Same amount and date';

  @override
  String get reconRulesOneToMany => 'One against several';

  @override
  String get reconRulesManyToOne => 'Several against one';

  @override
  String get reconRulesManual => 'By hand';

  @override
  String get reconRulesAgainstBill => 'Credit note against the bill';

  @override
  String get reconHistory => 'History';

  @override
  String get reconEventsStarted => 'Started';

  @override
  String get reconEventsMatched => 'Matched by hand';

  @override
  String get reconEventsUnmatched => 'Match undone';

  @override
  String get reconEventsAnnotated => 'Exception updated';

  @override
  String get reconEventsWriteoffRequested => 'Write-off asked';

  @override
  String get reconEventsWriteoffApproved => 'Write-off approved';

  @override
  String get reconEventsWriteoffRejected => 'Write-off rejected';

  @override
  String get reconEventsClosed => 'Closed';

  @override
  String get reconEventsBulkAssigned => 'Assigned all open exceptions';

  @override
  String get reconEventsProposals => 'Draft entries made';

  @override
  String get reconEventsProposalAccepted => 'Draft entry marked done';

  @override
  String get reconEventsProposalDismissed => 'Draft entry dismissed';

  @override
  String get reconEventsProposalDraft => 'Draft entry put back';

  @override
  String get reconErrorsItemsNotOpen =>
      'Some of those records are already matched or written off.';

  @override
  String get reconErrorsNeedBothSides =>
      'Tick at least one of yours and one of theirs.';

  @override
  String get reconErrorsInvalidReason => 'Pick a reason from the list.';

  @override
  String get reconErrorsRunClosed => 'This reconciliation is closed.';

  @override
  String get reconErrorsExceptionsNeedOwner =>
      'Every exception needs a reason and an owner before closing.';

  @override
  String get reconErrorsCannotApproveOwnWriteoff =>
      'You asked for this write-off, so someone else must approve it.';

  @override
  String get reconErrorsWriteoffAlreadyDecided =>
      'This write-off was already decided.';

  @override
  String get reconErrorsItemsChanged =>
      'Those records changed since the request.';

  @override
  String get reconErrorsStatementOutsidePeriod =>
      'A statement line falls outside the selected reconciliation period.';

  @override
  String get reconErrorsStatementTotalsMismatch =>
      'Statement opening plus the pasted movements does not equal its closing balance. Check the signs and missing lines.';

  @override
  String get reconErrorsReconBooksChanged =>
      'The ledger changed after this reconciliation was prepared. Start a fresh reconciliation using the current books.';

  @override
  String get reconErrorsReconBalanceNotReady =>
      'Resolve unexplained balances and proposed corrections before review.';

  @override
  String get reconErrorsReconWriteoffsPending =>
      'Approve or reject every pending write-off before closing.';

  @override
  String get reconErrorsCannotReviewOwnReconciliation =>
      'Another authorised accountant or owner must review this balance reconciliation. You prepared it.';

  @override
  String get reconErrorsInvalidOwner =>
      'Choose an active member of this business as the exception owner.';

  @override
  String reconErrorsExceptionsNeedOwnerCount(String missing, String total) {
    return '$missing of $total open exceptions still need a reason or an owner. Assign them individually or use Assign all open exceptions.';
  }

  @override
  String get reconErrorsSupplierRunsOnly =>
      'Draft entries are made for supplier reconciliations only.';

  @override
  String get reconErrorsDoneNoteRequired =>
      'Say how it was done: a voucher number or a short note.';

  @override
  String get reconErrorsReasonRequired => 'Give a reason for dismissing it.';

  @override
  String get reconBalanceTitle => 'Balance reconciliation';

  @override
  String get reconBalanceStatementOpening => 'Their statement opening balance';

  @override
  String get reconBalanceStatementClosing => 'Their statement closing balance';

  @override
  String get reconBalanceLedgerOpening =>
      'Ledger opening balance at preparation';

  @override
  String get reconBalanceLedgerClosing =>
      'Ledger closing balance at preparation';

  @override
  String get reconBalanceOpeningDifference => 'Opening balance difference';

  @override
  String get reconBalanceBalanceDifference =>
      'Closing balance difference (theirs less yours)';

  @override
  String get reconBalanceTimingAdjustment =>
      'Add / deduct: explained timing items';

  @override
  String get reconBalanceProposedAdjustment =>
      'Add / deduct: proposed book corrections';

  @override
  String get reconBalanceApprovedAdjustment =>
      'Add / deduct: approved write-offs';

  @override
  String get reconBalanceMatchingDifference =>
      'Difference within matched groups';

  @override
  String get reconBalanceUnexplained => 'Unexplained balance difference';

  @override
  String get reconBalanceDateWindow => 'Matching date window (days)';

  @override
  String get reconBalanceTolerance => 'Matching amount tolerance (INR)';

  @override
  String get reconBalanceInputHint =>
      'Enter the opening and closing balances printed on their statement, including zero where appropriate. Use positive amounts for customer receivables or supplier payables, negative for advances. Opening plus all pasted movements must equal closing. The date window and tolerance propose matches only; they do not approve differences.';

  @override
  String get reconBalanceReviewHint =>
      'A reason and owner explain responsibility, not balance agreement. Timing items remain outstanding. Proposed corrections do not change the books. Approved write-offs have separate journal approvals. If books change after preparation, start a fresh reconciliation. A separate reviewer signs off balance reconciliations.';

  @override
  String get reconBalanceNotProvided => 'Not recorded';

  @override
  String get reconBalancePreparedBy => 'Prepared by';

  @override
  String get reconBalanceReviewedBy => 'Reviewed by';

  @override
  String get reconBalanceNote =>
      'Explanation / bill, return, claim or freight reference';

  @override
  String get reconBalanceStatusTransactionOnly =>
      'Transaction matching only: balance not confirmed';

  @override
  String get reconBalanceStatusBooksChanged => 'Books changed: prepare again';

  @override
  String get reconBalanceStatusNeedsReview => 'Differences need review';

  @override
  String get reconBalanceStatusTimingDifferences =>
      'Explained timing differences remain';

  @override
  String get reconBalanceStatusAgreed => 'Balances agree';

  @override
  String get reconBalanceStatusAdjustmentsApproved =>
      'Adjustments approved: verify posting period';

  @override
  String get reconBalanceLedgerMovement => 'Ledger movements in period';

  @override
  String get reconBalanceStatementMovement => 'Statement movements in period';

  @override
  String get reconBalanceMovementDifference =>
      'Movement difference (yours less theirs)';

  @override
  String get reconBalanceExplainedClosing =>
      'Explained closing, including proposed items';

  @override
  String get reconBulkReason => 'Reason for all open exceptions';

  @override
  String get reconBulkOwner => 'Owner for all open exceptions';

  @override
  String get reconApplyAllOpen => 'Assign all open exceptions';

  @override
  String get scenTitle => 'What-if planning';

  @override
  String get scenSubtitle =>
      'Try a hire, a new shop, a price change or a loan against the last twelve months of your books, and see the year ahead as a worst, expected and best case.';

  @override
  String get scenNow => 'Last 12 months';

  @override
  String get scenWorst => 'Worst';

  @override
  String get scenExpected => 'Expected';

  @override
  String get scenBest => 'Best';

  @override
  String scenBaselineHelp(String from, String to) {
    return 'Starting point, taken from your books for $from to $to.';
  }

  @override
  String get scenBaseSales => 'Sales';

  @override
  String get scenBaseCostOfGoods => 'Cost of goods';

  @override
  String get scenBaseOperatingCost => 'Running costs';

  @override
  String get scenBaseCash => 'Cash and bank';

  @override
  String get scenBaseReceivableDays => 'Days to collect';

  @override
  String get scenBasePayableDays => 'Days to pay';

  @override
  String get scenBaseStockDays => 'Days of stock';

  @override
  String get scenBaseGrossMarginPct => 'Gross margin';

  @override
  String get scenBaseWorkingCapitalDays => 'Working capital days';

  @override
  String get scenAddChange => 'Add a change';

  @override
  String get scenEmpty =>
      'Add one or more changes and give each a worst, expected and best value. The year ahead updates as you type.';

  @override
  String get scenRemoveChange => 'Remove';

  @override
  String get scenRun => 'Run the numbers';

  @override
  String get scenName => 'Scenario name';

  @override
  String get scenSave => 'Save scenario';

  @override
  String get scenSaved => 'Saved scenarios';

  @override
  String get scenDelete => 'Delete';

  @override
  String get scenKindsHire => 'Hire people';

  @override
  String get scenKindsStore => 'Open a shop';

  @override
  String get scenKindsPrice => 'Change prices';

  @override
  String get scenKindsDiscount => 'Change discounts';

  @override
  String get scenKindsSupplier => 'Supplier cost change';

  @override
  String get scenKindsCredit => 'Change credit terms';

  @override
  String get scenKindsLoan => 'Take a loan';

  @override
  String get scenKindsDemand => 'Demand change';

  @override
  String get scenKindsStock => 'Change stock holding';

  @override
  String get scenFieldsCount => 'Number of people';

  @override
  String get scenFieldsMonthlyCost => 'Monthly cost each';

  @override
  String get scenFieldsStartMonth => 'Starts in month (1 to 12)';

  @override
  String get scenFieldsYearlySalesPerHire => 'Yearly sales each brings';

  @override
  String get scenFieldsCapex => 'Set-up spend';

  @override
  String get scenFieldsMonthlyRent => 'Monthly rent';

  @override
  String get scenFieldsMonthlyStaff => 'Monthly staff cost';

  @override
  String get scenFieldsMonthlySales => 'Monthly sales at full speed';

  @override
  String get scenFieldsRampMonths => 'Months to reach full speed';

  @override
  String get scenFieldsChangePct => 'Price change (%)';

  @override
  String get scenFieldsVolumeChangePct => 'Sales volume change (%)';

  @override
  String get scenFieldsExtraDiscountPct => 'Extra discount (%)';

  @override
  String get scenFieldsVolumeUpliftPct => 'Sales volume change (%)';

  @override
  String get scenFieldsCostChangePct => 'Cost change (%)';

  @override
  String get scenFieldsReceivableDaysChange => 'Days to collect, change';

  @override
  String get scenFieldsPayableDaysChange => 'Days to pay, change';

  @override
  String get scenFieldsAmount => 'Loan amount';

  @override
  String get scenFieldsRatePct => 'Interest rate (% a year)';

  @override
  String get scenFieldsTenureMonths => 'Months to repay';

  @override
  String get scenFieldsCapexSpend => 'Spend funded by the loan';

  @override
  String get scenFieldsSalesChangePct => 'Sales change (%)';

  @override
  String get scenFieldsStockDaysChange => 'Days of stock, change';

  @override
  String get scenRowsSales => 'Sales';

  @override
  String get scenRowsGrossMargin => 'Gross margin';

  @override
  String get scenRowsOperatingCost => 'Running costs';

  @override
  String get scenRowsInterest => 'Interest';

  @override
  String get scenRowsProfit => 'Profit';

  @override
  String get scenRowsCapex => 'Set-up spend';

  @override
  String get scenRowsWorkingCapital => 'Money tied up (more is a use of cash)';

  @override
  String get scenRowsCashChange => 'Change in cash';

  @override
  String get scenRowsClosingCash => 'Cash at year end';

  @override
  String get scenErrorsInvalidAdjustments =>
      'Add between 1 and 20 valid changes.';

  @override
  String get scenErrorsScenarioNameTaken =>
      'A scenario with that name already exists.';

  @override
  String get scenScenario => 'Scenario';

  @override
  String get scenUnsaved => 'Unsaved scenario';

  @override
  String get scenNew => 'New';

  @override
  String get scenDuplicate => 'Duplicate';

  @override
  String get scenCompare => 'Compare';

  @override
  String get scenExport => 'Export';

  @override
  String get scenSaveScenario => 'Save scenario';

  @override
  String get scenNameHint => 'Give it a name to save it';

  @override
  String scenCopyOf(String name) {
    return 'Copy of $name';
  }

  @override
  String get scenRow => 'Item';

  @override
  String get scenInput => 'Input';

  @override
  String get scenDifference => 'Difference';

  @override
  String get scenProfitWord => 'profit';

  @override
  String get scenGroupsWorkforce => 'Workforce';

  @override
  String get scenGroupsPricing => 'Pricing and demand';

  @override
  String get scenGroupsCosts => 'Costs';

  @override
  String get scenGroupsFinance => 'Finance';

  @override
  String get scenGroupsGrowth => 'Growth';

  @override
  String get scenUnitsPeople => 'people';

  @override
  String get scenUnitsMonth => 'month';

  @override
  String get scenUnitsDays => 'days';

  @override
  String get exportsTitle => 'Exports';

  @override
  String get exportsSubtitle =>
      'Shipping bills and bank realisation, duty-credit scrips with their rates, and the refund when inputs are taxed higher than the goods.';

  @override
  String get exportsTabsShipments => 'Shipments';

  @override
  String get exportsTabsIncentive => 'Incentive rates';

  @override
  String get exportsTabsScrips => 'Scrips';

  @override
  String get exportsTabsInverted => 'Inverted duty refund';

  @override
  String get exportsInvoice => 'Invoice';

  @override
  String get exportsShippingBill => 'Shipping bill';

  @override
  String get exportsInvoiceValue => 'Invoice value';

  @override
  String get exportsRealised => 'Money received';

  @override
  String get exportsDueBy => 'Due by';

  @override
  String get exportsStatus => 'Status';

  @override
  String get exportsBrc => 'Realisation certificate';

  @override
  String exportsPending(String amount) {
    return '$amount to come';
  }

  @override
  String exportsDaysLeft(String n) {
    return '$n days left';
  }

  @override
  String exportsDaysLate(String n) {
    return '$n days late';
  }

  @override
  String get exportsEdit => 'Update';

  @override
  String get exportsSave => 'Save';

  @override
  String get exportsCancel => 'Cancel';

  @override
  String get exportsDelete => 'Delete';

  @override
  String get exportsStatusesRealised => 'Realised';

  @override
  String get exportsStatusesOpen => 'Open';

  @override
  String get exportsStatusesDueSoon => 'Due soon';

  @override
  String get exportsStatusesOverdue => 'Overdue';

  @override
  String get exportsShipmentsHelp =>
      'The bank must receive the money, and issue its certificate, within nine months of the shipment. Update each shipment as the shipping bill and the money arrive.';

  @override
  String get exportsShipmentsEmpty =>
      'No export invoices yet. Invoices to an overseas buyer or a special economic zone appear here.';

  @override
  String get exportsShippingBillNo => 'Shipping bill number';

  @override
  String get exportsShippingBillDate => 'Shipping bill date';

  @override
  String get exportsPortCode => 'Port code';

  @override
  String get exportsBrcNo => 'Realisation certificate number';

  @override
  String get exportsBrcDate => 'Realisation certificate date';

  @override
  String get exportsRealisedAmount => 'Money received so far';

  @override
  String get exportsScheme => 'Scheme';

  @override
  String get exportsEarned => 'Incentive earned';

  @override
  String exportsUncovered(String n) {
    return '$n invoices have no rate for some goods';
  }

  @override
  String get exportsShippedOn => 'Shipped on';

  @override
  String get exportsValue => 'Value';

  @override
  String get exportsMissing => 'No rate for';

  @override
  String get exportsRatesTitle => 'Rates you have entered';

  @override
  String get exportsRatesHelp =>
      'Enter each rate from the government notification, with the date it starts. A shipment earns the rate in force on its shipping bill date, and the longest matching heading wins. No rates are built in, so a gap shows as a gap.';

  @override
  String get exportsHsnPrefix => 'Tariff heading starts with';

  @override
  String get exportsRatePct => 'Rate (%)';

  @override
  String get exportsFrom => 'From';

  @override
  String get exportsTo => 'To';

  @override
  String get exportsAddRate => 'Add rate';

  @override
  String get exportsUsable => 'Scrip balance you can still use';

  @override
  String exportsLapsed(String amount) {
    return '$amount lapsed unused';
  }

  @override
  String get exportsScrip => 'Scrip';

  @override
  String get exportsValidUntil => 'Valid until';

  @override
  String get exportsAmount => 'Amount';

  @override
  String get exportsUsed => 'Used';

  @override
  String get exportsBalance => 'Balance';

  @override
  String get exportsExpired => 'Expired';

  @override
  String get exportsUseScrip => 'Use';

  @override
  String get exportsUsedOn => 'Used on';

  @override
  String get exportsPurpose => 'Used for';

  @override
  String get exportsScripNo => 'Scrip number';

  @override
  String get exportsIssuedOn => 'Issued on';

  @override
  String get exportsAddScrip => 'Add scrip';

  @override
  String get exportsOutputRate => 'Rate on your sales (%)';

  @override
  String get exportsWork => 'Work it out';

  @override
  String get exportsInvertedHelp =>
      'When what you buy is taxed higher than what you sell, the extra tax paid on inputs can be claimed back. This works out the claim as the sales at the lower rate times the input credit over total turnover, less the tax paid on those sales. It is a working to check against your return, not a filed claim.';

  @override
  String get exportsInvertedInvertedTurnover => 'Sales at the lower rate';

  @override
  String get exportsInvertedAdjustedTurnover => 'Total turnover';

  @override
  String get exportsInvertedInputsBought => 'Inputs bought at a higher rate';

  @override
  String get exportsInvertedNetItc => 'Input credit on those inputs';

  @override
  String get exportsInvertedItcShare =>
      'Share of the credit that belongs to those sales';

  @override
  String get exportsInvertedTaxPayableOnInverted => 'Tax paid on those sales';

  @override
  String get exportsInvertedRefund => 'Refund you can work towards';

  @override
  String get exportsErrorsNotAnExport =>
      'This invoice is not an export or special economic zone sale.';

  @override
  String get exportsErrorsRealisedTooHigh =>
      'The money received is more than the invoice value.';

  @override
  String get exportsErrorsBrcBeforeShipment =>
      'The certificate date is before the shipping bill date.';

  @override
  String get exportsErrorsInvalidScheme => 'Choose RoDTEP or RoSCTL.';

  @override
  String get exportsErrorsInvalidDates =>
      'The end date is before the start date.';

  @override
  String get exportsErrorsRateOverlaps =>
      'A rate for this heading already covers some of these dates.';

  @override
  String get exportsErrorsInvalidAmount => 'Enter an amount above zero.';

  @override
  String get exportsErrorsScripExists =>
      'A scrip with this number already exists.';

  @override
  String get exportsErrorsUsedBeforeIssue =>
      'The scrip was not issued yet on that date.';

  @override
  String get exportsErrorsScripExpired => 'The scrip had expired on that date.';

  @override
  String get exportsErrorsScripBalanceLow =>
      'The scrip does not have that much left.';

  @override
  String get exportsErrorsInvalidRate => 'Enter a rate between 0 and 40.';

  @override
  String get ownerregTitle => 'Registers and ratios';

  @override
  String get ownerregSubtitle =>
      'Daily and monthly registers, this year against last, profit by design, brand or party, stock cover, vendors and what is still to come.';

  @override
  String get ownerregTabsSales => 'Sales register';

  @override
  String get ownerregTabsPurchases => 'Purchase register';

  @override
  String get ownerregTabsStock => 'Stock register';

  @override
  String get ownerregTabsYears => 'This year and last';

  @override
  String get ownerregTabsVersus => 'Sales against purchases';

  @override
  String get ownerregTabsProfit => 'Profit by';

  @override
  String get ownerregTabsRatios => 'Stock ratios';

  @override
  String get ownerregTabsVendors => 'Vendors';

  @override
  String get ownerregTabsBacklog => 'Orders to come';

  @override
  String get ownerregHelpSales =>
      'Sales net of returns, by day or month, from invoices and counter bills.';

  @override
  String get ownerregHelpPurchases =>
      'Purchases net of returns to suppliers, by day or month.';

  @override
  String get ownerregHelpStock =>
      'Pieces in and out of goods stock, with the running balance.';

  @override
  String get ownerregHelpYears =>
      'Each month of the year against the same month of the year before.';

  @override
  String get ownerregHelpVersus =>
      'What was sold and what was bought each month, and how much of sales purchases made up.';

  @override
  String get ownerregHelpProfit =>
      'Sales, cost at each piece\'s standard cost, and margin. Services are left to the books.';

  @override
  String get ownerregHelpRatios =>
      'Days of cover at the recent pace, share of stock that has sold, and how many sizes are in stock for each design.';

  @override
  String get ownerregHelpVendors =>
      'Rate per piece, promised and actual lead time, how much of each order came, and what went back.';

  @override
  String get ownerregHelpBacklog =>
      'Purchase orders not fully received, with days late.';

  @override
  String get ownerregFrom => 'From';

  @override
  String get ownerregTo => 'To';

  @override
  String get ownerregAsOf => 'As on';

  @override
  String get ownerregYear => 'Year (date within it)';

  @override
  String get ownerregGrain => 'By';

  @override
  String get ownerregDay => 'Day';

  @override
  String get ownerregMonth => 'Month';

  @override
  String get ownerregGroup => 'Group by';

  @override
  String get ownerregDays => 'Days looked back';

  @override
  String get ownerregDimsDesign => 'Design';

  @override
  String get ownerregDimsItem => 'Item';

  @override
  String get ownerregDimsBrand => 'Brand';

  @override
  String get ownerregDimsCategory => 'Category';

  @override
  String get ownerregDimsParty => 'Customer';

  @override
  String get ownerregTotal => 'Total';

  @override
  String get ownerregOpening => 'Opening';

  @override
  String get ownerregEmpty => 'Nothing in this period.';

  @override
  String get ownerregColsPeriod => 'Period';

  @override
  String get ownerregColsPieces => 'Pieces';

  @override
  String get ownerregColsAmount => 'Amount';

  @override
  String get ownerregColsPieceIn => 'In';

  @override
  String get ownerregColsPieceOut => 'Out';

  @override
  String get ownerregColsBalance => 'Balance';

  @override
  String get ownerregColsMonth => 'Month';

  @override
  String get ownerregColsSales => 'Sales';

  @override
  String get ownerregColsSalesLastYear => 'Sales last year';

  @override
  String get ownerregColsSalesGrowthPct => 'Sales growth';

  @override
  String get ownerregColsPurchases => 'Purchases';

  @override
  String get ownerregColsPurchasesLastYear => 'Purchases last year';

  @override
  String get ownerregColsPurchasesGrowthPct => 'Purchases growth';

  @override
  String get ownerregColsDifference => 'Difference';

  @override
  String get ownerregColsPurchasePctOfSales => 'Purchases as % of sales';

  @override
  String get ownerregColsName => 'Name';

  @override
  String get ownerregColsCost => 'Cost';

  @override
  String get ownerregColsMargin => 'Margin';

  @override
  String get ownerregColsMarginPct => 'Margin %';

  @override
  String get ownerregColsDesign => 'Design';

  @override
  String get ownerregColsBrand => 'Brand';

  @override
  String get ownerregColsStock => 'In stock';

  @override
  String get ownerregColsSold => 'Sold';

  @override
  String get ownerregColsCoverDays => 'Days of cover';

  @override
  String get ownerregColsSellThroughPct => 'Sold of available';

  @override
  String get ownerregColsSizeAvailabilityPct => 'Sizes in stock';

  @override
  String get ownerregColsFlag => 'Note';

  @override
  String get ownerregColsSupplier => 'Supplier';

  @override
  String get ownerregColsBought => 'Bought';

  @override
  String get ownerregColsRatePerPiece => 'Rate per piece';

  @override
  String get ownerregColsPromisedDays => 'Promised days';

  @override
  String get ownerregColsActualDays => 'Actual days';

  @override
  String get ownerregColsFillRatePct => 'Order filled';

  @override
  String get ownerregColsLateOrders => 'Late orders';

  @override
  String get ownerregColsReturnedPct => 'Returned';

  @override
  String get ownerregColsNumber => 'Order';

  @override
  String get ownerregColsExpectedOn => 'Expected';

  @override
  String get ownerregColsPendingQty => 'Pieces to come';

  @override
  String get ownerregColsPendingValue => 'Value to come';

  @override
  String get ownerregColsDaysLate => 'Days late';

  @override
  String get ownerregFlagsOk => '';

  @override
  String get ownerregFlagsNotSelling => 'Not selling';

  @override
  String get ownerregFlagsBrokenSizes => 'Sizes missing';

  @override
  String get ownerregFlagsSoldOut => 'Sold out';

  @override
  String get ownerregErrorsInvalidDates =>
      'The end date is before the start date.';

  @override
  String get ownerregErrorsRangeTooLong =>
      'Choose a period of up to two years and a bit.';

  @override
  String get ownerregErrorsInvalidYear => 'Choose a year from 2000 to 2100.';

  @override
  String get ownerregErrorsInvalidDays => 'Choose between 7 and 365 days.';

  @override
  String get commsTitle => 'Communication centre';

  @override
  String get commsSubtitle =>
      'Every message the business sends, in one place: wording by language, who agreed to hear from you, what is waiting, what went, what it cost.';

  @override
  String get commsTabsLog => 'Messages';

  @override
  String get commsTabsSend => 'Send';

  @override
  String get commsTabsTemplates => 'Wording';

  @override
  String get commsTabsConsent => 'Consent';

  @override
  String get commsTabsSettings => 'Settings';

  @override
  String get commsChannel => 'Channel';

  @override
  String get commsChannelsWhatsapp => 'WhatsApp';

  @override
  String get commsChannelsSms => 'SMS';

  @override
  String get commsChannelsEmail => 'Email';

  @override
  String get commsChannelsPush => 'App notification';

  @override
  String get commsStatusesQueued => 'Waiting';

  @override
  String get commsStatusesSent => 'Sent';

  @override
  String get commsStatusesDelivered => 'Delivered';

  @override
  String get commsStatusesFailed => 'Failed';

  @override
  String get commsStatusesSkipped => 'Not sent';

  @override
  String get commsStatusesAttempting => 'Sending';

  @override
  String get commsStatusesUncertain => 'Delivery needs review';

  @override
  String get commsReasonsOptedOut => 'They opted out';

  @override
  String get commsReasonsNoMarketingConsent => 'No marketing consent';

  @override
  String get commsReasonsAttemptExpiredReviewRequired =>
      'Delivery confirmation was interrupted. Check the provider before sending again.';

  @override
  String get commsReasonsResultPersistenceFailedReviewRequired =>
      'The provider may have accepted this message. Delivery evidence needs review before any resend.';

  @override
  String get commsReasonsSendOutcomeUnknown =>
      'The delivery outcome is unknown. Check with the provider before sending again.';

  @override
  String get commsCategoriesMarketing => 'Marketing';

  @override
  String get commsCategoriesSecurity => 'Security code';

  @override
  String get commsEventsBillSent => 'Bill to customer';

  @override
  String get commsEventsPaymentReminder => 'Payment reminder';

  @override
  String get commsEventsAppointment => 'Appointment';

  @override
  String get commsEventsToken => 'Token';

  @override
  String get commsEventsTrialReady => 'Trial ready';

  @override
  String get commsEventsDelivery => 'Delivery';

  @override
  String get commsEventsRepairStatus => 'Repair or alteration status';

  @override
  String get commsEventsOrderUpdate => 'Order update';

  @override
  String get commsEventsDailySalesOwner => 'Daily sales to owner';

  @override
  String get commsEventsScheduledSummary => 'Scheduled summary';

  @override
  String get commsEventsBackupStatus => 'Backup status';

  @override
  String get commsEventsCreditException => 'Credit limit exceeded';

  @override
  String get commsEventsAbsentEmployee => 'Employee absent';

  @override
  String get commsEventsPayrollPaid => 'Salary paid';

  @override
  String get commsEventsOtpLogin => 'Sign-in code';

  @override
  String get commsEventsPromo => 'Offer or campaign';

  @override
  String commsReportHelp(String cost) {
    return 'This month: $cost spent on messages.';
  }

  @override
  String get commsDeliveredPct => 'Delivered';

  @override
  String get commsCost => 'Cost';

  @override
  String get commsStatusFilter => 'Show';

  @override
  String get commsAll => 'All';

  @override
  String get commsSendNow => 'Send what is waiting';

  @override
  String get commsProcessed => 'Waiting messages were sent.';

  @override
  String get commsEmpty => 'No messages yet.';

  @override
  String get commsWhen => 'When';

  @override
  String get commsEvent => 'Event';

  @override
  String get commsTo => 'To';

  @override
  String get commsMessage => 'Message';

  @override
  String get commsStatus => 'Status';

  @override
  String commsAttempts(String n) {
    return 'Tried $n times';
  }

  @override
  String get commsSendHelp =>
      'Raise an event for a number or email. The wording for the event goes out on every channel that has some and that the person has not opted out of.';

  @override
  String get commsPhone => 'Mobile number';

  @override
  String get commsEmail => 'Email';

  @override
  String get commsParams => 'Details';

  @override
  String get commsParamsHint =>
      'name=value pairs separated by commas, such as name=Asha, amount=5,000';

  @override
  String get commsQueue => 'Queue the message';

  @override
  String get commsQueuedNote =>
      'Queued. It goes out at the next run or when you send what is waiting.';

  @override
  String commsTemplatesHelp(String name) {
    return 'The wording for each event on each channel. Put the details in curly brackets, such as $name. When there is no wording in the person\'s language, the English wording is used.';
  }

  @override
  String get commsEdit => 'Edit';

  @override
  String get commsLanguage => 'Language';

  @override
  String get commsLanguageHint => 'Such as en or hi';

  @override
  String get commsSubject => 'Subject (email)';

  @override
  String commsPlaceholdersHint(String name, String amount, String shop) {
    return 'Details in curly brackets, such as $name and $amount; $shop is always filled in';
  }

  @override
  String get commsSaveTemplate => 'Save wording';

  @override
  String get commsConsentHelp =>
      'Marketing messages go only to people who agreed. Anyone who has opted out gets nothing except sign-in codes. A reply of STOP records an opt-out on every channel.';

  @override
  String get commsContact => 'Mobile or email';

  @override
  String get commsMarketing => 'Agreed to marketing';

  @override
  String get commsOptedOut => 'Opted out';

  @override
  String get commsYes => 'Yes';

  @override
  String get commsAgreesMarketing => 'Agrees to marketing messages';

  @override
  String get commsSaveConsent => 'Save';

  @override
  String get commsRecordStop => 'Record STOP';

  @override
  String get commsSettingsHelp =>
      'What each message costs you, for the cost report; where the owner\'s messages go; and how many times a failed message is tried.';

  @override
  String get commsSettingsCostWhatsappUtility =>
      'WhatsApp, service message (Rs)';

  @override
  String get commsSettingsCostWhatsappMarketing =>
      'WhatsApp, marketing message (Rs)';

  @override
  String get commsSettingsCostSms => 'SMS (Rs)';

  @override
  String get commsSettingsCostEmail => 'Email (Rs)';

  @override
  String get commsSettingsCostPush => 'App notification (Rs)';

  @override
  String get commsSettingsOwnerPhone => 'Owner\'s mobile';

  @override
  String get commsSettingsOwnerEmail => 'Owner\'s email';

  @override
  String get commsSettingsMaxAttempts => 'Tries before giving up';

  @override
  String get commsSave => 'Save';

  @override
  String get commsSaved => 'Saved.';

  @override
  String get commsErrorsMissingParam =>
      'The wording needs a detail you did not give. Check the details against the curly brackets.';

  @override
  String get commsErrorsInvalidContact =>
      'That mobile number or email is not valid.';

  @override
  String get commsErrorsNoTemplate =>
      'There is no wording for this event on that channel.';

  @override
  String get commsErrorsUnknownEvent => 'That event is not known.';

  @override
  String get commsErrorsTemplateTooLong =>
      'An SMS can be up to 480 characters.';

  @override
  String get commsErrorsUnknownAccount => 'That customer was not found.';

  @override
  String get commsAutoTitle => 'Messages sent by themselves';

  @override
  String get commsAutoHelp =>
      'Tick the moments that should message the customer without anyone pressing send. Everything else stays manual.';

  @override
  String get commsAutoInvoiceIssued =>
      'When an invoice is made, send it to the customer';

  @override
  String get commsAutoPaymentReceived =>
      'When money is received, thank the customer';

  @override
  String get commsAutoOrderDispatched =>
      'When goods are sent on a challan, tell the customer';

  @override
  String get commsAutoPayrollPaid => 'When salaries are paid, tell each person';

  @override
  String get commsAutoCreditException =>
      'When a sale goes past a credit limit, tell the owner';

  @override
  String get commsAutoPaymentReminders =>
      'Remind customers about overdue bills, once a week';

  @override
  String get commsAutoApprovalDue =>
      'Remind customers when goods on approval are due back';

  @override
  String get receivingClaimsMoved =>
      'Short and damaged goods are now chased from the claims board, with an owner and a deadline for each.';

  @override
  String get receivingClaimsOpen => 'Open supplier claims';

  @override
  String get receivingTitle => 'Receiving and inspection';

  @override
  String get receivingSubtitle =>
      'Goods waiting to be passed, and what suppliers owe for goods that came short, damaged or went back.';

  @override
  String get receivingShort => 'Short';

  @override
  String get receivingDamaged => 'Damaged';

  @override
  String get receivingHold => 'On hold';

  @override
  String get receivingRecord =>
      'Record goods that came short or damaged, or are held for inspection';

  @override
  String get receivingHoldTitle => 'Goods on quality hold';

  @override
  String get receivingHoldHelp =>
      'Held goods are in the building but not for sale. Pass what is good (it goes into stock and can be billed) and reject what is not (it goes back to the supplier).';

  @override
  String get receivingNoHold => 'Nothing is waiting for inspection.';

  @override
  String get receivingReceipt => 'Receipt';

  @override
  String get receivingItem => 'Item';

  @override
  String get receivingOnHold => 'On hold';

  @override
  String get receivingPass => 'Pass';

  @override
  String get receivingReject => 'Reject';

  @override
  String get receivingDecide => 'Record';

  @override
  String get receivingFrom => 'From';

  @override
  String get receivingTo => 'To';

  @override
  String receivingClaimsTitle(String total) {
    return 'Owed by suppliers $total';
  }

  @override
  String get receivingClaimsHelp =>
      'Goods that came short, came damaged or went back, valued at the receipt rate.';

  @override
  String get receivingNoClaims => 'No claims in this period.';

  @override
  String receivingShortN(String n) {
    return 'Short $n';
  }

  @override
  String receivingDamagedN(String n) {
    return 'Damaged $n';
  }

  @override
  String receivingReturnedN(String n) {
    return 'Sent back $n';
  }

  @override
  String get receivingErrorsChallanMismatch =>
      'The challan quantity must equal accepted, short, damaged and held goods together.';

  @override
  String get receivingErrorsMoreThanOnHold => 'That is more than is on hold.';

  @override
  String get receivingErrorsMoreThanUnbilled =>
      'That is more than has not yet been billed.';

  @override
  String get receivingErrorsReceiptHasReturns =>
      'This receipt has had goods sent back and cannot be cancelled.';

  @override
  String get receivingErrorsUnknownReceiptLine =>
      'That line is not on the receipt.';

  @override
  String get receivingErrorsQtyMustBePositive => 'Enter a quantity above zero.';

  @override
  String get receivingUseBands =>
      'Fill the MRP and sale rate from the mark-up bands';

  @override
  String get receivingDefect => 'Fault';

  @override
  String get receivingDefectsStitching => 'Stitching';

  @override
  String get receivingDefectsFabric => 'Fabric';

  @override
  String get receivingDefectsColour => 'Colour';

  @override
  String get receivingDefectsSize => 'Size';

  @override
  String get receivingDefectsPrint => 'Print';

  @override
  String get receivingDefectsPacking => 'Packing';

  @override
  String get receivingDefectsOther => 'Other';

  @override
  String get countSheetTitle => 'Count sheet';

  @override
  String get countSheetSpotCheck => 'Spot check: stock is not adjusted';

  @override
  String get countSheetNoDesign => 'Other items';

  @override
  String get countSheetItem => 'Item';

  @override
  String get countSheetBarcode => 'Barcode';

  @override
  String get countSheetColour => 'Colour';

  @override
  String get countSheetSize => 'Size';

  @override
  String get countSheetBooks => 'Books';

  @override
  String get countSheetCounted => 'Counted';

  @override
  String get countSheetCountedBy => 'Counted by';

  @override
  String get countSheetCheckedBy => 'Checked by';

  @override
  String get stockAuditTitle => 'Stock audit';

  @override
  String get stockAuditSubtitle =>
      'How well the books matched the shelves in each count, and what is found short again and again.';

  @override
  String get stockAuditFrom => 'From';

  @override
  String get stockAuditTo => 'To';

  @override
  String get stockAuditShow => 'Show';

  @override
  String get stockAuditEmpty => 'No counts in this period.';

  @override
  String get stockAuditCount => 'Count';

  @override
  String get stockAuditStore => 'Store';

  @override
  String get stockAuditShort => 'Short';

  @override
  String get stockAuditExcess => 'Excess';

  @override
  String get stockAuditNet => 'Net';

  @override
  String get stockAuditAccuracy => 'Books right';

  @override
  String get stockAuditTotal => 'Total';

  @override
  String get stockAuditSpotCheck => 'spot check';

  @override
  String get stockAuditRepeated => 'Short in more than one count';

  @override
  String stockAuditInCounts(String n) {
    return 'in $n counts';
  }

  @override
  String stockAuditShortN(String n) {
    return '$n short';
  }

  @override
  String get distributionTitle => 'Branches and share-out';

  @override
  String get distributionSubtitle =>
      'Stores side by side, and new stock shared between them by demand, ratio or fixed numbers.';

  @override
  String get distributionFrom => 'From';

  @override
  String get distributionTo => 'To';

  @override
  String get distributionCompare => 'Stores compared';

  @override
  String get distributionStore => 'Store';

  @override
  String get distributionHeadOffice => 'head office';

  @override
  String get distributionSales => 'Sales';

  @override
  String get distributionShare => 'Share of sales';

  @override
  String get distributionPieces => 'Pieces';

  @override
  String get distributionBills => 'Bills';

  @override
  String get distributionAvgBill => 'Average bill';

  @override
  String get distributionStock => 'Stock';

  @override
  String get distributionStockValue => 'Stock value';

  @override
  String get distributionCover => 'Days of cover';

  @override
  String get distributionTotal => 'Total';

  @override
  String get distributionEmpty => 'No stores to compare yet.';

  @override
  String get distributionShareOut => 'Share new stock between stores';

  @override
  String get distributionShareOutHelp =>
      'Choose the store the stock is in, the item and how many pieces. Nothing moves until you send it; then each store gets a transfer to receive.';

  @override
  String get distributionFromStore => 'Stock is in';

  @override
  String get distributionItem => 'Item';

  @override
  String get distributionBy => 'Share by';

  @override
  String get distributionByDemand => 'What each store sold lately';

  @override
  String get distributionByRatio => 'A ratio';

  @override
  String get distributionByFixed => 'Fixed pieces';

  @override
  String get distributionDaysLooked => 'Days of sales to look at';

  @override
  String get distributionWeight => 'share';

  @override
  String get distributionPiecesEach => 'pieces';

  @override
  String get distributionPropose => 'Show the share-out';

  @override
  String get distributionDispatch => 'Send as transfers';

  @override
  String get distributionSent => 'Sent. Packing slips:';

  @override
  String get distributionErrorsNoDestinations =>
      'There is no other store to send to.';

  @override
  String get distributionErrorsQtyMustBeWhole =>
      'Pieces must be whole numbers above zero.';

  @override
  String get distributionErrorsNoLines =>
      'Choose an item and the number of pieces.';

  @override
  String get transferSlipTitle => 'Transfer slip';

  @override
  String get transferSlipTransporter => 'Transporter';

  @override
  String get transferSlipVehicle => 'Vehicle';

  @override
  String get transferSlipItem => 'Item';

  @override
  String get transferSlipSent => 'Sent';

  @override
  String get transferSlipReceived => 'Received';

  @override
  String get transferSlipTotal => 'Total';

  @override
  String get transferSlipPackedBy => 'Packed by';

  @override
  String get transferSlipReceivedBy => 'Received by';

  @override
  String chequePrintHelp(String bank) {
    return 'Fills a cheque leaf for $bank. Put the leaf in the printer face up as you would a letter and print one copy on plain paper first to check the fit.';
  }

  @override
  String get chequePrintAdjust =>
      'To move everything, add dx and dy in millimetres to the address (for example ?dx=2&dy=-3). Add crossed=1 for an A/C Payee crossing.';

  @override
  String get chequePrintLink => 'Print cheque';

  @override
  String get envelopePrintHelp =>
      'Prints the address on a standard 220 by 110 mm envelope. Feed the envelope in landscape.';

  @override
  String get envelopePrintPhone => 'Phone';

  @override
  String parcelLabelsHelp(String n) {
    return '$n labels, one for each carton.';
  }

  @override
  String get parcelLabelsTo => 'To';

  @override
  String get parcelLabelsFrom => 'From';

  @override
  String parcelLabelsCarton(String i, String n) {
    return 'Carton $i of $n';
  }

  @override
  String get parcelLabelsLink => 'Parcel labels';

  @override
  String get travelRegisterTitle => 'Travel claims';

  @override
  String get travelRegisterSubtitle =>
      'Trips claimed by each person: how many, how far and what was paid. Each trip sits on an ordinary expense claim.';

  @override
  String get travelRegisterFrom => 'From';

  @override
  String get travelRegisterTo => 'To';

  @override
  String get travelRegisterShow => 'Show';

  @override
  String get travelRegisterEmpty => 'No trips claimed in this period.';

  @override
  String travelRegisterSummary(String trips, String km) {
    return '$trips trips, $km km';
  }

  @override
  String travelRegisterDays(String n) {
    return '$n days away';
  }

  @override
  String get travelRegisterTotal => 'Total';

  @override
  String get travelRegisterClaims => 'Expense claims';

  @override
  String get inquiriesTitle => 'Inquiry log';

  @override
  String get inquiriesSubtitle =>
      'Questions asked at the counter that may turn into work, each with a day to follow up.';

  @override
  String get inquiriesName => 'Customer';

  @override
  String get inquiriesPhone => 'Mobile';

  @override
  String get inquiriesKind => 'About';

  @override
  String get inquiriesNote => 'What they asked';

  @override
  String get inquiriesFollowUp => 'Follow up on';

  @override
  String get inquiriesAdd => 'Add inquiry';

  @override
  String get inquiriesStatus => 'Status';

  @override
  String get inquiriesDue => 'Due';

  @override
  String get inquiriesOutcome => 'What came of it';

  @override
  String get inquiriesClose => 'Close';

  @override
  String get inquiriesEmpty => 'No inquiries yet.';

  @override
  String get inquiriesKindsRepair => 'Repair';

  @override
  String get inquiriesKindsTailoring => 'Tailoring';

  @override
  String get inquiriesKindsProduct => 'A product';

  @override
  String get inquiriesKindsOrder => 'An order';

  @override
  String get inquiriesKindsOther => 'Something else';

  @override
  String get inquiriesStatusesOpen => 'Open';

  @override
  String get inquiriesStatusesConverted => 'Became a job';

  @override
  String get inquiriesStatusesClosed => 'Closed';

  @override
  String get inquiriesErrorsFollowUpBeforeInquiry =>
      'The follow-up day is before the inquiry.';

  @override
  String get inquiriesErrorsOutcomeRequired =>
      'Say what came of it before closing.';

  @override
  String get inquiriesErrorsInquiryClosed => 'This inquiry is already closed.';

  @override
  String get serviceCustomersTitle => 'Repair and tailoring customers';

  @override
  String get serviceCustomersSubtitle =>
      'What each customer paid up front and still sits with you, and what is left to collect on work that is ready.';

  @override
  String get serviceCustomersHeld => 'Held for them';

  @override
  String get serviceCustomersDue => 'To collect';

  @override
  String get serviceCustomersEmpty => 'No repairs or tailoring orders yet.';

  @override
  String get serviceCustomersKindsRepair => 'repair';

  @override
  String get serviceCustomersKindsTailoring => 'tailoring';

  @override
  String get consignmentSalesTitle => 'Shop-in-shop sales';

  @override
  String get consignmentSalesSubtitle =>
      'Goods billed from consignment stock, grouped the way you ask.';

  @override
  String get consignmentSalesFrom => 'From';

  @override
  String get consignmentSalesTo => 'To';

  @override
  String get consignmentSalesBy => 'Group by';

  @override
  String get consignmentSalesShow => 'Show';

  @override
  String get consignmentSalesEmpty => 'Nothing billed in this period.';

  @override
  String get consignmentSalesPieces => 'Pieces';

  @override
  String get consignmentSalesValue => 'Value';

  @override
  String get consignmentSalesReturned => 'Returned';

  @override
  String get consignmentSalesTotal => 'Total';

  @override
  String get consignmentSalesDimsMonth => 'Month';

  @override
  String get consignmentSalesDimsDate => 'Day';

  @override
  String get consignmentSalesDimsConsignee => 'Consignee';

  @override
  String get consignmentSalesDimsBrand => 'Brand';

  @override
  String get consignmentSalesDimsCategory => 'Category';

  @override
  String get consignmentSalesDimsItem => 'Item';

  @override
  String get consignmentSalesDimsDiscount => 'Discount below MRP';

  @override
  String get bandsTitle => 'Mark-up bands';

  @override
  String get bandsSubtitle =>
      'From each cost upward, the MRP and the two sale rates come off a band. Receipts fill them in for you.';

  @override
  String get bandsHelp =>
      'Each band starts at a cost and applies up to the next band. The MRP is the cost plus the mark-up, rounded up to a price ending in 9. The first mark-down gives the usual sale rate, the second the lower rate for sales and clearance.';

  @override
  String get bandsFrom => 'From cost';

  @override
  String get bandsMarkup => 'Mark-up %';

  @override
  String get bandsMarkdown1 => 'Sale rate: % off MRP';

  @override
  String get bandsMarkdown2 => 'Lower rate: % off MRP';

  @override
  String get bandsAdd => 'Add band';

  @override
  String get bandsRemove => 'Remove band';

  @override
  String get bandsSave => 'Save bands';

  @override
  String get bandsSaved => 'Saved.';

  @override
  String get bandsTryCost => 'Try a cost';

  @override
  String bandsResult(String mrp, String sale1, String sale2) {
    return 'MRP $mrp, sale rate $sale1, lower rate $sale2.';
  }

  @override
  String get bandsNoBand => 'No band starts at or below this cost.';

  @override
  String get bandsErrorsDuplicateBand => 'Two bands start at the same cost.';

  @override
  String get bandsErrorsInvalidBand =>
      'Check the numbers: costs and mark-ups cannot be negative, and a mark-down is at most 90%.';

  @override
  String get bandsErrorsSecondMarkdownSmaller =>
      'The lower rate cannot be smaller off than the usual sale rate.';

  @override
  String get bandsErrorsTooManyBands => 'Up to 20 bands.';

  @override
  String get relabelTitle => 'Re-labelling';

  @override
  String get relabelSubtitle =>
      'Rename or re-price items already in stock on one voucher; the old values are kept and the barcodes stay the same.';

  @override
  String get relabelHelp =>
      'Pick each item and fill only what changes. Labels already on the goods keep scanning. Print fresh labels afterwards from the labels page.';

  @override
  String get relabelItem => 'Item';

  @override
  String get relabelName => 'New name';

  @override
  String get relabelColour => 'Colour';

  @override
  String get relabelSize => 'Size';

  @override
  String get relabelMrp => 'MRP';

  @override
  String get relabelSaleRate => 'Sale rate';

  @override
  String get relabelReason => 'Why';

  @override
  String get relabelAddItem => 'Add an item';

  @override
  String get relabelRemove => 'Remove';

  @override
  String get relabelSave => 'Record the change';

  @override
  String relabelDone(String number) {
    return 'Recorded as $number.';
  }

  @override
  String get relabelPrintLabels => 'Print labels';

  @override
  String get relabelHistory => 'Earlier vouchers';

  @override
  String relabelItems(String n) {
    return '$n items';
  }

  @override
  String get relabelErrorsNothingChanged =>
      'Nothing is different from what the item has now.';

  @override
  String get relabelErrorsItemNameTaken =>
      'Another item already has that name.';

  @override
  String get relabelErrorsItemTwice => 'An item can be on a voucher only once.';

  @override
  String get relabelErrorsNameRequired => 'A name cannot be empty.';

  @override
  String get relabelErrorsInvalidAmount => 'Enter an amount above zero.';

  @override
  String boxLabelHelp(String n) {
    return '$n box labels, each listing the whole consignment. To reprint one box, add ?box=3 to the address.';
  }

  @override
  String boxLabelBox(String i, String n) {
    return 'Box $i of $n';
  }

  @override
  String get boxLabelPieces => 'Pieces in the consignment';

  @override
  String get boxLabelFrom => 'From';

  @override
  String get boxLabelPackedBy => 'Packed by';

  @override
  String get boxLabelLink => 'Box labels';

  @override
  String get processLocksTitle => 'Lock by document kind';

  @override
  String get processLocksSubtitle =>
      'Close one kind of document up to a date without locking the whole period.';

  @override
  String get processLocksHelp =>
      'Nothing of that kind can be made, dated on or before the date you choose. Other kinds, and later dates, stay open.';

  @override
  String get processLocksKind => 'Document kind';

  @override
  String get processLocksLockedUpTo => 'Locked up to';

  @override
  String get processLocksLock => 'Lock';

  @override
  String get processLocksOpen => 'Open again';

  @override
  String get processLocksErrorsInvalidDocType =>
      'That kind of document is not known.';

  @override
  String get resetStockTitle => 'Reset physical stock';

  @override
  String get resetStockSubtitle =>
      'Bring a store\'s stock to zero so it can be counted from scratch.';

  @override
  String get resetStockHelp =>
      'This makes one stock adjustment that takes the books\' stock of the goods you choose to zero (and brings negative stock up to zero). Nothing is deleted: the adjustment keeps what was held and your reason. You will be asked for your password.';

  @override
  String get resetStockStore => 'Store';

  @override
  String get resetStockWhich => 'Which goods';

  @override
  String get resetStockAll => 'All goods';

  @override
  String get resetStockBrand => 'One brand';

  @override
  String get resetStockCategory => 'One category';

  @override
  String get resetStockDesign => 'One design';

  @override
  String get resetStockPick => 'Choose';

  @override
  String get resetStockReason => 'Why';

  @override
  String get resetStockSure => 'I understand this changes the books\' stock';

  @override
  String get resetStockGo => 'Reset to zero';

  @override
  String resetStockDone(String items, String pieces) {
    return 'Reset: $items items, $pieces pieces adjusted.';
  }

  @override
  String get resetStockErrorsScopeRequired => 'Choose which goods to reset.';

  @override
  String get resetStockErrorsNothingToReset =>
      'There are no goods in that choice.';

  @override
  String get resetStockErrorsUnknownWarehouse => 'That store was not found.';

  @override
  String get resetStockErrorsStepUpRequired =>
      'Confirm your password to continue.';

  @override
  String get postingCheckTitle => 'Stock posting check';

  @override
  String get postingCheckSubtitle =>
      'Every sale should have taken exactly its pieces out of stock. This lists the ones that did not.';

  @override
  String postingCheckClean(String n) {
    return 'All $n sales checked took out exactly their pieces.';
  }

  @override
  String postingCheckDiffering(String n, String checked) {
    return '$n of $checked sales took out a different number of pieces than they sold.';
  }

  @override
  String get postingCheckDocument => 'Document';

  @override
  String get postingCheckDate => 'Date';

  @override
  String get postingCheckExpected => 'Sold';

  @override
  String get postingCheckMoved => 'Taken out';

  @override
  String get postingCheckKindsSalesInvoice => 'invoice';

  @override
  String get postingCheckKindsPosBill => 'counter bill';

  @override
  String get slabCheckTitle => 'GST slab exceptions';

  @override
  String get slabCheckSubtitle =>
      'Garments and footwear pay GST by the value of each piece. This lists sales charged a rate that value does not call for.';

  @override
  String get slabCheckFrom => 'From';

  @override
  String get slabCheckTo => 'To';

  @override
  String get slabCheckShow => 'Show';

  @override
  String slabCheckClean(String n) {
    return 'All $n slab-rated lines were charged the right rate.';
  }

  @override
  String slabCheckSummary(String n, String checked, String over, String under) {
    return '$n of $checked lines have the wrong rate: $over charged too much, $under too little.';
  }

  @override
  String get slabCheckDocument => 'Document';

  @override
  String get slabCheckItem => 'Item';

  @override
  String get slabCheckPieceValue => 'Value of a piece';

  @override
  String get slabCheckCharged => 'Charged';

  @override
  String get slabCheckExpected => 'Should be';

  @override
  String get slabCheckDifference => 'Tax over or under';

  @override
  String get storeResultsTitle => 'Store results';

  @override
  String get storeResultsSubtitle =>
      'Each store with its sales, gross margin and share of the expenses.';

  @override
  String get storeResultsFrom => 'From';

  @override
  String get storeResultsTo => 'To';

  @override
  String get storeResultsShow => 'Show';

  @override
  String get storeResultsStore => 'Store';

  @override
  String get storeResultsSales => 'Sales';

  @override
  String get storeResultsMargin => 'Gross margin';

  @override
  String get storeResultsExpenses => 'Expenses';

  @override
  String get storeResultsResult => 'Result';

  @override
  String storeResultsUnallocated(String total) {
    return 'Expenses with no rule, left out: $total';
  }

  @override
  String get storeResultsRules => 'How each expense is spread';

  @override
  String get storeResultsNoRules =>
      'No rules yet. Pick an expense and how to spread it.';

  @override
  String get storeResultsAccount => 'Expense';

  @override
  String get storeResultsSpreadBy => 'Spread by';

  @override
  String get storeResultsSave => 'Save rule';

  @override
  String get storeResultsRemove => 'Remove';

  @override
  String get storeResultsBasisSales => 'Sales';

  @override
  String get storeResultsBasisStock => 'Stock value';

  @override
  String get storeResultsBasisEqual => 'Equal shares';

  @override
  String get storeResultsBasisFixed => 'Percentages you type';

  @override
  String get storeResultsErrorsNotAnExpenseAccount =>
      'Only expense accounts can be spread.';

  @override
  String get storeResultsErrorsSharesMustTotal100 =>
      'The percentages must add up to 100.';

  @override
  String get gstComplianceTitle => 'GST compliance';

  @override
  String get gstComplianceSubtitle =>
      'Supplier statements, credit to give back, the annual working and sign-off before a return goes up.';

  @override
  String get gstComplianceSupplier => 'Supplier';

  @override
  String get gstComplianceDoc => 'Document';

  @override
  String get gstComplianceDocs => 'Documents';

  @override
  String get gstComplianceTax => 'Tax';

  @override
  String get gstComplianceFy => 'Financial year starting';

  @override
  String get gstComplianceTabsTwoA => 'GSTR-2A';

  @override
  String get gstComplianceTabsRule37a => 'Rule 37A';

  @override
  String get gstComplianceTabsAnnual => 'Annual working';

  @override
  String get gstComplianceTabsApprovals => 'Return approval';

  @override
  String get gstComplianceTwoALoad => 'Load a GSTR-2A file';

  @override
  String get gstComplianceTwoAHint =>
      'The JSON file downloaded from the GST portal.';

  @override
  String get gstComplianceTwoAPeriod => 'Month';

  @override
  String gstComplianceTwoASummary(
    String a,
    String b,
    String only,
    String diff,
    String nf,
  ) {
    return '$a documents in 2A, $b in 2B. $only are in 2A only, $diff differ in amount, $nf suppliers have not filed GSTR-3B.';
  }

  @override
  String get gstComplianceTwoANotFiled =>
      'Suppliers who have not filed GSTR-3B';

  @override
  String get gstComplianceTwoAOnly2A => 'In 2A but not yet in 2B';

  @override
  String gstComplianceTwoAOnly2B(String n) {
    return '$n documents are in 2B but not in 2A.';
  }

  @override
  String gstComplianceTwoADiffer(String n) {
    return '$n documents differ in amount between 2A and 2B.';
  }

  @override
  String get gstComplianceTwoANeed =>
      'Load a 2A file and a 2B file for the same month to compare them.';

  @override
  String get gstComplianceR37Account => 'Book the reversal to';

  @override
  String gstComplianceR37Due(String date) {
    return 'Credit is due back by $date';
  }

  @override
  String gstComplianceR37Watch(String date) {
    return 'Watch list until $date';
  }

  @override
  String gstComplianceR37Totals(String risk, String rev) {
    return 'At risk $risk. Already given back $rev.';
  }

  @override
  String get gstComplianceR37Status => 'Supplier';

  @override
  String get gstComplianceR37SNotFiled => 'Has not filed 3B';

  @override
  String get gstComplianceR37SNotIn2a => 'Not in 2A';

  @override
  String get gstComplianceR37SFiled => 'Filed';

  @override
  String get gstComplianceR37Reverse => 'Reverse credit';

  @override
  String get gstComplianceR37Reclaim => 'Claim again';

  @override
  String get gstComplianceR37Reclaimed => 'Claimed again';

  @override
  String get gstComplianceR37None => 'No bills need attention for this year.';

  @override
  String get gstComplianceAnnualRate => 'Composition rate %';

  @override
  String gstComplianceAnnualNineC(String fy) {
    return 'GSTR-9C working for $fy';
  }

  @override
  String get gstComplianceAnnualLine => 'Line';

  @override
  String get gstComplianceAnnualBooks => 'Books';

  @override
  String get gstComplianceAnnualReturns => 'Tax documents';

  @override
  String get gstComplianceAnnualDiff => 'Difference';

  @override
  String get gstComplianceAnnualKTurnover => 'Turnover';

  @override
  String get gstComplianceAnnualKOutputTax => 'Tax payable';

  @override
  String get gstComplianceAnnualKInputCredit => 'Input credit';

  @override
  String get gstComplianceAnnualWhyAdvancesAndAdjustments =>
      'advances and adjustments';

  @override
  String get gstComplianceAnnualWhyUnbilledOrDeemedSupplies =>
      'unbilled or deemed supplies';

  @override
  String get gstComplianceAnnualWhyDiscountsPostedToJournal =>
      'discounts posted by journal';

  @override
  String get gstComplianceAnnualWhyExemptOrNilSupplies =>
      'exempt or nil supplies';

  @override
  String get gstComplianceAnnualWhyRateOrTaxPostedByJournal =>
      'tax posted by journal';

  @override
  String get gstComplianceAnnualWhyAdvanceTaxOnReceipts =>
      'tax on advance receipts';

  @override
  String get gstComplianceAnnualWhyReverseChargeLiability => 'reverse charge';

  @override
  String get gstComplianceAnnualWhyCreditReversed => 'credit reversed';

  @override
  String get gstComplianceAnnualWhyCreditNotClaimed => 'credit not claimed';

  @override
  String get gstComplianceAnnualWhyIneligibleCredit => 'ineligible credit';

  @override
  String get gstComplianceAnnualWhyJournalAdjustments => 'journal adjustments';

  @override
  String gstComplianceAnnualGstr4(String fy, String rate) {
    return 'GSTR-4 summary for $fy at $rate%';
  }

  @override
  String get gstComplianceAnnualQuarter => 'Quarter';

  @override
  String get gstComplianceAnnualTurnover => 'Turnover';

  @override
  String get gstComplianceAnnualTotal => 'Year';

  @override
  String get gstComplianceAnnualInward => 'Purchases';

  @override
  String get gstComplianceAnnualBills => 'Bills';

  @override
  String get gstComplianceAnnualTaxable => 'Taxable value';

  @override
  String get gstComplianceAnnualInRegistered => 'From registered suppliers';

  @override
  String get gstComplianceAnnualInReverseCharge => 'Reverse charge';

  @override
  String get gstComplianceAnnualInUnregistered => 'From unregistered suppliers';

  @override
  String get gstComplianceApprRequired =>
      'Ask for approval before a return is uploaded';

  @override
  String get gstComplianceApprReturn => 'Return';

  @override
  String get gstComplianceApprPeriod => 'Month';

  @override
  String get gstComplianceApprAsk => 'Ask for approval';

  @override
  String get gstComplianceApprStatus => 'Status';

  @override
  String get gstComplianceApprApprove => 'Approve';

  @override
  String get gstComplianceApprReject => 'Reject';

  @override
  String get gstComplianceApprWhy => 'Why is it being rejected?';

  @override
  String get gstComplianceApprNone => 'No approvals asked for yet.';

  @override
  String get gstComplianceApprSRequested => 'Waiting';

  @override
  String get gstComplianceApprSApproved => 'Approved';

  @override
  String get gstComplianceApprSRejected => 'Rejected';

  @override
  String get gstComplianceErrorsApprovalRequired =>
      'This return needs approval first. Ask for it on the Return approval tab.';

  @override
  String get gstComplianceErrorsBooksChangedSinceApproval =>
      'The books changed after the approval. Ask for approval again.';

  @override
  String get gstComplianceErrorsBooksChangedSinceRequest =>
      'The books changed since this was asked for. Ask again.';

  @override
  String get gstComplianceErrorsCannotApproveOwnReturn =>
      'Someone else has to approve a return you asked for.';

  @override
  String get gstComplianceErrorsAlreadyDecided =>
      'This has already been decided.';

  @override
  String get gstComplianceErrorsAlreadyReversed =>
      'The credit on this bill has already been given back.';

  @override
  String get gstComplianceErrorsAlreadyReclaimed =>
      'This credit has already been claimed again.';

  @override
  String get gstComplianceErrorsNoStatement2a =>
      'No GSTR-2A has been loaded for this month.';

  @override
  String get gstComplianceErrorsNoStatement =>
      'No GSTR-2B has been loaded for this month.';

  @override
  String get gstComplianceErrorsNotAGstr2a =>
      'This does not look like a GSTR-2A file.';

  @override
  String get gstComplianceErrorsInvalidRate =>
      'The rate must be above 0 and at most 6.';

  @override
  String get gstComplianceErrorsNoTaxToReverse =>
      'This bill has no tax to give back.';

  @override
  String get gstComplianceErrorsNoteRequired => 'Write a reason.';

  @override
  String get branchPricesTitle => 'Store prices';

  @override
  String get branchPricesSubtitle =>
      'Each store can sell an item at its own rate over the usual one. Items with no entry sell at the usual rate.';

  @override
  String get branchPricesStore => 'Store';

  @override
  String get branchPricesCopyFrom => 'Copy rates from';

  @override
  String get branchPricesCopy => 'Copy';

  @override
  String get branchPricesItem => 'Item';

  @override
  String get branchPricesRate => 'Store rate';

  @override
  String get branchPricesUsual => 'Usual rate';

  @override
  String get branchPricesFrom => 'From date';

  @override
  String get branchPricesTo => 'To date';

  @override
  String get branchPricesFromTime => 'From time';

  @override
  String get branchPricesToTime => 'To time';

  @override
  String get branchPricesAdd => 'Add rate';

  @override
  String get branchPricesPaste => 'Paste a list';

  @override
  String get branchPricesPasteHint =>
      'One line per item: SKU, barcode or short code, then the store rate, separated by a tab, a comma or a semicolon. The dates above apply to the whole list.';

  @override
  String get branchPricesImport => 'Import list';

  @override
  String get branchPricesWhen => 'When';

  @override
  String get branchPricesAlways => 'Always';

  @override
  String get branchPricesRemove => 'Remove';

  @override
  String get branchPricesNone => 'No store rates yet.';

  @override
  String get branchPricesErrorsUnknownCodes =>
      'Some codes do not match any item.';

  @override
  String get branchPricesErrorsInvalidAmount => 'A rate is not a valid amount.';

  @override
  String get branchPricesErrorsRangeReversed =>
      'The end date is before the start date.';

  @override
  String get branchPricesErrorsBothTimesNeeded =>
      'Give both a start time and an end time, or neither.';

  @override
  String get branchPricesErrorsNothingToAdd => 'Nothing to add.';

  @override
  String get branchPricesErrorsSameStore =>
      'Pick a different store to copy from.';

  @override
  String get branchPricesErrorsNothingToCopy =>
      'That store has no rates to copy.';

  @override
  String get branchPricesErrorsUnknownWarehouse => 'This store does not exist.';

  @override
  String get branchPricesErrorsUnknownItem => 'This item does not exist.';

  @override
  String get serialsTitle => 'Serial numbers';

  @override
  String get serialsSubtitle =>
      'Pieces that carry their own number: where each one is, when it came in and the bill it left on.';

  @override
  String get serialsLookup => 'Find a serial number';

  @override
  String get serialsFind => 'Find';

  @override
  String get serialsItem => 'Item';

  @override
  String get serialsShow => 'Show';

  @override
  String get serialsSerial => 'Serial';

  @override
  String get serialsStore => 'Store';

  @override
  String get serialsReceived => 'Came in';

  @override
  String get serialsSold => 'Sold on';

  @override
  String get serialsStock => 'In stock';

  @override
  String get serialsWithSerial => 'With a serial';

  @override
  String get serialsGap => 'Difference';

  @override
  String get serialsSInStock => 'In stock';

  @override
  String get serialsSSold => 'Sold';

  @override
  String get serialsSRemoved => 'Removed';

  @override
  String serialsIn(String date) {
    return 'in $date';
  }

  @override
  String serialsSoldOn(String bill, String date) {
    return 'sold on $bill $date';
  }

  @override
  String get serialsNoItems =>
      'No item is tracked by serial number yet. Switch it on in the item\'s form.';

  @override
  String get serialsEnter => 'Enter serial numbers';

  @override
  String get serialsEnterHint =>
      'Scan or type them, separated by spaces, commas or new lines.';

  @override
  String get serialsAdd => 'Add serials';

  @override
  String get serialsCheckTitle => 'Stock against serials';

  @override
  String get serialsErrorsSerialsRequired =>
      'This item is tracked by serial number: enter one for each piece.';

  @override
  String get serialsErrorsSerialsCountMismatch =>
      'The number of serials does not match the quantity.';

  @override
  String get serialsErrorsDuplicateSerial =>
      'A serial number appears twice in the list.';

  @override
  String get serialsErrorsSerialExists =>
      'One of these serial numbers is already in the system.';

  @override
  String get serialsErrorsSerialUnknown => 'No such serial number.';

  @override
  String get serialsErrorsSerialNotInStock =>
      'This serial number is not in stock.';

  @override
  String get serialsErrorsSerialInOtherStore =>
      'This piece is in another store.';

  @override
  String get serialsErrorsSerialNotOnBill =>
      'This serial number was not sold on that bill.';

  @override
  String get serialsErrorsSerialsInStock =>
      'Pieces of this item are still held by serial number, so tracking cannot be switched off.';

  @override
  String get serialsErrorsSerialsSold =>
      'Some pieces from this receipt have been sold, so it cannot be cancelled.';

  @override
  String get serialsErrorsSerialsNotTracked =>
      'This item is not tracked by serial number.';

  @override
  String get serialsErrorsSerialTooLong => 'A serial number is too long.';

  @override
  String get serialsErrorsNoSerials => 'Enter at least one serial number.';

  @override
  String get serialsErrorsTooManySerials => 'Too many serial numbers at once.';

  @override
  String get serialsErrorsSerialQtyMustBeWhole =>
      'Serial-numbered items are sold in whole pieces.';

  @override
  String get memosTitle => 'Goods on approval';

  @override
  String get memosSubtitle =>
      'Pieces a customer has taken to try or show. They stay on the books until billed or brought back.';

  @override
  String get memosNew => 'Hand over goods';

  @override
  String get memosStore => 'Store';

  @override
  String get memosCustomer => 'Customer';

  @override
  String get memosPhone => 'Phone';

  @override
  String get memosDueBack => 'Due back';

  @override
  String get memosItem => 'Item';

  @override
  String get memosQty => 'Pieces';

  @override
  String get memosAddLine => 'Add';

  @override
  String get memosIssue => 'Issue memo';

  @override
  String get memosNumber => 'Memo';

  @override
  String get memosOut => 'Out';

  @override
  String get memosValue => 'Value';

  @override
  String get memosRate => 'Rate';

  @override
  String get memosPieces => 'Pieces';

  @override
  String get memosBill => 'Bill at counter';

  @override
  String memosOverdue(String date) {
    return 'Due back $date';
  }

  @override
  String get memosNone => 'Nothing is out on approval.';

  @override
  String get memosTakeBack => 'Take back';

  @override
  String get memosTakeBackGo => 'Take back these pieces';

  @override
  String get memosErrorsDueBeforeDate =>
      'The due date is before the memo date.';

  @override
  String get memosErrorsMoreThanOut => 'More pieces than are out on this memo.';

  @override
  String get memosErrorsMemoClosed => 'This memo is closed.';

  @override
  String get memosErrorsMemoOtherStore =>
      'This memo belongs to another store. Bill it at that store\'s counter.';

  @override
  String get memosErrorsNothingOnMemo =>
      'None of these pieces are out on this memo.';

  @override
  String get memosErrorsUnknownMemo => 'No such memo.';

  @override
  String get memosErrorsUnknownLine => 'This line is not on the memo.';

  @override
  String get memosErrorsNoLines => 'Add at least one piece.';

  @override
  String get memosErrorsItemTwice => 'An item appears twice.';

  @override
  String get memosErrorsQtyMustBePositive => 'Pieces must be more than zero.';

  @override
  String get ewbPrintTitle => 'E-way bill';

  @override
  String get ewbPrintNone => 'This invoice has no e-way bill.';

  @override
  String get ewbPrintCancelled => 'CANCELLED';

  @override
  String get ewbPrintGenerated => 'Generated on';

  @override
  String get ewbPrintGeneratedBy => 'Generated by';

  @override
  String get ewbPrintValidUntil => 'Valid until';

  @override
  String get ewbPrintMode => 'Mode';

  @override
  String get ewbPrintRoad => 'Road';

  @override
  String get ewbPrintDistance => 'Distance';

  @override
  String get ewbPrintFrom => 'From';

  @override
  String get ewbPrintTo => 'To';

  @override
  String get ewbPrintUnregistered => 'Unregistered';

  @override
  String get ewbPrintDocument => 'Document';

  @override
  String get ewbPrintInvoice => 'Invoice';

  @override
  String get ewbPrintSupply => 'Supply';

  @override
  String get ewbPrintOutward => 'Outward supply';

  @override
  String get ewbPrintInter => 'inter-state';

  @override
  String get ewbPrintIntra => 'within the state';

  @override
  String get ewbPrintHsn => 'HSN';

  @override
  String get ewbPrintProduct => 'Product';

  @override
  String get ewbPrintQty => 'Quantity';

  @override
  String get ewbPrintTaxable => 'Taxable value';

  @override
  String get ewbPrintRate => 'GST rate';

  @override
  String get ewbPrintTaxableTotal => 'Taxable value';

  @override
  String get ewbPrintInvoiceValue => 'Invoice value';

  @override
  String get ewbPrintPartB => 'Vehicle (Part B)';

  @override
  String get ewbPrintVehicle => 'Vehicle number';

  @override
  String get ewbPrintEntered => 'Entered on';

  @override
  String get ewbPrintNote =>
      'This is the e-way bill as held for the invoice. The copy on the GST portal is the official one; the QR code carries the bill number, the generator\'s GSTIN and the date.';

  @override
  String get megaModules => 'Modules';

  @override
  String get megaHint =>
      'Click a module to keep its menu open. Esc closes it. Alt plus the letter in a tab\'s tooltip opens it.';

  @override
  String get megaTabWorkspace => 'My Workspace';

  @override
  String get megaTabMasters => 'Masters';

  @override
  String get megaTabTransactions => 'Transactions';

  @override
  String get megaTabSales => 'Sales and Retail';

  @override
  String get megaTabProcurement => 'Procurement';

  @override
  String get megaTabInventory => 'Inventory';

  @override
  String get megaTabManufacturing => 'Manufacturing';

  @override
  String get megaTabFinance => 'Finance';

  @override
  String get megaTabCompliance => 'GST and Compliance';

  @override
  String get megaTabPeople => 'People and Payroll';

  @override
  String get megaTabAnalytics => 'Analytics and BI';

  @override
  String get megaTabAdmin => 'Administration';

  @override
  String get megaTabMore => 'More';

  @override
  String get megaColWorkspaceStart => 'Start here';

  @override
  String get megaColWorkspacePeople => 'People';

  @override
  String get megaColWorkspacePlanned => 'Not built yet';

  @override
  String get megaColMastersOrgFinance => 'Organisation and finance';

  @override
  String get megaColMastersProduct => 'Products and inventory';

  @override
  String get megaColMastersSalesCustomer => 'Sales and customers';

  @override
  String get megaColMastersPeopleMasters => 'People';

  @override
  String get megaColMastersTools => 'Tools';

  @override
  String get megaColMastersPlanned => 'Not built yet';

  @override
  String get megaColTransactionsSales => 'Sales entry';

  @override
  String get megaColTransactionsPurchase => 'Purchase entry';

  @override
  String get megaColTransactionsAccounts => 'Accounts entry';

  @override
  String get megaColTransactionsStock => 'Stock entry';

  @override
  String get megaColTransactionsPlanned => 'Not built yet';

  @override
  String get megaColSalesOperations => 'Sales operations';

  @override
  String get megaColSalesCounter => 'Counter and service desk';

  @override
  String get megaColSalesCommercial => 'Pricing, offers and commission';

  @override
  String get megaColSalesReports => 'Reports';

  @override
  String get megaColSalesPlanned => 'Not built yet';

  @override
  String get megaColProcurementDocuments => 'Purchase documents';

  @override
  String get megaColProcurementReports => 'Reports';

  @override
  String get megaColProcurementPlanned => 'Not built yet';

  @override
  String get megaColInventoryStock => 'Stock';

  @override
  String get megaColInventoryCounting => 'Counting and losses';

  @override
  String get megaColInventoryCatalogue => 'Catalogue, labels and rates';

  @override
  String get megaColInventoryReports => 'Reports';

  @override
  String get megaColInventoryPlanned => 'Not built yet';

  @override
  String get megaColManufacturingPlanning => 'Planning and production';

  @override
  String get megaColManufacturingPlanned => 'Not built yet';

  @override
  String get megaColFinanceBooks => 'Books and statements';

  @override
  String get megaColFinanceBanking => 'Banking';

  @override
  String get megaColFinancePlanning => 'Planning';

  @override
  String get megaColFinancePeriod => 'Period close and checks';

  @override
  String get megaColFinanceAssetsExpenses => 'Assets and expenses';

  @override
  String get megaColFinancePlanned => 'Not built yet';

  @override
  String get megaColComplianceGst => 'GST';

  @override
  String get megaColComplianceTax => 'TDS, TCS and MSME';

  @override
  String get megaColCompliancePlanned => 'Not built yet';

  @override
  String get megaColPeopleWorkforce => 'Workforce';

  @override
  String get megaColPeoplePayroll => 'Payroll';

  @override
  String get megaColPeoplePlanned => 'Not built yet';

  @override
  String get megaColAnalyticsBi => 'Business intelligence';

  @override
  String get megaColAnalyticsReports => 'Reports and analysis';

  @override
  String get megaColAnalyticsPlanned => 'Not built yet';

  @override
  String get megaColAdminAccess => 'Access and controls';

  @override
  String get megaColAdminRecords => 'Records and tools';

  @override
  String get megaColAdminPlanned => 'Not built yet';

  @override
  String get megaColMoreCrm => 'CRM and communications';

  @override
  String get megaColMoreProjects => 'Projects';

  @override
  String get megaColMoreOther => 'Other screens';

  @override
  String get megaColMorePlanned => 'Not built yet';

  @override
  String get megaItemBi => 'Business intelligence';

  @override
  String get megaItemKpis => 'KPI dictionary';

  @override
  String get megaItemCashFlowStatement => 'Cash flow statement';

  @override
  String get wsPin => 'Pin tab';

  @override
  String get wsUnpin => 'Unpin tab';

  @override
  String get wsClose => 'Close tab';

  @override
  String get wsCloseOthers => 'Close other tabs';

  @override
  String get wsCloseUnpinned => 'Close all except pinned';

  @override
  String get wsReopen => 'Reopen closed tab';

  @override
  String get wsPinned => 'Pinned';

  @override
  String get wsNextPrev =>
      'Ctrl+Alt+Right and Ctrl+Alt+Left switch tabs, Ctrl+Alt+W closes, Ctrl+Alt+T reopens.';

  @override
  String get wsActions => 'Tab actions';

  @override
  String get wsNone => 'No recently closed tabs';

  @override
  String get wsUnsaved => 'Unsaved changes';

  @override
  String get wsConfirmClose => 'This tab has unsaved changes. Close it anyway?';

  @override
  String get biTitle => 'Business intelligence';

  @override
  String get biSubtitle =>
      'Curated analysis for owners and managers, built on the live books. Each section says how much of it exists today.';

  @override
  String get biStatusLive => 'Live';

  @override
  String get biStatusPartial => 'Partly built';

  @override
  String get biStatusPlanned => 'Planned';

  @override
  String get biHeadline => 'Headline figures, against the same dates last year';

  @override
  String get biHeadlineNote =>
      'Figures come from the live books through the insights service. Open the full page for trends, rankings and drill-down.';

  @override
  String get biOpenInsights => 'Open full insights';

  @override
  String get biDefinitions => 'How each figure is defined';

  @override
  String get biOpen => 'Open';

  @override
  String get biNothingYet => 'Nothing to open yet.';

  @override
  String get biSectionsExecutiveName => 'Executive intelligence';

  @override
  String get biSectionsExecutiveDesc =>
      'Sales, margin, stock, money owed and owing for any period, against the same period last year; the owner\'s profit view; store results.';

  @override
  String get biSectionsSalesName => 'Sales intelligence';

  @override
  String get biSectionsSalesDesc =>
      'Sales by day, weekday and hour, by design, brand, salesman, customer and how customers paid; registers and discount analysis.';

  @override
  String get biSectionsFinanceName => 'Finance intelligence';

  @override
  String get biSectionsFinanceDesc =>
      'Profit, working capital, receivables and payables, cash flow. Days sales outstanding and days payable outstanding are not calculated yet.';

  @override
  String get biSectionsInventoryName => 'Inventory intelligence';

  @override
  String get biSectionsInventoryDesc =>
      'Stock ageing, fast, slow and non-moving stock, colour and size matrix, stock finance. Stock turn and ABC classes are not calculated yet.';

  @override
  String get biSectionsProcurementName => 'Procurement intelligence';

  @override
  String get biSectionsProcurementDesc =>
      'Vendor analysis and purchase backlog in the registers, supplier dues and MSME ageing. Supplier lead time and price variance are not built.';

  @override
  String get biSectionsRetailName => 'Retail intelligence';

  @override
  String get biSectionsRetailDesc =>
      'Store results, daily sales and loyalty. Footfall conversion and sales per square foot need data the product does not collect yet.';

  @override
  String get biSectionsProductionName => 'Production intelligence';

  @override
  String get biSectionsProductionDesc =>
      'Not built. Production orders and job work exist as documents, but no production analysis has been written.';

  @override
  String get biSectionsCustomerName => 'Customer intelligence';

  @override
  String get biSectionsCustomerDesc =>
      'Top customers, outstanding exposure and loyalty. Repeat rate, cohorts and lifetime value are not built.';

  @override
  String get biSectionsWorkforceName => 'Workforce intelligence';

  @override
  String get biSectionsWorkforceDesc =>
      'Attendance alerts and statutory payments. Trend and cost analysis are not built; payroll data stays behind payroll permissions.';

  @override
  String get biSectionsComplianceName => 'Compliance intelligence';

  @override
  String get biSectionsComplianceDesc =>
      'Filing calendar, supplier statement differences, TDS and MSME ageing.';

  @override
  String get biSectionsStudioName => 'Dashboard studio';

  @override
  String get biSectionsStudioDesc =>
      'Not built. Dashboards today are fixed; building your own needs a layout store and a set of approved measures.';

  @override
  String get biSectionsExplorerName => 'Report explorer';

  @override
  String get biSectionsExplorerDesc =>
      'The report builder groups and totals approved datasets by chosen fields and exports or emails the result. Chart switching and period comparison are not built.';

  @override
  String get biSectionsDictionaryName => 'KPI dictionary';

  @override
  String get biSectionsDictionaryDesc =>
      'The exact definition, source and limits of every figure the live analysis shows.';

  @override
  String get biSectionsScheduledName => 'Scheduled insights';

  @override
  String get biSectionsScheduledDesc =>
      'Saved reports can be emailed on a schedule.';

  @override
  String get biSectionsAlertsName => 'Alerts and anomalies';

  @override
  String get biSectionsAlertsDesc =>
      'Entries worth a second look and checks that two books agree. Threshold alerts you configure yourself are not built.';

  @override
  String get biKpisTitle => 'KPI dictionary';

  @override
  String get biKpisSubtitle =>
      'The definition of every figure the live analysis shows: what it counts, how, from where, and what it leaves out. The same figure is calculated one way everywhere.';

  @override
  String get biKpisFormula => 'Formula';

  @override
  String get biKpisUnit => 'Unit';

  @override
  String get biKpisGrain => 'Grain';

  @override
  String get biKpisAggregation => 'Aggregation';

  @override
  String get biKpisSource => 'Defined in';

  @override
  String get biKpisRefresh => 'Refresh';

  @override
  String get biKpisDimensions => 'Can be split by';

  @override
  String get biKpisPermission => 'Needs permission';

  @override
  String get biKpisLimits => 'Known limits';

  @override
  String get biKpisRefreshLive =>
      'Calculated live on every request; nothing is stored.';

  @override
  String get biKpisUnitsRupees => 'Rupees, before tax';

  @override
  String get biKpisUnitsCount => 'Count';

  @override
  String get biKpisUnitsPercent => 'Percent';

  @override
  String get biKpisGrainsSaleLine => 'One sale line';

  @override
  String get biKpisGrainsPurchaseLine => 'One purchase line';

  @override
  String get biKpisGrainsDocument => 'One document';

  @override
  String get biKpisGrainsPeriod => 'The period';

  @override
  String get biKpisGrainsItemAtDate => 'One item at a date';

  @override
  String get biKpisGrainsPartyAtDate => 'One party at a date';

  @override
  String get biKpisAggsSum => 'Sum';

  @override
  String get biKpisAggsCount => 'Count';

  @override
  String get biKpisAggsRatio => 'Ratio of two measures';

  @override
  String get biKpisAggsComparison => 'Comparison';

  @override
  String get biKpisDimsDay => 'day';

  @override
  String get biKpisDimsMonth => 'month';

  @override
  String get biKpisDimsWeekday => 'weekday';

  @override
  String get biKpisDimsHour => 'hour (counter bills)';

  @override
  String get biKpisDimsSalesman => 'salesman';

  @override
  String get biKpisDimsDesign => 'design';

  @override
  String get biKpisDimsBrand => 'brand';

  @override
  String get biKpisDimsCustomer => 'customer';

  @override
  String get biKpisDimsTender => 'how paid';

  @override
  String get biKpisDimsPeriod => 'period';

  @override
  String get biKpisDimsAsOfDate => 'as-at date';

  @override
  String get biKpiSalesName => 'Net sales';

  @override
  String get biKpiSalesWhat =>
      'Taxable value of tax invoices and paid counter bills in the period, less credit notes and counter returns. Cancelled documents are left out.';

  @override
  String get biKpiSalesFormula =>
      'invoice lines + counter lines (quantity not returned) - credit note lines, all at taxable value';

  @override
  String get biKpiSalesLimits =>
      'Counter bills carry no customer, so they are missing from customer rankings.';

  @override
  String get biKpiPiecesName => 'Pieces sold';

  @override
  String get biKpiPiecesWhat =>
      'Quantity of goods sold in the period, net of returns.';

  @override
  String get biKpiPiecesFormula =>
      'sum of quantity on the same sale lines, goods only';

  @override
  String get biKpiPiecesLimits =>
      'Services and trims are not counted as pieces.';

  @override
  String get biKpiBillsName => 'Bills';

  @override
  String get biKpiBillsWhat =>
      'Number of tax invoices plus paid counter bills in the period.';

  @override
  String get biKpiBillsFormula =>
      'count(invoices not cancelled) + count(counter bills paid)';

  @override
  String get biKpiBillsLimits => 'Credit notes do not reduce the count.';

  @override
  String get biKpiAvgBillName => 'Average bill value';

  @override
  String get biKpiAvgBillWhat => 'Net sales divided by the number of bills.';

  @override
  String get biKpiAvgBillFormula => 'net sales / bills';

  @override
  String get biKpiAvgBillLimits =>
      'Sales is net of returns but the bill count is not.';

  @override
  String get biKpiAvgRateName => 'Average rate per piece';

  @override
  String get biKpiAvgRateWhat => 'Net sales divided by pieces sold.';

  @override
  String get biKpiAvgRateFormula => 'net sales / pieces';

  @override
  String get biKpiAvgRateLimits =>
      'Sales includes service lines while pieces counts goods only, so services raise the rate.';

  @override
  String get biKpiGrossProfitName => 'Gross profit on standard cost';

  @override
  String get biKpiGrossProfitWhat =>
      'Net sales less the standard cost of the goods sold, where standard cost is each item\'s purchase rate today. The books\' trading account remains the place for profit after stock valuation.';

  @override
  String get biKpiGrossProfitFormula =>
      'net sales - sum(goods quantity x item purchase rate)';

  @override
  String get biKpiGrossProfitLimits =>
      'Uses the current purchase rate, not the cost the stock was bought at. Service sales carry no cost, so they count as full margin.';

  @override
  String get biKpiProfitPctName => 'Gross margin';

  @override
  String get biKpiProfitPctWhat => 'Gross profit as a percentage of net sales.';

  @override
  String get biKpiProfitPctFormula => 'gross profit / net sales x 100';

  @override
  String get biKpiProfitPctLimits =>
      'Blank when there are no sales in the period.';

  @override
  String get biKpiPurchasesName => 'Purchases';

  @override
  String get biKpiPurchasesWhat =>
      'Taxable value of purchase bills in the period. Cancelled bills are left out.';

  @override
  String get biKpiPurchasesFormula => 'sum of purchase bill line taxable value';

  @override
  String get biKpiPurchasesLimits => 'Purchase returns are not deducted.';

  @override
  String get biKpiStockValueName => 'Stock value';

  @override
  String get biKpiStockValueWhat =>
      'Value of stock on hand at the end of the period, by the business\'s chosen valuation method.';

  @override
  String get biKpiStockValueFormula =>
      'stock summary as at the period end date';

  @override
  String get biKpiStockValueLimits =>
      'Stock is not posted to the ledger, so this cannot be compared with a ledger balance.';

  @override
  String get biKpiReceivableName => 'Receivables';

  @override
  String get biKpiReceivableWhat =>
      'What customers owe at the end of the period: the sum of positive customer balances.';

  @override
  String get biKpiReceivableFormula =>
      'sum of outstanding balances above zero, receivable side, as at the end date';

  @override
  String get biKpiReceivableLimits =>
      'Customers who have paid in advance (negative balances) are not netted off.';

  @override
  String get biKpiPayableName => 'Payables';

  @override
  String get biKpiPayableWhat =>
      'What the business owes suppliers at the end of the period: the sum of positive supplier balances.';

  @override
  String get biKpiPayableFormula =>
      'sum of outstanding balances above zero, payable side, as at the end date';

  @override
  String get biKpiPayableLimits =>
      'Advances paid to suppliers are not netted off.';

  @override
  String get biKpiLastYearName => 'Same period last year';

  @override
  String get biKpiLastYearWhat =>
      'Every comparison on the insights page is to the same dates one year earlier.';

  @override
  String get biKpiLastYearFormula =>
      'from and to shifted back one calendar year';

  @override
  String get biKpiLastYearLimits =>
      'A leap day can make the two periods differ by one day.';

  @override
  String get biPanelsTrend => 'Net sales over the period';

  @override
  String get biPanelsByDay => 'By day, before tax';

  @override
  String get biPanelsByMonth => 'By month, before tax';

  @override
  String get biPanelsSalesName => 'Net sales';

  @override
  String get biPanelsBrands => 'Top brands';

  @override
  String get biPanelsByValue => 'By sales value';

  @override
  String get biPanelsNoSales => 'No sales in this period.';

  @override
  String get biPeriod => 'Period';

  @override
  String get biPresetsThisMonth => 'This month';

  @override
  String get biPresetsLastMonth => 'Last month';

  @override
  String get biPresetsThisFy => 'This financial year';

  @override
  String get biPresetsLastFy => 'Last financial year';

  @override
  String get tableSearch => 'Search this list';

  @override
  String get tableColumns => 'Columns';

  @override
  String get tableExport => 'Export';

  @override
  String get tableExporting => 'Preparing file';

  @override
  String get tableExcel => 'Excel file (.xlsx)';

  @override
  String get tableCsv => 'CSV file';

  @override
  String tableRows(String shown, String total) {
    return '$shown of $total shown';
  }

  @override
  String tableTotal(String count) {
    return 'Total of $count rows';
  }

  @override
  String tableNoMatch(String q) {
    return 'Nothing matches \"$q\"';
  }

  @override
  String get tableNoMatchHint =>
      'Check the spelling, or clear the search to see every row.';

  @override
  String get tableClear => 'Clear search';

  @override
  String tableFilteredBy(String q) {
    return 'Filtered by \"$q\"';
  }

  @override
  String tableGenerated(String date) {
    return 'Exported $date';
  }

  @override
  String get tableLoadFailed => 'This list could not be loaded';

  @override
  String get tableLoadFailedHint =>
      'Your data is safe. Try again; if it keeps failing, check the connection.';

  @override
  String get tableRetry => 'Try again';

  @override
  String get tableLoading => 'Loading the list';

  @override
  String get tableSortBy => 'Sort by';

  @override
  String get tableNoSort => 'Newest first';

  @override
  String get tableStatus => 'Show by status';

  @override
  String get tableAll => 'All';

  @override
  String get chartsNoData => 'No figures for this period.';

  @override
  String get chartsLegend => 'Legend';

  @override
  String get chartsKeys =>
      'Use the left and right arrow keys to read each point.';

  @override
  String get chartsPeriod => 'Period';

  @override
  String get chartsShowTable => 'Show as a table';

  @override
  String get chartsShowChart => 'Show as a chart';

  @override
  String get mobileNav => 'Main navigation';

  @override
  String get mobileHome => 'Home';

  @override
  String get mobileSell => 'Sell';

  @override
  String get mobileStock => 'Stock';

  @override
  String get mobileMoney => 'Money';

  @override
  String get mobileMore => 'More';

  @override
  String get mobileSort => 'Sort by';

  @override
  String get mobileNone => 'No sorting';

  @override
  String gstmanualTitle(String type) {
    return '$type manual filing record';
  }

  @override
  String get gstmanualStatusPrepared => 'Prepared';

  @override
  String get gstmanualStatusReviewed => 'Reviewed';

  @override
  String get gstmanualStatusFiled => 'Filed on the portal';

  @override
  String get gstmanualNote =>
      'Varchasv prepares the figures. The return itself is filed by hand on the GST portal; record it here once it is filed. Nothing is sent to the portal from this screen.';

  @override
  String get gstmanualChanged =>
      'The books now give different figures from the ones that were reviewed. Review again before recording the filing.';

  @override
  String get gstmanualEntries => 'Figures the books cannot know';

  @override
  String get gstmanualEntriesHint =>
      'Type what applies this month. Leave the rest empty. These go into the return and into the Excel and JSON downloads.';

  @override
  String get gstmanualRowsImportGoods => '4(A)(1) Import of goods';

  @override
  String get gstmanualRowsImportServices => '4(A)(2) Import of services';

  @override
  String get gstmanualRowsIsd => '4(A)(4) Inward supplies from ISD';

  @override
  String get gstmanualRowsReversalRules =>
      '4(B)(1) ITC reversed under rules 38, 42, 43 and section 17(5)';

  @override
  String get gstmanualRowsIneligibleRule =>
      '4(D) Ineligible ITC as per section 17(5)';

  @override
  String get gstmanualRowsIneligibleOther => '4(D) Other ineligible ITC';

  @override
  String get gstmanualRowsInterest => '5.1 Interest';

  @override
  String get gstmanualRowsLateFee => '5.1 Late fee';

  @override
  String get gstmanualRowsNonGstOutward => '3.1(e) Non-GST outward supplies';

  @override
  String get gstmanualRowsExemptInwardInter =>
      '5 Exempt and nil-rated inward, inter-state';

  @override
  String get gstmanualRowsExemptInwardIntra =>
      '5 Exempt and nil-rated inward, intra-state';

  @override
  String get gstmanualRowsNonGstInwardInter => '5 Non-GST inward, inter-state';

  @override
  String get gstmanualRowsNonGstInwardIntra => '5 Non-GST inward, intra-state';

  @override
  String get gstmanualRowsReverseCharge =>
      '4(A)(3) Inward supplies on reverse charge';

  @override
  String get gstmanualNotes => 'Notes for this return';

  @override
  String get gstmanualSave => 'Save figures';

  @override
  String get gstmanualMarkReviewed => 'Mark as reviewed';

  @override
  String get gstmanualReviewHint =>
      'Review fixes the figures. If the books change afterwards, filing cannot be recorded until the return is reviewed again.';

  @override
  String gstmanualReviewedOn(String date) {
    return 'Reviewed on $date.';
  }

  @override
  String get gstmanualRecordHint =>
      'After filing on the GST portal, record the acknowledgement here.';

  @override
  String get gstmanualArn => 'ARN';

  @override
  String get gstmanualArnHint =>
      '15 letters and digits from the portal acknowledgement';

  @override
  String get gstmanualFiledOn => 'Filed on';

  @override
  String get gstmanualEvidence => 'Proof of filing';

  @override
  String get gstmanualEvidenceHint =>
      'The acknowledgement or filed return as PDF, PNG or JPG';

  @override
  String get gstmanualRecordFiled => 'Record as filed';

  @override
  String get gstmanualReopen => 'Reopen';

  @override
  String get gstmanualReopenPrompt => 'Why is this return being reopened?';

  @override
  String gstmanualFiledLine(String date) {
    return 'Filed on $date';
  }

  @override
  String get gstmanualNoEvidence => 'No proof attached.';

  @override
  String get gstmanualT32 =>
      'Inter-state supplies to unregistered buyers, by place of supply';

  @override
  String get gstmanualT4 => 'Input tax credit with reversals';

  @override
  String get gstmanualT4title => '4. Eligible ITC';

  @override
  String get gstmanualT32title =>
      '3.2 Inter-state supplies to unregistered buyers';

  @override
  String get gstmanualT32none =>
      'No inter-state supplies to unregistered buyers this month.';

  @override
  String get gstmanualT51title => '5.1 Interest and late fee';

  @override
  String get gstmanualT51note =>
      'Interest and late fee are paid in cash. They are not part of the credit set-off above.';

  @override
  String get gstmanualPos => 'Place of supply';

  @override
  String get gstmanualAllOther => '4(A)(5) All other ITC';

  @override
  String get gstmanualReclaimed =>
      '4(A)(5) Credit claimed again after payment (rules 37, 37A)';

  @override
  String get gstmanualAvailable => 'ITC available';

  @override
  String get gstmanualReversedOthers =>
      '4(B)(2) Reversed under rules 37, 37A and others';

  @override
  String get gstmanualNetItc => 'Net ITC available';

  @override
  String get gstmanualShortfall => 'Reversal above credit, pay in cash';

  @override
  String get gstmanualCmpTitle => 'ITC in the books against GSTR-2B';

  @override
  String get gstmanualCmpOpen => 'Open 2B reconciliation';

  @override
  String get gstmanualCmpPer2b => 'ITC available per GSTR-2B';

  @override
  String get gstmanualCmpPerBooks => 'ITC per purchase bills';

  @override
  String get gstmanualCmpBooksNot2b => 'In the books but not in 2B';

  @override
  String gstmanualCmpCounts(
    String notIn2b,
    String notInBooks,
    String queried,
    String notAvailable,
  ) {
    return '$notIn2b bills are in the books but not in 2B. $notInBooks 2B documents are not in the books. $queried are queried with the supplier. $notAvailable 2B documents show no ITC.';
  }

  @override
  String get gstmanualCmpNone =>
      'No GSTR-2B has been imported for this month. Import it in the GST workspace to compare.';

  @override
  String get gstmanualOfflineExcel =>
      'Excel for the GST offline tool (check before use)';

  @override
  String get gstmanualOfflineNote =>
      'This Excel is input for the GSTN GSTR-1 offline tool, which produces the JSON that is uploaded to the portal. It is not an upload file. It follows the published template from memory and has not been confirmed against the current tool, so load it in the tool and fix any errors it reports before the first filing.';

  @override
  String get gstmanualErrorsReviewFirst =>
      'Mark the return as reviewed before recording the filing.';

  @override
  String get gstmanualErrorsInvalidArn =>
      'The ARN must be 15 letters and digits.';

  @override
  String get gstmanualErrorsFiledOnBeforePeriodEnd =>
      'The filing date must be after the return period ended.';

  @override
  String get gstmanualErrorsFiledOnInFuture =>
      'The filing date cannot be in the future.';

  @override
  String get gstmanualErrorsEvidenceFileNotFound =>
      'One of the attached files could not be found. Attach it again.';

  @override
  String get gstmanualErrorsBooksChangedSinceReview =>
      'The books changed after the review. Review the return again.';

  @override
  String get gstmanualErrorsWorkpaperFiledReopenFirst =>
      'This return is recorded as filed. Reopen it to change it.';

  @override
  String get gstmanualErrorsReasonRequired =>
      'Give a reason to reopen the return.';

  @override
  String get fixedBarcodeTitle => 'Fixed Barcode';

  @override
  String get fixedBarcodeSubtitle =>
      'Assign barcodes to selected active goods that do not have one yet.';

  @override
  String get fixedBarcodeSearch => 'Search by item name or SKU';

  @override
  String get fixedBarcodeSelectVisible => 'Select all shown items';

  @override
  String fixedBarcodeSelected(String count) {
    return '$count selected';
  }

  @override
  String fixedBarcodeSelectItem(String name) {
    return 'Select $name';
  }

  @override
  String get fixedBarcodeEmpty => 'No active goods are missing a barcode.';

  @override
  String get fixedBarcodeNoResults => 'No items match this search.';

  @override
  String get fixedBarcodeAssign => 'Assign barcodes';

  @override
  String get fixedBarcodeAssigning => 'Assigning…';

  @override
  String fixedBarcodeAssigned(String count) {
    return '$count barcodes assigned.';
  }

  @override
  String get fixedBarcodeFailed => 'Could not assign barcodes. Try again.';

  @override
  String get fixedBarcodePrint => 'Continue to print labels';

  @override
  String get navmenuRail => 'Sections';

  @override
  String navmenuPanel(String module) {
    return '$module menu';
  }

  @override
  String get navmenuClose => 'Close menu';

  @override
  String navmenuFind(String module) {
    return 'Find in $module';
  }

  @override
  String get navmenuEsc => 'Esc';

  @override
  String get navmenuCreateNew => 'Create new';

  @override
  String navmenuPin(String label) {
    return 'Pin $label to Home';
  }

  @override
  String navmenuUnpin(String label) {
    return 'Unpin $label from Home';
  }

  @override
  String get navmenuPinHint => 'Star an item to pin it to Home';

  @override
  String get navmenuPinFailed => 'The pin could not be saved. Try again.';

  @override
  String navmenuShowAll(String count) {
    return 'Show all $count';
  }

  @override
  String navmenuNoMatch(String module, String query) {
    return 'Nothing in $module matches \"$query\".';
  }

  @override
  String get navmenuSearchEverywhere => 'Search everywhere';

  @override
  String get navmenuSeeReports => 'See reports';

  @override
  String get navmenuHintWorkspace => 'Your day at a glance';

  @override
  String get navmenuHintMasters => 'The lists everything else uses';

  @override
  String get navmenuHintInventory => 'Stock, counts, barcodes and prices';

  @override
  String get navmenuHintProcurement => 'Buy goods and receive them';

  @override
  String get navmenuHintSales => 'Bill customers and collect money';

  @override
  String get navmenuHintAccounting => 'Books, banks and tax';

  @override
  String get navmenuHintGst => 'Returns, e-invoice and compliance';

  @override
  String get navmenuHintCrm => 'Leads, follow-ups and messages';

  @override
  String get navmenuHintFinance => 'Cash, planning and period close';

  @override
  String get navmenuHintAdmin => 'People, users, approvals and controls';

  @override
  String get navmenuHintReports => 'Registers, statements and checks';

  @override
  String get navmenuHintUtilities => 'Backup, import and devices';

  @override
  String get navmenuCreateSalesInvoice => 'Sales invoice';

  @override
  String get navmenuCreateCounterBill => 'Counter bill';

  @override
  String get navmenuCreateSalesOrder => 'Sales order';

  @override
  String get navmenuCreateQuotation => 'Quotation';

  @override
  String get navmenuCreateDeliveryChallan => 'Delivery challan';

  @override
  String get navmenuCreateDeliveryOrder => 'Delivery order';

  @override
  String get navmenuCreateProforma => 'Proforma invoice';

  @override
  String get navmenuCreateReceipt => 'Receipt';

  @override
  String get navmenuCreatePurchaseBill => 'Purchase bill';

  @override
  String get navmenuCreatePurchaseOrder => 'Purchase order';

  @override
  String get navmenuCreateInwardChallan => 'Inward challan';

  @override
  String get navmenuCreateStockAdjustment => 'Stock adjustment';

  @override
  String get navmenuCreateStockTransfer => 'Stock transfer';

  @override
  String get navmenuCreatePayment => 'Payment';

  @override
  String get navmenuCreateContra => 'Contra';

  @override
  String get navmenuCreateJournal => 'Journal';

  @override
  String get navmenuCreateLead => 'Lead';

  @override
  String get navmenuCreateExpenseClaim => 'Expense claim';

  @override
  String get navmenuCreateAsset => 'Asset';

  @override
  String get navmenuCreateEmployee => 'Employee';

  @override
  String get navmenuGroupWorkspaceStart => 'Start';

  @override
  String get navmenuGroupWorkspacePeople => 'Workspace';

  @override
  String get navmenuGroupMastersOrgFinance => 'Company and finance';

  @override
  String get navmenuGroupMastersProduct => 'Products';

  @override
  String get navmenuGroupMastersSalesCustomer => 'Sales and customers';

  @override
  String get navmenuGroupMastersPeopleMasters => 'People masters';

  @override
  String get navmenuGroupMastersTools => 'Tools';

  @override
  String get navmenuGroupMastersMain => 'Everyday masters';

  @override
  String get navmenuGroupInventoryStock => 'Stock';

  @override
  String get navmenuGroupInventoryCounting => 'Counting';

  @override
  String get navmenuGroupInventoryCatalogue => 'Barcodes and prices';

  @override
  String get navmenuGroupInventoryReports => 'Stock finance';

  @override
  String get navmenuGroupProcurementDocuments => 'Documents';

  @override
  String get navmenuGroupProcurementSuppliers => 'Suppliers';

  @override
  String get navmenuGroupSalesOperations => 'Wholesale documents';

  @override
  String get navmenuGroupSalesCounter => 'Counter';

  @override
  String get navmenuGroupSalesCommercial => 'Pricing and incentives';

  @override
  String get navmenuGroupAccountingBooks => 'Books';

  @override
  String get navmenuGroupAccountingBanking => 'Banking';

  @override
  String get navmenuGroupAccountingTax => 'Tax';

  @override
  String get navmenuGroupGstReturns => 'Returns and compliance';

  @override
  String get navmenuGroupCrmRelationships => 'Customers and messages';

  @override
  String get navmenuGroupFinancePlanning => 'Planning';

  @override
  String get navmenuGroupFinanceBi => 'Analytics';

  @override
  String get navmenuGroupFinancePeriod => 'Period';

  @override
  String get navmenuGroupFinanceAssetsExpenses => 'Assets and expenses';

  @override
  String get navmenuGroupAdminAccess => 'Access and controls';

  @override
  String get navmenuGroupAdminRecords => 'Records';

  @override
  String get navmenuGroupAdminWorkforce => 'People';

  @override
  String get navmenuGroupAdminPayroll => 'Payroll';

  @override
  String get navmenuGroupReportsSales => 'Sales and receivables';

  @override
  String get navmenuGroupReportsPurchases => 'Purchases and payables';

  @override
  String get navmenuGroupReportsStock => 'Stock';

  @override
  String get navmenuGroupReportsBooks => 'Books';

  @override
  String get navmenuGroupReportsPlanning => 'Planning and checks';

  @override
  String get navmenuGroupReportsTax => 'Tax';

  @override
  String get navmenuGroupReportsRecords => 'Records';

  @override
  String get navmenuGroupReportsOther => 'More reports';

  @override
  String get navmenuGroupUtilitiesRecords => 'Tools';

  @override
  String get navmenuGroupUtilitiesOrgFinance => 'Setup';

  @override
  String get navmenuGroupUtilitiesOther => 'Other';

  @override
  String get navmenuGroups => 'Groups';

  @override
  String get navmenuOpenPage => 'Open as a page';

  @override
  String get navmenuAll => 'All';

  @override
  String get salesFlowTrail => 'Where this sale stands';

  @override
  String get salesFlowStepQuotation => 'Quotation';

  @override
  String get salesFlowStepOrder => 'Sales order';

  @override
  String get salesFlowStepDeliveryOrder => 'Delivery order';

  @override
  String get salesFlowStepChallan => 'Delivery challan';

  @override
  String get salesFlowStepInvoice => 'Sales invoice';

  @override
  String get salesFlowStepReceipt => 'Payment';

  @override
  String get salesFlowSkipped => 'Skipped';

  @override
  String get salesFlowNotYet => 'Not yet';

  @override
  String salesFlowAndMore(String count) {
    return '+$count more';
  }

  @override
  String get salesFlowCreditNotes => 'Credit notes:';

  @override
  String get salesFlowMoneyPaid => 'Paid in full';

  @override
  String salesFlowMoneyUnpaid(String due) {
    return 'Unpaid, $due due';
  }

  @override
  String salesFlowMoneyPart(String due, String billed) {
    return 'Part paid, $due of $billed due';
  }

  @override
  String get salesFlowDoesQuotation =>
      'A price offer. Stock and accounts do not change.';

  @override
  String get salesFlowDoesOrder =>
      'A confirmed order. Stock and accounts do not change yet.';

  @override
  String get salesFlowDoesDeliveryOrder =>
      'A packing instruction for the godown. Stock and accounts do not change.';

  @override
  String get salesFlowDoesChallan =>
      'Goods sent to the customer. Stock goes down now. The bill comes later.';

  @override
  String get salesFlowDoesInvoice =>
      'The bill. The customer now owes this amount. Stock goes down unless a delivery challan already did it.';

  @override
  String get salesFlowDoesCreditNote =>
      'A return or price reduction against an invoice. It lowers what the customer owes.';

  @override
  String get salesFlowActionChallan => 'Create delivery challan';

  @override
  String get salesFlowActionDeliveryOrder => 'Create delivery order';

  @override
  String get salesFlowActionInvoiceNoDelivery => 'Invoice without delivery';

  @override
  String get salesFlowActionReceivePayment => 'Receive payment';

  @override
  String get salesFlowActionToOrder => 'Create sales order';

  @override
  String get salesFlowActionPrintQuotation => 'Print quotation';

  @override
  String get salesFlowActionPrintInvoice => 'Print invoice';

  @override
  String get salesFlowActionCreateAnother => 'Create another';

  @override
  String get salesFlowMore => 'More';

  @override
  String salesFlowSavedQuotation(String number) {
    return 'Quotation $number saved';
  }

  @override
  String salesFlowSavedOrder(String number) {
    return 'Sales order $number saved';
  }

  @override
  String salesFlowSavedInvoice(String number) {
    return 'Invoice $number saved';
  }

  @override
  String salesFlowSavedEffectQuotation(String total) {
    return 'Total $total. No stock or accounts changed.';
  }

  @override
  String salesFlowSavedEffectOrder(String total) {
    return 'Total $total. Stock has not moved yet.';
  }

  @override
  String salesFlowSavedEffectInvoice(String total) {
    return 'Total $total. The customer now owes this. Stock went down unless a delivery challan already did it.';
  }

  @override
  String get salesFlowWhatNext => 'What next?';

  @override
  String get salesFlowDismiss => 'Dismiss';

  @override
  String get homeShortcuts => 'Your shortcuts';

  @override
  String get homeManage => 'Manage';

  @override
  String get homeNoShortcuts =>
      'Nothing pinned yet. Open any menu on the left and tap the star next to a screen to pin it here.';

  @override
  String get homeContinue => 'Continue where you left off';

  @override
  String get homeNoRecent => 'Screens you open will show up here.';

  @override
  String get homeNeedsAttention => 'Needs attention';

  @override
  String get purchaseFlowTrail => 'Where this purchase stands';

  @override
  String get purchaseFlowStepOrder => 'Purchase order';

  @override
  String get purchaseFlowStepReceipt => 'Goods receipt';

  @override
  String get purchaseFlowStepBill => 'Supplier bill';

  @override
  String get purchaseFlowStepPayment => 'Payment';

  @override
  String get purchaseFlowReturns => 'Returns to supplier:';

  @override
  String get purchaseFlowMoneyPaid => 'Paid in full';

  @override
  String purchaseFlowMoneyUnpaid(String due) {
    return 'Unpaid, $due due';
  }

  @override
  String purchaseFlowMoneyPart(String due, String billed) {
    return 'Part paid, $due of $billed due';
  }

  @override
  String get purchaseFlowDoesOrder =>
      'What you asked the supplier to send. Stock and accounts do not change yet.';

  @override
  String get purchaseFlowDoesReceipt =>
      'Goods that arrived. Stock goes up now. The supplier\'s bill is booked separately.';

  @override
  String get purchaseFlowDoesBill =>
      'The supplier\'s invoice. You now owe this amount. Stock goes up unless a goods receipt already did it.';

  @override
  String get purchaseFlowDoesReturn =>
      'Goods sent back to the supplier. Stock goes down and it lowers what you owe.';

  @override
  String get purchaseFlowActionReceive => 'Receive goods';

  @override
  String get purchaseFlowActionBill => 'Book supplier bill';

  @override
  String get purchaseFlowActionPaySupplier => 'Pay supplier';

  @override
  String get purchaseFlowActionBillNoReceipt => 'Book bill without receiving';

  @override
  String get purchaseFlowActionLabels => 'Print labels';

  @override
  String get purchaseFlowActionCreateAnother => 'Create another';

  @override
  String purchaseFlowSavedOrder(String number) {
    return 'Purchase order $number saved';
  }

  @override
  String purchaseFlowSavedReceipt(String number) {
    return 'Goods receipt $number saved';
  }

  @override
  String purchaseFlowSavedBill(String number) {
    return 'Bill $number saved';
  }

  @override
  String purchaseFlowSavedEffectOrder(String total) {
    return 'Total $total. Stock has not moved yet.';
  }

  @override
  String get purchaseFlowSavedEffectReceipt =>
      'Stock has gone up. Book the supplier\'s bill when it arrives.';

  @override
  String purchaseFlowSavedEffectBill(String total) {
    return 'Total $total. You now owe the supplier this. Stock went up unless a goods receipt already did it.';
  }

  @override
  String get purchaseFlowWhatNext => 'What next?';

  @override
  String get purchaseFlowDismiss => 'Dismiss';

  @override
  String get drawerDiscard =>
      'Close without saving? What you typed will be lost.';

  @override
  String gstfileDates(String ret, String due, String last) {
    return '$ret was due on $due. It can be filed up to $last, three years after the due date.';
  }

  @override
  String gstfileBarred(String ret, String period, String date) {
    return '$ret for $period can no longer be filed. The three-year window closed on $date. Tax can still be demanded on this period.';
  }

  @override
  String get gstfileBasisTitle => 'Where input credit comes from';

  @override
  String get gstfileBasisNameBooks => 'My books';

  @override
  String get gstfileBasisName2b => 'GSTR-2B statement';

  @override
  String get gstfileBasisBooks =>
      'Credit is taken from the purchase bills in the books. Compare it with the statement below before filing.';

  @override
  String get gstfileBasis2b =>
      'Credit is limited to what the GSTR-2B statement shows. A bill earns the lower of the books and the statement. Queried rows, rows the statement marks not available, statement rows with no bill in the books and bills missing from the statement are held back.';

  @override
  String get gstfileNoImport =>
      'No GSTR-2B statement has been imported for this period, so credit is taken from the books. Import the statement under GST compliance.';

  @override
  String get gstfileRowsClaim => 'Claimed from the statement';

  @override
  String get gstfileRowsQueried => 'Held back: queried with the supplier';

  @override
  String get gstfileRowsNotAvailable =>
      'Held back: statement says not available';

  @override
  String get gstfileRowsInStatementNotInBooks =>
      'Held back: on the statement, no bill in the books';

  @override
  String get gstfileRowsInBooksNotInStatement =>
      'Waiting: bill in the books, not on the statement';

  @override
  String get gstcompareTitle => 'GSTR-3B side by side';

  @override
  String get gstcompareHelp =>
      'Type what the portal pre-filled and what was finally filed. The differences from the ERP show beside each line. Saving these never reopens the review of the return.';

  @override
  String get gstcompareLine => 'Line';

  @override
  String get gstcompareErp => 'ERP';

  @override
  String get gstcomparePortal => 'Portal';

  @override
  String get gstcompareFinal => 'Filed';

  @override
  String get gstcompareDifference => 'Difference from ERP';

  @override
  String get gstcompareSame => 'same';

  @override
  String get gstcompareSaved => 'Saved';

  @override
  String get gstcompareLinesOutwardTax => 'Outward tax (3.1)';

  @override
  String get gstcompareLinesItcAvailable => 'Input credit available (4)';

  @override
  String get gstcompareLinesItcReversed => 'Input credit reversed';

  @override
  String get gstcompareLinesItcNet => 'Net input credit';

  @override
  String get gstcompareLinesCashPayable => 'Tax to pay in cash';

  @override
  String get gstcompareStatusWaiting => 'Nothing typed';

  @override
  String get gstcompareStatusMatch => 'Matches';

  @override
  String get gstcompareStatusDiffers => 'Differs';

  @override
  String get gstamendTitle => 'Amendments to earlier supplies';

  @override
  String get gstamendHelp =>
      'Correct an invoice, credit or debit note, or B2C summary from an earlier month. It is reported in this return in the amendment table (B2BA, CDNRA or B2CSA), against the original it replaces.';

  @override
  String get gstamendAdd => 'Add amendment';

  @override
  String get gstamendNone => 'No amendments in this period.';

  @override
  String get gstamendKind => 'What is being corrected';

  @override
  String get gstamendKindsB2b => 'Invoice (B2BA)';

  @override
  String get gstamendKindsCdn => 'Credit or debit note (CDNRA)';

  @override
  String get gstamendKindsB2cs => 'B2C summary (B2CSA)';

  @override
  String get gstamendNoteType => 'Note type';

  @override
  String get gstamendCredit => 'Credit note';

  @override
  String get gstamendDebit => 'Debit note';

  @override
  String get gstamendOriginalNumber => 'Original number';

  @override
  String get gstamendOriginalDate => 'Original date';

  @override
  String get gstamendNumber => 'Corrected number';

  @override
  String get gstamendDate => 'Corrected date';

  @override
  String get gstamendOriginalPeriod => 'Month first reported';

  @override
  String get gstamendOriginalPeriodHint => 'MMYYYY, for example 082026';

  @override
  String get gstamendSupply => 'Supply';

  @override
  String get gstamendIntra => 'Within the state (CGST and SGST)';

  @override
  String get gstamendInter => 'Other state (IGST)';

  @override
  String get gstamendRate => 'GST rate';

  @override
  String get gstamendTaxable => 'Corrected taxable value';

  @override
  String get gstamendTaxableHint => 'Tax is worked out from the rate.';

  @override
  String get gstamendReason => 'Why it is being corrected';

  @override
  String get gstamendErrorsInvalidPeriod => 'The return period is not valid.';

  @override
  String get gstamendErrorsNoLines => 'Add the corrected values.';

  @override
  String get gstamendErrorsInvalidGstin => 'The buyer\'s GSTIN is not valid.';

  @override
  String get gstamendErrorsOriginalRequired =>
      'Give the number and date of the original.';

  @override
  String get gstamendErrorsCorrectedRequired =>
      'Give the corrected number and date.';

  @override
  String get gstamendErrorsOriginalNotEarlier =>
      'The original must be from an earlier month than this return. A correction within the same month is made before filing.';

  @override
  String get gstamendErrorsOriginalPeriodRequired =>
      'Give the month first reported, as MMYYYY.';

  @override
  String get gstamendErrorsNoteTypeRequired =>
      'Choose credit note or debit note.';

  @override
  String get gstamendErrorsInvalidRate => 'Choose a GST rate from the list.';

  @override
  String get gstamendErrorsNegativeAmount => 'Amounts cannot be negative.';

  @override
  String get gstamendErrorsIgstOnIntra =>
      'A supply within the state carries CGST and SGST, not IGST.';

  @override
  String get gstamendErrorsCgstSgstOnInter =>
      'A supply to another state carries IGST, not CGST and SGST.';

  @override
  String get gstamendErrorsTaxDoesNotMatchRate =>
      'The tax does not follow the rate.';

  @override
  String get gstamendErrorsWorkpaperFiledReopenFirst =>
      'This return is already filed. Reopen it before changing amendments.';

  @override
  String get purchaseMatchTitle => 'Ordered, received and billed';

  @override
  String get purchaseMatchStatusMatched => 'Matched';

  @override
  String get purchaseMatchStatusOpen => 'Still open';

  @override
  String get purchaseMatchStatusException => 'Needs a look';

  @override
  String purchaseMatchRateCost(String amount) {
    return 'Billed above the order by $amount';
  }

  @override
  String get purchaseMatchItem => 'Item';

  @override
  String get purchaseMatchOrdered => 'Ordered';

  @override
  String get purchaseMatchReceived => 'Received';

  @override
  String get purchaseMatchBilled => 'Billed';

  @override
  String get purchaseMatchOrderRate => 'Order rate';

  @override
  String get purchaseMatchBilledRate => 'Billed rate';

  @override
  String get purchaseMatchLook => 'To look at';

  @override
  String get purchaseMatchFlagsOk => 'All agree';

  @override
  String purchaseMatchFlagsBilledMoreThanReceived(String excess) {
    return 'Billed $excess more than was received. Ask the supplier for a credit note.';
  }

  @override
  String get purchaseMatchFlagsReceivedNotBilled =>
      'Received, bill not booked yet.';

  @override
  String purchaseMatchFlagsRateDiffers(String diff) {
    return 'Billed rate differs from the order by $diff a piece.';
  }

  @override
  String purchaseMatchFlagsShortSupply(String short) {
    return 'Short by $short or never arrived.';
  }

  @override
  String purchaseMatchFlagsDamaged(String damaged) {
    return '$damaged came damaged.';
  }

  @override
  String purchaseMatchFlagsOnHold(String hold) {
    return '$hold on quality hold.';
  }

  @override
  String get purchaseMatchFlagsNotYetReceived => 'Not all received yet.';

  @override
  String get scorecardDamaged => 'Damaged %';

  @override
  String get scorecardLeadSpread => 'Lead time spread (days)';

  @override
  String get scorecardFirstLead => 'Days to first receipt';

  @override
  String get scorecardLeadVsTarget => 'Days over the usual lead time';

  @override
  String get scorecardLandedVsQuote => 'Landed cost against quote %';

  @override
  String get scorecardOpenClaims => 'Open claims';

  @override
  String get scorecardOldestClaim => 'Oldest claim (days)';

  @override
  String get scorecardTitle => 'Supplier scorecard';

  @override
  String get scorecardSubtitle =>
      'How each supplier did on orders in the range: on time, in full, short and damaged goods, and billed against ordered rates.';

  @override
  String get scorecardSupplier => 'Supplier';

  @override
  String get scorecardOrders => 'Orders';

  @override
  String get scorecardOnTime => 'On time %';

  @override
  String get scorecardInFull => 'In full %';

  @override
  String get scorecardProblem => 'Short or damaged %';

  @override
  String get scorecardClaim => 'Claim value';

  @override
  String get scorecardLead => 'Days to deliver';

  @override
  String get scorecardRateGap => 'Billed vs ordered rate %';

  @override
  String get scorecardPayables => 'Payables';

  @override
  String get scorecardEmpty => 'No orders in this range.';

  @override
  String get scorecardNote =>
      'On time counts receipts by the expected date on the order, so orders without one are left out of it. In full is received against ordered. Claim value is short, damaged and returned goods at the receipt rate.';

  @override
  String get poApprovalWaitingTitle => 'This order is waiting for approval';

  @override
  String get poApprovalWaitingHelp =>
      'It is above the approval limit. Nothing can be received or billed on it until someone with the approve right accepts it.';

  @override
  String get poApprovalRejectedTitle => 'This order was rejected';

  @override
  String get poApprovalRejectedHelp => 'It has been cancelled.';

  @override
  String poApprovalRejectedWhy(String note) {
    return 'It has been cancelled. Reason: $note';
  }

  @override
  String get poApprovalApprove => 'Approve order';

  @override
  String get poApprovalRejectAsk => 'Reject';

  @override
  String get poApprovalReject => 'Reject and cancel';

  @override
  String get poApprovalBack => 'Back';

  @override
  String get poApprovalReason => 'Why it is rejected';

  @override
  String get poApprovalLimitTitle => 'Purchase order approval';

  @override
  String get poApprovalLimitHelp =>
      'Orders above this value wait for someone with the purchase approve right. People who have that right are never held up by it.';

  @override
  String get poApprovalLimitLabel => 'Approval limit (₹)';

  @override
  String get poApprovalLimitHint => 'Leave empty for no limit.';

  @override
  String get poApprovalSave => 'Save';

  @override
  String get poApprovalSaved => 'Saved';

  @override
  String get poApprovalErrorsOrderNotWaiting =>
      'This order is not waiting for approval.';

  @override
  String get poApprovalErrorsReasonRequired =>
      'Give a reason for rejecting it.';

  @override
  String get poApprovalErrorsOrderNotApproved =>
      'This purchase order has not been approved, so goods cannot be received or billed on it.';

  @override
  String get poApprovalErrorsInvalidAmount =>
      'Enter the limit as a rupee amount.';

  @override
  String get quotesWantedQty => 'Quantity wanted';

  @override
  String quotesBelowMoq(String n) {
    return 'Minimum $n';
  }

  @override
  String get quotesFreightEstimated => 'with the usual freight';

  @override
  String get quotesTitle => 'Quote comparison';

  @override
  String get quotesSubtitle =>
      'Prices suppliers have quoted for one item, side by side, cheapest landed cost first.';

  @override
  String get quotesItem => 'Item';

  @override
  String get quotesChooseItem => 'Choose an item';

  @override
  String get quotesShow => 'Show quotes';

  @override
  String get quotesPick => 'Choose an item to compare its quotes.';

  @override
  String get quotesAdd => 'Record a quote';

  @override
  String get quotesSupplier => 'Supplier';

  @override
  String get quotesRate => 'Quoted rate';

  @override
  String get quotesRateHint => 'Per piece, before GST.';

  @override
  String get quotesExtra => 'Freight and other cost';

  @override
  String get quotesExtraHint => 'Expected per piece, before GST.';

  @override
  String get quotesMinQty => 'Minimum quantity';

  @override
  String get quotesLead => 'Days to deliver';

  @override
  String get quotesQuotedOn => 'Quoted on';

  @override
  String get quotesValidUntil => 'Valid until';

  @override
  String get quotesNote => 'Note';

  @override
  String get quotesLanded => 'Landed cost';

  @override
  String get quotesOverCheapest => 'Dearer than cheapest';

  @override
  String get quotesVsLast => 'Against last paid';

  @override
  String get quotesCheapest => 'Cheapest';

  @override
  String get quotesExpired => 'Expired';

  @override
  String get quotesRemove => 'Remove';

  @override
  String get quotesNone => 'No quotes recorded for this item.';

  @override
  String quotesLastPaid(String rate, String supplier, String date) {
    return 'Last paid $rate a piece to $supplier on $date.';
  }

  @override
  String get quotesNeverBought => 'This item has not been bought before.';

  @override
  String get quotesNote2 =>
      'Landed cost is the quoted rate plus the freight and other cost you expect, before GST, because GST on purchases is recovered as credit. Expired quotes are shown last and never marked cheapest.';

  @override
  String get quotesErrorsValidBeforeQuoted =>
      'The quote cannot be valid until a date before it was given.';

  @override
  String get quotesErrorsUnknownSupplier => 'Choose a supplier from the list.';

  @override
  String get quotesErrorsUnknownItem => 'Choose an item from the list.';

  @override
  String get quotesOrder => 'Order from this supplier';

  @override
  String get reconOverviewTitle => 'Reconciliation overview';

  @override
  String get reconOverviewSubtitle =>
      'Every place the books must agree with something else, in one list.';

  @override
  String get reconOverviewAsOf => 'As of';

  @override
  String get reconOverviewApply => 'Apply';

  @override
  String get reconOverviewArea => 'Area';

  @override
  String get reconOverviewBooks => 'Books';

  @override
  String get reconOverviewOther => 'Other side';

  @override
  String get reconOverviewDifference => 'Difference';

  @override
  String get reconOverviewStatus => 'Status';

  @override
  String get reconOverviewOpen => 'Open';

  @override
  String reconOverviewUnmatched(String count) {
    return '$count unmatched';
  }

  @override
  String get reconOverviewOverallOk =>
      'Everything that could be compared agrees.';

  @override
  String get reconOverviewOverallDiffers =>
      'Something does not agree. Open the rows marked Differs.';

  @override
  String get reconOverviewOverallWaiting => 'Nothing to compare yet.';

  @override
  String get reconOverviewStateOk => 'Agrees';

  @override
  String get reconOverviewStateDiffers => 'Differs';

  @override
  String get reconOverviewStateWaiting => 'Nothing to compare';

  @override
  String get reconOverviewAreasCustomersName => 'Customers';

  @override
  String get reconOverviewAreasCustomersWhat =>
      'Customer ledgers against the receivables report.';

  @override
  String get reconOverviewAreasSuppliersName => 'Suppliers';

  @override
  String get reconOverviewAreasSuppliersWhat =>
      'Supplier ledgers against the payables report.';

  @override
  String get reconOverviewAreasStockName => 'Stock';

  @override
  String get reconOverviewAreasStockWhat =>
      'Stock register value against the stock ledger.';

  @override
  String get reconOverviewAreasBankName => 'Bank';

  @override
  String get reconOverviewAreasBankWhat =>
      'Bank statement lines not yet matched to an entry.';

  @override
  String get reconOverviewAreasGstName => 'GST credit';

  @override
  String reconOverviewAreasGstWhat(String period) {
    return 'Input credit in the books against the GSTR-2B statement for $period.';
  }

  @override
  String get reconOverviewNote =>
      'A difference of a rupee is treated as rounding. Customers and suppliers can differ when a party has paid in advance, because the report settles payments against bills. Bank has no second figure: it counts statement lines still waiting to be matched.';

  @override
  String get recurringTitle => 'Recurring entries';

  @override
  String get recurringSubtitle =>
      'Rent, loan instalments, subscriptions and other entries that repeat. They post as ordinary vouchers.';

  @override
  String get recurringAdd => 'New recurring entry';

  @override
  String get recurringRun => 'Post due entries';

  @override
  String get recurringName => 'Name';

  @override
  String get recurringType => 'Voucher type';

  @override
  String get recurringTypesJournal => 'Journal';

  @override
  String get recurringTypesPayment => 'Payment';

  @override
  String get recurringDebit => 'Debit';

  @override
  String get recurringCredit => 'Credit';

  @override
  String get recurringAmount => 'Amount';

  @override
  String get recurringFrequency => 'How often';

  @override
  String get recurringFreqMonthly => 'Every month';

  @override
  String get recurringFreqQuarterly => 'Every quarter';

  @override
  String get recurringFreqYearly => 'Every year';

  @override
  String get recurringDay => 'Day of the month';

  @override
  String get recurringDayHint =>
      'A day past the end of a short month falls on its last day.';

  @override
  String get recurringStartOn => 'Starts';

  @override
  String get recurringEndsOn => 'Ends (optional)';

  @override
  String get recurringNarration => 'Narration';

  @override
  String get recurringEntry => 'Entry';

  @override
  String get recurringNext => 'Next on';

  @override
  String get recurringOff => 'stopped';

  @override
  String recurringOnDay(String day) {
    return 'on day $day';
  }

  @override
  String recurringUntil(String date) {
    return 'until $date';
  }

  @override
  String get recurringStop => 'Stop';

  @override
  String get recurringResume => 'Resume';

  @override
  String recurringDueCount(String count) {
    return 'Entries due to post: $count.';
  }

  @override
  String get recurringNothingDue => 'Nothing is due.';

  @override
  String recurringPosted(String count) {
    return 'Vouchers posted: $count.';
  }

  @override
  String recurringFailedOne(String name, String date, String error) {
    return '$name on $date could not be posted: $error';
  }

  @override
  String get recurringNone => 'No recurring entries yet.';

  @override
  String get recurringNote =>
      'Each due date posts one voucher, once; pressing the button again never posts the same date twice. A date that cannot be posted, for example in a locked period, stays due and is shown here. Entries before today catch up, up to a year at a time.';

  @override
  String get recurringErrorsAtLeastTwoLines =>
      'An entry needs a debit and a credit.';

  @override
  String get recurringErrorsVoucherNotBalanced =>
      'Debit and credit must be the same amount.';

  @override
  String get recurringErrorsEndsBeforeStart =>
      'The end date is before the start date.';

  @override
  String get reservationsTitle => 'Stock set aside for this order';

  @override
  String get reservationsHelp =>
      'Setting aside takes only what is free, in line order. Delivering a line lets its stock go by itself. It stops other orders from taking the same pieces; it does not lock the godown.';

  @override
  String get reservationsReserve => 'Set aside stock';

  @override
  String get reservationsRelease => 'Release';

  @override
  String get reservationsItem => 'Item';

  @override
  String get reservationsOrdered => 'Ordered';

  @override
  String get reservationsSent => 'Sent';

  @override
  String get reservationsHeld => 'Set aside';

  @override
  String get reservationsToGet => 'Still to get';

  @override
  String get reservationsFree => 'Free now';

  @override
  String get reservationsInstead => 'Same style in stock:';

  @override
  String get reservationsCovers => 'covers it';

  @override
  String get reservationsUse => 'Use this';

  @override
  String get reservationsWorkOutDates => 'Work out delivery dates';

  @override
  String get reservationsPromisedByHand => 'Promised';

  @override
  String reservationsPromisedFrom(String source) {
    return 'Can ship from $source:';
  }

  @override
  String get reservationsSourceStock => 'stock in hand';

  @override
  String get reservationsSourcePo => 'supplier order';

  @override
  String get reservationsSourceManual => 'a date given by hand';

  @override
  String get reservationsErrorsSubstituteOtherStyle =>
      'That item is from a different style.';

  @override
  String get reservationsErrorsSubstituteSameItem =>
      'That is the item already on the line.';

  @override
  String get reservationsErrorsSubstituteNotAvailable =>
      'That item cannot be used: it is archived or not a stocked item.';

  @override
  String get reservationsErrorsSubstituteTaxDiffers =>
      'That item has a different tax rate, so it cannot replace this line.';

  @override
  String get reservationsErrorsSubstituteNoStock =>
      'That item has no free stock.';

  @override
  String get reservationsErrorsLineAlreadyDelivered =>
      'Part of this line has already been sent or invoiced, so it cannot be swapped.';

  @override
  String get reservationsErrorsOrderNotOpen =>
      'This order is closed or cancelled, so no stock can be set aside for it.';

  @override
  String get reservationsErrorsCreditHold =>
      'This order is on credit hold. An approver must clear the hold before stock can be set aside.';

  @override
  String get reservationsErrorsOverrideReasonRequired =>
      'Give a reason of at least three letters.';

  @override
  String get orderTimelineTitle => 'Order history';

  @override
  String get orderTimelineOnHold => 'On credit hold';

  @override
  String orderTimelinePieces(String n) {
    return '$n pcs';
  }

  @override
  String get orderTimelineCodesOrderCreated => 'Order created';

  @override
  String get orderTimelineCodesOrderClosed => 'Order closed';

  @override
  String get orderTimelineCodesOrderCancelled => 'Order cancelled';

  @override
  String get orderTimelineCodesCreditOverride => 'Credit block overridden';

  @override
  String get orderTimelineCodesCreditHoldSet => 'Put on credit hold';

  @override
  String get orderTimelineCodesCreditHoldCleared => 'Credit hold cleared';

  @override
  String get orderTimelineCodesReserved => 'Stock set aside';

  @override
  String get orderTimelineCodesConfirmed => 'Order confirmed';

  @override
  String get orderTimelineCodesReleased => 'Stock released';

  @override
  String get orderTimelineCodesHoldLapsed => 'Hold lapsed, stock released';

  @override
  String get orderTimelineCodesPicked => 'Pieces picked';

  @override
  String get orderTimelineCodesShortPick => 'Short pick, pieces not found';

  @override
  String get orderTimelineCodesSubstituted => 'Line swapped for another item';

  @override
  String get orderTimelineCodesPromised => 'Delivery date promised';

  @override
  String get orderTimelineCodesPickListCreated => 'Pick list made';

  @override
  String get orderTimelineCodesPickListDone => 'Pick list finished';

  @override
  String get orderTimelineCodesPickListDoneShort => 'Pick list finished short';

  @override
  String get orderTimelineCodesPickListCancelled => 'Pick list cancelled';

  @override
  String get orderTimelineCodesChallanPosted => 'Challan made';

  @override
  String get orderTimelineCodesChallanCancelled => 'Challan cancelled';

  @override
  String get orderTimelineCodesInvoicePosted => 'Invoice made';

  @override
  String get orderTimelineCodesInvoiceCancelled => 'Invoice cancelled';

  @override
  String get orderTimelineCodesLineAdded => 'Line added';

  @override
  String get orderTimelineCodesLineChanged => 'Line changed';

  @override
  String get orderTimelineCodesLineRemoved => 'Line removed';

  @override
  String get orderTimelineCodesPromiseChanged => 'Promised date changed';

  @override
  String get orderTimelineCodesReceiptAllocated => 'Customer receipt allocated';

  @override
  String get orderTimelineCodesReceiptCancelled => 'Customer receipt cancelled';

  @override
  String get orderTimelineNoPreviousDate => 'No previous date';

  @override
  String get backordersTitle => 'Backorders';

  @override
  String get backordersSubtitle =>
      'What open orders want that no stock has been set aside for.';

  @override
  String get backordersItem => 'Item';

  @override
  String get backordersWanted => 'Short';

  @override
  String get backordersCustomers => 'Customers';

  @override
  String get backordersNeededBy => 'Needed by';

  @override
  String get backordersFree => 'Free now';

  @override
  String get backordersIncoming => 'On order';

  @override
  String get backordersFirstArrival => 'First arrival';

  @override
  String get backordersAction => 'What to do';

  @override
  String get backordersCovered => 'Purchase orders cover it';

  @override
  String get backordersBuy => 'Needs buying';

  @override
  String get backordersByOrder => 'Order by order';

  @override
  String get backordersOrder => 'Order';

  @override
  String get backordersCustomer => 'Customer';

  @override
  String get backordersDeliverBy => 'Deliver by';

  @override
  String get backordersPromisedOn => 'Can promise';

  @override
  String get backordersCoveredShort => 'Covered';

  @override
  String backordersUnmet(String n) {
    return '$n still short';
  }

  @override
  String get backordersNoDate => 'Arrival date unknown';

  @override
  String get backordersEmpty => 'No order is waiting for stock.';

  @override
  String get backordersNote =>
      'Free stock is normally set aside from the order page, so most of what is left here is stock you do not have. Purchase orders waiting for approval are not counted as arriving.';

  @override
  String get promisesTitle => 'What was promised to the customer';

  @override
  String get promisesHelp =>
      'Write down what was said by WhatsApp, on the phone or in person, so it can be checked against what happened.';

  @override
  String get promisesNone => 'Nothing recorded for this order.';

  @override
  String get promisesChannelLabel => 'How';

  @override
  String get promisesDateLabel => 'Promised for';

  @override
  String get promisesTextLabel => 'What was said';

  @override
  String get promisesPlaceholder =>
      'For example: said it would leave on Friday';

  @override
  String get promisesAdd => 'Add promise';

  @override
  String promisesBy(String date) {
    return 'by $date';
  }

  @override
  String get promisesMarkKept => 'Kept';

  @override
  String get promisesMarkBroken => 'Broken';

  @override
  String get promisesChannelWhatsapp => 'WhatsApp';

  @override
  String get promisesChannelPhone => 'Phone';

  @override
  String get promisesChannelVisit => 'In person';

  @override
  String get promisesChannelOther => 'Other';

  @override
  String get promisesStatusOpen => 'Open';

  @override
  String get promisesStatusKept => 'Kept';

  @override
  String get promisesStatusBroken => 'Broken';

  @override
  String get promisesErrorsOrderOtherCustomer =>
      'That order belongs to a different customer.';

  @override
  String get promisesErrorsValidation =>
      'Give the channel and at least three letters of what was said.';

  @override
  String get binsTitle => 'Bins';

  @override
  String get binsSubtitle =>
      'Where pieces sit inside a godown. A bin is a place, not a second stock count.';

  @override
  String get binsGodown => 'Godown';

  @override
  String get binsShow => 'Show';

  @override
  String get binsNoGodown => 'Add a godown first.';

  @override
  String get binsCode => 'Bin code';

  @override
  String get binsCodeHint => 'For example A-03-2.';

  @override
  String get binsNote => 'Note';

  @override
  String get binsAdd => 'Add bin';

  @override
  String get binsBin => 'Bin';

  @override
  String get binsItem => 'Item';

  @override
  String get binsQty => 'Quantity';

  @override
  String get binsPutAway => 'Put away';

  @override
  String get binsArchive => 'Remove empty bin';

  @override
  String get binsEmpty => 'Nothing in this bin.';

  @override
  String get binsNone => 'No bins in this godown yet.';

  @override
  String get binsMove => 'Move';

  @override
  String get binsMoveTo => 'Move to';

  @override
  String get binsUnplacedTitle => 'In stock, not in any bin';

  @override
  String get binsAllPlaced => 'Everything in stock has a bin.';

  @override
  String get binsByBinTitle => 'Stock by bin';

  @override
  String get binsByBinSubtitle =>
      'What every bin holds across all godowns, and when it last moved.';

  @override
  String get binsByBinEmpty => 'Nothing has been put away in a bin yet.';

  @override
  String get binsLastMoved => 'Last moved';

  @override
  String get binsSeeByBin => 'See stock in every bin';

  @override
  String get binsDriftTitle => 'Bins hold more than the godown does';

  @override
  String binsDriftOne(String item, String assigned, String stock) {
    return '$item: $assigned shelved in bins, $stock in stock. Recount and correct the bins.';
  }

  @override
  String get binsErrorsBinExists =>
      'That bin code already exists in this godown.';

  @override
  String get binsErrorsMoreThanUnplaced =>
      'That is more than is in stock and not already in a bin.';

  @override
  String get binsErrorsMoreThanInBin => 'That is more than the bin holds.';

  @override
  String get binsErrorsBinNotEmpty => 'Empty the bin before removing it.';

  @override
  String get binsErrorsDifferentWarehouse => 'Bins must be in the same godown.';

  @override
  String get binsErrorsUnknownWarehouse => 'Choose a godown from the list.';

  @override
  String get pickingTitle => 'Pick lists';

  @override
  String get pickingSubtitle =>
      'The walk through the bins for an order, checked by scanning.';

  @override
  String get pickingNumber => 'Pick list';

  @override
  String get pickingOrder => 'Order';

  @override
  String get pickingCustomer => 'Customer';

  @override
  String get pickingStatus => 'Status';

  @override
  String get pickingExceptionsShort => 'Scan problems';

  @override
  String get pickingStatusesOpen => 'Picking';

  @override
  String get pickingStatusesDone => 'Done';

  @override
  String get pickingStatusesCancelled => 'Cancelled';

  @override
  String get pickingEmpty => 'No pick lists yet.';

  @override
  String get pickingEmptyHint =>
      'Make one from a sales order once stock is set aside for it.';

  @override
  String get pickingMake => 'Make pick list';

  @override
  String get pickingGodown => 'Godown';

  @override
  String pickingSummary(String customer, String order, String warehouse) {
    return '$customer, order $order, from $warehouse.';
  }

  @override
  String pickingProgress(String done, String total) {
    return 'Picked $done of $total';
  }

  @override
  String pickingUnplaced(String count) {
    return 'Lines with no bin: $count. The picker has to find them in the godown.';
  }

  @override
  String get pickingScan => 'Scan or type a barcode';

  @override
  String get pickingBinCode => 'Bin (optional)';

  @override
  String get pickingBinHint =>
      'Scan the shelf label too and a piece taken from the wrong bin is flagged.';

  @override
  String get pickingCount => 'Count it';

  @override
  String get pickingBin => 'Bin';

  @override
  String get pickingItem => 'Item';

  @override
  String get pickingToPick => 'To pick';

  @override
  String get pickingPicked => 'Picked';

  @override
  String get pickingNoBin => 'No bin';

  @override
  String pickingResultOk(String code) {
    return 'Counted $code.';
  }

  @override
  String pickingResultWrong(String code) {
    return '$code is not on this list. Put it back.';
  }

  @override
  String pickingResultExtra(String code) {
    return '$code is already complete on this list. That is one too many.';
  }

  @override
  String pickingResultWrongBin(String code) {
    return '$code was counted, but it came from a different bin than the list says.';
  }

  @override
  String get pickingExceptions => 'Scans that did not belong';

  @override
  String get pickingResolve => 'Resolve';

  @override
  String get pickingResolveAsk => 'What was decided about this?';

  @override
  String pickingResolvedAs(String text) {
    return 'Resolved: $text';
  }

  @override
  String get pickingSave => 'Save';

  @override
  String get pickingFinish => 'Finish picking';

  @override
  String get pickingCancel => 'Cancel list';

  @override
  String get pickingShortAsk => 'Some lines are still short.';

  @override
  String get pickingAcceptShort => 'Finish anyway, short';

  @override
  String get pickingDone => 'Picking is done.';

  @override
  String get pickingDoneShort => 'Picking is done, with lines short.';

  @override
  String get pickingMakeChallan => 'Make the delivery challan';

  @override
  String get pickingErrorsNothingToPick =>
      'Nothing is left to list. Set stock aside for the order first, or it is already on a list.';

  @override
  String get pickingErrorsOrderNotOpen => 'This order is closed or cancelled.';

  @override
  String get pickingErrorsLinesMissing => 'Some lines are still short.';

  @override
  String get pickingErrorsPickListNotOpen =>
      'This list is already finished or cancelled.';

  @override
  String get pickingErrorsUnknownWarehouse => 'Choose a godown from the list.';

  @override
  String get pickingErrorsExceptionResolved =>
      'That scan problem is already resolved.';

  @override
  String get pickingErrorsReasonRequired =>
      'Write what was decided, at least a few words.';

  @override
  String get pickingErrorsQtyMustBePositive =>
      'The quantity must be more than zero.';

  @override
  String get pickingErrorsItemNotOnPickList =>
      'That item is not on this pick list.';

  @override
  String get pickingErrorsNothingLeftToPack =>
      'Everything picked for that item is already in a carton, or nothing has been picked yet.';

  @override
  String get pickingErrorsOverPack =>
      'That is more than was picked and is not yet in a carton.';

  @override
  String get pickingErrorsPackingBoxNotOpen =>
      'That carton is already sealed. Reopen it to add more.';

  @override
  String get pickingErrorsBoxForOtherList =>
      'That carton is being packed from a different pick list.';

  @override
  String get pickingErrorsPackingBoxNotEmpty =>
      'That carton was filled by hand. Use an empty carton.';

  @override
  String get pickingErrorsPackingBoxEmpty =>
      'Pack something into the carton before sealing it.';

  @override
  String get pickingErrorsPackingBoxFromPick =>
      'This carton holds what was scanned from a pick list. Change it by scanning.';

  @override
  String get pickingErrorsPickListCancelled => 'This pick list was cancelled.';

  @override
  String get pickingPackTitle => 'Pack into cartons';

  @override
  String get pickingPackHint =>
      'Scan each picked piece into a carton. A carton can only hold what was picked and is not yet packed.';

  @override
  String get pickingPackCarton => 'Carton';

  @override
  String get pickingPackNewCarton => 'New carton';

  @override
  String get pickingPackScan => 'Scan or type a barcode';

  @override
  String get pickingPackQty => 'Pieces';

  @override
  String get pickingPackAdd => 'Pack it';

  @override
  String get pickingPackSeal => 'Seal carton';

  @override
  String get pickingPackItem => 'Item';

  @override
  String get pickingPackPicked => 'Picked';

  @override
  String get pickingPackPacked => 'Packed';

  @override
  String get pickingPackToPack => 'To pack';

  @override
  String get pickingPackAllPacked =>
      'Everything picked is in a sealed or open carton.';

  @override
  String pickingPackLeft(String count) {
    return '$count pieces still to pack.';
  }

  @override
  String get pickingPackCartons => 'Cartons from this list';

  @override
  String pickingPackPieces(String count) {
    return '$count pieces';
  }

  @override
  String get pickingPackOpen => 'Open';

  @override
  String get pickingPackSealed => 'Sealed';

  @override
  String get pickingPackPartial => 'Sealed, more to come';

  @override
  String get pickingPackNone => 'No cartons yet.';

  @override
  String get deliveryProofTitle => 'Proof of delivery';

  @override
  String get deliveryProofRecord => 'Record proof';

  @override
  String get deliveryProofNone => 'No proof of delivery recorded yet.';

  @override
  String get deliveryProofItem => 'Item';

  @override
  String get deliveryProofDelivered => 'Delivered';

  @override
  String get deliveryProofShort => 'Short';

  @override
  String get deliveryProofDamaged => 'Damaged';

  @override
  String get deliveryProofReceivedBy => 'Received by';

  @override
  String get deliveryProofReceivedOn => 'Received on';

  @override
  String get deliveryProofPhoto => 'Photo or signed copy';

  @override
  String get deliveryProofPhotoHint =>
      'A picture of the signed challan or the parcel.';

  @override
  String get deliveryProofAnyProblem =>
      'Anything short or damaged? Leave blank if not.';

  @override
  String get deliveryProofNote => 'Note';

  @override
  String deliveryProofReceivedLine(String by, String date) {
    return 'Received by $by on $date.';
  }

  @override
  String deliveryProofClaimLine(String owner, String deadline) {
    return 'Claim owner: $owner. Raise the claim by $deadline.';
  }

  @override
  String get deliveryProofClean => 'Everything arrived as sent.';

  @override
  String get deliveryProofStateNone => 'Delivered clean';

  @override
  String get deliveryProofStateOpen => 'Claim open';

  @override
  String get deliveryProofStateDueSoon => 'Claim due soon';

  @override
  String get deliveryProofStateOverdue => 'Claim overdue';

  @override
  String get deliveryProofStateSettled => 'Claim settled';

  @override
  String get deliveryProofStateWaived => 'Claim waived';

  @override
  String get deliveryProofSettle => 'Mark claim settled';

  @override
  String get deliveryProofWaive => 'Waive claim';

  @override
  String get deliveryProofCloseAsSettled => 'How it was settled';

  @override
  String get deliveryProofCloseAsWaived => 'Why it is waived';

  @override
  String get deliveryProofPageTitle => 'Delivery proofs';

  @override
  String get deliveryProofPageSubtitle =>
      'Claims for short or damaged goods still open, and challans with no proof of delivery.';

  @override
  String get deliveryProofClaimsTitle => 'Open claims';

  @override
  String get deliveryProofAwaitingTitle => 'Sent, no proof yet';

  @override
  String get deliveryProofChallan => 'Challan';

  @override
  String get deliveryProofCustomer => 'Customer';

  @override
  String get deliveryProofOwner => 'Owner';

  @override
  String get deliveryProofDeadline => 'Raise by';

  @override
  String get deliveryProofStatus => 'Status';

  @override
  String get deliveryProofSentOn => 'Sent on';

  @override
  String get deliveryProofTransporter => 'Transporter';

  @override
  String get deliveryProofNoClaims => 'No open claims.';

  @override
  String get deliveryProofNoneAwaiting => 'Every recent challan has its proof.';

  @override
  String get deliveryProofPageNote =>
      'A claim is due a week after the goods were received. Only challans sent as a supply are chased, a few days after they leave.';

  @override
  String get deliveryProofErrorsProofExists =>
      'Proof is already recorded for this challan.';

  @override
  String get deliveryProofErrorsReceivedBeforeDispatch =>
      'The goods cannot be received before they were sent.';

  @override
  String get deliveryProofErrorsReceivedInFuture =>
      'The date received cannot be in the future.';

  @override
  String get deliveryProofErrorsMoreThanDelivered =>
      'Short and damaged together cannot be more than was delivered.';

  @override
  String get deliveryProofErrorsNegativeQuantity =>
      'Quantities cannot be negative.';

  @override
  String get deliveryProofErrorsEvidenceFileNotFound =>
      'The photo could not be found. Attach it again.';

  @override
  String get deliveryProofErrorsNoteRequired => 'Write how it was settled.';

  @override
  String get deliveryProofErrorsClaimClosed => 'This claim is already closed.';

  @override
  String get deliveryProofErrorsNoteCancelled => 'This challan is cancelled.';

  @override
  String get deliveryProofErrorsUnknownProofLine =>
      'That line is not part of this proof.';

  @override
  String get deliveryProofErrorsEvidenceCount =>
      'Add between one and ten files at a time.';

  @override
  String get deliveryProofErrorsReturnExists =>
      'The damaged pieces were already taken back for this claim.';

  @override
  String get deliveryProofErrorsNothingToReturn =>
      'No pieces were marked damaged, so there is nothing to take back.';

  @override
  String get deliveryProofErrorsClaimGoodsInvoiced =>
      'This challan is already invoiced. Raise a credit note instead.';

  @override
  String get deliveryProofErrorsWaiveNeedsApproval =>
      'Only someone who can approve sales may write a claim off.';

  @override
  String get deliveryProofErrorsCreditNoteNeedsSettled =>
      'A credit note can only be linked when the claim is settled.';

  @override
  String get deliveryProofErrorsCreditNoteNotFound =>
      'That credit note was not found for this customer.';

  @override
  String get deliveryProofErrorsNoClaim =>
      'There is no claim on this delivery.';

  @override
  String get deliveryProofErrorsClaimNotInvoiced =>
      'These goods have not been invoiced yet, so there is nothing to credit.';

  @override
  String get deliveryProofErrorsNothingToCredit =>
      'Nothing is left to credit: the pieces are already credited or have no value.';

  @override
  String get deliveryProofEvidence => 'Photos and signed copies';

  @override
  String get deliveryProofEvidenceNone => 'No photos added yet.';

  @override
  String get deliveryProofAddEvidence => 'Add photos';

  @override
  String get deliveryProofReturnDamaged => 'Take the damaged pieces back';

  @override
  String get deliveryProofReturned =>
      'The damaged pieces were taken back for inspection.';

  @override
  String get deliveryProofCreditNote => 'Raise credit note';

  @override
  String get deliveryProofCreditTitle =>
      'Credit note for the short and damaged pieces';

  @override
  String get deliveryProofInvoice => 'Invoice';

  @override
  String get deliveryProofCreditQty => 'Pieces';

  @override
  String get deliveryProofCreditValue => 'Value before GST';

  @override
  String get deliveryProofCreditHelp =>
      'The customer is credited what they paid per piece, with GST as on the invoice. Damaged pieces that came back are restocked by the goods-back record, not by this note. Confirming posts the credit note and settles the claim.';

  @override
  String get deliveryProofCreditConfirm => 'Confirm and raise credit note';

  @override
  String get deliveryProofCreditNotInvoiced =>
      'These goods have not been invoiced yet, so there is nothing to credit. Settle the claim when the invoice is made.';

  @override
  String get inspectionTitle => 'Return inspection';

  @override
  String get inspectionSubtitle =>
      'Goods customers sent back, waiting in Quality hold to be restocked or written off.';

  @override
  String get inspectionInspectFirst =>
      'Inspect the goods before they go back on the shelf';

  @override
  String get inspectionWaiting => 'Waiting to be inspected';

  @override
  String get inspectionFinished => 'Recently finished';

  @override
  String get inspectionNone => 'Nothing is waiting for inspection.';

  @override
  String get inspectionItem => 'Item';

  @override
  String get inspectionFrom => 'Came back on';

  @override
  String get inspectionBack => 'Came back';

  @override
  String get inspectionLeft => 'Still to decide';

  @override
  String get inspectionRestock => 'Back on the shelf';

  @override
  String get inspectionRestockTo => 'Godown to restock into';

  @override
  String get inspectionDefaultGodown => 'Main godown';

  @override
  String get inspectionWriteOff => 'Write off';

  @override
  String get inspectionReason => 'Reason';

  @override
  String get inspectionReasonsDamaged => 'Damaged';

  @override
  String get inspectionReasonsLost => 'Lost';

  @override
  String get inspectionReasonsOther => 'Other';

  @override
  String get inspectionDecide => 'Save';

  @override
  String inspectionResult(String restocked, String writtenOff) {
    return 'Restocked $restocked, written off $writtenOff';
  }

  @override
  String get inspectionNote =>
      'Tick the inspect option when recording a return or a credit note for goods. Those goods go to Quality hold instead of the shelf, so they cannot be sold until you decide. A large write-off may wait for an approver. What you do not decide stays on hold.';

  @override
  String get inspectionErrorsNothingDecided =>
      'Enter how many to restock or write off.';

  @override
  String get inspectionErrorsMoreThanRemaining =>
      'That is more than is still waiting.';

  @override
  String get inspectionErrorsNegativeQuantity =>
      'Quantities cannot be negative.';

  @override
  String get inspectionErrorsInspectionDone => 'This line is already finished.';

  @override
  String get inspectionErrorsRestockGodownRequired =>
      'Choose a godown to restock into.';

  @override
  String get inspectionErrorsUnknownWarehouse =>
      'Choose a different godown to restock into.';

  @override
  String get ledgerSummary => 'Ledger summary';

  @override
  String get ledgerTotalDebit => 'Total debit';

  @override
  String get ledgerTotalCredit => 'Total credit';

  @override
  String get ledgerEntries => 'Entries';

  @override
  String get ledgerVoucher => 'Voucher';

  @override
  String get ledgerMonthTotal => 'Month total';

  @override
  String get ledgerPeriodTotal => 'Total for the period';

  @override
  String get ledgerNone => 'No entries in this period.';

  @override
  String get ledgerViewTitle => 'Ledger statement';

  @override
  String get ledgerViewSubtitle =>
      'Trace the opening balance through bills, receipts, returns and adjustments to the closing balance.';

  @override
  String get ledgerViewExportCsv => 'Export CSV';

  @override
  String get ledgerViewSearchHint => 'Voucher, narration or counterpart';

  @override
  String get ledgerViewVoucherType => 'Voucher type';

  @override
  String get ledgerViewAllTypes => 'All voucher types';

  @override
  String get ledgerViewEntrySide => 'Entry side';

  @override
  String get ledgerViewBothSides => 'Debit and credit';

  @override
  String get ledgerViewPeriodSummary => 'Full-period balances and movements';

  @override
  String ledgerViewPeriodEntries(String count) {
    return '$count entries in the period';
  }

  @override
  String get ledgerViewBalanceEquation =>
      'Opening balance + debits - credits = closing balance. Dr and Cr identify the balance side.';

  @override
  String ledgerViewShowing(String shown, String total) {
    return 'Showing $shown of $total entries';
  }

  @override
  String get ledgerViewClearFilters => 'Clear entry filters';

  @override
  String get ledgerViewFilteredNote =>
      'Only matching entries are shown. Their running balances remain the original book balances; the summary above always covers the full period. CSV and print use the current entry filters.';

  @override
  String ledgerViewTableCaption(String account) {
    return 'Ledger entries for $account';
  }

  @override
  String get ledgerViewShownSubtotal => 'Subtotal of shown entries';

  @override
  String get ledgerViewFilteredTotal => 'Filtered movements';

  @override
  String get ledgerViewFullClosingAbove => 'Full closing shown above';

  @override
  String get ledgerViewNoMatches =>
      'No entries match these filters. Clear the entry filters to see the full period.';

  @override
  String get ledgerViewNoParticulars => 'No counterpart recorded';

  @override
  String get ledgerViewReversal => 'Reversal entry';

  @override
  String get ledgerViewInvalidPeriod =>
      'Choose real dates with From on or before To.';

  @override
  String get ledgerViewBalanceMismatch =>
      'The opening balance and period movements do not add up to the closing balance. Ask an accountant to check the ledger before using this statement.';

  @override
  String get ledgerViewBackToLedgers => 'Back to all ledgers';

  @override
  String gstr9Title(String fy) {
    return 'GSTR-9 annual return working, $fy';
  }

  @override
  String gstr9Due(String date) {
    return 'Due $date. Cannot be filed after three years from the due date.';
  }

  @override
  String get gstr9Basis => 'Table 8A is taken from';

  @override
  String get gstr9BasisHint =>
      'Your accountant decides this. Both figures are shown below.';

  @override
  String get gstr9Basis2b => 'GSTR-2B statements';

  @override
  String get gstr9BasisBooks => 'Purchase books';

  @override
  String get gstr9Accountant =>
      'This is a working, not a filing. Which source Table 8A should use for the year is for your accountant to confirm; change it here and check both figures.';

  @override
  String get gstr9HeadIgst => 'IGST';

  @override
  String get gstr9HeadCgst => 'CGST';

  @override
  String get gstr9HeadSgst => 'SGST';

  @override
  String get gstr9HeadCess => 'Cess';

  @override
  String get gstr9T4 => 'Table 4 to 5: supplies';

  @override
  String get gstr9Taxable => 'Taxable value (net of credit notes)';

  @override
  String get gstr9Tax => 'Tax on these supplies';

  @override
  String get gstr9ZeroRated => 'Zero rated supplies (exports, SEZ)';

  @override
  String get gstr9NilExempt => 'Nil rated and exempt supplies';

  @override
  String get gstr9Rcm => 'Inward supplies on reverse charge';

  @override
  String get gstr9T6 => 'Tables 6 and 7: credit';

  @override
  String get gstr9Availed => 'Credit availed (Table 6)';

  @override
  String get gstr9Reversed => 'Credit reversed (Table 7)';

  @override
  String get gstr9T8 => 'Table 8: credit against the statement';

  @override
  String gstr9EightA(String basis) {
    return '8A, per $basis';
  }

  @override
  String get gstr9Per2b => 'Credit per GSTR-2B statements';

  @override
  String get gstr9PerBooks => 'Credit per purchase books';

  @override
  String get gstr9EightB => '8B, credit availed in GSTR-3B';

  @override
  String get gstr9EightD => '8D, difference (8A less 8B and 8C)';

  @override
  String get gstr9T9 => 'Table 9: tax paid';

  @override
  String get gstr9Payable => 'Tax payable';

  @override
  String get gstr9ByCredit => 'Paid by credit';

  @override
  String get gstr9InCash => 'Paid in cash';

  @override
  String get gstr9DNoteAgrees => 'Credit availed agrees with Table 8A.';

  @override
  String get gstr9DNoteAvailableNotAvailed =>
      'Credit was available but not taken. Check whether it can still be claimed.';

  @override
  String get gstr9DNoteAvailedMoreThanAvailable =>
      'More credit was taken than Table 8A shows. Find the documents before filing.';

  @override
  String gstr9Missing2b(String count) {
    return 'No GSTR-2B statement is imported for $count months of this year, so the 2B figure is incomplete. Import the missing statements before relying on it.';
  }

  @override
  String gstr9NotBuilt(String items) {
    return 'Not built here: $items.';
  }

  @override
  String get gstr9NcAmendmentsOfTheYear =>
      'amendments of the year (Table 10 to 11)';

  @override
  String get gstr9NcLastYearTransactionsReportedThisYear =>
      'last year\'s items reported this year';

  @override
  String get gstr9NcDemandsAndRefunds => 'demands and refunds';

  @override
  String get gstr9NcLateFeeAndPenalty => 'late fee and penalty';

  @override
  String get gstr9NcHsnSummaryOfOutward => 'HSN summary of outward supplies';

  @override
  String get gstr9NcHsnSummaryOfInward => 'HSN summary of inward supplies';

  @override
  String get gstr9NcDifferenceOfTable8Reasons =>
      'reasons for the Table 8 difference';

  @override
  String get packingListTitle => 'Packing list';

  @override
  String packingListComplete(String boxes, String pieces) {
    return '$boxes cartons, $pieces pieces: agrees with the challan';
  }

  @override
  String packingListProblems(String count) {
    return '$count items do not agree with the challan';
  }

  @override
  String get packingListPrint => 'Print packing list';

  @override
  String get packingListItem => 'Item';

  @override
  String get packingListChallan => 'On challan';

  @override
  String get packingListPacked => 'In cartons';

  @override
  String get packingListState => 'Check';

  @override
  String get packingListSOk => 'Agrees';

  @override
  String packingListSShort(String n) {
    return '$n not packed';
  }

  @override
  String packingListSExtra(String n) {
    return '$n too many';
  }

  @override
  String get packingListRemove => 'Take off';

  @override
  String get packingListNone => 'No cartons are listed for this challan yet.';

  @override
  String get packingListAdd => 'Add packed cartons:';

  @override
  String get packingListAttach => 'Add to packing list';

  @override
  String get packingListErrorsPackingBoxNotPacked =>
      'Only a packed carton can be added. Pack it first.';

  @override
  String get packingListErrorsPackingBoxOnChallan =>
      'This carton is on a packing list. Take it off before reopening it.';

  @override
  String get packingListErrorsPackingBoxOnOtherChallan =>
      'This carton is already on another challan\'s packing list.';

  @override
  String get packingListErrorsChallanCancelled => 'This challan is cancelled.';

  @override
  String get packingListErrorsUnknownBox => 'That carton was not found.';

  @override
  String get packingListSizeWeightKg => 'Kg';

  @override
  String get packingListSizeLengthCm => 'L cm';

  @override
  String get packingListSizeWidthCm => 'W cm';

  @override
  String get packingListSizeHeightCm => 'H cm';

  @override
  String get packingListSizeSave => 'Save size';

  @override
  String packingListSizeWeighs(String kg) {
    return '$kg kg';
  }

  @override
  String get packingListSizeErrorsSizeInvalid =>
      'Weight and size must be numbers of zero or more.';

  @override
  String get packingListSizeErrorsNothingToChange => 'Type a weight or a size.';

  @override
  String get scanReceiveDamaged => 'Damaged';

  @override
  String get scanReceiveHold => 'Hold for inspection';

  @override
  String get scanReceiveNotSent => 'Not sent';

  @override
  String get scanReceiveOverAccepted =>
      'More than was ordered is counted. It will be accepted and listed with the receipt as over-delivery.';

  @override
  String get scanReceiveOverNeedsApprover =>
      'More than was ordered is counted. Only someone with the approve right can accept it; ask them to make this receipt.';

  @override
  String get scanReceiveNotOnOrderRecorded =>
      'They will be recorded with the receipt, not received.';

  @override
  String scanReceiveTitle(String number) {
    return 'Receive order $number by scanning';
  }

  @override
  String get scanReceiveSubtitle =>
      'Scan each piece or type a code and a count. Short and extra goods show as you go; nothing is saved until you make the receipt.';

  @override
  String get scanReceiveAction => 'Receive by scanning';

  @override
  String get scanReceiveCode => 'Barcode or code';

  @override
  String get scanReceiveQty => 'Count';

  @override
  String get scanReceiveAdd => 'Add';

  @override
  String get scanReceiveClear => 'Start again';

  @override
  String get scanReceiveItem => 'Item';

  @override
  String get scanReceiveOpen => 'Still to come';

  @override
  String get scanReceiveCounted => 'Counted';

  @override
  String get scanReceiveCheck => 'Check';

  @override
  String get scanReceiveComplete => 'All in';

  @override
  String scanReceiveShort(String n) {
    return '$n short';
  }

  @override
  String scanReceiveOver(String n) {
    return '$n extra';
  }

  @override
  String scanReceiveNotOnOrder(String items) {
    return 'Not on this order and left out of the receipt: $items.';
  }

  @override
  String scanReceiveUnknown(String codes) {
    return 'Codes that match no item: $codes.';
  }

  @override
  String get scanReceiveMake => 'Make goods receipt from these counts';

  @override
  String get scanReceivePartial =>
      'The order is not fully received; the rest can be received later.';

  @override
  String get scanReceiveErrorsOrderNotOpen =>
      'This order is cancelled or closed, so nothing can be received against it.';

  @override
  String get reportBarPeriod => 'Period';

  @override
  String get reportBarBetween => 'Between';

  @override
  String get reportBarFrom => 'From date';

  @override
  String get reportBarTo => 'To';

  @override
  String get reportBarToDate => 'To date';

  @override
  String get reportBarDate => 'Date';

  @override
  String get reportBarExcel => 'Excel report';

  @override
  String get reportBarPrint => 'Print';

  @override
  String get reportBarSearch => 'Search this report';

  @override
  String reportBarFilterColumn(String column) {
    return 'Filter $column';
  }

  @override
  String get reportBarPToday => 'Today';

  @override
  String get reportBarPYesterday => 'Yesterday';

  @override
  String get reportBarPThisWeek => 'This week';

  @override
  String get reportBarPThisMonth => 'This month';

  @override
  String get reportBarPLastMonth => 'Last month';

  @override
  String get reportBarPThisQuarter => 'This quarter';

  @override
  String get reportBarPThisYear => 'This year';

  @override
  String get reportBarPLastYear => 'Last year';

  @override
  String get reportBarPCustom => 'Custom';

  @override
  String get reportsMenuTitle => 'Reports';

  @override
  String get reportsMenuGTransactions => 'Transaction reports';

  @override
  String get reportsMenuGParty => 'Party reports';

  @override
  String get reportsMenuGGst => 'GST reports';

  @override
  String get reportsMenuGStock => 'Item and stock reports';

  @override
  String get reportsMenuGTaxes => 'Taxes';

  @override
  String get reportsMenuGOrders => 'Order reports';

  @override
  String get reportsMenuGOwner => 'Owner and year end';

  @override
  String get reportsMenuGExpenses => 'Expense reports';

  @override
  String get reportsMenuGLoans => 'Loan accounts';

  @override
  String get reportsMenuISale => 'Sale';

  @override
  String get reportsMenuIPurchase => 'Purchase';

  @override
  String get reportsMenuIDayBook => 'Day book';

  @override
  String get reportsMenuIAllTransactions => 'All transactions';

  @override
  String get reportsMenuIProfitLoss => 'Profit and loss';

  @override
  String get reportsMenuIBillProfit => 'Bill wise profit';

  @override
  String get reportsMenuICashFlow => 'Cash flow';

  @override
  String get reportsMenuITrialBalance => 'Trial balance';

  @override
  String get reportsMenuIBalanceSheet => 'Balance sheet';

  @override
  String get reportsMenuIBookRegisters => 'Cash, bank and expense books';

  @override
  String get reportsMenuIReceivables => 'Receivables by party';

  @override
  String get reportsMenuIPayables => 'Payables by supplier';

  @override
  String get reportsMenuIPartyProfit => 'Party wise profit and loss';

  @override
  String get reportsMenuIInterest => 'Interest on overdue';

  @override
  String get reportsMenuIReturns => 'GSTR-1 and GSTR-3B';

  @override
  String get reportsMenuIStatements => 'GSTR-2B and 2A';

  @override
  String get reportsMenuIAnnual => 'GSTR-9, 9C and Rule 37A';

  @override
  String get reportsMenuIGstRate => 'GST rate report';

  @override
  String get reportsMenuIStockSummary => 'Stock summary';

  @override
  String get reportsMenuIItemProfit => 'Item wise profit and loss';

  @override
  String get reportsMenuIStyleProfit => 'Style wise profit and loss';

  @override
  String get reportsMenuIStockAgeing => 'Stock ageing';

  @override
  String get reportsMenuIStockMovement => 'Stock movement';

  @override
  String get reportsMenuIColourSize => 'Colour and size';

  @override
  String get reportsMenuIDiscounts => 'Discounts';

  @override
  String get reportsMenuITcs => 'TCS report';

  @override
  String get reportsMenuITds => 'TDS';

  @override
  String get reportsMenuIMsme => 'MSME payments';

  @override
  String get reportsMenuISaleOrders => 'Sale orders';

  @override
  String get reportsMenuIBackorders => 'Backorders';

  @override
  String get reportsMenuICfo => 'Owner summary';

  @override
  String get reportsMenuIYearEnd => 'Year end';

  @override
  String get reportsMenuIIntegrity => 'Books check';

  @override
  String get reportsMenuIAll => 'All reports';

  @override
  String get reportsMenuIPartyStatement => 'Party statement';

  @override
  String get reportsMenuIAllParties => 'All parties';

  @override
  String get reportsMenuIPartyByItem => 'Party report by item';

  @override
  String get reportsMenuISaleByParty => 'Sale and purchase by party';

  @override
  String get reportsMenuISaleByGroup => 'Sale and purchase by party group';

  @override
  String get reportsMenuIHsnSummary => 'Sale summary by HSN';

  @override
  String get reportsMenuISacSummary => 'SAC report';

  @override
  String get reportsMenuILowStock => 'Low stock summary';

  @override
  String get reportsMenuIStockDetail => 'Stock detail';

  @override
  String get reportsMenuIItemDetail => 'Item detail';

  @override
  String get reportsMenuIItemDiscount => 'Item wise discount';

  @override
  String get reportsMenuIExpenseCategory => 'Expense category report';

  @override
  String get reportsMenuIExpenseItem => 'Expense item report';

  @override
  String get reportsMenuISaleOrderItems => 'Sale order items';

  @override
  String get reportsMenuILoanStatement => 'Loan statement';

  @override
  String get reportsMenuIAbcClass => 'Stock classes (A, B, C)';

  @override
  String get reportsMenuILikelyDue => 'Customers due to order';

  @override
  String get reportsMenuISaleByCategory => 'Sale and purchase by item category';

  @override
  String get reportsMenuIStockByCategory => 'Stock summary by item category';

  @override
  String get reportsMenuIDiscountReport => 'Discount report';

  @override
  String get reportsMenuIBankStatement => 'Bank statement';

  @override
  String get reportListsTransactions => 'All transactions';

  @override
  String get reportListsTransactionsHint =>
      'Every sale, purchase, return and payment of the period in one list.';

  @override
  String get reportListsDayBook => 'Day book';

  @override
  String get reportListsDayBookHint =>
      'One day: what was billed and the money that came in and went out.';

  @override
  String get reportListsBillProfit => 'Bill wise profit';

  @override
  String get reportListsBillProfitHint =>
      'What each sale invoice made after the cost of the goods in it.';

  @override
  String get reportListsBillProfitNote =>
      'Cost is the real cost from the stock ledger where it is known; \"Estimated\" rows use the item\'s standard cost.';

  @override
  String get reportListsGstRate => 'GST rate report';

  @override
  String get reportListsGstRateHint =>
      'Tax charged on sales and paid on purchases, for each GST rate, net of returns.';

  @override
  String get reportListsNone => 'Nothing to show for this period.';

  @override
  String get reportListsType => 'Document type';

  @override
  String get reportListsAllTypes => 'All transactions';

  @override
  String get reportListsEstimated => 'Estimated';

  @override
  String get reportListsActual => 'Actual';

  @override
  String get reportListsTypesSale => 'Sale';

  @override
  String get reportListsTypesPurchase => 'Purchase';

  @override
  String get reportListsTypesSaleReturn => 'Sale return';

  @override
  String get reportListsTypesPurchaseReturn => 'Purchase return';

  @override
  String get reportListsTypesCounterSale => 'Counter sale';

  @override
  String get reportListsTypesPaymentIn => 'Payment in';

  @override
  String get reportListsTypesPaymentOut => 'Payment out';

  @override
  String get reportListsCDate => 'Date';

  @override
  String get reportListsCRef => 'Ref no.';

  @override
  String get reportListsCInvoice => 'Invoice no.';

  @override
  String get reportListsCParty => 'Party name';

  @override
  String get reportListsCName => 'Name';

  @override
  String get reportListsCType => 'Type';

  @override
  String get reportListsCTotal => 'Total';

  @override
  String get reportListsCMoneyIn => 'Money in';

  @override
  String get reportListsCMoneyOut => 'Money out';

  @override
  String get reportListsCSaleAmount => 'Total sale amount';

  @override
  String get reportListsCCost => 'Cost of goods';

  @override
  String get reportListsCProfit => 'Profit (+) / loss (-)';

  @override
  String get reportListsCBasis => 'Cost basis';

  @override
  String get reportListsCRate => 'Tax rate';

  @override
  String get reportListsCTaxableSale => 'Taxable sale amount';

  @override
  String get reportListsCTaxOut => 'Tax out';

  @override
  String get reportListsCTaxablePurchase => 'Taxable purchase amount';

  @override
  String get reportListsCTaxIn => 'Tax in';

  @override
  String get reportListsFTotal => 'Total';

  @override
  String get reportListsFMoneyIn => 'Total money in';

  @override
  String get reportListsFMoneyOut => 'Total money out';

  @override
  String get reportListsFNet => 'Money in less money out';

  @override
  String get reportListsFSale => 'Total sale amount';

  @override
  String get reportListsFProfit => 'Total profit / loss';

  @override
  String get reportListsFTaxIn => 'Total tax in';

  @override
  String get reportListsFTaxOut => 'Total tax out';

  @override
  String get settingsUiTitle => 'Settings';

  @override
  String get settingsUiSearch => 'Search settings';

  @override
  String get settingsUiNoMatch => 'No setting matches that.';

  @override
  String get settingsUiReadOnly =>
      'You can see these options but not change them. Ask someone who can edit settings.';

  @override
  String get settingsUiTabGeneral => 'General';

  @override
  String get settingsUiTabTransaction => 'Transaction';

  @override
  String get settingsUiTabPrint => 'Print';

  @override
  String get settingsUiTabTaxes => 'Taxes and GST';

  @override
  String get settingsUiTabMessage => 'Transaction messages';

  @override
  String get settingsUiTabParty => 'Party';

  @override
  String get settingsUiTabItem => 'Item';

  @override
  String get settingsUiTabService => 'Service';

  @override
  String get settingsUiTabAccounting => 'Accounting';

  @override
  String get settingsUiHintGeneral =>
      'The business, its books, its data and how the screen looks on this device.';

  @override
  String get settingsUiHintTransaction =>
      'Numbering, approvals, locks and counter and expense settings.';

  @override
  String get settingsUiHintPrint =>
      'What the printed tax invoice and quotation show, the paper and the colour.';

  @override
  String get settingsUiHintTaxes =>
      'GST, HSN codes, and tax collected or deducted at source.';

  @override
  String get settingsUiHintMessage =>
      'Message templates and what has been sent to customers and suppliers.';

  @override
  String get settingsUiHintParty =>
      'Customers, suppliers, price lists and loyalty.';

  @override
  String get settingsUiHintItem =>
      'Sizes and colours, items, margins and stock limits.';

  @override
  String get settingsUiHintService =>
      'Repairs, alterations and service follow-ups.';

  @override
  String get settingsUiHintAccounting =>
      'The chart of accounts, posting defaults and closing the period.';

  @override
  String get settingsUiHintAmountDecimal => 'For example 0.00';

  @override
  String get settingsUiHintDefaultPrinter =>
      'A tax invoice goes to this printer first.';

  @override
  String get settingsUiHintDirect =>
      'Works when printing directly to the printer.';

  @override
  String get settingsUiHintAgent =>
      'The print agent runs on the counter computer (see tools/print-agent). Printer address: 192.168.1.50:9100 for a network printer, or usb:ShareName for a USB printer shared on Windows.';

  @override
  String get settingsUiHintNames =>
      'Give each kind of document the name your business uses. Leave a box empty to keep the standard name.';

  @override
  String get settingsUiHintUpi =>
      'Shown on the invoice when an amount is still due.';

  @override
  String get settingsUiGroupBusiness => 'Business';

  @override
  String get settingsUiGroupData => 'Data and history';

  @override
  String get settingsUiGroupNumbering => 'Document numbering';

  @override
  String get settingsUiGroupApprovals => 'Approvals and locks';

  @override
  String get settingsUiGroupCounter => 'Counter and expenses';

  @override
  String get settingsUiGroupGst => 'GST';

  @override
  String get settingsUiGroupDeducted => 'Tax collected and deducted at source';

  @override
  String get settingsUiGroupTemplates => 'Messages';

  @override
  String get settingsUiGroupParties => 'Parties and price lists';

  @override
  String get settingsUiGroupLoyalty => 'Loyalty and commission';

  @override
  String get settingsUiGroupItems => 'Items';

  @override
  String get settingsUiGroupPricing => 'Pricing and limits';

  @override
  String get settingsUiGroupAftersale => 'After sale';

  @override
  String get settingsUiGroupBooks => 'Books';

  @override
  String get settingsUiGroupPeriod => 'Period';

  @override
  String get settingsUiSectionHeader => 'Print company info / header';

  @override
  String get settingsUiSectionTotals => 'Totals and taxes';

  @override
  String get settingsUiSectionFooter => 'Footer';

  @override
  String get settingsUiSectionPaper => 'Paper';

  @override
  String get settingsUiSectionStock => 'Stock';

  @override
  String get settingsUiSectionSecurity => 'Security';

  @override
  String get settingsUiSectionPurchase => 'Supplier bill checks';

  @override
  String get settingsUiSectionAmounts => 'Amounts';

  @override
  String get settingsUiSectionRoll => 'Receipt options';

  @override
  String get settingsUiSectionReceipt => 'Counter receipt: what shows';

  @override
  String get settingsUiSectionItems => 'Item table';

  @override
  String get settingsUiPrefShowCompany => 'Company name';

  @override
  String get settingsUiPrefShowAddress => 'Address';

  @override
  String get settingsUiPrefShowGstin => 'GSTIN on sale';

  @override
  String get settingsUiPrefShowPan => 'PAN';

  @override
  String get settingsUiPrefShowTaxSummary => 'Tax summary by rate';

  @override
  String get settingsUiPrefShowWords => 'Print amount in words';

  @override
  String get settingsUiPrefShowBank => 'Bank details';

  @override
  String get settingsUiPrefShowTerms => 'Print terms and conditions';

  @override
  String get settingsUiPrefShowSignatory => 'Authorised signatory';

  @override
  String get settingsUiPrefPaper => 'Paper size';

  @override
  String get settingsUiPrefOrientation => 'Orientation';

  @override
  String get settingsUiPrefAccent => 'Colour';

  @override
  String get settingsUiPrefBlockNegativeStock => 'Stop sale on negative stock';

  @override
  String get settingsUiPrefAllowDispatchWithoutPack =>
      'Allow dispatch before packing';

  @override
  String get settingsUiPrefRoundOff =>
      'Round off the total to the nearest rupee';

  @override
  String get settingsUiPrefPasscodeOnCancel => 'Passcode to cancel documents';

  @override
  String get settingsUiPrefMatchQtyTolerancePct =>
      'Quantity billed above received, allowed (%)';

  @override
  String get settingsUiPrefMatchRateTolerancePct =>
      'Rate difference allowed (%)';

  @override
  String get settingsUiPrefMatchAmountTolerance =>
      'Rate difference allowed, in rupees on the bill line';

  @override
  String get settingsUiPrefHoldMismatchedBills =>
      'Hold a supplier bill that does not match for payment';

  @override
  String get settingsUiPrefAmountDecimals => 'Decimal places for amounts';

  @override
  String get settingsUiPrefTheme => 'Layout';

  @override
  String get settingsUiPrefExtraLines => 'Extra lines at the end';

  @override
  String get settingsUiPrefShowCustomer => 'Customer name and phone';

  @override
  String get settingsUiPrefShowTaxTable => 'Tax details';

  @override
  String get settingsUiPrefShowLogo => 'Company logo';

  @override
  String get settingsUiPrefShowEmail => 'Email';

  @override
  String get settingsUiPrefShowPhone => 'Phone number';

  @override
  String get settingsUiPrefRepeatHeader => 'Print repeat header in all pages';

  @override
  String get settingsUiPrefCompanyNameSize => 'Company name text size';

  @override
  String get settingsUiPrefShowSno => 'S.No';

  @override
  String get settingsUiPrefShowHsn => 'HSN/SAC code';

  @override
  String get settingsUiPrefShowUom => 'Units of measurement';

  @override
  String get settingsUiPrefShowMrp => 'MRP';

  @override
  String get settingsUiPrefShowSize => 'Size and colour';

  @override
  String get settingsUiPrefShowTotalQty => 'Total item quantity';

  @override
  String get settingsUiPrefAmountDecimal => 'Amount with decimal';

  @override
  String get settingsUiPrefShowReceived => 'Received amount';

  @override
  String get settingsUiPrefShowBalance => 'Balance amount';

  @override
  String get settingsUiPrefShowCurrentBalance => 'Current balance of party';

  @override
  String get settingsUiPrefShowTaxDetails => 'Tax details';

  @override
  String get settingsUiPrefShowYouSaved => 'You saved';

  @override
  String get settingsUiPrefAmountGrouping => 'Print amount with grouping';

  @override
  String get settingsUiPrefWordsStyle => 'Amount in words';

  @override
  String get settingsUiPrefShowDescription => 'Print description';

  @override
  String get settingsUiPrefSize => 'Page size';

  @override
  String get settingsUiPrefBold => 'Use text styling (bold)';

  @override
  String get settingsUiPrefCopies => 'Number of copies';

  @override
  String get settingsUiPrefDefaultRegular => 'Make regular printer default';

  @override
  String get settingsUiPrefDefaultThermal => 'Make thermal printer default';

  @override
  String get settingsUiPrefPrintType => 'Printing type';

  @override
  String get settingsUiPrefAutoCut => 'Auto cut paper after printing';

  @override
  String get settingsUiPrefCashDrawer => 'Open cash drawer after printing';

  @override
  String get settingsUiPrefShowBatch => 'Batch no.';

  @override
  String get settingsUiPrefShowExpiry => 'Exp. date';

  @override
  String get settingsUiPrefShowModel => 'Model no.';

  @override
  String get settingsUiPrefShowSerial => 'Serial no.';

  @override
  String get settingsUiPrefShowUpiQr => 'Print UPI pay-now QR code';

  @override
  String get settingsUiPrefFuturePostingDays =>
      'Days ahead a document may be dated';

  @override
  String get settingsUiOptionA4 => 'A4';

  @override
  String get settingsUiOptionA5 => 'A5';

  @override
  String get settingsUiOptionPortrait => 'Portrait';

  @override
  String get settingsUiOptionLandscape => 'Landscape';

  @override
  String get settingsUiOptionA3 => 'A3';

  @override
  String get settingsUiOptionLetter => 'Letter';

  @override
  String get settingsUiOptionLegal => 'Legal';

  @override
  String get settingsUiAccentNone => 'Black and white';

  @override
  String get settingsUiAccentNavy => 'Navy';

  @override
  String get settingsUiAccentTeal => 'Teal';

  @override
  String get settingsUiAccentGreen => 'Green';

  @override
  String get settingsUiAccentMaroon => 'Maroon';

  @override
  String get settingsUiAccentPurple => 'Purple';

  @override
  String get settingsUiAccentOrange => 'Orange';

  @override
  String get settingsUiAccentBlue => 'Blue';

  @override
  String get settingsUiAccentIndigo => 'Indigo';

  @override
  String get settingsUiAccentOlive => 'Olive';

  @override
  String get settingsUiAccentAmber => 'Amber';

  @override
  String get settingsUiAccentRed => 'Red';

  @override
  String get settingsUiAccentPink => 'Pink';

  @override
  String get settingsUiAccentMagenta => 'Magenta';

  @override
  String get settingsUiAccentBrown => 'Brown';

  @override
  String get settingsUiAccentSlate => 'Slate';

  @override
  String get settingsUiAccentSky => 'Sky';

  @override
  String get settingsUiAccentLime => 'Lime';

  @override
  String get settingsUiAccentGold => 'Gold';

  @override
  String get settingsUiAccentCoral => 'Coral';

  @override
  String get settingsUiAccentRose => 'Rose';

  @override
  String get settingsUiAccentViolet => 'Violet';

  @override
  String get settingsUiAccentCocoa => 'Cocoa';

  @override
  String get settingsUiAccentSteel => 'Steel';

  @override
  String get settingsUiAccentMint => 'Mint';

  @override
  String get settingsUiPreview => 'Sample invoice';

  @override
  String get settingsUiErrorsInvalidPreferences =>
      'That setting could not be saved.';

  @override
  String get settingsUiErrorsSetPasscodeFirst =>
      'Set a passcode first, then turn this on.';

  @override
  String get settingsUiErrorsLogo =>
      'That picture could not be used. Choose a PNG or JPEG file that is not very large.';

  @override
  String get settingsUiSampleCompany => 'Your company';

  @override
  String get settingsUiSampleAddress => '12 Market Road, Guwahati 781001';

  @override
  String get settingsUiSampleGstin => 'GSTIN 18AAAAA0000A1Z5';

  @override
  String get settingsUiSamplePan => 'PAN AAAAA0000A';

  @override
  String get settingsUiSampleInvoice => 'Tax invoice';

  @override
  String get settingsUiSampleItem => 'Item';

  @override
  String get settingsUiSampleQty => 'Qty';

  @override
  String get settingsUiSampleAmount => 'Amount';

  @override
  String get settingsUiSampleLine => 'Cotton shirt, size M';

  @override
  String get settingsUiSampleTaxSummary => 'Tax summary';

  @override
  String get settingsUiSampleWords => 'Five thousand rupees only';

  @override
  String get settingsUiSampleTotal => 'Total 5,250.00';

  @override
  String get settingsUiSampleBank => 'Bank details';

  @override
  String get settingsUiSampleTerms => 'Terms and conditions';

  @override
  String get settingsUiSampleSignatory => 'Authorised signatory';

  @override
  String get settingsUiScaleTitle => 'Screen size';

  @override
  String get settingsUiScaleHint =>
      'Make everything on screen larger or smaller on this computer. It does not change anyone else\'s screen.';

  @override
  String get settingsUiScaleApply => 'Apply';

  @override
  String get settingsUiPrefHintBlockNegativeStock =>
      'A sale invoice, delivery challan or counter bill that would take an item below zero is refused, and nothing is saved.';

  @override
  String get settingsUiPrefHintAllowDispatchWithoutPack =>
      'A challan for an order that has a pick list is refused until its pieces are packed in sealed cartons. With this on, a challan can go out first if the person making it gives a reason, which is kept in the audit trail.';

  @override
  String get settingsUiPrefHintRoundOff =>
      'Sale invoices are rounded to a whole rupee, with the difference shown as Round off. Turn off to keep the paise.';

  @override
  String get settingsUiPrefHintPasscodeOnCancel =>
      'Cancelling a sale, purchase, stock or accounts document asks for the business passcode. Set the passcode below first.';

  @override
  String get settingsUiPrefHintMatchQtyTolerancePct =>
      'A bill is flagged when it charges for more than was received. Allow this much over, as a percent of the quantity received. Zero means exact.';

  @override
  String get settingsUiPrefHintMatchRateTolerancePct =>
      'A bill is flagged when its rate differs from the order or the receipt. Allow this much, as a percent of that rate. Zero means exact, to the half paisa.';

  @override
  String get settingsUiPrefHintMatchAmountTolerance =>
      'A rate difference is let through when it adds up to no more than this on the bill line.';

  @override
  String get settingsUiPrefHintHoldMismatchedBills =>
      'A bill that does not match the order and receipt is marked on hold for payment until someone with the approve right releases it with a reason.';

  @override
  String get settingsUiPrefHintAmountDecimals =>
      'Used for amounts on printed documents and in report lists. Books keep paise whatever is shown.';

  @override
  String get settingsUiPrefHintTheme =>
      'The tax invoice layout, or the counter receipt layout on the paper roll.';

  @override
  String get settingsUiPrefHintFuturePostingDays =>
      'Invoices, bills, vouchers and stock entries cannot be dated further ahead than this. Only people with the right to change it can edit this number; posting beyond it needs a separate right and a reason.';

  @override
  String get settingsUiOptAmountDecimals0 => '0 (whole rupees)';

  @override
  String get settingsUiOptAmountDecimals1 => '1';

  @override
  String get settingsUiOptAmountDecimals2 => '2';

  @override
  String get settingsUiOptAmountDecimals3 => '3';

  @override
  String get settingsUiOptAmountDecimals4 => '4';

  @override
  String get settingsUiOptThemeClassic => 'Classic';

  @override
  String get settingsUiOptThemeClean => 'Clean';

  @override
  String get settingsUiOptThemeCompact => 'Compact';

  @override
  String get settingsUiOptThemeDetailed => 'Detailed';

  @override
  String get settingsUiOptThemeGst => 'GST style';

  @override
  String get settingsUiOptThemeLandscape1 => 'Landscape Theme 1';

  @override
  String get settingsUiOptThemeLandscape2 => 'Landscape Theme 2';

  @override
  String get settingsUiOptThemeTabular => 'Table';

  @override
  String get settingsUiOptThemeBold => 'Bold';

  @override
  String get settingsUiOptThemeTally => 'Tally Theme';

  @override
  String get settingsUiOptThemeGst1 => 'GST Theme 1';

  @override
  String get settingsUiOptThemeGst2 => 'GST Theme 2';

  @override
  String get settingsUiOptThemeTheme1 => 'Theme 1';

  @override
  String get settingsUiOptThemeTheme2 => 'Theme 2';

  @override
  String get settingsUiOptThemeTheme3 => 'Theme 3';

  @override
  String get settingsUiOptThemeTheme4 => 'Theme 4';

  @override
  String get settingsUiOptThemeTheme5 => 'Theme 5';

  @override
  String get settingsUiOptPaper58 => '2 inch roll (58 mm)';

  @override
  String get settingsUiOptPaper80 => '3 inch roll (80 mm)';

  @override
  String get settingsUiOptExtraLines0 => 'None';

  @override
  String get settingsUiOptExtraLines1 => '1';

  @override
  String get settingsUiOptExtraLines2 => '2';

  @override
  String get settingsUiOptExtraLines3 => '3';

  @override
  String get settingsUiOptExtraLines5 => '5';

  @override
  String get settingsUiOptCompanyNameSizeLarge => 'Large';

  @override
  String get settingsUiOptCompanyNameSizeMedium => 'Medium';

  @override
  String get settingsUiOptCompanyNameSizeSmall => 'Small';

  @override
  String get settingsUiOptWordsStyleIndian => 'Indian';

  @override
  String get settingsUiOptWordsStyleInternational => 'International';

  @override
  String get settingsUiOptPrintTypeBrowser => 'Browser print';

  @override
  String get settingsUiOptPrintTypeDirect => 'Direct to printer (print agent)';

  @override
  String get settingsUiLayoutInvoiceTitle => 'Change layout';

  @override
  String get settingsUiLayoutColourTitle => 'Change colours';

  @override
  String get settingsUiLayoutReceiptTitle => 'Receipt layout';

  @override
  String get settingsUiLayoutLandscapeNote =>
      'Landscape layouts print on a wide page, so the page turns to landscape.';

  @override
  String get settingsUiLayoutRollTitle => 'Paper roll';

  @override
  String get settingsUiLayoutReceiptOptions => 'On the receipt';

  @override
  String get settingsUiLayoutPreview => 'Sample receipt';

  @override
  String get settingsUiLayoutChosen => 'Selected';

  @override
  String get settingsUiLayoutRegular => 'Regular printer';

  @override
  String get settingsUiLayoutThermal => 'Thermal printer';

  @override
  String get settingsUiLayoutChange => 'Change';

  @override
  String get settingsUiLayoutRemove => 'Remove';

  @override
  String get settingsUiLayoutPrevious => 'Previous layouts';

  @override
  String get settingsUiLayoutNext => 'More layouts';

  @override
  String get settingsUiLayoutTestPrint => 'Send a test print';

  @override
  String get settingsUiLayoutNames => 'Change transaction names';

  @override
  String get settingsUiSample2Qty => 'Qty';

  @override
  String get settingsUiSample2Rate => 'Rate';

  @override
  String get settingsUiSample2Tax => 'Tax';

  @override
  String get settingsUiSample2Gst => 'GST';

  @override
  String get settingsUiSample2Customer => 'Billed to: A. Sharma';

  @override
  String get settingsUiSample2Item2 => 'Denim jeans, size 32';

  @override
  String get settingsUiSample2Thanks => 'Thank you, visit again';

  @override
  String get settingsUiSample2Receipt => 'Cash memo';

  @override
  String get settingsUiSize58 => '2 inch';

  @override
  String get settingsUiSize68 => '3 inch';

  @override
  String get settingsUiSize88 => '4 inch';

  @override
  String get settingsUiSizeCustom => 'Custom';

  @override
  String get settingsUiSizeChars => 'chars';

  @override
  String get settingsUiFieldCompany => 'Company name';

  @override
  String get settingsUiFieldAddress => 'Address';

  @override
  String get settingsUiFieldEmail => 'Email';

  @override
  String get settingsUiFieldPhone => 'Phone number';

  @override
  String get settingsUiFieldGstin => 'GSTIN on sale';

  @override
  String get settingsUiFieldAgentUrl => 'Print agent address';

  @override
  String get settingsUiFieldPrinterTarget => 'Printer address';

  @override
  String get settingsUiFieldUpiId => 'UPI ID (for the pay-now QR code)';

  @override
  String get settingsUiFieldNameInvoice => 'Sale invoice';

  @override
  String get settingsUiFieldNameQuotation => 'Quotation';

  @override
  String get settingsUiFieldNameProforma => 'Proforma invoice';

  @override
  String get settingsUiFieldNameReceipt => 'Counter receipt';

  @override
  String get reportDefsCategory => 'Item category';

  @override
  String get reportDefsAllCategories => 'All categories';

  @override
  String get reportDefsParty => 'Party';

  @override
  String get reportDefsChoose => 'Choose a party';

  @override
  String get reportDefsChoosePartyNote =>
      'Choose a party to see the statement.';

  @override
  String get reportDefsItem => 'Item';

  @override
  String get reportDefsAllItems => 'All items';

  @override
  String get reportDefsChooseItem => 'Choose an item';

  @override
  String get reportDefsChooseItemNote =>
      'Choose an item to see its day by day movement.';

  @override
  String get reportDefsShow => 'Show';

  @override
  String get reportDefsAllLow => 'All items at or below the minimum';

  @override
  String get reportDefsOnlyInStock => 'Only items still in stock';

  @override
  String get reportDefsAllParties => 'All parties';

  @override
  String get reportDefsCustomers => 'Customers';

  @override
  String get reportDefsSuppliers => 'Suppliers';

  @override
  String get reportDefsAllStatus => 'All statuses';

  @override
  String get reportDefsNone => 'Nothing to show for this period.';

  @override
  String get reportDefsSOpen => 'Open';

  @override
  String get reportDefsSPartial => 'Part delivered';

  @override
  String get reportDefsSClosed => 'Closed';

  @override
  String get reportDefsCDate => 'Date';

  @override
  String get reportDefsCTxnType => 'Transaction type';

  @override
  String get reportDefsCRef => 'Ref no.';

  @override
  String get reportDefsCNarration => 'Details';

  @override
  String get reportDefsCDebit => 'Debit';

  @override
  String get reportDefsCCredit => 'Credit';

  @override
  String get reportDefsCBalance => 'Balance';

  @override
  String get reportDefsCParty => 'Party name';

  @override
  String get reportDefsCEmail => 'Email';

  @override
  String get reportDefsCPhone => 'Phone no.';

  @override
  String get reportDefsCReceivable => 'Receivable balance';

  @override
  String get reportDefsCPayable => 'Payable balance';

  @override
  String get reportDefsCCreditLimit => 'Credit limit';

  @override
  String get reportDefsCType => 'Type';

  @override
  String get reportDefsCSaleQty => 'Sale quantity';

  @override
  String get reportDefsCSaleAmount => 'Sale amount';

  @override
  String get reportDefsCPurchaseQty => 'Purchase quantity';

  @override
  String get reportDefsCPurchaseAmount => 'Purchase amount';

  @override
  String get reportDefsCGroup => 'Group name';

  @override
  String get reportDefsCTotalValue => 'Total value';

  @override
  String get reportDefsCTaxableValue => 'Taxable value';

  @override
  String get reportDefsCCess => 'Cess';

  @override
  String get reportDefsCItem => 'Item name';

  @override
  String get reportDefsCMinimum => 'Minimum stock';

  @override
  String get reportDefsCStock => 'Stock';

  @override
  String get reportDefsCValue => 'Stock value';

  @override
  String get reportDefsCOpening => 'Opening';

  @override
  String get reportDefsCQtyIn => 'Quantity in';

  @override
  String get reportDefsCInValue => 'Value in';

  @override
  String get reportDefsCQtyOut => 'Quantity out';

  @override
  String get reportDefsCClosing => 'Closing';

  @override
  String get reportDefsCAdjustment => 'Adjustment';

  @override
  String get reportDefsCQtySold => 'Quantity sold';

  @override
  String get reportDefsCDiscount => 'Discount';

  @override
  String get reportDefsCAvgDiscount => 'Average discount (%)';

  @override
  String get reportDefsCExpenseCategory => 'Expense category';

  @override
  String get reportDefsCExpenseItem => 'Expense item';

  @override
  String get reportDefsCCategoryType => 'Category';

  @override
  String get reportDefsCAmount => 'Amount';

  @override
  String get reportDefsCStatus => 'Status';

  @override
  String get reportDefsCQuantity => 'Quantity';

  @override
  String get reportDefsCAccount => 'Loan account';

  @override
  String get reportDefsCDrawn => 'Drawn';

  @override
  String get reportDefsCRepaid => 'Repaid';

  @override
  String get reportDefsCBalanceDue => 'Balance due';

  @override
  String get reportDefsCClass => 'Class';

  @override
  String get reportDefsCYearSales => 'Sales in the year';

  @override
  String get reportDefsCShare => 'Share (%)';

  @override
  String get reportDefsCCumulative => 'Running share (%)';

  @override
  String get reportDefsCCountEvery => 'Count every (days)';

  @override
  String get reportDefsCInvoices => 'Orders';

  @override
  String get reportDefsCUsualGap => 'Usual gap (days)';

  @override
  String get reportDefsCLastOrder => 'Last order';

  @override
  String get reportDefsCDaysSince => 'Days since';

  @override
  String get reportDefsCDaysPast => 'Days past the usual gap';

  @override
  String get reportDefsCAverageOrder => 'Average order';

  @override
  String get reportDefsCItemCategory => 'Item category';

  @override
  String get reportDefsCStockQty => 'Stock quantity';

  @override
  String get reportDefsCSaleDiscount => 'Sale discount';

  @override
  String get reportDefsCPurchaseDiscount => 'Purchase discount';

  @override
  String get reportDefsCBank => 'Bank account';

  @override
  String get reportDefsCDescription => 'Description';

  @override
  String get reportDefsCWithdrawal => 'Withdrawal amount';

  @override
  String get reportDefsCDeposit => 'Deposit amount';

  @override
  String get reportDefsFOpening => 'Opening';

  @override
  String get reportDefsFDebit => 'Total debit';

  @override
  String get reportDefsFCredit => 'Total credit';

  @override
  String get reportDefsFClosing => 'Closing';

  @override
  String get reportDefsFReceivable => 'Total receivable';

  @override
  String get reportDefsFPayable => 'Total payable';

  @override
  String get reportDefsFSaleAmount => 'Total sale amount';

  @override
  String get reportDefsFPurchaseAmount => 'Total purchase amount';

  @override
  String get reportDefsFItems => 'Items';

  @override
  String get reportDefsFQtyIn => 'Quantity in';

  @override
  String get reportDefsFQtyOut => 'Quantity out';

  @override
  String get reportDefsFDiscount => 'Total discount';

  @override
  String get reportDefsFTotalValue => 'Total value';

  @override
  String get reportDefsFExpense => 'Total expense';

  @override
  String get reportDefsFQuantity => 'Total quantity';

  @override
  String get reportDefsFAmount => 'Total amount';

  @override
  String get reportDefsFDrawn => 'Total drawn';

  @override
  String get reportDefsFRepaid => 'Total repaid';

  @override
  String get reportDefsFBalanceDue => 'Balance due';

  @override
  String get reportDefsFClassA => 'A items';

  @override
  String get reportDefsFClassB => 'B items';

  @override
  String get reportDefsFClassC => 'C items';

  @override
  String get reportDefsFYearSales => 'Sales in the year';

  @override
  String get reportDefsFCustomers => 'Customers due';

  @override
  String get reportDefsFStockQty => 'Stock quantity';

  @override
  String get reportDefsFStockValue => 'Stock value';

  @override
  String get reportDefsFSaleDiscount => 'Total sale discount';

  @override
  String get reportDefsFPurchaseDiscount => 'Total purchase discount';

  @override
  String get reportDefsFWithdrawal => 'Total withdrawals';

  @override
  String get reportDefsFDeposit => 'Total deposits';

  @override
  String get reportDefsFBalance => 'Closing balance';

  @override
  String get reportDefsAbcNote =>
      'Items are ranked by what they sold for in the last year. A items make the first 80% of sales and should be counted every month, B the next 15% every three months, C the rest every six months.';

  @override
  String get reportDefsLikelyDueNote =>
      'Customers with at least three orders in the last eighteen months whose usual gap between orders has passed. The most overdue come first.';

  @override
  String get reportDefsNoBank => 'No bank account has been set up yet.';

  @override
  String get passcodeTitle => 'Passcode needed';

  @override
  String get passcodeHelp =>
      'Cancelling a document needs the business passcode.';

  @override
  String get passcodeWrong => 'That passcode is not right.';

  @override
  String get passcodeCode => 'Passcode';

  @override
  String get passcodeConfirm => 'Continue';

  @override
  String get passcodeCancel => 'Cancel';

  @override
  String get passcodeSet => 'Set a passcode';

  @override
  String get passcodeChange => 'Change the passcode';

  @override
  String get passcodeHint =>
      'Four to eight digits. Once Passcode to cancel documents is turned on, cancelling a sale, purchase, stock or accounts document asks for it. Five wrong tries lock the person out for five minutes.';

  @override
  String get passcodeCurrent => 'Current passcode';

  @override
  String get passcodeNew => 'New passcode';

  @override
  String get passcodeAgain => 'New passcode again';

  @override
  String get passcodeSave => 'Save passcode';

  @override
  String get passcodeSaved => 'The passcode is saved.';

  @override
  String get passcodeErrorsInvalidPasscode =>
      'The passcode must be four to eight digits.';

  @override
  String get passcodeErrorsPasscodeWrong =>
      'The current passcode is not right.';

  @override
  String get passcodeErrorsStepUpRequired => 'Confirm your password first.';

  @override
  String get orderEditOpen => 'Edit lines';

  @override
  String get orderEditTitle => 'Edit the lines of this order';

  @override
  String get orderEditHelp =>
      'Change a quantity, rate or discount, take a line out, or add one. Tax and total are worked out again, the credit check is made again, and the stock set aside follows. A line cannot go below what has been sent or billed, or what a pick list still covers.';

  @override
  String get orderEditItem => 'Item';

  @override
  String get orderEditSent => 'Sent';

  @override
  String get orderEditQty => 'Quantity';

  @override
  String get orderEditRate => 'Rate';

  @override
  String get orderEditDiscount => 'Discount';

  @override
  String get orderEditNewLine => 'new';

  @override
  String get orderEditRemove => 'Remove';

  @override
  String get orderEditCannotRemove =>
      'Something has been sent or billed against this line';

  @override
  String get orderEditAddItem => 'Add an item';

  @override
  String get orderEditAdd => 'Add line';

  @override
  String get orderEditReason => 'Why it changed (kept in the order history)';

  @override
  String get orderEditOverride => 'Let it through the credit block';

  @override
  String get orderEditOverrideReason => 'Reason for letting it through';

  @override
  String get orderEditSave => 'Save changes';

  @override
  String get orderEditErrorsNoLines => 'An order needs at least one line.';

  @override
  String get orderEditErrorsQtyMustBePositive =>
      'Each quantity must be more than zero.';

  @override
  String get orderEditErrorsUnknownLine =>
      'One of the lines is not on this order any more. Reload and try again.';

  @override
  String get orderEditErrorsItemCannotChange =>
      'A line\'s item cannot be changed. Take the line out and add the new item.';

  @override
  String get orderEditErrorsBelowDelivered =>
      'A line cannot go below what has already been sent or billed.';

  @override
  String get orderEditErrorsBelowPickList =>
      'A pick list still covers more of this line than the new quantity. Cancel or finish the pick list first.';

  @override
  String get orderEditErrorsLineHasActivity =>
      'A line that has been sent, billed or put on a pick list cannot be taken out.';

  @override
  String get orderEditErrorsOrderNotOpen => 'Only an open order can be edited.';

  @override
  String get orderEditErrorsCreditBlocked =>
      'The new total takes the customer over their credit limit, and their account is set to block.';

  @override
  String get orderEditErrorsOverdueBlocked =>
      'This customer has a bill overdue longer than allowed, and their account is set to block.';

  @override
  String get orderEditErrorsOverrideNotAllowed =>
      'Only an owner or admin can override a credit block.';

  @override
  String get orderEditErrorsOverrideReasonRequired =>
      'Give a reason for letting it through.';

  @override
  String get orderEditErrorsUnknownItem => 'One of the items was not found.';

  @override
  String get orderEditErrorsItemArchived => 'One of the items is archived.';

  @override
  String get orderEditBySize => 'Change by colour and size';

  @override
  String get orderEditSizeHelp =>
      'The pieces already on this order are in their boxes. Change a box, empty one to take its line off, or fill an empty one to add a line at the sale rate. Nothing is saved until you save the order.';

  @override
  String orderEditSizeSent(String n) {
    return '$n sent';
  }

  @override
  String orderEditSizeBelowSent(String n) {
    return '$n already sent or billed; this box cannot go below that';
  }

  @override
  String get rfqTitle => 'Requests for quotation';

  @override
  String get rfqSubtitle =>
      'Ask several suppliers for prices on several items at once, compare them side by side, award each line, and turn the awards into orders.';

  @override
  String get rfqDetail => 'Request for quotation';

  @override
  String get rfqIntro =>
      'One request can carry many items and go to many suppliers. Each answer is kept against its line.';

  @override
  String get rfqNew => 'New request';

  @override
  String get rfqCreate => 'Send request';

  @override
  String get rfqAddLine => 'Add line';

  @override
  String get rfqAskSuppliers => 'Suppliers to ask';

  @override
  String get rfqRespondByLabel => 'Answers wanted by';

  @override
  String rfqRespondBy(String date) {
    return 'answers by $date';
  }

  @override
  String get rfqNumber => 'Number';

  @override
  String get rfqStatusLabel => 'Status';

  @override
  String get rfqLines => 'Items';

  @override
  String get rfqSuppliers => 'Suppliers';

  @override
  String get rfqAnswers => 'Answers';

  @override
  String get rfqOrdersMade => 'Orders';

  @override
  String get rfqItem => 'Item';

  @override
  String get rfqQty => 'Quantity';

  @override
  String get rfqSupplier => 'Supplier';

  @override
  String get rfqNone => 'No request has been made yet.';

  @override
  String get rfqStatusOpen => 'Open';

  @override
  String get rfqStatusAwarded => 'Awarded';

  @override
  String get rfqStatusClosed => 'Ordered';

  @override
  String get rfqStatusCancelled => 'Cancelled';

  @override
  String get rfqCompare => 'Answers side by side';

  @override
  String rfqWanted(String n) {
    return '$n wanted';
  }

  @override
  String rfqAwardedQty(String n) {
    return '$n awarded';
  }

  @override
  String rfqDays(String n) {
    return '$n days';
  }

  @override
  String get rfqAwardQty => 'Award qty';

  @override
  String rfqOrdered(String n, String po) {
    return '$n ordered on $po';
  }

  @override
  String get rfqCheapestEach => 'Pick the cheapest on each line';

  @override
  String get rfqAward => 'Save awards';

  @override
  String get rfqAwardAll => 'Award everything';

  @override
  String get rfqMakeOrders => 'Make purchase orders';

  @override
  String get rfqMade => 'Purchase orders made:';

  @override
  String get rfqBaskets => 'Each supplier\'s whole request';

  @override
  String get rfqBasket => 'Total if everything goes to them';

  @override
  String get rfqCoverage => 'Lines quoted';

  @override
  String get rfqAllLines => 'All lines';

  @override
  String rfqSomeLines(String n, String of) {
    return '$n of $of lines';
  }

  @override
  String get rfqCheapestWhole => 'Cheapest for the whole request';

  @override
  String get rfqBasketNote =>
      'A total counts only when the supplier quoted every line with an answer that is still valid and whose minimum is within the quantity wanted. Costs are before GST and include the freight the supplier quoted or their usual freight.';

  @override
  String get rfqRecord => 'Record a supplier\'s answer';

  @override
  String get rfqRecordOpen => 'Record an answer';

  @override
  String get rfqRecordHelp =>
      'Type each answer as it comes in. Answering again for the same supplier and line replaces the earlier answer until it has been awarded.';

  @override
  String get rfqCancel => 'Cancel request';

  @override
  String get rfqCancelReason => 'Why it is cancelled';

  @override
  String get rfqErrorsNoLines => 'Add at least one item.';

  @override
  String get rfqErrorsNoSuppliers => 'Choose at least one supplier.';

  @override
  String get rfqErrorsSupplierTwice => 'A supplier is chosen twice.';

  @override
  String get rfqErrorsQtyMustBePositive =>
      'Each quantity must be more than zero.';

  @override
  String get rfqErrorsRespondByBeforeDate =>
      'The answer date cannot be before today.';

  @override
  String get rfqErrorsUnknownItem => 'One of the items was not found.';

  @override
  String get rfqErrorsItemArchived => 'One of the items is archived.';

  @override
  String get rfqErrorsUnknownSupplier => 'One of the suppliers was not found.';

  @override
  String get rfqErrorsAccountArchived => 'One of the suppliers is archived.';

  @override
  String get rfqErrorsRfqNotOpen => 'This request is closed or cancelled.';

  @override
  String get rfqErrorsSupplierNotAsked =>
      'That supplier was not asked in this request.';

  @override
  String get rfqErrorsUnknownLine => 'That line is not on this request.';

  @override
  String get rfqErrorsRateInvalid => 'The rate is not valid.';

  @override
  String get rfqErrorsValidBeforeQuoted =>
      'The validity date has already passed.';

  @override
  String get rfqErrorsResponseAwarded =>
      'That answer has been awarded and cannot be changed.';

  @override
  String get rfqErrorsNothingToAward =>
      'Choose a quantity against at least one answer.';

  @override
  String get rfqErrorsAwardOneWay =>
      'Award line by line, or the whole request, not both.';

  @override
  String get rfqErrorsSupplierNotComplete =>
      'That supplier did not quote every line with an answer that can be used.';

  @override
  String get rfqErrorsUnknownResponse => 'That answer is not for this line.';

  @override
  String get rfqErrorsQuoteExpired => 'That answer is past its validity date.';

  @override
  String get rfqErrorsAwardTwice =>
      'The same answer is awarded twice on one line.';

  @override
  String get rfqErrorsOverAwarded =>
      'More is awarded on a line than was asked for.';

  @override
  String get rfqErrorsBelowQuoteMoq =>
      'An award is below the supplier\'s minimum quantity.';

  @override
  String get rfqErrorsLineAlreadyOrdered =>
      'A line that is already on a purchase order cannot be awarded again.';

  @override
  String get rfqErrorsNothingToOrder => 'Nothing has been awarded yet.';

  @override
  String get rfqErrorsRfqHasOrders =>
      'Orders have already been made from this request, so it cannot be cancelled.';

  @override
  String get rfqErrorsReasonRequired =>
      'Give a reason of at least three characters.';

  @override
  String get rfqErrorsOrderNotApproved => 'The order is waiting for approval.';

  @override
  String get rfqReceivedOnline => 'received online';

  @override
  String get rfqLinksTitle => 'Links for suppliers';

  @override
  String get rfqLinksMake => 'Make links';

  @override
  String get rfqLinksRemake => 'Make new links';

  @override
  String get rfqLinksHelp =>
      'Each supplier gets their own link to answer this request without signing in. It shows only this request, works once, and stops working on the answer date. Making new links cancels the old ones.';

  @override
  String get rfqLinkOf => 'link';

  @override
  String get rfqLinkCopy => 'Copy';

  @override
  String get rfqLinkCopied => 'Copied';

  @override
  String get rfqLinksOnce =>
      'These links are shown only now. If you lose one, make new links.';

  @override
  String get rfqLinkState => 'Link';

  @override
  String get rfqLinkExpires => 'Works until';

  @override
  String get rfqLinkStatesSent => 'Sent';

  @override
  String get rfqLinkStatesOpened => 'Opened';

  @override
  String get rfqLinkStatesAnswered => 'Answered';

  @override
  String get rfqLinkStatesExpired => 'Expired';

  @override
  String get lrPostPost => 'Post freight';

  @override
  String get lrPostPosted => 'In the books';

  @override
  String get lrPostUnpost => 'Take out';

  @override
  String get lrPostWithRecovery => 'Post with recovery';

  @override
  String get lrPostWithRecoveryHint =>
      'Also books what was charged on to the customer. Use it only when the freight is not already a line on their invoice.';

  @override
  String get lrPostUnpostPrompt =>
      'Why is the freight being taken out of the books?';

  @override
  String get lrPostErrorsFreightAlreadyPosted =>
      'The freight on this LR is already in the books.';

  @override
  String get lrPostErrorsFreightNotPosted =>
      'The freight on this LR is not in the books.';

  @override
  String get lrPostErrorsFreightPosted =>
      'The freight on this LR is in the books. Take it out first to change the freight, the amounts or the date.';

  @override
  String get lrPostErrorsNoFreightToPost =>
      'There is no freight we paid to post. Freight the customer pays on delivery is not our cost.';

  @override
  String get lrPostErrorsRecoveryNeedsCustomer =>
      'Choose the customer on this LR before posting what was charged to them.';

  @override
  String get binsAutoReceiving => 'Receiving bin';

  @override
  String get binsAutoMakeReceiving => 'Receive here';

  @override
  String get binsAutoPlaceAll => 'Put all unplaced stock in the receiving bin';

  @override
  String get binsAutoRule =>
      'Goods received and returned land in the receiving bin by themselves, and challans and bills take pieces out of the bins, so the bins stay level with the stock. Stock from before bins were set up stays unplaced until you place it.';

  @override
  String get paymentHoldTitle => 'A bill of this supplier is on payment hold';

  @override
  String get paymentHoldBody =>
      'This payment would settle bills that are held, because it does not name the bills it pays or it names a held one. Pay the bills that are not held by name on the bill-wise payment screen, release the hold on the bill, or have someone with the approve right pay it anyway.';

  @override
  String get paymentHoldReason => 'Why pay anyway';

  @override
  String get paymentHoldPayAnyway => 'Pay anyway';

  @override
  String get paymentHoldNeedApprover =>
      'Only someone with the approve right can pay past a hold.';

  @override
  String get paymentHoldErrorsPaymentOnHold =>
      'A bill of this supplier is on payment hold. Name only bills that are not held, release the hold, or have an approver pay it anyway.';

  @override
  String get paymentHoldErrorsHoldOverrideNotAllowed =>
      'Only someone with the approve right can pay past a payment hold.';

  @override
  String get paymentHoldErrorsOverrideReasonRequired =>
      'Give a reason of at least three characters.';

  @override
  String get shortcutsRowRemoved => 'Row removed';

  @override
  String get shortcutsUndo => 'Undo';

  @override
  String get shortcutsOtherVouchers => 'Other vouchers';

  @override
  String get shortcutsOtherPlaceholder => 'Find a voucher or document to start';

  @override
  String get shortcutsDuplicateVoucher => 'Duplicate';

  @override
  String get shortcutsLeaveAsk =>
      'Leave this form? What you typed will be lost.';

  @override
  String get shortcutsHelpTitle => 'Keyboard shortcuts';

  @override
  String get shortcutsHelpSearch => 'Find a shortcut';

  @override
  String get shortcutsHelpHere => 'On this screen';

  @override
  String get shortcutsHelpEverywhere => 'Everywhere';

  @override
  String get shortcutsHelpElsewhere => 'Elsewhere in the app';

  @override
  String get shortcutsHelpChange => 'Change keys';

  @override
  String get shortcutsHelpNone => 'No shortcut matches';

  @override
  String get shortcutsSettingsTitle => 'Keyboard shortcuts';

  @override
  String get shortcutsSettingsSubtitle =>
      'Change the keys on this computer. Your changes are kept in this browser.';

  @override
  String get shortcutsSettingsChange => 'Change';

  @override
  String get shortcutsSettingsPress => 'Press the new key, or Esc to stop';

  @override
  String get shortcutsSettingsResetOne => 'Reset';

  @override
  String get shortcutsSettingsResetAll => 'Reset all keys';

  @override
  String shortcutsSettingsReserved(String key) {
    return '$key belongs to the browser and cannot be used.';
  }

  @override
  String shortcutsSettingsConflict(String key, String label) {
    return '$key is already used for $label. Change that one first.';
  }

  @override
  String get shortcutsSettingsUnreadable => 'That key cannot be used.';

  @override
  String get shortcutsSettingsSaved => 'Keys saved';

  @override
  String get shortcutsSettingsFixed => 'Fixed';

  @override
  String shortcutsSettingsDefault(String keys) {
    return 'Default: $keys';
  }

  @override
  String get rateCardsTitle => 'Transporter rate cards';

  @override
  String get rateCardsSubtitle =>
      'What each transporter charges, so a new LR can suggest its freight.';

  @override
  String get rateCardsHelp =>
      'A new LR with no freight typed takes it from the card that fits: the transporter, the destination (a card for that destination first, then one for anywhere), the weight or cartons, and the date. What you type on the LR always wins. To change a rate, archive the card and add a new one.';

  @override
  String get rateCardsZone => 'Destination or zone';

  @override
  String get rateCardsZoneHint => 'Leave empty for any destination.';

  @override
  String get rateCardsBasis => 'Charged';

  @override
  String get rateCardsBasesKg => 'Per kg';

  @override
  String get rateCardsBasesCarton => 'Per carton';

  @override
  String get rateCardsBasesFlat => 'Flat per consignment';

  @override
  String get rateCardsRate => 'Rate';

  @override
  String get rateCardsMinQty => 'Band from';

  @override
  String get rateCardsMaxQty => 'Band up to';

  @override
  String get rateCardsMinCharge => 'Minimum charge';

  @override
  String get rateCardsValidFrom => 'Valid from';

  @override
  String get rateCardsValidTo => 'Valid to';

  @override
  String get rateCardsNote => 'Note';

  @override
  String get rateCardsAdd => 'Add rate card';

  @override
  String get rateCardsBand => 'Band';

  @override
  String get rateCardsValidity => 'Valid';

  @override
  String get rateCardsAnywhere => 'Anywhere';

  @override
  String get rateCardsArchived => 'Archived';

  @override
  String get rateCardsArchive => 'Archive';

  @override
  String get rateCardsRestore => 'Restore';

  @override
  String get rateCardsEmpty => 'No rate cards yet.';

  @override
  String get rateCardsKg => 'kg';

  @override
  String get rateCardsCartons => 'cartons';

  @override
  String get rateCardsErrorsRateInvalid => 'Enter the rate as a number.';

  @override
  String get rateCardsErrorsBandInvalid =>
      'The band must start at zero or more and end above where it starts.';

  @override
  String get rateCardsErrorsGstRateInvalid =>
      'The GST rate must be between 0 and 40.';

  @override
  String get rateCardsErrorsDatesInvalid =>
      'The last day cannot be before the first.';

  @override
  String get rateCardsErrorsTransporterRequired => 'Enter the transporter.';

  @override
  String get rateCardsErrorsNothingToChange => 'Nothing to change.';

  @override
  String get rfqPublicTitle => 'Request for quotation';

  @override
  String get rfqPublicExpiredTitle => 'This link has expired';

  @override
  String get rfqPublicExpired =>
      'This link is no longer valid. Ask the buyer to send you a new one.';

  @override
  String get rfqPublicClosedTitle => 'This request is closed';

  @override
  String get rfqPublicClosed => 'This request is no longer taking answers.';

  @override
  String get rfqPublicThanksTitle => 'Thank you';

  @override
  String rfqPublicThanks(String number, String company) {
    return 'Your answer to $number has been sent to $company.';
  }

  @override
  String rfqPublicTo(String supplier) {
    return 'For $supplier';
  }

  @override
  String rfqPublicRespondBy(String date) {
    return 'answer by $date';
  }

  @override
  String get rfqPublicHelp =>
      'Give a rate for each line you can supply. Leave a line empty to skip it. You can send your answer once.';

  @override
  String rfqPublicWanted(String n) {
    return '$n wanted';
  }

  @override
  String get rfqPublicRate => 'Rate per piece';

  @override
  String get rfqPublicExtra => 'Extra cost per piece';

  @override
  String get rfqPublicMinQty => 'Minimum quantity';

  @override
  String get rfqPublicLead => 'Days to deliver';

  @override
  String get rfqPublicValidUntil => 'Rate valid until';

  @override
  String get rfqPublicNote => 'Note';

  @override
  String get rfqPublicSend => 'Send answer';

  @override
  String rfqPublicQuotedCount(String n, String of) {
    return '$n of $of lines answered';
  }

  @override
  String get rfqPublicErrorsGeneric =>
      'Your answer could not be sent. Check the figures and try again.';

  @override
  String get rfqPublicErrorsLinkUsed =>
      'This link has already been used to answer. Ask the buyer for a new one.';

  @override
  String get rfqPublicErrorsLinkExpired =>
      'This link has expired. Ask the buyer for a new one.';

  @override
  String get rfqPublicErrorsRfqNotOpen =>
      'This request is no longer taking answers.';

  @override
  String get rfqPublicErrorsValidBeforeQuoted =>
      'The valid-until date has already passed.';

  @override
  String get rfqPublicErrorsResponseAwarded =>
      'An earlier answer to this line has already been accepted.';

  @override
  String get rfqPublicErrorsRateInvalid => 'Enter each rate as a number.';

  @override
  String get rfqPublicErrorsNothingToAnswer => 'Answer at least one line.';

  @override
  String get rfqPublicErrorsLineTwice => 'A line was answered twice.';

  @override
  String get rfqPublicErrorsUnknownLine =>
      'A line is not part of this request.';

  @override
  String get bankQueueTitle => 'Bank exception queue';

  @override
  String get bankQueueSubtitle =>
      'Statement lines the books do not explain yet. Give each one a reason and an owner, or approve the voucher suggested for it.';

  @override
  String get bankQueueBands07 => 'Up to 7 days';

  @override
  String get bankQueueBands830 => '8 to 30 days';

  @override
  String get bankQueueBands3190 => '31 to 90 days';

  @override
  String get bankQueueBands90 => 'Over 90 days';

  @override
  String get bankQueueFilterBank => 'Bank account';

  @override
  String get bankQueueFilterAllBanks => 'All bank accounts';

  @override
  String get bankQueueFilterOwner => 'Owner';

  @override
  String get bankQueueFilterAnyone => 'Anyone';

  @override
  String get bankQueueFilterMine => 'Mine';

  @override
  String get bankQueueFilterNobody => 'Nobody yet';

  @override
  String get bankQueueFilterBand => 'Days open';

  @override
  String get bankQueueFilterAnyAge => 'Any age';

  @override
  String get bankQueueFilterApply => 'Show';

  @override
  String bankQueueSummary(String count, String unassigned) {
    return 'Open lines: $count. With no owner: $unassigned.';
  }

  @override
  String get bankQueueExportQueue => 'Download this list';

  @override
  String get bankQueueExportBrs => 'Download reconciliation statement';

  @override
  String get bankQueueSuggest => 'Suggest vouchers';

  @override
  String bankQueueSuggested(num count, num of) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count suggestions made',
      one: '$count suggestion made',
      zero: 'No new suggestions',
    );
    String _temp1 = intl.Intl.pluralLogic(
      of,
      locale: localeName,
      other: '$of open lines',
      one: '$of open line',
    );
    return '$_temp0 from $_temp1. Nothing is posted until it is approved.';
  }

  @override
  String bankQueuePicked(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count lines chosen',
      one: '$count line chosen',
    );
    return '$_temp0';
  }

  @override
  String bankQueuePick(String text) {
    return 'Choose $text';
  }

  @override
  String get bankQueueAssign => 'Assign to all chosen';

  @override
  String bankQueueAssigned(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count lines assigned',
      one: '$count line assigned',
    );
    return '$_temp0';
  }

  @override
  String get bankQueueReason => 'Reason';

  @override
  String get bankQueueOwner => 'Owner';

  @override
  String get bankQueueDue => 'Sort out by';

  @override
  String get bankQueueNote => 'Note';

  @override
  String get bankQueueNoReason => 'No reason yet';

  @override
  String get bankQueueNoOwner => 'No owner';

  @override
  String bankQueueOwnedBy(String name) {
    return 'Owner: $name';
  }

  @override
  String bankQueueDueOn(String date) {
    return 'Due $date';
  }

  @override
  String bankQueueDays(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count days',
      one: '$count day',
      zero: 'Today',
    );
    return '$_temp0';
  }

  @override
  String bankQueueIn(String amount) {
    return 'In $amount';
  }

  @override
  String bankQueueOut(String amount) {
    return 'Out $amount';
  }

  @override
  String get bankQueueWork => 'Work on this';

  @override
  String bankQueueProposal(String ledger) {
    return 'Suggested: post to $ledger';
  }

  @override
  String get bankQueueBasisRule => 'From a bank rule';

  @override
  String get bankQueueBasisHistory => 'From similar lines';

  @override
  String get bankQueueBasisManual => 'Suggested by a person';

  @override
  String get bankQueueApprove => 'Approve and post';

  @override
  String get bankQueueReject => 'Reject';

  @override
  String get bankQueueRejectWhy => 'Why is this suggestion wrong?';

  @override
  String get bankQueueDecidedPosted => 'Posted, and the line is cleared.';

  @override
  String get bankQueueDecidedRejected =>
      'Suggestion rejected. The line stays open.';

  @override
  String get bankQueueDecidedSuperseded =>
      'The line was already cleared another way, so nothing was posted.';

  @override
  String get bankQueueProposeLedger => 'Suggest a ledger';

  @override
  String get bankQueueNarration => 'Narration';

  @override
  String get bankQueuePropose => 'Suggest';

  @override
  String get bankQueueNone =>
      'Every statement line is matched. Nothing to chase.';

  @override
  String get bankQueueFootnote =>
      'A suggestion comes from a bank rule, or from two or more earlier lines with the same words that were posted to one ledger. A person cannot approve their own suggestion.';

  @override
  String get bankQueueReasonsTiming => 'Timing difference';

  @override
  String get bankQueueReasonsMissingDocument => 'Document missing';

  @override
  String get bankQueueReasonsUnknownParty => 'Party not known';

  @override
  String get bankQueueReasonsBankCharge => 'Bank charge or interest';

  @override
  String get bankQueueReasonsDuplicate => 'Possible duplicate';

  @override
  String get bankQueueReasonsDisputed => 'Disputed with the bank';

  @override
  String get bankQueueReasonsWrongAmount => 'Amount differs';

  @override
  String get bankQueueReasonsOther => 'Other';

  @override
  String get bankQueueErrorsInvalidReason => 'Choose a reason from the list.';

  @override
  String get bankQueueErrorsInvalidOwner =>
      'That person is not an active member of this business.';

  @override
  String get bankQueueErrorsInvalidBucket => 'That age band does not exist.';

  @override
  String get bankQueueErrorsLineAlreadyMatched =>
      'This line has already been cleared.';

  @override
  String get bankQueueErrorsNothingSelected => 'Choose at least one line.';

  @override
  String get bankQueueErrorsSameAccount =>
      'Choose a ledger other than the bank account itself.';

  @override
  String get bankQueueErrorsUnknownAccount =>
      'That ledger does not exist or is archived.';

  @override
  String get bankQueueErrorsProposalDecided =>
      'This suggestion has already been decided.';

  @override
  String get bankQueueErrorsOwnProposal =>
      'You cannot approve your own suggestion. Ask someone else with the approve right.';

  @override
  String get bankQueueErrorsNoteRequired =>
      'Say why the suggestion is rejected.';

  @override
  String get closeCockpitTitle => 'Month-end close';

  @override
  String get closeCockpitSubtitle =>
      'The steps people tick off, the working papers kept for the month, and what the books are still waiting on.';

  @override
  String get closeCockpitOpenChecklist => 'Open the books checklist';

  @override
  String get closeCockpitClosed => 'Month closed';

  @override
  String get closeCockpitReady => 'Ready to close';

  @override
  String closeCockpitWaitingOn(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count things still open',
      one: '$count thing still open',
    );
    return '$_temp0';
  }

  @override
  String get closeCockpitProgress => 'Progress';

  @override
  String get closeCockpitSteps => 'Steps done';

  @override
  String get closeCockpitPapers => 'Papers reviewed';

  @override
  String get closeCockpitBooks => 'Waiting in the books';

  @override
  String get closeCockpitBooksNote =>
      'Open lines, suggestions, due entries and reconciliations';

  @override
  String closeCockpitOpenRequired(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count required still open',
      one: '$count required still open',
      zero: 'Nothing required is open',
    );
    return '$_temp0';
  }

  @override
  String get closeCockpitStepsTitle => 'Steps';

  @override
  String closeCockpitSetUp(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'Add $count standard steps',
      one: 'Add $count standard step',
    );
    return '$_temp0';
  }

  @override
  String get closeCockpitNoSteps =>
      'No steps yet. Add the standard steps to start, or add your own.';

  @override
  String get closeCockpitOptional => 'Optional';

  @override
  String get closeCockpitStatusOpen => 'Open';

  @override
  String get closeCockpitStatusDone => 'Done';

  @override
  String get closeCockpitStatusSkipped => 'Skipped';

  @override
  String get closeCockpitOwner => 'Owner';

  @override
  String get closeCockpitNoOwner => 'No owner';

  @override
  String closeCockpitOwnedBy(String name) {
    return 'Owner: $name';
  }

  @override
  String get closeCockpitDue => 'Due date';

  @override
  String closeCockpitDueOn(String date) {
    return 'Due $date';
  }

  @override
  String closeCockpitBy(String name) {
    return 'By $name';
  }

  @override
  String get closeCockpitMarkDone => 'Mark done';

  @override
  String get closeCockpitReopenStep => 'Open again';

  @override
  String get closeCockpitSkip => 'Skip';

  @override
  String get closeCockpitSkipWhy => 'Why is this step skipped this month?';

  @override
  String get closeCockpitRemove => 'Remove';

  @override
  String get closeCockpitNewStep => 'New step';

  @override
  String get closeCockpitRequired => 'Required to close';

  @override
  String get closeCockpitAddStep => 'Add step';

  @override
  String get closeCockpitPapersTitle => 'Working papers';

  @override
  String get closeCockpitNoPapers =>
      'No working papers yet. Attach a schedule, or note where it is kept.';

  @override
  String get closeCockpitPaperPrepared => 'Waiting for review';

  @override
  String get closeCockpitPaperReviewed => 'Reviewed';

  @override
  String get closeCockpitPaperTitle => 'Paper';

  @override
  String get closeCockpitReference => 'Where it is kept';

  @override
  String get closeCockpitFile => 'File';

  @override
  String get closeCockpitOpenFile => 'Open file';

  @override
  String get closeCockpitAddPaper => 'Add paper';

  @override
  String closeCockpitPreparedBy(String name) {
    return 'Prepared by $name';
  }

  @override
  String closeCockpitReviewedBy(String name) {
    return 'Reviewed by $name';
  }

  @override
  String get closeCockpitReview => 'Mark reviewed';

  @override
  String get closeCockpitUnreview => 'Send back';

  @override
  String get closeCockpitUnreviewWhy => 'Why is this paper sent back?';

  @override
  String get closeCockpitOtherReviews => 'Someone else must review it.';

  @override
  String get closeCockpitBooksTitle => 'What the books are waiting on';

  @override
  String get closeCockpitWaitingBankLines => 'Bank lines not yet matched';

  @override
  String get closeCockpitWaitingProposals =>
      'Voucher suggestions waiting for approval';

  @override
  String get closeCockpitWaitingRecurringDue =>
      'Recurring entries due and not posted';

  @override
  String get closeCockpitWaitingReconRuns =>
      'Statement reconciliations still open';

  @override
  String get closeCockpitGoFix => 'Go and sort it out';

  @override
  String get closeCockpitFootnote =>
      'Only steps and papers marked required hold the month back. The books checklist is checked separately when you close.';

  @override
  String get closeCockpitErrorsInvalidPeriod => 'Choose a month.';

  @override
  String get closeCockpitErrorsInvalidOwner =>
      'That person is not an active member of this business.';

  @override
  String get closeCockpitErrorsTitleRequired => 'Give it a name.';

  @override
  String get closeCockpitErrorsNoteRequired => 'A note is needed.';

  @override
  String get closeCockpitErrorsStandardTitleFixed =>
      'A standard step keeps its name. Skip it or make it optional instead.';

  @override
  String get closeCockpitErrorsStandardTaskFixed =>
      'A standard step cannot be removed. Skip it or make it optional instead.';

  @override
  String get closeCockpitErrorsFileOrReference =>
      'Attach a file or say where the paper is kept.';

  @override
  String get closeCockpitErrorsUnknownFile => 'That file was not found.';

  @override
  String get closeCockpitErrorsUnknownTask => 'That step is not in this month.';

  @override
  String get closeCockpitErrorsOwnWorkpaper =>
      'You prepared this paper, so someone else must review it.';

  @override
  String get closeCockpitErrorsAlreadyReviewed =>
      'This paper has already been reviewed.';

  @override
  String get closeCockpitErrorsNotReviewed => 'This paper is not reviewed.';

  @override
  String get closeCockpitErrorsReviewedPaperKept =>
      'A reviewed paper is kept. Send it back first.';

  @override
  String get closeCockpitErrorsPeriodClosed =>
      'This month is closed. Reopen it on the books checklist to change anything.';

  @override
  String get closeCockpitErrorsCockpitOpen =>
      'Required steps or papers are still open in the month-end close.';

  @override
  String get accrualsTitle => 'Accruals and prepayments';

  @override
  String get accrualsSubtitle =>
      'Book an expense at a month end before the bill arrives and reverse it next month, or spread a prepaid amount over the months it covers.';

  @override
  String accrualsDueCount(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count postings are due',
      one: '$count posting is due',
    );
    return '$_temp0';
  }

  @override
  String get accrualsNothingDue => 'Nothing is due to post.';

  @override
  String get accrualsPostDue => 'Post due entries';

  @override
  String get accrualsAdd => 'New schedule';

  @override
  String accrualsPosted(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count vouchers posted',
      one: '$count voucher posted',
      zero: 'Nothing was posted',
    );
    return '$_temp0';
  }

  @override
  String accrualsFailedOne(String name, String date, String error) {
    return '$name, $date: could not post ($error). It stays due.';
  }

  @override
  String get accrualsKind => 'Type';

  @override
  String get accrualsKindsAccrual => 'Accrued expense';

  @override
  String get accrualsKindsPrepaid => 'Prepaid expense';

  @override
  String get accrualsName => 'Name';

  @override
  String get accrualsExpense => 'Expense ledger';

  @override
  String get accrualsLiability => 'Accrued liability ledger';

  @override
  String get accrualsPrepaidAsset => 'Prepaid asset ledger';

  @override
  String get accrualsTotal => 'Amount';

  @override
  String get accrualsAccrueOn => 'Accrue on';

  @override
  String get accrualsStartMonth => 'First month';

  @override
  String get accrualsMonths => 'Months';

  @override
  String get accrualsReverses => 'Reverse on the first of next month';

  @override
  String get accrualsNarration => 'Narration';

  @override
  String get accrualsSave => 'Create schedule';

  @override
  String get accrualsStatusActive => 'Active';

  @override
  String get accrualsStatusFinished => 'Finished';

  @override
  String get accrualsStatusCancelled => 'Cancelled';

  @override
  String get accrualsPostingScheduled => 'Scheduled';

  @override
  String get accrualsPostingPosted => 'Posted';

  @override
  String get accrualsPostingCancelled => 'Cancelled';

  @override
  String get accrualsRoleAccrue => 'Accrue the expense';

  @override
  String get accrualsRoleReverse => 'Reverse the accrual';

  @override
  String get accrualsRoleAmortise => 'Charge to expense';

  @override
  String accrualsSummary(String expense, String balance, String total) {
    return '$expense against $balance, $total in all.';
  }

  @override
  String accrualsRemaining(String amount) {
    return 'Still to charge: $amount.';
  }

  @override
  String get accrualsCancel => 'Cancel what is left';

  @override
  String get accrualsNone => 'No schedules yet.';

  @override
  String get accrualsNote =>
      'Entries are posted as ordinary journal vouchers when you press Post due entries. A prepaid amount is assumed to be booked to the prepaid ledger already; this only charges it to expense month by month.';

  @override
  String get accrualsErrorsSameAccount => 'Choose two different ledgers.';

  @override
  String get accrualsErrorsAmountRequired => 'Enter an amount above zero.';

  @override
  String get accrualsErrorsUnknownAccount =>
      'That ledger does not exist or is archived.';

  @override
  String get accrualsErrorsNameTaken =>
      'A schedule with this name is already active.';

  @override
  String get accrualsErrorsInvalidMonths => 'Months must be between 1 and 120.';

  @override
  String get accrualsErrorsNotActive => 'This schedule is not active.';

  @override
  String get accrualsErrorsInvalidAmount =>
      'Enter the amount in rupees and paise.';

  @override
  String get voucherTemplatesTitle => 'Voucher templates';

  @override
  String get voucherTemplatesSubtitle =>
      'A voucher worked out once and reused. Choose a date and an amount and post.';

  @override
  String get voucherTemplatesIntro =>
      'Rent, a regular payment, a standard adjustment: save it once, post it whenever it comes up.';

  @override
  String get voucherTemplatesAdd => 'New template';

  @override
  String get voucherTemplatesName => 'Template name';

  @override
  String get voucherTemplatesType => 'Voucher type';

  @override
  String get voucherTemplatesTypesPayment => 'Payment';

  @override
  String get voucherTemplatesTypesReceipt => 'Receipt';

  @override
  String get voucherTemplatesTypesJournal => 'Journal';

  @override
  String get voucherTemplatesTypesContra => 'Contra';

  @override
  String get voucherTemplatesDebit => 'Debit ledger';

  @override
  String get voucherTemplatesCredit => 'Credit ledger';

  @override
  String get voucherTemplatesUsualAmount => 'Usual amount';

  @override
  String get voucherTemplatesUsualHint =>
      'Leave empty to enter an amount each time.';

  @override
  String get voucherTemplatesNarration => 'Narration';

  @override
  String get voucherTemplatesSave => 'Save template';

  @override
  String get voucherTemplatesTo => 'to';

  @override
  String get voucherTemplatesDate => 'Date';

  @override
  String get voucherTemplatesAmount => 'Amount';

  @override
  String get voucherTemplatesPost => 'Post voucher';

  @override
  String voucherTemplatesPosted(String number) {
    return 'Voucher $number posted.';
  }

  @override
  String get voucherTemplatesRemove => 'Remove';

  @override
  String get voucherTemplatesNone => 'No templates yet.';

  @override
  String get voucherTemplatesErrorsAtLeastTwoLines =>
      'A template needs at least two lines.';

  @override
  String get voucherTemplatesErrorsVoucherNotBalanced =>
      'Debits and credits must be equal.';

  @override
  String get voucherTemplatesErrorsUnknownAccount =>
      'That ledger does not exist or is archived.';

  @override
  String get voucherTemplatesErrorsNameTaken =>
      'A template with this name already exists.';

  @override
  String get voucherTemplatesErrorsAmountRequired =>
      'Enter an amount above zero.';

  @override
  String get voucherTemplatesErrorsAmountNeedsTwoLines =>
      'An amount can be set only on a template with two lines.';

  @override
  String get voucherTemplatesErrorsTypeNotSupported =>
      'Only journal, payment, receipt and contra vouchers can be saved as templates.';

  @override
  String get voucherTemplatesErrorsInvalidAmount =>
      'Enter the amount in rupees and paise.';

  @override
  String get forecastTitle => 'Loans and capital spending';

  @override
  String get forecastSubtitle =>
      'Loan instalments and planned purchases of things the business will keep, and the cash they take each month. Nothing here posts to the books.';

  @override
  String forecastTotalOut(String months) {
    return 'Cash out, next $months months';
  }

  @override
  String get forecastPrincipal => 'Loan principal';

  @override
  String get forecastInterest => 'Loan interest';

  @override
  String get forecastCapex => 'Capital spending';

  @override
  String get forecastByMonth => 'Month by month';

  @override
  String forecastSplit(String principal, String interest, String capex) {
    return 'Principal $principal, interest $interest, capital spending $capex';
  }

  @override
  String get forecastLoansTitle => 'Loans';

  @override
  String get forecastAddLoan => 'Add a loan';

  @override
  String get forecastName => 'Name';

  @override
  String get forecastPrincipalAmount => 'Amount borrowed';

  @override
  String get forecastRate => 'Interest, % a year';

  @override
  String get forecastMonths => 'Months';

  @override
  String get forecastFirstEmi => 'First instalment on';

  @override
  String get forecastLender => 'Lender ledger';

  @override
  String get forecastNoLender => 'None';

  @override
  String get forecastNote => 'Note';

  @override
  String get forecastSaveLoan => 'Save loan';

  @override
  String get forecastStatusActive => 'Active';

  @override
  String get forecastStatusClosed => 'Closed';

  @override
  String forecastTerms(
    String principal,
    String rate,
    String months,
    String emi,
    String interest,
  ) {
    return '$principal at $rate% for $months months: $emi a month, $interest interest in all.';
  }

  @override
  String forecastOwed(String amount, String paid) {
    return 'Owed now: $amount. Instalments due so far: $paid.';
  }

  @override
  String forecastNextEmi(String amount, String date) {
    return 'Next: $amount on $date.';
  }

  @override
  String get forecastCloseLoan => 'Mark closed';

  @override
  String get forecastNoLoans => 'No loans yet.';

  @override
  String get forecastCapexTitle => 'Planned capital spending';

  @override
  String get forecastAddCapex => 'Add a plan';

  @override
  String get forecastPlannedOn => 'Planned for';

  @override
  String get forecastAmount => 'Amount';

  @override
  String get forecastLife => 'Useful life, months';

  @override
  String get forecastFundedBy => 'Paid for by';

  @override
  String get forecastOwnCash => 'The business\'s own cash';

  @override
  String get forecastSaveCapex => 'Save plan';

  @override
  String get forecastCapexStatusPlanned => 'Planned';

  @override
  String get forecastCapexStatusDone => 'Done';

  @override
  String get forecastCapexStatusCancelled => 'Cancelled';

  @override
  String forecastCapexLine(String amount, String date) {
    return '$amount on $date.';
  }

  @override
  String forecastPaidByLoan(String loan) {
    return 'Paid for by $loan, so it is not counted as cash out.';
  }

  @override
  String forecastDepreciation(String amount) {
    return 'About $amount a month of depreciation once in use.';
  }

  @override
  String get forecastMarkDone => 'Mark done';

  @override
  String get forecastCancelPlan => 'Cancel plan';

  @override
  String get forecastNoCapex => 'No plans yet.';

  @override
  String get forecastNote2 =>
      'Instalments use equal monthly payments on a reducing balance, worked out from the terms you enter. They may differ from the lender\'s schedule by a few paise; check against the lender\'s statement.';

  @override
  String get forecastErrorsAmountRequired => 'Enter an amount above zero.';

  @override
  String get forecastErrorsInvalidRate => 'Enter a rate between 0 and 100.';

  @override
  String get forecastErrorsInvalidMonths => 'Months must be between 1 and 600.';

  @override
  String get forecastErrorsUnknownAccount => 'That ledger was not found.';

  @override
  String get forecastErrorsNameTaken =>
      'A loan with this name is already active.';

  @override
  String get forecastErrorsUnknownLoan => 'That loan was not found.';

  @override
  String get forecastErrorsAlreadyClosed => 'This loan is already closed.';

  @override
  String get forecastErrorsInvalidAmount =>
      'Enter the amount in rupees and paise.';

  @override
  String get docInboxTitle => 'Document inbox';

  @override
  String get docInboxSubtitle =>
      'Bills, receipts, statements and notices that have arrived and still need someone to deal with them.';

  @override
  String get docInboxStatusNew => 'New';

  @override
  String get docInboxStatusAssigned => 'Assigned';

  @override
  String get docInboxStatusFiled => 'Filed';

  @override
  String get docInboxStatusRejected => 'Rejected';

  @override
  String get docInboxKindsPurchaseBill => 'Purchase bill';

  @override
  String get docInboxKindsReceipt => 'Receipt';

  @override
  String get docInboxKindsBankStatement => 'Bank statement';

  @override
  String get docInboxKindsNotice => 'Notice';

  @override
  String get docInboxKindsOther => 'Other';

  @override
  String get docInboxFile => 'File';

  @override
  String get docInboxKind => 'Kind';

  @override
  String get docInboxOwner => 'Owner';

  @override
  String get docInboxNoOwner => 'No owner';

  @override
  String get docInboxMine => 'Mine';

  @override
  String get docInboxNote => 'Note';

  @override
  String get docInboxAdd => 'Add to inbox';

  @override
  String get docInboxAdded => 'Added to the inbox.';

  @override
  String get docInboxStatusLabel => 'Status';

  @override
  String get docInboxAny => 'Any';

  @override
  String get docInboxShow => 'Show';

  @override
  String get docInboxFiltered => 'Showing a filtered list.';

  @override
  String docInboxArrived(String date) {
    return 'Arrived $date';
  }

  @override
  String docInboxWaiting(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'Waiting $count days',
      one: 'Waiting $count day',
      zero: 'Arrived today',
    );
    return '$_temp0';
  }

  @override
  String docInboxOwnedBy(String name) {
    return 'Owner: $name';
  }

  @override
  String docInboxFiledAs(String number) {
    return 'Entered as $number';
  }

  @override
  String get docInboxDuplicate => 'Same file as an earlier paper';

  @override
  String get docInboxDeal => 'Deal with this';

  @override
  String get docInboxAssignTo => 'Give to';

  @override
  String get docInboxAssign => 'Assign';

  @override
  String get docInboxEnteredAs => 'Entered as (voucher or bill number)';

  @override
  String get docInboxMarkFiled => 'Mark filed';

  @override
  String get docInboxRejectReason => 'Why is it rejected?';

  @override
  String get docInboxReject => 'Reject';

  @override
  String get docInboxReopen => 'Open again';

  @override
  String get docInboxReopenWhy => 'Why is this paper opened again?';

  @override
  String get docInboxRemove => 'Remove';

  @override
  String get docInboxNone => 'Nothing here. Add a paper above.';

  @override
  String get docInboxFootnote =>
      'Adding a paper does not enter it into the books. Enter it as a bill or voucher, then mark it filed with the number it was entered as. A paper with the same content as an earlier one is marked, not refused.';

  @override
  String get docInboxErrorsInvalidKind => 'Choose what kind of paper it is.';

  @override
  String get docInboxErrorsInvalidStatus => 'That status does not exist.';

  @override
  String get docInboxErrorsUnknownFile => 'That file was not found.';

  @override
  String get docInboxErrorsAlreadyInInbox =>
      'That file is already in the inbox.';

  @override
  String get docInboxErrorsInvalidOwner =>
      'That person is not an active member of this business.';

  @override
  String get docInboxErrorsOwnerRequired => 'Choose who it goes to.';

  @override
  String get docInboxErrorsFiledAsRequired =>
      'Say which voucher or bill it was entered as.';

  @override
  String get docInboxErrorsReasonRequired => 'Say why it is rejected.';

  @override
  String get docInboxErrorsNoteRequired => 'A note is needed.';

  @override
  String get docInboxErrorsWrongStatus =>
      'That cannot be done in its present status.';

  @override
  String get docInboxErrorsFiledPaperKept =>
      'A filed paper is kept. Open it again first.';

  @override
  String get docInboxErrorsFileType =>
      'Only PDF, PNG, JPEG and WebP files can be added.';

  @override
  String get docInboxErrorsFileTooLarge => 'The file is over 5 MB.';

  @override
  String get docInboxErrorsFileEmpty => 'The file is empty.';

  @override
  String get supplierStatementTitle => 'Differences to work through';

  @override
  String get supplierStatementHelp =>
      'What is left after matching, sorted by what each one needs. Drafts are suggestions only: nothing is posted. Enter each voucher yourself, then mark the draft done.';

  @override
  String get supplierStatementMissingInOurBooks =>
      'On their statement, not in our books';

  @override
  String get supplierStatementMissingInTheirStatement =>
      'In our books, not on their statement';

  @override
  String get supplierStatementAmountDifferences =>
      'Same document, different amount';

  @override
  String get supplierStatementNothing => 'Nothing here.';

  @override
  String get supplierStatementOurs => 'Ours';

  @override
  String get supplierStatementTheirs => 'Theirs';

  @override
  String get supplierStatementDifference => 'Difference';

  @override
  String get supplierStatementDraftEntries => 'Draft entries';

  @override
  String get supplierStatementDrafts => 'Drafts';

  @override
  String supplierStatementDraftsMade(String created, String removed) {
    return 'Drafts made: $created new, $removed removed.';
  }

  @override
  String get supplierStatementExportCsv => 'Download CSV';

  @override
  String get supplierStatementDoneNote => 'Voucher number or note';

  @override
  String get supplierStatementMarkDone => 'Mark done';

  @override
  String get supplierStatementDismiss => 'Dismiss';

  @override
  String get supplierStatementPutBack => 'Put back';

  @override
  String get supplierStatementEnterIt => 'Open the screen';

  @override
  String get supplierStatementNoDrafts =>
      'No drafts yet. Make drafts to see what each difference needs.';

  @override
  String supplierStatementDoneAs(String note) {
    return 'Done: $note';
  }

  @override
  String supplierStatementDismissedFor(String note) {
    return 'Dismissed: $note';
  }

  @override
  String get supplierStatementKindEnterBill => 'Enter bill';

  @override
  String get supplierStatementKindEnterPayment => 'Record payment';

  @override
  String get supplierStatementKindEnterCreditNote => 'Enter credit note';

  @override
  String get supplierStatementKindAskSupplierBill => 'Ask the supplier';

  @override
  String get supplierStatementKindAskSupplierPayment => 'Send proof of payment';

  @override
  String get supplierStatementKindFixAmount => 'Check the amount';

  @override
  String get supplierStatementStatusDraft => 'Draft';

  @override
  String get supplierStatementStatusAccepted => 'Done';

  @override
  String get supplierStatementStatusDismissed => 'Dismissed';

  @override
  String get supplierStatementHistoryTitle => 'Supplier reconciliation history';

  @override
  String get supplierStatementHistoryEmpty =>
      'No supplier has been reconciled yet.';

  @override
  String supplierStatementHistoryLastSignedOff(String date) {
    return 'Signed off up to $date';
  }

  @override
  String get supplierStatementHistoryNever => 'Never signed off';

  @override
  String supplierStatementHistoryOpenDifferences(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count open differences',
      one: '$count open difference',
    );
    return '$_temp0';
  }

  @override
  String get supplierStatementHistoryPreparedBy => 'Prepared by';

  @override
  String get supplierStatementHistoryReviewedBy => 'Signed off by';

  @override
  String get supplierStatementHistoryRuns => 'Reconciliations';

  @override
  String get supplierStatementHistoryShow => 'Show history';

  @override
  String get supplierStatementHistoryHide => 'Hide history';

  @override
  String get supplierStatementImportFile => 'Upload a statement (CSV or Excel)';

  @override
  String get supplierStatementImportPerspective =>
      'The statement is written from';

  @override
  String get supplierStatementImportSupplier =>
      'The supplier\'s side (debit is a bill they raised)';

  @override
  String get supplierStatementImportOurs =>
      'Our side (debit is a payment we made)';

  @override
  String supplierStatementImportSkipped(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count lines skipped',
      one: '$count line skipped',
    );
    return '$_temp0';
  }

  @override
  String supplierStatementImportChain(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'The running balance does not follow on $count lines',
      one: 'The running balance does not follow on $count line',
    );
    return '$_temp0; check them.';
  }

  @override
  String get supplierStatementImportBalances =>
      'Opening and closing balance were read from the balance column.';

  @override
  String get supplierStatementImportUnreadable =>
      'That file could not be read.';

  @override
  String supplierStatementImportCodesBadDate(String row) {
    return 'line $row: the date is not understood';
  }

  @override
  String supplierStatementImportCodesBadAmount(String row) {
    return 'line $row: the amount is not a number';
  }

  @override
  String supplierStatementImportCodesNoAmount(String row) {
    return 'line $row: there is no amount';
  }

  @override
  String supplierStatementImportCodesBothSides(String row) {
    return 'line $row: debit and credit are both filled';
  }

  @override
  String get supplierStatementPickBill => 'Choose the bill';

  @override
  String get importStudioTitle => 'Import studio';

  @override
  String get importStudioHelp =>
      'Bring parties, items, opening balances and opening stock across from a spreadsheet. Check every row before anything is written; the whole import goes in together, and the latest import of each kind can be taken back.';

  @override
  String get importStudioTargetsParties => 'Parties';

  @override
  String get importStudioTargetsItems => 'Items';

  @override
  String get importStudioTargetsOpeningBalances => 'Opening balances';

  @override
  String get importStudioTargetsOpeningStock => 'Opening stock';

  @override
  String get importStudioTargetHintParties =>
      'Customers and suppliers, with GSTIN, phone and an opening balance.';

  @override
  String get importStudioTargetHintItems =>
      'Goods and services with HSN, GST rate, rates and optional opening stock.';

  @override
  String get importStudioTargetHintOpeningBalances =>
      'A debit or a credit for ledgers that already exist.';

  @override
  String get importStudioTargetHintOpeningStock =>
      'Quantity and rate for items that already exist.';

  @override
  String get importStudioSource => 'Column names used by';

  @override
  String get importStudioSourcesGeneric => 'A plain sheet';

  @override
  String get importStudioSourcesTally => 'A Tally export';

  @override
  String get importStudioSourcesGretail => 'A G-Retail style sheet';

  @override
  String get importStudioSourceHint =>
      'Only the column names differ. Upload a CSV or Excel file; files in other formats are not read.';

  @override
  String get importStudioDefaultType => 'A party with no type is a';

  @override
  String get importStudioCustomer => 'Customer';

  @override
  String get importStudioSupplier => 'Supplier';

  @override
  String get importStudioChoose => 'Choose a CSV or Excel file';

  @override
  String get importStudioUnreadable => 'That file could not be read.';

  @override
  String get importStudioNoHeader =>
      'No header row was found. The first lines of the file should name the columns.';

  @override
  String importStudioFileRead(num count, String name) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count rows read from $name',
      one: '$count row read from $name',
    );
    return '$_temp0';
  }

  @override
  String get importStudioTemplate => 'Saved mapping';

  @override
  String get importStudioTemplateNone => 'None';

  @override
  String get importStudioMappingName => 'Name for this mapping';

  @override
  String get importStudioSaveMapping => 'Save this mapping';

  @override
  String get importStudioMappingSaved => 'Mapping saved.';

  @override
  String get importStudioDeleteMapping => 'Delete this mapping';

  @override
  String get importStudioMatchColumns => 'Match the columns';

  @override
  String get importStudioNotInFile => 'Not in the file';

  @override
  String get importStudioRequired => 'required';

  @override
  String get importStudioExample => 'Example';

  @override
  String importStudioMissingRequired(String fields) {
    return 'Match a column for $fields to continue.';
  }

  @override
  String get importStudioFieldsPartiesName => 'Name';

  @override
  String get importStudioFieldsPartiesType => 'Type or group';

  @override
  String get importStudioFieldsPartiesGstin => 'GSTIN';

  @override
  String get importStudioFieldsPartiesStateCode => 'State';

  @override
  String get importStudioFieldsPartiesPhone => 'Phone';

  @override
  String get importStudioFieldsPartiesEmail => 'Email';

  @override
  String get importStudioFieldsPartiesOpeningBalance => 'Opening balance';

  @override
  String get importStudioFieldsPartiesCreditDays => 'Credit days';

  @override
  String get importStudioFieldsPartiesAddress => 'Address';

  @override
  String get importStudioFieldsPartiesCity => 'City';

  @override
  String get importStudioFieldsPartiesPincode => 'Pincode';

  @override
  String get importStudioFieldsItemsName => 'Item name';

  @override
  String get importStudioFieldsItemsHsn => 'HSN or SAC';

  @override
  String get importStudioFieldsItemsGstRate => 'GST rate';

  @override
  String get importStudioFieldsItemsUnit => 'Unit';

  @override
  String get importStudioFieldsItemsKind => 'Goods or service';

  @override
  String get importStudioFieldsItemsPurchaseRate => 'Purchase rate';

  @override
  String get importStudioFieldsItemsSaleRate => 'Sale rate';

  @override
  String get importStudioFieldsItemsOpeningQty => 'Opening quantity';

  @override
  String get importStudioFieldsItemsOpeningRate => 'Opening rate';

  @override
  String get importStudioFieldsItemsSku => 'Item code (SKU)';

  @override
  String get importStudioFieldsItemsBarcode => 'Barcode';

  @override
  String get importStudioFieldsOpeningBalancesName => 'Ledger';

  @override
  String get importStudioFieldsOpeningBalancesDebit => 'Debit';

  @override
  String get importStudioFieldsOpeningBalancesCredit => 'Credit';

  @override
  String get importStudioFieldsOpeningBalancesBalance =>
      'Balance (with Dr or Cr)';

  @override
  String get importStudioFieldsOpeningStockName => 'Item';

  @override
  String get importStudioFieldsOpeningStockQty => 'Quantity';

  @override
  String get importStudioFieldsOpeningStockRate => 'Rate';

  @override
  String get importStudioFieldsOpeningStockWarehouse => 'Godown';

  @override
  String get importStudioFieldsOpeningStockSku => 'Item code (SKU)';

  @override
  String get importStudioFieldsOpeningStockBarcode => 'Barcode';

  @override
  String get importStudioCheck => 'Check the rows';

  @override
  String get importStudioLine => 'Line';

  @override
  String importStudioSummary(
    String create,
    String update,
    String exists,
    String error,
    String warnings,
  ) {
    return '$create to create, $update to update, $exists already there, $error with errors, $warnings with advice';
  }

  @override
  String importStudioControlTotals(
    String debit,
    String credit,
    String difference,
  ) {
    return 'Debits $debit, credits $credit, difference $difference';
  }

  @override
  String get importStudioWarningsNoGstin => 'No GSTIN';

  @override
  String get importStudioWarningsStateDiffersFromGstin =>
      'State differs from the GSTIN';

  @override
  String get importStudioWarningsPhoneNotTenDigits => 'Phone is not ten digits';

  @override
  String get importStudioWarningsCreditDaysHigh => 'Credit days over a year';

  @override
  String get importStudioWarningsNoHsn => 'No HSN';

  @override
  String get importStudioWarningsNoRates => 'No rates';

  @override
  String get importStudioWarningsSaleBelowPurchase =>
      'Sale rate is below the purchase rate';

  @override
  String get importStudioWarningsOpeningWithoutRate =>
      'Opening stock with no rate';

  @override
  String get importStudioWarningsZeroRate => 'No rate for the stock';

  @override
  String get importStudioWarningsBalanceOnUnusualSide =>
      'Balance is on the unusual side; imported as the usual side, so correct it afterwards';

  @override
  String importStudioCommit(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'Import $count rows',
      one: 'Import $count row',
    );
    return '$_temp0';
  }

  @override
  String importStudioCommitGood(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'Import the good rows and set $count aside',
      one: 'Import the good rows and set $count aside',
    );
    return '$_temp0';
  }

  @override
  String importStudioDone(
    String created,
    String updated,
    String skipped,
    String rejected,
  ) {
    return 'Imported: $created created, $updated updated, $skipped already there, $rejected set aside.';
  }

  @override
  String get importStudioRejectedFile => 'Download the rows set aside';

  @override
  String get importStudioHistoryTitle => 'Import log';

  @override
  String get importStudioHistoryEmpty => 'Nothing has been imported yet.';

  @override
  String importStudioHistoryCounts(
    String created,
    String updated,
    String rejected,
  ) {
    return '$created created, $updated updated, $rejected set aside';
  }

  @override
  String get importStudioHistoryUndo => 'Undo';

  @override
  String get importStudioHistoryUndoReason => 'Why are you undoing it?';

  @override
  String importStudioHistoryUndone(String reason) {
    return 'Undone: $reason';
  }

  @override
  String get importStudioHistoryLatestOnly =>
      'Only the latest import of each kind can be undone, and only while nothing but its own opening stock uses what it made.';

  @override
  String importStudioHistoryArchivedNote(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other:
          '$count items had stock history, so they were archived and renamed instead of deleted.',
      one: 'One item had stock history, so it was archived and renamed instead of deleted.',
    );
    return '$_temp0';
  }

  @override
  String get importStudioErrorsFixErrorsFirst =>
      'Some rows have errors. Fix them, or import only the good rows.';

  @override
  String get importStudioErrorsNothingToImport =>
      'There is nothing in this file to import.';

  @override
  String get importStudioErrorsUndoNotSafe =>
      'Something other than the opening stock already uses what this import created, so it cannot be taken back.';

  @override
  String get importStudioErrorsNotLatestBatch =>
      'A later import of this kind was made. Undo that one first.';

  @override
  String get importStudioErrorsChangedSinceImport =>
      'Some of these balances were changed after the import, so nothing was put back.';

  @override
  String get importStudioErrorsAlreadyUndone =>
      'This import was already undone.';

  @override
  String get importStudioErrorsReasonRequired => 'Give a reason.';

  @override
  String get importStudioErrorsUnknownTemplate =>
      'That saved mapping no longer exists.';

  @override
  String get importStudioErrorsItemNotFound => 'No item with this name.';

  @override
  String get importStudioErrorsNotGoods => 'Only goods can have opening stock.';

  @override
  String get importStudioErrorsInvalidQty =>
      'The quantity is not a positive number.';

  @override
  String get importStudioErrorsInvalidRate => 'The rate is not a number.';

  @override
  String get importStudioErrorsUnknownWarehouse => 'No godown with this name.';

  @override
  String get importStudioErrorsDuplicateRow =>
      'This item and godown appear twice.';

  @override
  String get importStudioErrorsCodeTooLong =>
      'The item code or barcode is longer than 40 characters.';

  @override
  String get importStudioErrorsItemAmbiguous =>
      'The code, barcode and name point at different items.';

  @override
  String get cashForecastTitle => '13-week cash forecast';

  @override
  String get cashForecastSubtitle =>
      'Where cash is likely to stand each week for the next thirteen weeks, from the books as they are, and what changes if customers pay later, you pay later, sales change, or you borrow or buy equipment.';

  @override
  String get cashForecastPlan =>
      'This is a plan, not a prediction. It starts from the books as they stand and the changes you set below. Sales and purchases carry on at the pace of the last thirteen weeks, GST is assumed to repeat monthly, and running costs are the last twelve months from the profit and loss without depreciation (no cash leaves), interest that the loan plans already carry, and salaries, which are paid on their own dates from the payroll runs.';

  @override
  String get cashForecastBasisTitle => 'What the weeks rest on';

  @override
  String get cashForecastBasisOpeningCash => 'Cash and bank now';

  @override
  String get cashForecastBasisOpenReceivables => 'Customers owe (open bills)';

  @override
  String get cashForecastBasisOpenPayables => 'You owe suppliers (open bills)';

  @override
  String get cashForecastBasisWeeklyCreditSales => 'Credit sales a week';

  @override
  String get cashForecastBasisWeeklyCashSales => 'Counter sales a week';

  @override
  String get cashForecastBasisWeeklyPurchases => 'Purchases a week';

  @override
  String get cashForecastBasisWeeklyCosts => 'Running costs a week, as cash';

  @override
  String get cashForecastBasisReceivableDays => 'Days customers take to pay';

  @override
  String get cashForecastBasisPayableDays => 'Days you take to pay';

  @override
  String get cashForecastBasisGstPayable => 'GST to pay on the next 20th';

  @override
  String get cashForecastBasisLoanInstalments =>
      'Loan instalments in the 13 weeks';

  @override
  String get cashForecastBasisPlannedCapex =>
      'Planned equipment in the 13 weeks';

  @override
  String get cashForecastBasisRunningCostsBooked =>
      'Running costs in the books, last 12 months';

  @override
  String get cashForecastBasisExcludedDepreciation =>
      'Left out: depreciation (no cash leaves)';

  @override
  String get cashForecastBasisExcludedInterest =>
      'Left out: interest (inside the loan instalments)';

  @override
  String get cashForecastBasisExcludedPayroll =>
      'Left out: salaries (dated below instead)';

  @override
  String get cashForecastBasisSalaryPerMonth => 'Salaries paid each month';

  @override
  String get cashForecastBasisDuesPerMonth =>
      'PF, ESI, tax and other dues each month';

  @override
  String cashForecastBasisPayDayObserved(String day) {
    return 'Salaries are paid on day $day of the month, as the last paid payroll run was';
  }

  @override
  String cashForecastBasisPayDayAssumed(String day) {
    return 'Salaries are assumed to be paid on day $day of the month, since no payroll run has been paid yet';
  }

  @override
  String get cashForecastWhatIf => 'What if';

  @override
  String get cashForecastCollectionDelayDays => 'Customers pay later by (days)';

  @override
  String get cashForecastPaymentDelayDays =>
      'You pay suppliers later by (days)';

  @override
  String get cashForecastSalesGrowthPct =>
      'Sales and purchases change by (percent)';

  @override
  String get cashForecastGstShiftDays => 'GST is paid later by (days)';

  @override
  String get cashForecastIncludeCommitments =>
      'Include loan instalments and planned equipment from the plans';

  @override
  String get cashForecastOverdueReceiptWeek =>
      'Overdue customer bills are paid in week';

  @override
  String get cashForecastOverduePaymentWeek =>
      'Overdue supplier bills are paid in week';

  @override
  String get cashForecastNewLoan => 'A new loan';

  @override
  String get cashForecastLoanAmount => 'Amount';

  @override
  String get cashForecastLoanRate => 'Yearly interest (percent)';

  @override
  String get cashForecastLoanMonths => 'Months to repay';

  @override
  String get cashForecastLoanStart => 'Money received on';

  @override
  String get cashForecastNewCapex => 'Equipment to buy';

  @override
  String get cashForecastCapexAmount => 'Amount';

  @override
  String get cashForecastCapexDate => 'Paid on';

  @override
  String get cashForecastScenarioName => 'Name this what-if';

  @override
  String get cashForecastAddToCompare => 'Add to the comparison';

  @override
  String get cashForecastClear => 'Start again';

  @override
  String get cashForecastRemove => 'Remove';

  @override
  String get cashForecastCompareTitle => 'Side by side';

  @override
  String get cashForecastWeek => 'Week';

  @override
  String get cashForecastStarting => 'Starting';

  @override
  String get cashForecastBase => 'Base case';

  @override
  String get cashForecastLowest => 'Lowest cash';

  @override
  String cashForecastLowestWeek(String amount, String week) {
    return '$amount in week $week';
  }

  @override
  String get cashForecastEnds => 'Cash at the end';

  @override
  String cashForecastVersusBase(String amount) {
    return '$amount against the base';
  }

  @override
  String cashForecastBelowZero(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'Below zero in $count weeks',
      one: 'Below zero in $count week',
    );
    return '$_temp0';
  }

  @override
  String get cashForecastStaysAbove => 'Stays above zero';

  @override
  String get cashForecastDetailTitle => 'Week by week';

  @override
  String get cashForecastShowWeeks => 'Show the weeks of';

  @override
  String get cashForecastCustomers => 'Customers pay';

  @override
  String get cashForecastSuppliers => 'You pay suppliers';

  @override
  String get cashForecastCosts => 'Running costs';

  @override
  String get cashForecastGst => 'GST';

  @override
  String get cashForecastLoansAndEquipment => 'Loans and equipment';

  @override
  String get cashForecastLoanReceived => 'Loan received';

  @override
  String get cashForecastNet => 'Net';

  @override
  String get cashForecastClosing => 'Cash at the end of the week';

  @override
  String get cashForecastSaved => 'Saved what-ifs';

  @override
  String get cashForecastNone => 'No what-ifs are saved yet.';

  @override
  String get cashForecastSave => 'Save this what-if';

  @override
  String get cashForecastSavedNotice => 'Saved.';

  @override
  String get cashForecastUse => 'Compare';

  @override
  String get cashForecastDelete => 'Delete';

  @override
  String get cashForecastLoading => 'Working out the weeks.';

  @override
  String get cashForecastErrorsScenarioNameTaken =>
      'A what-if with this name already exists.';

  @override
  String get cashForecastErrorsTooManyScenarios =>
      'Compare at most six what-ifs at a time.';

  @override
  String get cashForecastErrorsNameRequired => 'Give the what-if a name.';

  @override
  String get cashForecastPayroll => 'Payroll';

  @override
  String get cashForecastSalaryPayDay => 'Salary pay day (1 to 28)';

  @override
  String get cashForecastSalaryPayDayHint =>
      'Blank keeps the day from the books';

  @override
  String get appDeviceRevoked =>
      'This device was revoked by the business owner. It can no longer sync. Sign out and ask for access again.';

  @override
  String get appOfflineRulesTitle => 'What works without internet';

  @override
  String get conflictsTitle => 'Refused changes';

  @override
  String get conflictsHelp =>
      'The server did not accept these changes made on this device. Put the cause right and try again, or set the change aside.';

  @override
  String get conflictsEmpty => 'Nothing was refused.';

  @override
  String get conflictsReview => 'Review refused changes';

  @override
  String get conflictKindVoucher => 'Voucher';

  @override
  String get conflictKindCancelVoucher => 'Cancelling a voucher';

  @override
  String get conflictKindBill => 'Counter bill';

  @override
  String get conflictKindLeave => 'Leave request';

  @override
  String get conflictKindAttendance => 'Attendance';

  @override
  String get conflictKindClaim => 'Expense claim';

  @override
  String get conflictKindOrder => 'Customer order';

  @override
  String get conflictKindOther => 'Change';

  @override
  String conflictWhy(String reason) {
    return 'Why: $reason';
  }

  @override
  String get conflictReasonPeriodLocked =>
      'The books for that date are closed.';

  @override
  String get conflictReasonGstFiled =>
      'The GST return for that month is already filed.';

  @override
  String get conflictReasonUnknownAccount =>
      'An account used here no longer exists.';

  @override
  String get conflictReasonUnknownItem => 'An item used here no longer exists.';

  @override
  String get conflictReasonSessionClosed =>
      'The shift for that counter was closed.';

  @override
  String get conflictReasonForbidden =>
      'You no longer have the right to do this.';

  @override
  String get conflictReasonDeviceRevoked =>
      'This device was revoked by the owner.';

  @override
  String conflictReasonOther(String code) {
    return 'The server refused it ($code).';
  }

  @override
  String get conflictRetry => 'Try again';

  @override
  String get conflictDiscard => 'Set aside';

  @override
  String get conflictDiscardAsk => 'Set this change aside?';

  @override
  String get conflictDiscardBody =>
      'It will be removed from this device and will never reach the books.';

  @override
  String get conflictBillNote =>
      'This bill was already given to the customer. Ask the owner to put it right on the server.';

  @override
  String get conflictKindCount => 'Stock count';

  @override
  String get conflictReasonSyncConflict =>
      'The server already has a different version of this from this device. It kept the first one and set this one aside for the owner.';

  @override
  String get conflictSyncNote =>
      'Trying again sends the same change and is refused again. Use the copy the server already has, or ask the owner to look at it on the web.';

  @override
  String get conflictUseServer => 'Use the server\'s copy';

  @override
  String get conflictUseServerAsk => 'Use the server\'s copy?';

  @override
  String get conflictUseServerBody =>
      'This device\'s version is removed, and the copy the server already has comes back at the next sync.';

  @override
  String conflictAmount(String amount) {
    return '$amount';
  }

  @override
  String get toolsTitle => 'Tools';

  @override
  String get toolCashEntry => 'Cash and bank entry';

  @override
  String get toolStockAudit => 'Count stock by scanning';

  @override
  String get toolCustomers => 'Customers';

  @override
  String get toolReports => 'Reports';

  @override
  String get toolToken => 'Token and slips';

  @override
  String get cashReceived => 'Received';

  @override
  String get cashPaid => 'Paid';

  @override
  String get cashTransfer => 'Transfer';

  @override
  String get cashAccount => 'Cash or bank';

  @override
  String get cashFrom => 'From';

  @override
  String get cashTo => 'To';

  @override
  String get cashOther => 'From or to account';

  @override
  String get cashNarration => 'Note';

  @override
  String get cashSave => 'Save entry';

  @override
  String get cashSaved => 'Entry saved.';

  @override
  String get cashSameAccount => 'Choose two different accounts.';

  @override
  String auditStore(String store) {
    return 'Store: $store';
  }

  @override
  String get auditNoStore =>
      'This device has not been told which store it counts for. Sync once while online.';

  @override
  String get auditNameHint => 'Name of this count (for example Shelf 3)';

  @override
  String get auditStart => 'Start counting';

  @override
  String get auditScanHint => 'Scan or type a barcode or SKU';

  @override
  String auditLastScan(String name) {
    return 'Counted: $name';
  }

  @override
  String auditCounted(int items, int pieces) {
    return '$items items, $pieces pieces';
  }

  @override
  String get auditSubmit => 'Send the count';

  @override
  String get auditSent => 'Count saved. It goes to the books at the next sync.';

  @override
  String get auditDiscard => 'Discard';

  @override
  String get auditDiscardAsk => 'Throw away this count?';

  @override
  String get auditUnknownCode => 'That code matches no item.';

  @override
  String get auditNothing => 'Nothing has been counted yet.';

  @override
  String get auditInProgress => 'A count is already in progress.';

  @override
  String get auditNotGoods => 'That is not a stocked item.';

  @override
  String get custSearchHint => 'Mobile number or name';

  @override
  String get custNone =>
      'Nobody matches. Enter the full mobile number to look them up online.';

  @override
  String get custVisits => 'Visits';

  @override
  String get custSpent => 'Spent';

  @override
  String get custLastLabel => 'Last visit';

  @override
  String custLast(String date) {
    return 'last visit $date';
  }

  @override
  String get custPoints => 'Points';

  @override
  String get custReturned => 'Returned';

  @override
  String get custTop => 'Buys most';

  @override
  String get custRecent => 'Latest bills';

  @override
  String get custCloud => 'From all counters';

  @override
  String get custLocalOnly => 'From this device\'s bills only';

  @override
  String get custBack => 'Back to the list';

  @override
  String get reportDaySales => 'Today\'s sales';

  @override
  String get reportStock => 'Stock';

  @override
  String get reportReceivables => 'Owed to us';

  @override
  String get reportBills => 'Bills';

  @override
  String get reportSales => 'Sales';

  @override
  String get reportItems => 'Items';

  @override
  String get reportParties => 'Parties';

  @override
  String get reportNone => 'No report yet. Connect once to fetch it.';

  @override
  String reportFetched(String time) {
    return 'Fetched at $time';
  }

  @override
  String reportOld(String time) {
    return 'Old copy from $time. Connect to refresh.';
  }

  @override
  String get tokenPhone => 'Customer\'s mobile (optional)';

  @override
  String get tokenNext => 'Give the next token';

  @override
  String get tokenSent => 'Sent to the customer.';

  @override
  String get tokenNotSent => 'Not sent. Give the number to the customer.';

  @override
  String get tokenSlips => 'Today\'s bills';

  @override
  String get tokenCopy => 'Copy slip';

  @override
  String get tokenCopied => 'Slip copied.';

  @override
  String get photoTake => 'Photo of the receipt';

  @override
  String get photoRetake => 'Take it again';

  @override
  String get photoAttached => 'Photo attached. It goes up with the claim.';

  @override
  String get photoRemove => 'Remove photo';
}
