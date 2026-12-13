// ignore: unused_import
import 'package:intl/intl.dart' as intl;

import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for Bengali Bangla (`bn`).
class AppLocalizationsBn extends AppLocalizations {
  AppLocalizationsBn([String locale = 'bn']) : super(locale);

  @override
  String get brandName => 'Varchasv';

  @override
  String get brandFull => 'Varchasv ERP Systems';

  @override
  String get brandTagline =>
      'হিসাব, জিএসটি, স্টক আর বেতন, অনলাইনে ও অফলাইনে, আপনার ভাষায়।';

  @override
  String get commonSave => 'সংরক্ষণ করুন';

  @override
  String get commonSaving => 'সংরক্ষণ হচ্ছে…';

  @override
  String get commonSaved => 'সংরক্ষিত';

  @override
  String get commonCancel => 'বাতিল';

  @override
  String get commonEdit => 'সম্পাদনা';

  @override
  String get commonAdd => 'যোগ করুন';

  @override
  String get commonClose => 'বন্ধ করুন';

  @override
  String get commonLoading => 'লোড হচ্ছে…';

  @override
  String get commonOptional => 'ঐচ্ছিক';

  @override
  String get commonLanguage => 'ভাষা';

  @override
  String get commonTheme => 'থিম';

  @override
  String get commonLight => 'লাইট';

  @override
  String get commonDark => 'ডার্ক';

  @override
  String get commonSystem => 'সিস্টেম';

  @override
  String commonComingSoon(String phase) {
    return 'পর্ব $phase-এ আসছে';
  }

  @override
  String get commonNone => 'কিছু নেই';

  @override
  String get commonYes => 'হ্যাঁ';

  @override
  String get commonNo => 'না';

  @override
  String get commonSearch => 'খুঁজুন';

  @override
  String get commonAll => 'সব';

  @override
  String get commonFrom => 'থেকে';

  @override
  String get commonTo => 'পর্যন্ত';

  @override
  String get commonAsOf => 'তারিখ অনুযায়ী';

  @override
  String get commonTotal => 'মোট';

  @override
  String get commonDebit => 'ডেবিট';

  @override
  String get commonCredit => 'ক্রেডিট';

  @override
  String get commonBalance => 'ব্যালান্স';

  @override
  String get commonDate => 'তারিখ';

  @override
  String get commonNarration => 'বিবরণ';

  @override
  String get commonActions => 'কাজ';

  @override
  String get commonBack => 'ফিরে যান';

  @override
  String get commonApply => 'দেখান';

  @override
  String get commonRemove => 'সরান';

  @override
  String get commonCopy => 'কপি';

  @override
  String get commonCopied => 'কপি হয়েছে';

  @override
  String get commonDr => 'ডে';

  @override
  String get commonCr => 'ক্রে';

  @override
  String get commonView => 'দেখুন';

  @override
  String get commonArchived => 'আর্কাইভ';

  @override
  String get commonPrint => 'প্রিন্ট';

  @override
  String commonListCapped(String count) {
    return 'সর্বশেষ $countটি নথি দেখানো হচ্ছে। পুরনোগুলো দেখতে তারিখ বেছে নিন।';
  }

  @override
  String get commonClear => 'Clear';

  @override
  String get commonNothingFound => 'Nothing found';

  @override
  String get authLoginTitle => 'আপনার ব্যবসায় সাইন ইন করুন';

  @override
  String get authLoginSubtitle => 'আবার স্বাগত।';

  @override
  String get authSignupTitle => 'Varchasv-এ আপনার ব্যবসা শুরু করুন';

  @override
  String get authSignupSubtitle =>
      '₹40 লাখের কম টার্নওভারের ব্যবসার জন্য বিনামূল্যে। কার্ড লাগবে না।';

  @override
  String get authEmail => 'ইমেল';

  @override
  String get authPassword => 'পাসওয়ার্ড';

  @override
  String get authPasswordHint => 'অন্তত 8 অক্ষর';

  @override
  String get authName => 'আপনার নাম';

  @override
  String get authBusinessName => 'ব্যবসার নাম';

  @override
  String get authState => 'রাজ্য';

  @override
  String get authGstin => 'জিএসটিআইএন';

  @override
  String get authGstinHint => 'জিএসটি নিবন্ধন না থাকলে খালি রাখুন';

  @override
  String get authIndustry => 'ব্যবসার ধরন';

  @override
  String get authLogin => 'সাইন ইন';

  @override
  String get authSignup => 'অ্যাকাউন্ট তৈরি করুন';

  @override
  String get authLogout => 'সাইন আউট';

  @override
  String get authNoAccount => 'Varchasv-এ নতুন?';

  @override
  String get authHaveAccount => 'আগে থেকেই অ্যাকাউন্ট আছে?';

  @override
  String get authCreateOne => 'অ্যাকাউন্ট তৈরি করুন';

  @override
  String get authSignInInstead => 'সাইন ইন';

  @override
  String get authErrorsInvalidCredentials => 'এই ইমেল আর পাসওয়ার্ড মেলে না।';

  @override
  String get authErrorsEmailTaken => 'এই ইমেলের অ্যাকাউন্ট আগে থেকেই আছে।';

  @override
  String get authErrorsGstinLength => 'জিএসটিআইএন-এ 15টি অক্ষর থাকে।';

  @override
  String get authErrorsGstinFormat => 'এটি জিএসটিআইএন বলে মনে হচ্ছে না।';

  @override
  String get authErrorsGstinState =>
      'জিএসটিআইএন অজানা রাজ্য কোড দিয়ে শুরু হয়েছে।';

  @override
  String get authErrorsGstinChecksum =>
      'এই জিএসটিআইএন-এ টাইপের ভুল আছে: শেষ অক্ষর মিলছে না।';

  @override
  String get authErrorsGstinStateMismatch =>
      'এই জিএসটিআইএন বেছে নেওয়া রাজ্যের নয়, অন্য রাজ্যের।';

  @override
  String get authErrorsValidation => 'চিহ্নিত ঘরগুলো দেখে নিন।';

  @override
  String get authErrorsGeneric => 'কিছু ভুল হয়েছে। আবার চেষ্টা করুন।';

  @override
  String get authErrorsInvalidOrExpiredLink =>
      'এই লিঙ্কের মেয়াদ শেষ হয়েছে বা আগেই ব্যবহার করা হয়েছে। নতুন লিঙ্ক চান।';

  @override
  String get authErrorsWrongPassword => 'আপনার বর্তমান পাসওয়ার্ড ভুল।';

  @override
  String get authErrorsPasswordsDiffer => 'দুটি পাসওয়ার্ড মিলছে না।';

  @override
  String get authErrorsNeedsChangeDate =>
      'আপনার নথিতে পিছনের তারিখ দেওয়ার অধিকার নেই। আজকের তারিখ দিন, বা মালিকের কাছে অধিকার চান।';

  @override
  String get authErrorsNeedsFutureDate =>
      'আপনার নথিতে ভবিষ্যতের তারিখ দেওয়ার অধিকার নেই। আজকের তারিখ দিন, বা মালিকের কাছে অধিকার চান।';

  @override
  String get authErrorsNeedsSellBelowCost =>
      'একটি লাইনের দাম কেনা দামের চেয়ে কম। আপনার কেনা দামের নিচে বিক্রির অধিকার নেই; দাম বাড়ান বা মালিককে বলুন।';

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
  String get authForgotLink => 'পাসওয়ার্ড ভুলে গেছেন?';

  @override
  String get authForgotTitle => 'আপনার পাসওয়ার্ড রিসেট করুন';

  @override
  String get authForgotSubtitle =>
      'আপনার অ্যাকাউন্টের ইমেল দিন, নতুন পাসওয়ার্ড বেছে নেওয়ার জন্য আমরা একটি লিঙ্ক পাঠাব।';

  @override
  String get authSendLink => 'রিসেট লিঙ্ক পাঠান';

  @override
  String authForgotSent(String email) {
    return '$email-এর অ্যাকাউন্ট থাকলে একটি রিসেট লিঙ্ক পাঠানো হচ্ছে। এটি একবারই কাজ করে এবং এক ঘণ্টায় মেয়াদ শেষ হয়।';
  }

  @override
  String get authBackToLogin => 'সাইন ইনে ফিরে যান';

  @override
  String get authResetTitle => 'নতুন পাসওয়ার্ড বেছে নিন';

  @override
  String get authNewPassword => 'নতুন পাসওয়ার্ড';

  @override
  String get authConfirmPassword => 'নতুন পাসওয়ার্ড আবার লিখুন';

  @override
  String get authSetPassword => 'পাসওয়ার্ড সেট করুন';

  @override
  String get authResetDone =>
      'আপনার পাসওয়ার্ড বদলানো হয়েছে এবং সব জায়গা থেকে আপনাকে সাইন আউট করা হয়েছে। নতুন পাসওয়ার্ড দিয়ে সাইন ইন করুন।';

  @override
  String get authShowPassword => 'Show password';

  @override
  String get authHidePassword => 'Hide password';

  @override
  String get shellGoTo => 'এখানে যান…';

  @override
  String get shellGoToPlaceholder =>
      'কোনো স্ক্রিন খুলুন বা নতুন এন্ট্রি শুরু করুন';

  @override
  String shellNoMatch(String query) {
    return '“$query”-এর সঙ্গে কিছু মেলেনি।';
  }

  @override
  String get shellTallyKeys =>
      'ট্যালির কী টেক্সট ফিল্ডের বাইরে যেকোনো জায়গায় কাজ করে: F4 কন্ট্রা, F5 পেমেন্ট, F6 রসিদ, F7 জার্নাল, F8 বিক্রি, F9 ক্রয়।';

  @override
  String get shellCreate => 'নতুন';

  @override
  String get shellEntries => 'নতুন এন্ট্রি';

  @override
  String get shellScreens => 'স্ক্রিন';

  @override
  String get shellMenu => 'মেনু';

  @override
  String shellFy(String years) {
    return 'অর্থবর্ষ $years';
  }

  @override
  String shellNewVoucher(String type) {
    return '$type ভাউচার';
  }

  @override
  String get shellFold => 'মেনু ছোট করুন';

  @override
  String get shellUnfold => 'মেনু খুলুন';

  @override
  String get accountTitle => 'আমার অ্যাকাউন্ট';

  @override
  String get accountSubtitle =>
      'আপনার নাম ও পাসওয়ার্ড, আপনার প্রতিটি ব্যবসার জন্য ব্যবহৃত হয়।';

  @override
  String get accountProfile => 'প্রোফাইল';

  @override
  String get accountSave => 'সংরক্ষণ করুন';

  @override
  String get accountSaved => 'সংরক্ষিত';

  @override
  String get accountPasswordTitle => 'পাসওয়ার্ড বদলান';

  @override
  String get accountCurrentPassword => 'বর্তমান পাসওয়ার্ড';

  @override
  String get accountPasswordChanged =>
      'পাসওয়ার্ড বদলানো হয়েছে। আপনার অন্য ডিভাইসগুলি সাইন আউট করা হয়েছে।';

  @override
  String get industryApparel => 'পোশাক ও বস্ত্র';

  @override
  String get industryGeneral => 'সাধারণ';

  @override
  String get industryTrading => 'ব্যবসা / বিতরণ';

  @override
  String get industryManufacturing => 'উৎপাদন';

  @override
  String get industryRetail => 'খুচরো দোকান';

  @override
  String get industryServices => 'পরিষেবা';

  @override
  String get navDashboard => 'ড্যাশবোর্ড';

  @override
  String get navSales => 'বিক্রি';

  @override
  String get navPurchase => 'কেনা';

  @override
  String get navInventory => 'মাল';

  @override
  String get navAccounts => 'হিসাব';

  @override
  String get navGst => 'জিএসটি';

  @override
  String get navHr => 'এইচআর ও বেতন';

  @override
  String get navReports => 'রিপোর্ট';

  @override
  String get navSettings => 'সেটিংস';

  @override
  String get navCompany => 'কোম্পানি ও শাখা';

  @override
  String get navNumberSeries => 'নম্বর সিরিজ';

  @override
  String get navAuditLog => 'অডিট ট্রেল';

  @override
  String get navTools => 'সরঞ্জাম';

  @override
  String get navTeam => 'দল ও ভূমিকা';

  @override
  String get navChart => 'খাতার তালিকা';

  @override
  String get navVouchers => 'ভাউচার ও কুপন';

  @override
  String get navTrialBalance => 'রেওয়ামিল';

  @override
  String get navProfitLoss => 'লাভ-ক্ষতি';

  @override
  String get navBalanceSheet => 'উদ্বৃত্তপত্র';

  @override
  String get navFinancialYears => 'আর্থিক বছর';

  @override
  String get navItems => 'পণ্য';

  @override
  String get navStock => 'স্টক সারাংশ';

  @override
  String get navStockJournals => 'স্টক জার্নাল';

  @override
  String get navReorder => 'পুনরায় অর্ডার';

  @override
  String get navPurchaseOrders => 'ক্রয় অর্ডার';

  @override
  String get navGoodsReceipts => 'ইনওয়ার্ড চালান';

  @override
  String get navPurchaseBills => 'ক্রয় বিল';

  @override
  String get navPurchaseReturns => 'ক্রয় ফেরত';

  @override
  String get navSalesOrders => 'বিক্রয় অর্ডার';

  @override
  String get navDeliveryNotes => 'ডেলিভারি চালান';

  @override
  String get navSalesInvoices => 'বিক্রয় ইনভয়েস';

  @override
  String get navCreditNotes => 'ক্রেডিট নোট';

  @override
  String get navReceivables => 'পাওনা';

  @override
  String get navPayables => 'দেনা';

  @override
  String get navGstReturns => 'জিএসটি রিটার্ন';

  @override
  String get navGstSettings => 'জিএসটি ও ইনভয়েস';

  @override
  String get navImport => 'ডেটা আমদানি';

  @override
  String get navQuotations => 'কোটেশন';

  @override
  String get navEmployees => 'কর্মচারী';

  @override
  String get navAttendance => 'হাজিরা';

  @override
  String get navLeave => 'ছুটি';

  @override
  String get navPayroll => 'বেতন';

  @override
  String get navPayrollSettings => 'বেতন';

  @override
  String get navStatutory => 'বিধিবদ্ধ ও টিডিএস';

  @override
  String get navManufacturing => 'উৎপাদন';

  @override
  String get navBoms => 'উপকরণ তালিকা (BOM)';

  @override
  String get navProduction => 'উৎপাদন অর্ডার';

  @override
  String get navMrp => 'মাল পরিকল্পনা';

  @override
  String get navJobWork => 'জব ওয়ার্ক';

  @override
  String get navPos => 'পয়েন্ট অফ সেল';

  @override
  String get navPosBilling => 'বিলিং';

  @override
  String get navPosBills => 'বিল';

  @override
  String get navPosSettings => 'কাউন্টার সেটিং';

  @override
  String get navBanking => 'ব্যাংকিং';

  @override
  String get navBankAccounts => 'ব্যাংক মিলন';

  @override
  String get navBankRules => 'ব্যাংক নিয়ম';

  @override
  String get navSettlements => 'গেটওয়ে সেটলমেন্ট';

  @override
  String get navAssets => 'স্থায়ী সম্পদ';

  @override
  String get navAssetRegister => 'সম্পদ রেজিস্টার';

  @override
  String get navDepreciation => 'অবচয়';

  @override
  String get navItDepreciation => 'আয়কর অবচয়';

  @override
  String get navExpenses => 'খরচ';

  @override
  String get navExpenseClaims => 'খরচের দাবি';

  @override
  String get navExpenseCategories => 'খরচের ধরন';

  @override
  String get navProjects => 'প্রকল্প';

  @override
  String get navProjectList => 'প্রকল্প';

  @override
  String get navTimesheets => 'টাইমশিট';

  @override
  String get navAssistant => 'সহকারী';

  @override
  String get navCrm => 'সিআরএম';

  @override
  String get navLeads => 'লিড';

  @override
  String get navFollowUps => 'ফলো-আপ';

  @override
  String get navMessageTemplates => 'বার্তার টেমপ্লেট';

  @override
  String get navReportBuilder => 'রিপোর্ট বিল্ডার';

  @override
  String get navSavedReports => 'সংরক্ষিত রিপোর্ট';

  @override
  String get navChecks => 'যাচাই';

  @override
  String get navStyles => 'স্টাইল';

  @override
  String get navProformas => 'প্রোফর্মা ইনভয়েস';

  @override
  String get navApprovals => 'অনুমোদনে পাঠানো মাল';

  @override
  String get navPriceLists => 'মূল্য তালিকা';

  @override
  String get navInterest => 'বকেয়ার উপর সুদ';

  @override
  String get navAgents => 'এজেন্ট কমিশন';

  @override
  String get navTargets => 'সেলসম্যান লক্ষ্য';

  @override
  String get navSchemes => 'স্কিম ও অফার';

  @override
  String get navPosReturns => 'ফেরত ও বদল';

  @override
  String get navAlterations => 'অল্টারেশন';

  @override
  String get navTailoring => 'দর্জির কাজ';

  @override
  String get navConsignment => 'কনসাইনমেন্ট';

  @override
  String get navCatalogue => 'ছবির ক্যাটালগ';

  @override
  String get navInsights => 'ব্যবসার বিশ্লেষণ';

  @override
  String get navSalesRegister => 'বিক্রির রেজিস্টার';

  @override
  String get navColourSize => 'রং-সাইজ রিপোর্ট';

  @override
  String get navStockAgeing => 'স্টকের বয়স';

  @override
  String get navLabels => 'বারকোড লেবেল';

  @override
  String get navMessageLog => 'হোয়াটসঅ্যাপ লগ';

  @override
  String get navMyMenu => 'আমার মেনু';

  @override
  String get navAllActions => 'সব কাজ';

  @override
  String get navStockCounts => 'স্টক গণনা';

  @override
  String get navWorkspace => 'কর্মক্ষেত্র';

  @override
  String get navSalesPos => 'বিক্রি ও কাউন্টার';

  @override
  String get navPromotions => 'অফার ও দাম';

  @override
  String get navFinance => 'হিসাব ও ব্যাংকিং';

  @override
  String get navOperations => 'খরচ, প্রকল্প ও সম্পদ';

  @override
  String get navMasters => 'মাস্টার';

  @override
  String get navReportsHub => 'সব রিপোর্ট';

  @override
  String get navMastersHub => 'সব মাস্টার';

  @override
  String get navSizesColours => 'সাইজ ও রং';

  @override
  String get navBandWorkspace => 'কর্মক্ষেত্র';

  @override
  String get navBandCommerce => 'বিক্রি';

  @override
  String get navBandSupply => 'ক্রয় ও স্টক';

  @override
  String get navBandProduction => 'উৎপাদন ও পরিচালনা';

  @override
  String get navBandMoney => 'অর্থ ও মানুষ';

  @override
  String get navBandInsight => 'রিপোর্ট';

  @override
  String get navBandAdmin => 'সেটআপ';

  @override
  String get navIntegrity => 'সামঞ্জস্য যাচাই';

  @override
  String get navCfoView => 'মালিকের দৃষ্টি';

  @override
  String get navStockMovement => 'দ্রুত ও ধীরে বিক্রি হওয়া পণ্য';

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
    return 'নমস্কার, $name';
  }

  @override
  String dashboardSubtitle(String business) {
    return 'আজ $business কোথায় দাঁড়িয়ে আছে দেখুন।';
  }

  @override
  String get dashboardSetupTitle => 'সেটআপ শেষ করুন';

  @override
  String get dashboardSetupCompany => 'কোম্পানির তথ্য ও প্যান যোগ করুন';

  @override
  String get dashboardSetupBranch => 'প্রতিটি শাখার জিএসটিআইএন যোগ করুন';

  @override
  String get dashboardSetupSeries => 'আপনার ইনভয়েস নম্বর সিরিজ দেখে নিন';

  @override
  String get dashboardRoadmapTitle => 'কী আসছে';

  @override
  String get dashboardCalcTitle => 'দ্রুত জিএসটি ক্যালকুলেটর';

  @override
  String get dashboardCalcSubtitle =>
      'সরবরাহের স্থান থেকে CGST/SGST বা IGST হিসাব করে।';

  @override
  String get dashboardKSalesToday => 'আজকের বিক্রি';

  @override
  String dashboardKVsYesterday(String amount) {
    return 'গতকাল $amount';
  }

  @override
  String get dashboardKSalesMonth => 'এই মাসের বিক্রি';

  @override
  String dashboardKVsLastMonth(String amount) {
    return 'গত মাসের একই দিন পর্যন্ত $amount';
  }

  @override
  String get dashboardKReceivables => 'পাওনা';

  @override
  String dashboardKOverdue(String amount) {
    return '$amount মেয়াদোত্তীর্ণ';
  }

  @override
  String get dashboardKPayables => 'দেনা';

  @override
  String dashboardKDueSoon(String amount) {
    return '7 দিনের মধ্যে $amount দিতে হবে';
  }

  @override
  String get dashboardKProfit => 'এই মাসের লাভ';

  @override
  String dashboardKGrossProfit(String amount) {
    return 'মোট লাভ $amount';
  }

  @override
  String get dashboardKStockValue => 'স্টকের মূল্য';

  @override
  String dashboardKLowStock(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$countটি পণ্য',
      one: '$countটি পণ্য',
    );
    return '$_temp0 পুনরায় অর্ডার স্তরের নিচে';
  }

  @override
  String get dashboardKPipeline => 'বিক্রির পাইপলাইন';

  @override
  String dashboardKWeighted(String count, String amount) {
    return '$countটি খোলা লিড · ওজনযুক্ত $amount';
  }

  @override
  String get dashboardKApprovals => 'আপনার অপেক্ষায়';

  @override
  String get dashboardKClaims => 'খরচের দাবি';

  @override
  String get dashboardKTimesheets => 'টাইমশিট';

  @override
  String get dashboardKLeave => 'ছুটির আবেদন';

  @override
  String get dashboardKNothingWaiting => 'কিছু অপেক্ষায় নেই।';

  @override
  String get dashboardKSalesTrend => 'বিক্রি, গত 30 দিন';

  @override
  String get dashboardKCashBank => 'নগদ ও ব্যাংক';

  @override
  String get dashboardKTopCustomers => 'এই মাসের প্রধান গ্রাহক';

  @override
  String get dashboardKTopItems => 'এই মাসে সবচেয়ে বেশি বিক্রি';

  @override
  String get dashboardKTopDebtors => 'আদায়ের সবচেয়ে বড় অঙ্ক';

  @override
  String get dashboardKAlerts => 'নজর দিন';

  @override
  String get dashboardKNoAlerts => 'সব ঠিক আছে।';

  @override
  String get dashboardKAsk => 'সহকারীকে জিজ্ঞাসা করুন';

  @override
  String dashboardKYesterday(String amount) {
    return 'গতকাল $amount';
  }

  @override
  String get dashboardPosition => 'টাকার অবস্থা';

  @override
  String dashboardAccounts(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$countটি অ্যাকাউন্ট',
      one: '$countটি অ্যাকাউন্ট',
    );
    return '$_temp0';
  }

  @override
  String get insightsTitle => 'ব্যবসার বিশ্লেষণ';

  @override
  String get insightsSubtitle =>
      'যেকোনো সময়ের বিক্রি, লাভ, স্টক ও টাকা, গত বছরের একই সময়ের সঙ্গে তুলনা।';

  @override
  String get insightsNoLastYear => 'এ বছর নতুন';

  @override
  String get insightsPts => 'পয়েন্ট';

  @override
  String get insightsVsLastYear => 'গত বছরের তুলনায়';

  @override
  String get insightsNoSales => 'এই সময়ে কোনো বিক্রি নেই।';

  @override
  String get insightsHideTable => 'সারণি লুকান';

  @override
  String get insightsShowTable => 'সারণিতে দেখুন';

  @override
  String get insightsPresetsThisMonth => 'এই মাস';

  @override
  String get insightsPresetsLastMonth => 'গত মাস';

  @override
  String get insightsPresetsThisFy => 'এই অর্থবছর';

  @override
  String get insightsPresetsLastFy => 'গত অর্থবছর';

  @override
  String get insightsPresetsLast12 => 'গত 12 মাস';

  @override
  String get insightsFrom => 'থেকে';

  @override
  String get insightsTo => 'পর্যন্ত';

  @override
  String get insightsApply => 'দেখান';

  @override
  String insightsCompared(String from, String to) {
    return 'পরিবর্তন $from থেকে $to-এর তুলনায়।';
  }

  @override
  String get insightsKpiSales => 'বিক্রি';

  @override
  String get insightsKpiPieces => 'বিক্রি পিস';

  @override
  String get insightsKpiAvgBill => 'গড় বিল';

  @override
  String get insightsKpiProfit => 'মার্জিন';

  @override
  String get insightsKpiPurchases => 'ক্রয়';

  @override
  String get insightsKpiStock => 'এখনকার স্টক';

  @override
  String get insightsKpiReceivable => 'আদায় বাকি';

  @override
  String get insightsKpiPayable => 'দেওয়া বাকি';

  @override
  String get insightsBeforeTax => 'GST-এর আগে, ফেরত বাদে';

  @override
  String insightsBillsCount(String n) {
    return 'বিল: $n';
  }

  @override
  String insightsAvgRate(String v) {
    return 'পিস প্রতি $v';
  }

  @override
  String insightsPiecesCount(String n) {
    return '$n পিস';
  }

  @override
  String get insightsOwedToUs => 'গ্রাহকদের কাছে';

  @override
  String get insightsWeOwe => 'সরবরাহকারীদের';

  @override
  String get insightsTrend => 'বিক্রির প্রবণতা';

  @override
  String get insightsByMonth => 'মাস অনুযায়ী, GST-এর আগে';

  @override
  String get insightsByDay => 'দিন অনুযায়ী, GST-এর আগে';

  @override
  String get insightsWeekday => 'ব্যস্ত দিন';

  @override
  String get insightsWeekdaySub => 'সপ্তাহের দিন অনুযায়ী বিক্রি';

  @override
  String get insightsDaysD1 => 'সোম';

  @override
  String get insightsDaysD2 => 'মঙ্গল';

  @override
  String get insightsDaysD3 => 'বুধ';

  @override
  String get insightsDaysD4 => 'বৃহঃ';

  @override
  String get insightsDaysD5 => 'শুক্র';

  @override
  String get insightsDaysD6 => 'শনি';

  @override
  String get insightsDaysD7 => 'রবি';

  @override
  String get insightsDesigns => 'সেরা ডিজাইন';

  @override
  String get insightsByValue => 'বিক্রির মূল্য অনুযায়ী';

  @override
  String get insightsSalesmen => 'সেরা সেলসম্যান';

  @override
  String get insightsSalesmenSub => 'তাদের বিক্রি করা কাউন্টার লাইন ও ইনভয়েস';

  @override
  String get insightsNoSalesmen => 'এখনও কোনো বিক্রিতে সেলসম্যান নেই।';

  @override
  String get insightsCustomers => 'বড় গ্রাহক';

  @override
  String get insightsCustomersSub => 'ইনভয়েস করা গ্রাহক, ফেরত বাদে';

  @override
  String get insightsBrands => 'ব্র্যান্ড';

  @override
  String get insightsTenders => 'গ্রাহকরা কীভাবে দিলেন';

  @override
  String get insightsTendersSub => 'GST সহ: কাউন্টারের পেমেন্ট ও বাকির ইনভয়েস';

  @override
  String get insightsModesCash => 'নগদ';

  @override
  String get insightsModesUpi => 'UPI';

  @override
  String get insightsModesCard => 'কার্ড';

  @override
  String get insightsModesCredit => 'কাউন্টার বাকি';

  @override
  String get insightsModesInvoice => 'ইনভয়েস';

  @override
  String get insightsAgeing => 'বিক্রির বয়স';

  @override
  String get insightsAgeingSub => 'বিক্রির আগে মাল কতদিন ছিল';

  @override
  String get insightsAge => 'বয়স';

  @override
  String get insightsPieces => 'পিস';

  @override
  String get insightsValue => 'মূল্য';

  @override
  String get insightsAgesD030 => '0 থেকে 30 দিন';

  @override
  String get insightsAgesD3160 => '31 থেকে 60 দিন';

  @override
  String get insightsAgesD6190 => '61 থেকে 90 দিন';

  @override
  String get insightsAgesD91180 => '91 থেকে 180 দিন';

  @override
  String get insightsAgesD181365 => '6 থেকে 12 মাস';

  @override
  String get insightsAgesY12 => '1 থেকে 2 বছর';

  @override
  String get insightsAgesY2plus => '2 বছরের বেশি';

  @override
  String get insightsErrorsInvalidPeriod => 'শুরুর তারিখ শেষের পরে।';

  @override
  String insightsOnCost(String v) {
    return 'মানক খরচের চেয়ে $v বেশি';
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
  String get calcFrom => 'সরবরাহকারীর রাজ্য';

  @override
  String get calcTo => 'সরবরাহের স্থান';

  @override
  String get calcQty => 'পরিমাণ';

  @override
  String get calcRate => 'দর (₹)';

  @override
  String get calcGstRate => 'জিএসটি %';

  @override
  String get calcTaxable => 'করযোগ্য মূল্য';

  @override
  String get calcCgst => 'CGST';

  @override
  String get calcSgst => 'SGST';

  @override
  String get calcUtgst => 'UTGST';

  @override
  String get calcIgst => 'IGST';

  @override
  String get calcRoundOff => 'রাউন্ড অফ';

  @override
  String get calcTotal => 'মোট';

  @override
  String get calcInWords => 'কথায়';

  @override
  String get calcCess => 'সেস';

  @override
  String get companyTitle => 'কোম্পানি ও শাখা';

  @override
  String get companySubtitle =>
      'আইনি তথ্য এবং প্রতিটি জিএসটিআইএন বা স্থানের জন্য একটি শাখা।';

  @override
  String get companyName => 'প্রদর্শিত নাম';

  @override
  String get companyLegalName => 'আইনি নাম';

  @override
  String get companyPan => 'প্যান';

  @override
  String get companyBooksBegin => 'হিসাব শুরুর তারিখ';

  @override
  String get companyBranches => 'শাখা';

  @override
  String get companyAddBranch => 'শাখা যোগ করুন';

  @override
  String get companyBranchName => 'শাখার নাম';

  @override
  String get companyHeadOffice => 'প্রধান কার্যালয়';

  @override
  String get companyUnregistered => 'নিবন্ধিত নয়';

  @override
  String get companyCity => 'শহর';

  @override
  String get companyPincode => 'পিন কোড';

  @override
  String get seriesTitle => 'নম্বর সিরিজ';

  @override
  String get seriesSubtitle =>
      'ইনভয়েস ও ভাউচারের নম্বর কীভাবে হয়। জিএসটি সর্বোচ্চ 16 অক্ষর অনুমোদন করে: অক্ষর, অঙ্ক, - এবং /।';

  @override
  String get seriesDocType => 'নথি';

  @override
  String get seriesPattern => 'প্যাটার্ন';

  @override
  String get seriesNext => 'পরের নম্বর';

  @override
  String get seriesFy => 'আর্থিক বছর';

  @override
  String get seriesTokens =>
      'টোকেন: FY = 25-26, FYL = 2025-26, SEQ:5 = 00001, DEV = ডিভাইস কোড (অফলাইন অ্যাপ)';

  @override
  String get seriesTypesSalesInvoice => 'বিক্রয় ইনভয়েস';

  @override
  String get seriesTypesCreditNote => 'ক্রেডিট নোট';

  @override
  String get seriesTypesDebitNote => 'ডেবিট নোট';

  @override
  String get seriesTypesPurchaseBill => 'ক্রয় বিল';

  @override
  String get seriesTypesReceipt => 'প্রাপ্তি';

  @override
  String get seriesTypesPayment => 'প্রদান';

  @override
  String get seriesTypesJournal => 'জার্নাল ভাউচার';

  @override
  String get seriesErrorsSeriesTooLong =>
      'এই প্যাটার্নের নম্বর 16 অক্ষর ছাড়িয়ে যাবে।';

  @override
  String get seriesErrorsSeriesBadChars => 'শুধু অক্ষর, অঙ্ক, - এবং / চলবে।';

  @override
  String get seriesErrorsSeriesEmpty => 'প্যাটার্নে SEQ টোকেন থাকতে হবে।';

  @override
  String get seriesErrorsSeriesCannotGoBack =>
      'পরের নম্বর ইতিমধ্যে দেওয়া নম্বরের চেয়ে কম হতে পারে না।';

  @override
  String get auditTitle => 'অডিট ট্রেল';

  @override
  String get auditSubtitle =>
      'প্রতিটি পরিবর্তন, কে করেছে এবং কখন। এন্ট্রি বদলানো বা মোছা যায় না।';

  @override
  String get auditWhen => 'কখন';

  @override
  String get auditWho => 'কে';

  @override
  String get auditWhat => 'কী';

  @override
  String get auditDetails => 'বিস্তারিত';

  @override
  String get auditLoadMore => 'পুরোনো এন্ট্রি দেখুন';

  @override
  String get auditActionsCreate => 'তৈরি করেছেন';

  @override
  String get auditActionsUpdate => 'বদলেছেন';

  @override
  String get auditActionsLogin => 'সাইন ইন করেছেন';

  @override
  String get auditActionsDelete => 'মুছেছেন';

  @override
  String get auditActionsCancel => 'বাতিল করেছেন';

  @override
  String get auditVerify => 'অডিট ট্রেইল যাচাই করুন';

  @override
  String get auditVerifying => 'যাচাই হচ্ছে...';

  @override
  String auditVerifyOk(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: 'সব $nটি এন্ট্রি অক্ষত আছে। কিছু বদলানো বা সরানো হয়নি।',
      one: 'সব $nটি এন্ট্রি অক্ষত আছে। কিছু বদলানো বা সরানো হয়নি।',
    );
    return '$_temp0';
  }

  @override
  String auditVerifyBroken(String seq, String reason) {
    return 'এন্ট্রি নম্বর $seq আগের এন্ট্রির সঙ্গে মেলে না ($reason)। অডিট ট্রেইল বদলানো বা নষ্ট হয়েছে। একটি কপি রাখুন এবং সহায়তার সঙ্গে যোগাযোগ করুন।';
  }

  @override
  String get auditReasonGap => 'একটি এন্ট্রি নেই';

  @override
  String get auditReasonLink => 'ক্রম ভেঙে গেছে';

  @override
  String get auditReasonContent => 'এন্ট্রি বদলানো হয়েছে';

  @override
  String get auditReasonAnchor =>
      'the saved copy no longer matches: an entry at or after it was removed or changed';

  @override
  String get auditVerifyFailed => 'যাচাই করা যায়নি। আবার চেষ্টা করুন।';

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
  String get backupTitle => 'ব্যাকআপ ও এক্সপোর্ট';

  @override
  String get backupSubtitle =>
      'আপনার ডেটা আপনারই। যখন খুশি পুরোটা ডাউনলোড করুন, Varchasv ছাড়াও খোলা যায় এমন ফাইলে।';

  @override
  String get backupDownload => 'সব ডাউনলোড করুন (ZIP)';

  @override
  String get backupWhat => 'আপনি কী পাবেন';

  @override
  String get backupItem1 =>
      'প্রতিটি টেবিল Excel-এর জন্য CSV ফাইলে এবং সঠিক মান সহ JSON ফাইলে।';

  @override
  String get backupItem2 => 'আপনার আপলোড করা প্রতিটি নথি যেমন ছিল তেমনই।';

  @override
  String get backupItem3 =>
      'প্রতিটি টেবিল ব্যাখ্যা করা README, আর চেকসামের তালিকা যাতে পরে দেখানো যায় কিছু বদলায়নি।';

  @override
  String get backupLeftOut =>
      'Passwords, login and share tokens, tax-portal sessions, the backup passphrase and employee bank account numbers are left out. Your encrypted backup keeps the bank account numbers, so a restore puts them back.';

  @override
  String get backupKeep =>
      'ফাইলটি নিরাপদ জায়গায় রাখুন। এতে আপনার গ্রাহক, সরবরাহকারী, দাম ও হিসাব আছে।';

  @override
  String get backupSlow => 'বড় ব্যবসার ক্ষেত্রে তৈরি হতে এক মিনিট লাগতে পারে।';

  @override
  String get backupAuditLink => 'আপনার অডিট ট্রেইল অক্ষত কিনা যাচাই করুন';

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
  String get roadmapAccounts => 'হিসাব ও জিএসটি ফাইলিং';

  @override
  String get roadmapInventory => 'মাল ও ক্রয়';

  @override
  String get roadmapSales => 'বিক্রি, ই-ইনভয়েস ও ই-ওয়ে বিল';

  @override
  String get roadmapOffline =>
      'Windows, Mac, Linux, Android ও iOS-এর জন্য অফলাইন অ্যাপ';

  @override
  String get roadmapPayroll => 'এইচআর ও বেতন';

  @override
  String get switcherTitle => 'আপনার ব্যবসা';

  @override
  String get switcherAddBusiness => 'ব্যবসা যোগ করুন';

  @override
  String get switcherCreate => 'ব্যবসা তৈরি করুন';

  @override
  String get teamTitle => 'দল ও ভূমিকা';

  @override
  String get teamSubtitle =>
      'কে এই ব্যবসা ব্যবহার করতে পারে এবং প্রত্যেকে কী করতে পারে।';

  @override
  String get teamMembers => 'সদস্য';

  @override
  String get teamInvite => 'আমন্ত্রণ';

  @override
  String get teamInviteTitle => 'কাউকে আমন্ত্রণ জানান';

  @override
  String get teamEmail => 'ইমেল';

  @override
  String get teamRole => 'ভূমিকা';

  @override
  String get teamStatus => 'অবস্থা';

  @override
  String get teamActive => 'সক্রিয়';

  @override
  String get teamSuspended => 'স্থগিত';

  @override
  String get teamYou => 'আপনি';

  @override
  String get teamPendingInvites => 'বাকি আমন্ত্রণ';

  @override
  String get teamExpires => 'মেয়াদ শেষ';

  @override
  String get teamRevoke => 'প্রত্যাহার';

  @override
  String get teamSuspend => 'স্থগিত করুন';

  @override
  String get teamReactivate => 'আবার সক্রিয় করুন';

  @override
  String get teamRemove => 'সরান';

  @override
  String get teamInviteLink => 'আমন্ত্রণ লিংক';

  @override
  String get teamInviteLinkHint =>
      'আমরা ইমেল করে দিয়েছি। WhatsApp-এও পাঠাতে পারেন: এটি একবারই কাজ করে এবং 7 দিনে মেয়াদ শেষ হয়।';

  @override
  String get teamRoles => 'ভূমিকা';

  @override
  String get teamNewRole => 'নতুন ভূমিকা';

  @override
  String get teamRoleName => 'ভূমিকার নাম';

  @override
  String get teamPermissions => 'অনুমতি';

  @override
  String get teamSystemRole => 'বিল্ট-ইন';

  @override
  String teamMembersCount(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count জন সদস্য',
      one: '$count জন সদস্য',
    );
    return '$_temp0';
  }

  @override
  String get teamModulesCompany => 'কোম্পানি';

  @override
  String get teamModulesUsers => 'দল';

  @override
  String get teamModulesAccounts => 'হিসাব';

  @override
  String get teamModulesSales => 'বিক্রি';

  @override
  String get teamModulesPurchase => 'কেনা';

  @override
  String get teamModulesInventory => 'মাল';

  @override
  String get teamModulesGst => 'জিএসটি';

  @override
  String get teamModulesHr => 'এইচআর';

  @override
  String get teamModulesPayroll => 'বেতন';

  @override
  String get teamModulesReports => 'রিপোর্ট';

  @override
  String get teamModulesSettings => 'সেটিংস';

  @override
  String get teamModulesBanking => 'ব্যাংকিং';

  @override
  String get teamModulesAssets => 'স্থায়ী সম্পদ';

  @override
  String get teamModulesExpenses => 'খরচ';

  @override
  String get teamModulesProjects => 'প্রকল্প';

  @override
  String get teamModulesCrm => 'সিআরএম';

  @override
  String get teamPermView => 'দেখা';

  @override
  String get teamPermCreate => 'তৈরি';

  @override
  String get teamPermEdit => 'সম্পাদনা';

  @override
  String get teamPermSubmit => 'জমা';

  @override
  String get teamPermCancel => 'বাতিল';

  @override
  String get teamPermDelete => 'মোছা';

  @override
  String get teamPermExport => 'রপ্তানি';

  @override
  String get teamPermApprove => 'অনুমোদন';

  @override
  String get teamPermPrint => 'Print';

  @override
  String get teamPermReprint => 'Reprint';

  @override
  String get teamErrorsCannotChangeSelf =>
      'আপনি নিজের অ্যাক্সেস বদলাতে পারবেন না।';

  @override
  String get teamErrorsLastOwner =>
      'ব্যবসায় অন্তত একজন সক্রিয় মালিক থাকতে হবে।';

  @override
  String get teamErrorsOwnerOnly => 'শুধু মালিক এটি করতে পারেন।';

  @override
  String get teamErrorsAlreadyMember => 'এই ব্যক্তি আগে থেকেই সদস্য।';

  @override
  String get teamErrorsPermissionEscalation =>
      'যে অনুমতি আপনার নিজের নেই তা দিতে পারবেন না।';

  @override
  String get teamErrorsSystemRole => 'বিল্ট-ইন ভূমিকা বদলানো যায় না।';

  @override
  String get teamErrorsRoleInUse =>
      'এই ভূমিকা মোছার আগে সদস্যদের অন্য ভূমিকায় সরান।';

  @override
  String get teamErrorsUnknownRole => 'সেই ভূমিকা আর নেই।';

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
  String get teamSpecialTitle => 'বিশেষ অধিকার';

  @override
  String get teamSpecialHelp =>
      'উপরের ছকের বাইরে এক-একটি অধিকার। কেউ বিল করতে পারে কিন্তু পিছনের তারিখ বা কেনা দামের নিচে বিক্রি করতে পারে না।';

  @override
  String get teamSpecialChangeDate => 'নথিতে পিছনের তারিখ দেওয়া';

  @override
  String get teamSpecialFutureDate => 'নথিতে ভবিষ্যতের তারিখ দেওয়া';

  @override
  String get teamSpecialSellBelowCost => 'কেনা দামের নিচে বিক্রি';

  @override
  String get teamSpecialSeeAgentCommission => 'এজেন্ট কমিশন দেখা';

  @override
  String get teamSpecialImportData => 'ডেটা আমদানি';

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
    return '$business-এ যোগ দিন';
  }

  @override
  String inviteSubtitle(String email, String role) {
    return '$email-কে $role হিসেবে আমন্ত্রণ জানানো হয়েছে।';
  }

  @override
  String get inviteCreateAccount => 'গ্রহণ করতে আপনার অ্যাকাউন্ট তৈরি করুন।';

  @override
  String get inviteSignInToAccept =>
      'গ্রহণ করতে আপনার Varchasv পাসওয়ার্ড দিন।';

  @override
  String get inviteAccept => 'আমন্ত্রণ গ্রহণ করুন';

  @override
  String get inviteInvalid =>
      'এই আমন্ত্রণ লিংক অবৈধ, ব্যবহৃত বা মেয়াদোত্তীর্ণ। নতুন একটি চেয়ে নিন।';

  @override
  String get accountsTitle => 'খাতার তালিকা';

  @override
  String get accountsSubtitle =>
      'আপনার হিসাবরক্ষক যেভাবে চান সেভাবে সাজানো খাতা। গ্রাহকরা Sundry Debtors-এর অধীনে, সরবরাহকারীরা Sundry Creditors-এর অধীনে।';

  @override
  String get accountsNewAccount => 'নতুন খাতা';

  @override
  String get accountsName => 'খাতার নাম';

  @override
  String get accountsNameHi => 'হিন্দিতে নাম';

  @override
  String get accountsGroup => 'গ্রুপ';

  @override
  String get accountsBalance => 'ব্যালান্স';

  @override
  String get accountsOpeningBalance => 'প্রারম্ভিক ব্যালান্স';

  @override
  String get accountsOpeningHint =>
      'ডেবিটের জন্য ধনাত্মক (নগদ, ব্যাংক, দেনাদার); ক্রেডিটের জন্য ঋণাত্মক (মূলধন, ঋণ, পাওনাদার)।';

  @override
  String get accountsCode => 'কোড';

  @override
  String get accountsParty => 'পক্ষের তথ্য';

  @override
  String get accountsPhone => 'ফোন';

  @override
  String get accountsIfsc => 'IFSC';

  @override
  String get accountsAccountNumber => 'অ্যাকাউন্ট নম্বর';

  @override
  String get accountsAllGroups => 'সব গ্রুপ';

  @override
  String get accountsEmpty => 'কোনো খাতা মেলেনি।';

  @override
  String get accountsErrorsAccountNameTaken => 'এই নামের খাতা আগে থেকেই আছে।';

  @override
  String get accountsErrorsUnknownGroup => 'একটি গ্রুপ বেছে নিন।';

  @override
  String get accountsErrorsInvalidIfsc => 'IFSC দেখতে এরকম: HDFC0001234।';

  @override
  String get accountsErrorsInvalidPan => 'প্যান দেখতে এরকম: ABCDE1234F।';

  @override
  String get accountsErrorsSystemAccountGroup =>
      'বিল্ট-ইন খাতা নিজের গ্রুপেই থাকে।';

  @override
  String get accountsErrorsNotAnAgent =>
      'দালাল বা এজেন্ট হিসেবে চিহ্নিত খাতা বাছুন।';

  @override
  String get accountsErrorsUnknownSalesman =>
      'আপনার কর্মীদের মধ্যে থেকে সেলসম্যান বাছুন।';

  @override
  String get accountsErrorsInvalidUdyam =>
      'Enter the Udyam number like UDYAM-MH-00-0000000.';

  @override
  String get accountsCreditLimit => 'ধারের সীমা (₹)';

  @override
  String get accountsCreditDays => 'ধারের দিন';

  @override
  String get accountsCreditControl => 'সীমা ছাড়ালে বা বকেয়া থাকলে';

  @override
  String get accountsCreditControlHint =>
      'ব্লক করলে মালিক বা অ্যাডমিন অনুমতি না দেওয়া পর্যন্ত নতুন বিক্রি বন্ধ থাকে।';

  @override
  String get accountsCreditWarn => 'সতর্ক করে অনুমতি';

  @override
  String get accountsCreditBlock => 'ব্লক';

  @override
  String get accountsBlockOverdueDays => 'অনুমোদিত বকেয়া দিন';

  @override
  String get accountsInterestRate => 'বকেয়ার উপর সুদ (% বার্ষিক)';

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
  String get vouchersTitle => 'ভাউচার';

  @override
  String get vouchersSubtitle =>
      'আপনার হিসাবের প্রতিটি এন্ট্রি। পোস্ট করা ভাউচার কখনো বদলায় না: বাতিল করে আবার লিখুন।';

  @override
  String get vouchersNew => 'নতুন ভাউচার';

  @override
  String get vouchersTypesJournal => 'জার্নাল';

  @override
  String get vouchersTypesPayment => 'প্রদান';

  @override
  String get vouchersTypesReceipt => 'প্রাপ্তি';

  @override
  String get vouchersTypesContra => 'কন্ট্রা';

  @override
  String get vouchersTypesPurchase => 'ক্রয়';

  @override
  String get vouchersTypesDebitNote => 'ডেবিট নোট';

  @override
  String get vouchersTypesSales => 'বিক্রয়';

  @override
  String get vouchersTypesCreditNote => 'ক্রেডিট নোট';

  @override
  String get vouchersTypesGatewaySettlement => 'গেটওয়ে সেটলমেন্ট';

  @override
  String get vouchersTypesAssetPurchase => 'সম্পদ ক্রয়';

  @override
  String get vouchersTypesDepreciation => 'অবচয়';

  @override
  String get vouchersTypesAssetDisposal => 'সম্পদ বিক্রি';

  @override
  String get vouchersTypesExpenseClaim => 'খরচের দাবি';

  @override
  String get vouchersTypesBrokerage => 'দালালি বিল';

  @override
  String get vouchersTypeHintsJournal =>
      'সমন্বয়, ধারে বিক্রি ও কেনা, সংস্থান।';

  @override
  String get vouchersTypeHintsPayment =>
      'নগদ বা ব্যাংক থেকে বেরিয়ে যাওয়া টাকা।';

  @override
  String get vouchersTypeHintsReceipt => 'নগদ বা ব্যাংকে আসা টাকা।';

  @override
  String get vouchersTypeHintsContra => 'শুধু নগদ ও ব্যাংক খাতার মধ্যে।';

  @override
  String get vouchersNumber => 'নম্বর';

  @override
  String get vouchersReference => 'রেফারেন্স';

  @override
  String get vouchersAccount => 'খাতা';

  @override
  String get vouchersAccounts => 'খাতা';

  @override
  String get vouchersAmount => 'অঙ্ক';

  @override
  String get vouchersAddLine => 'লাইন যোগ করুন';

  @override
  String get vouchersDifference => 'পার্থক্য';

  @override
  String get vouchersPost => 'ভাউচার পোস্ট করুন';

  @override
  String get vouchersCancel => 'ভাউচার বাতিল করুন';

  @override
  String get vouchersCancelReason => 'বাতিলের কারণ';

  @override
  String get vouchersCancelled => 'বাতিল';

  @override
  String get vouchersPosted => 'পোস্ট হয়েছে';

  @override
  String get vouchersStatus => 'অবস্থা';

  @override
  String get vouchersEmpty => 'এই সময়ে কোনো ভাউচার নেই।';

  @override
  String get vouchersChooseAccount => 'খাতা বেছে নিন…';

  @override
  String get vouchersErrorsUnbalanced => 'ডেবিট ও ক্রেডিট সমান হতে হবে।';

  @override
  String get vouchersErrorsTooFewLines => 'ভাউচারে অন্তত দুটি লাইন লাগে।';

  @override
  String get vouchersErrorsZeroLine => 'প্রতিটি লাইনে অঙ্ক দিন।';

  @override
  String get vouchersErrorsBothSides =>
      'একটি লাইন ডেবিট বা ক্রেডিট হতে পারে, দুটোই নয়।';

  @override
  String get vouchersErrorsNegativeAmount => 'অঙ্ক ঋণাত্মক হতে পারে না।';

  @override
  String get vouchersErrorsPaymentNeedsCashBankCredit =>
      'প্রদানে নগদ বা ব্যাংক খাতা ক্রেডিট হতে হবে।';

  @override
  String get vouchersErrorsReceiptNeedsCashBankDebit =>
      'প্রাপ্তিতে নগদ বা ব্যাংক খাতা ডেবিট হতে হবে।';

  @override
  String get vouchersErrorsContraOnlyCashBank =>
      'কন্ট্রা ভাউচারে শুধু নগদ ও ব্যাংক খাতা চলে।';

  @override
  String get vouchersErrorsPeriodLocked => 'এই তারিখ লক করা সময়ের মধ্যে।';

  @override
  String get vouchersErrorsPeriodClosed => 'এই আর্থিক বছর বন্ধ।';

  @override
  String get vouchersErrorsBeforeBooksBegin => 'এই তারিখ হিসাব শুরুর আগের।';

  @override
  String get vouchersErrorsAlreadyCancelled => 'এই ভাউচার আগেই বাতিল।';

  @override
  String get vouchersErrorsUnknownAccount => 'একটি খাতা আর নেই।';

  @override
  String get vouchersErrorsAccountArchived => 'একটি খাতা আর্কাইভ করা।';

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
    return '$account শূন্যের নিচে যাবে: $amount। তবুও পোস্ট করতে পারেন।';
  }

  @override
  String get vouchersPrintAll => 'Print all as PDF';

  @override
  String get promosTitle => 'ভাউচার ও কুপন';

  @override
  String get promosSubtitle =>
      'কাউন্টারের জন্য গিফট ভাউচার, কুপন কোড, ডিসকাউন্ট কার্ড ও লাকি ড্র।';

  @override
  String get promosStatusesActive => 'চালু';

  @override
  String get promosStatusesUsed => 'পুরো ব্যবহৃত';

  @override
  String get promosStatusesExpired => 'মেয়াদ শেষ';

  @override
  String get promosGiftTitle => 'গিফট ভাউচার';

  @override
  String promosGiftHint(String amount) {
    return 'চালু ভাউচারে এখনও $amount বাকি। GST ভাউচার বিক্রির সময় নয়, তা দিয়ে পণ্য কেনার সময় লাগে।';
  }

  @override
  String get promosGiftCode => 'কোড';

  @override
  String get promosGiftFor => 'কার জন্য';

  @override
  String get promosGiftValue => 'মূল্য (₹)';

  @override
  String get promosGiftBalance => 'ব্যালেন্স';

  @override
  String get promosGiftExpires => 'মেয়াদ শেষের তারিখ';

  @override
  String get promosGiftEmpty => 'এখনও কোনো গিফট ভাউচার বিক্রি হয়নি।';

  @override
  String get promosGiftCount => 'কয়টি';

  @override
  String get promosGiftPaidBy => 'পেমেন্টের মাধ্যম';

  @override
  String get promosGiftSell => 'ভাউচার বিক্রি করুন';

  @override
  String get promosGiftIssued => 'বিক্রি হয়েছে। কোড:';

  @override
  String get promosGiftExpire => 'মেয়াদোত্তীর্ণ ভাউচারের টাকা ফেরত লিখুন';

  @override
  String get promosGiftExpireHint =>
      'তারিখ পেরোনো ভাউচারের বাকি টাকা আয় হয়ে যায়।';

  @override
  String promosGiftExpiredDone(String n, String amount) {
    return '$nটি ভাউচারের মেয়াদ শেষ, $amount ফেরত লেখা হয়েছে।';
  }

  @override
  String get promosCouponsTitle => 'কুপন কোড';

  @override
  String get promosCouponsNew => 'নতুন কুপন';

  @override
  String get promosCouponsCode => 'কোড';

  @override
  String get promosCouponsOff => 'ছাড়';

  @override
  String get promosCouponsValid => 'বৈধ';

  @override
  String get promosCouponsUsed => 'ব্যবহার';

  @override
  String get promosCouponsEmpty => 'এখনও কোনো কুপন নেই।';

  @override
  String promosCouponsUpTo(String amount) {
    return '$amount পর্যন্ত';
  }

  @override
  String get promosCouponsMaxDiscount => 'সর্বোচ্চ ছাড় (₹)';

  @override
  String get promosCouponsMinBill => 'ন্যূনতম বিল (₹)';

  @override
  String get promosCouponsMaxUses => 'কতবার';

  @override
  String get promosCouponsMaxUsesHint => 'ফাঁকা = সীমা নেই';

  @override
  String get promosCardsTitle => 'ডিসকাউন্ট কার্ড';

  @override
  String get promosCardsNew => 'নতুন কার্ড';

  @override
  String get promosCardsNumber => 'কার্ড নম্বর';

  @override
  String get promosCardsHolder => 'ধারক';

  @override
  String get promosCardsValidUntil => 'বৈধ পর্যন্ত';

  @override
  String get promosCardsEmpty => 'এখনও কোনো ডিসকাউন্ট কার্ড নেই।';

  @override
  String get promosDrawTitle => 'লাকি ড্র';

  @override
  String promosDrawSummary(String from, String to, String entries) {
    return '$from থেকে $to · $entriesটি এন্ট্রি';
  }

  @override
  String get promosDrawEmpty => 'এখনও কোনো ড্র হয়নি।';

  @override
  String get promosDrawWinners => 'বিজয়ী';

  @override
  String get promosDrawHint =>
      'এই সময়ে গ্রাহকের মোবাইলসহ প্রতিটি বিল একটি এন্ট্রি; প্রতিটি মোবাইল একবারই জিততে পারে।';

  @override
  String get promosDrawRun => 'বিজয়ী বাছুন';

  @override
  String get promosStatus => 'অবস্থা';

  @override
  String get promosErrorsInvalidAmount => 'টাকায় পরিমাণ লিখুন।';

  @override
  String get promosErrorsInvalidPercent => '0 থেকে 100-এর মধ্যে শতাংশ দিন।';

  @override
  String get promosErrorsCodeTaken => 'এই কোড আগে থেকেই ব্যবহৃত।';

  @override
  String get promosErrorsExpiryBeforeIssue =>
      'মেয়াদ শেষের তারিখ আজকের পরে হতে হবে।';

  @override
  String get promosErrorsEndsBeforeStart => 'শেষ তারিখ শুরুর তারিখের আগে।';

  @override
  String get promosErrorsNoEntries =>
      'সেই সময়ে গ্রাহকের মোবাইলসহ কোনো বিল নেই।';

  @override
  String get promosErrorsInvalidCode => 'শুধু অক্ষর, সংখ্যা ও হাইফেন।';

  @override
  String get promosErrorsInvalidPhone => '10 সংখ্যার মোবাইল নম্বর দিন।';

  @override
  String get posReturnsTitle => 'ফেরত ও বদল';

  @override
  String get posReturnsSubtitle =>
      'বিলের বিপরীতে পণ্য ফেরত নিন। সাইজ বা রং বদলাতে স্টোর ক্রেডিট দিন আর তা দিয়ে নতুন পিস বিল করুন।';

  @override
  String get posReturnsReturn => 'ফেরত';

  @override
  String posReturnsSaved(String number) {
    return 'ফেরত $number সংরক্ষিত';
  }

  @override
  String get posReturnsCreditCode => 'স্টোর ক্রেডিট কোড:';

  @override
  String get posReturnsExchangeNow => 'এখনই বদলের বিল করুন';

  @override
  String posReturnsRefunded(String mode) {
    return '$mode-এ ফেরত দেওয়া হয়েছে।';
  }

  @override
  String posReturnsAgainst(String number) {
    return '$number-এর বিপরীতে ফেরত';
  }

  @override
  String get posReturnsCanReturn => 'ফেরত দেওয়া যায়';

  @override
  String get posReturnsQty => 'ফেরত পরিমাণ';

  @override
  String get posReturnsReason => 'কারণ';

  @override
  String get posReturnsCondition => 'অবস্থা';

  @override
  String get posReturnsCounter => 'কাউন্টার';

  @override
  String get posReturnsNoShift => 'আগে কোনো কাউন্টারে শিফট খুলুন।';

  @override
  String get posReturnsGive => 'কীভাবে ফেরত দেবেন';

  @override
  String get posReturnsVoucherHint => 'এখন বা পরে বদলের দাম দিতে ভাউচার কোড';

  @override
  String get posReturnsStoreCredit => 'স্টোর ক্রেডিট (বদল)';

  @override
  String posReturnsAbout(String amount) {
    return 'প্রায় $amount';
  }

  @override
  String get posReturnsTake => 'ফেরত নিন';

  @override
  String get posReturnsNumber => 'ফেরত';

  @override
  String get posReturnsBill => 'বিল';

  @override
  String get posReturnsWhat => 'কী ফেরত এল';

  @override
  String get posReturnsNone => 'এই দিনে কোনো ফেরত নেই।';

  @override
  String get posReturnsByReason => 'কারণ অনুযায়ী';

  @override
  String get posReturnsByCondition => 'অবস্থা অনুযায়ী';

  @override
  String get posReturnsBillNumber => 'বিল নম্বর';

  @override
  String get posReturnsFind => 'বিল খুঁজুন';

  @override
  String get posReturnsNotFound => 'ওই নম্বরের কোনো বিল নেই।';

  @override
  String get posReturnsDate => 'তারিখ';

  @override
  String get posReturnsShow => 'দেখান';

  @override
  String get posReturnsReasonsSize => 'সাইজ';

  @override
  String get posReturnsReasonsColour => 'রং';

  @override
  String get posReturnsReasonsDefect => 'উৎপাদন ত্রুটি';

  @override
  String get posReturnsReasonsDamaged => 'ক্ষতিগ্রস্ত';

  @override
  String get posReturnsReasonsNotLiked => 'পছন্দ হয়নি';

  @override
  String get posReturnsReasonsOther => 'অন্য';

  @override
  String get posReturnsGradesA => 'A: নতুনের মতো, তাকে ফেরত';

  @override
  String get posReturnsGradesB => 'B: সামান্য ত্রুটি, সেকেন্ড হিসেবে বিক্রি';

  @override
  String get posReturnsGradesC => 'C: বিক্রি করা যাবে না';

  @override
  String get posReturnsErrorsBillVoid =>
      'এই বিল বাতিল; এর বিপরীতে ফেরত হবে না।';

  @override
  String get posReturnsErrorsOverReturn => 'এটা সারিতে বাকির চেয়ে বেশি।';

  @override
  String get posReturnsErrorsSessionNotOpen => 'আগে এই কাউন্টারে শিফট খুলুন।';

  @override
  String get posReturnsErrorsDuplicateLine => 'একটি সারি দুবার আছে।';

  @override
  String get posReturnsErrorsOfferNoReturn =>
      'Goods bought on an offer that does not allow returns cannot be returned.';

  @override
  String get alterationsTitle => 'অল্টারেশন ও মেরামত';

  @override
  String get alterationsSubtitle =>
      'ফিটিংয়ের জন্য পোশাক নিন, কারিগরকে দিন, প্রতিশ্রুত দিনে ফেরত দিন।';

  @override
  String get alterationsNewSlip => 'নতুন অল্টারেশন স্লিপ';

  @override
  String get alterationsSetUpFirst =>
      'স্লিপ নিতে আগে নিচে অল্টারেশনের ধরন যোগ করুন।';

  @override
  String get alterationsStatusReceived => 'নেওয়া হয়েছে';

  @override
  String get alterationsStatusWithKarigar => 'কারিগরের কাছে';

  @override
  String get alterationsStatusReady => 'গ্রাহকের জন্য তৈরি';

  @override
  String get alterationsNone => 'এখানে কিছু নেই।';

  @override
  String alterationsLabour(String from, String to) {
    return 'কারিগরের মজুরি, $from থেকে $to';
  }

  @override
  String get alterationsKarigar => 'কারিগর';

  @override
  String get alterationsKarigars => 'কারিগর';

  @override
  String get alterationsKarigarHint =>
      'বাইরের কারিগরের নিজস্ব খাতা হয়; কাজ ফিরলে মজুরি জমা হয়। ভেতরের কারিগর বেতন পান।';

  @override
  String get alterationsNoKarigars => 'এখনও কোনো কারিগর নেই।';

  @override
  String get alterationsOutside => 'বাইরের কারিগর';

  @override
  String get alterationsInHouse => 'নিজস্ব';

  @override
  String get alterationsPhone => 'মোবাইল';

  @override
  String get alterationsSlips => 'স্লিপ';

  @override
  String get alterationsPieces => 'পিস';

  @override
  String get alterationsLabourCol => 'মজুরি';

  @override
  String get alterationsNoLabour => 'এই মাসে কারিগরদের কাছ থেকে কিছু ফেরেনি।';

  @override
  String get alterationsOverdue => 'দেরি';

  @override
  String alterationsDue(String date) {
    return '$date-এর মধ্যে';
  }

  @override
  String alterationsTrial(String date) {
    return 'ট্রায়াল $date';
  }

  @override
  String alterationsWith(String name) {
    return '$name-এর কাছে';
  }

  @override
  String get alterationsFree => 'বিনামূল্যে';

  @override
  String get alterationsGive => 'দিন';

  @override
  String get alterationsBack => 'কারিগরের কাছ থেকে ফিরেছে';

  @override
  String get alterationsDeliver => 'হস্তান্তর করুন';

  @override
  String alterationsDeliverCollect(String amount) {
    return 'হস্তান্তর করে $amount নিন';
  }

  @override
  String get alterationsCancelSlip => 'স্লিপ বাতিল করুন';

  @override
  String get alterationsAgainstBill => 'বিলের বিপরীতে';

  @override
  String get alterationsTrialOn => 'ট্রায়ালের তারিখ';

  @override
  String get alterationsDeliveryOn => 'ডেলিভারির তারিখ';

  @override
  String get alterationsComplimentary => 'কেনার সঙ্গে বিনামূল্যে';

  @override
  String get alterationsGarment => 'পোশাক';

  @override
  String get alterationsWork => 'কাজ';

  @override
  String get alterationsNotes => 'মাপ ও নোট';

  @override
  String get alterationsAddWork => 'কাজ যোগ করুন';

  @override
  String get alterationsTakeIn => 'স্লিপ করুন';

  @override
  String alterationsCharge(String amount) {
    return 'চার্জ $amount';
  }

  @override
  String get alterationsTypes => 'যে অল্টারেশন ও মেরামত হয়';

  @override
  String get alterationsCustomerCharge => 'গ্রাহক দেবেন';

  @override
  String get alterationsKindsAlteration => 'অল্টারেশন';

  @override
  String get alterationsKindsRepair => 'মেরামত';

  @override
  String get alterationsErrorsNameTaken => 'এই নাম আগে থেকেই ব্যবহৃত।';

  @override
  String get alterationsErrorsNotReceived =>
      'এই স্লিপ আগেই কারিগরের কাছে গেছে।';

  @override
  String get alterationsErrorsNotWithKarigar =>
      'এই স্লিপ কোনো কারিগরের কাছে নেই।';

  @override
  String get alterationsErrorsNotReady => 'এই স্লিপ এখনও তৈরি নয়।';

  @override
  String get alterationsErrorsTerminalRequired => 'চার্জ নিতে কাউন্টার বাছুন।';

  @override
  String get alterationsErrorsDeliveryBeforeDate =>
      'ডেলিভারির তারিখ স্লিপের তারিখের আগে।';

  @override
  String get alterationsErrorsTrialOutOfRange =>
      'ট্রায়াল স্লিপ ও ডেলিভারির তারিখের মধ্যে হতে হবে।';

  @override
  String get alterationsErrorsCannotCancel =>
      'হস্তান্তরিত বা বাতিল স্লিপ বাতিল করা যায় না।';

  @override
  String get alterationsErrorsServiceItemNameConflict =>
      'The charge name belongs to a goods item. Choose a distinct service item before billing labour.';

  @override
  String get alterationsErrorsServiceItemArchived =>
      'The service item used for these charges is archived. Review it before billing.';

  @override
  String get tailoringTitle => 'অর্ডার অনুযায়ী দর্জির কাজ';

  @override
  String get tailoringSubtitle =>
      'মাপ, অগ্রিম, প্রতিটি কাজ কারিগরের হাতে, আর ডেলিভারিতে দর্জির বিল।';

  @override
  String get tailoringNewOrder => 'নতুন দর্জির অর্ডার';

  @override
  String get tailoringTakeMeasurements => 'মাপ নিন';

  @override
  String get tailoringStatusBooked => 'বুক করা';

  @override
  String get tailoringStatusInWork => 'কাজ চলছে';

  @override
  String get tailoringStatusReady => 'ডেলিভারির জন্য তৈরি';

  @override
  String get tailoringTrialDue => 'ট্রায়াল বাকি';

  @override
  String get tailoringToday => 'আজ দেওয়ার কথা';

  @override
  String get tailoringMarkDone => 'হয়ে গেছে';

  @override
  String get tailoringMarkReady => 'তৈরি চিহ্নিত করুন';

  @override
  String tailoringTotalAdvance(String total, String advance) {
    return 'মোট $total, অগ্রিম $advance';
  }

  @override
  String tailoringDeliver(String amount) {
    return 'দিয়ে $amount নিন';
  }

  @override
  String get tailoringCancelOrder => 'অর্ডার বাতিল করুন';

  @override
  String tailoringCardsFound(String n) {
    return '$nটি মাপ কার্ড আছে';
  }

  @override
  String get tailoringStitchingPrice => 'সেলাইয়ের দাম';

  @override
  String get tailoringMeasurements => 'মাপ কার্ড';

  @override
  String get tailoringNoCard => 'কার্ড নেই';

  @override
  String get tailoringFabric => 'কাপড়';

  @override
  String get tailoringOwnFabric => 'গ্রাহকের নিজের কাপড়';

  @override
  String get tailoringMetres => 'মিটার';

  @override
  String get tailoringStyleNotes => 'স্টাইল নোট (কলার, পকেট, ফিটিং, লাইনিং...)';

  @override
  String get tailoringAddGarment => 'পোশাক যোগ করুন';

  @override
  String get tailoringAdvance => 'অগ্রিম (₹)';

  @override
  String get tailoringAdvanceHint =>
      'এই অর্ডারের জন্য জমা থাকে; ডেলিভারিতে বিল থেকে বাদ যায়';

  @override
  String get tailoringBook => 'অর্ডার বুক করুন';

  @override
  String tailoringEstimate(String amount) {
    return 'আনুমানিক $amount';
  }

  @override
  String get tailoringInches => 'মাপ ইঞ্চিতে। যা দরকার নেই ফাঁকা রাখুন।';

  @override
  String get tailoringOtherMeasure => 'অন্য মাপ';

  @override
  String get tailoringValue => 'মান';

  @override
  String get tailoringPhoto => 'ছবি যোগ করুন';

  @override
  String get tailoringRates => 'কাজ অনুযায়ী কারিগরের হার';

  @override
  String get tailoringRatesHint =>
      'প্রতিটি পোশাকের প্রতিটি কাজের প্রতি পিস মজুরি, যে ক্রমে হয়। নতুন অর্ডার এই কাজগুলো নেয়।';

  @override
  String get tailoringProcess => 'কাজ';

  @override
  String get tailoringNoRates =>
      'এখনও হার নেই: যোগ না করা পর্যন্ত অর্ডারে কাজ থাকবে না।';

  @override
  String get tailoringAddRate => 'কাজ যোগ করুন';

  @override
  String get tailoringKeysChest => 'বুক';

  @override
  String get tailoringKeysWaist => 'কোমর';

  @override
  String get tailoringKeysHip => 'নিতম্ব';

  @override
  String get tailoringKeysShoulder => 'কাঁধ';

  @override
  String get tailoringKeysLength => 'দৈর্ঘ্য';

  @override
  String get tailoringKeysSleeve => 'হাতা';

  @override
  String get tailoringKeysNeck => 'গলা';

  @override
  String get tailoringKeysInseam => 'ভেতরের দৈর্ঘ্য';

  @override
  String get tailoringErrorsPhotoTooBig => 'ছবিটি খুব বড় (সর্বোচ্চ 6 MB)।';

  @override
  String get tailoringErrorsAdvanceMoreThanTotal =>
      'অগ্রিম অর্ডারের মোটের চেয়ে বেশি।';

  @override
  String get tailoringErrorsAssignFirst => 'আগে কাজটি কোনো কারিগরকে দিন।';

  @override
  String get tailoringErrorsProcessDone => 'সেই কাজ আগেই হয়ে গেছে।';

  @override
  String get tailoringErrorsProcessesPending => 'কিছু কাজ এখনও বাকি।';

  @override
  String get tailoringErrorsNotReady => 'এই অর্ডার এখনও তৈরি নয়।';

  @override
  String get tailoringErrorsOrderClosed =>
      'এই অর্ডার আগেই দেওয়া বা বাতিল হয়েছে।';

  @override
  String get tailoringErrorsFabricQtyRequired => 'কত মিটার কাপড় লিখুন।';

  @override
  String get tailoringErrorsNoMeasurements => 'অন্তত একটি মাপ দিন।';

  @override
  String get tailoringErrorsDuplicateRate => 'একই পোশাক ও কাজ দুবার আছে।';

  @override
  String get consignmentTitle => 'কনসাইনমেন্ট ও শপ-ইন-শপ';

  @override
  String get consignmentSubtitle =>
      'অন্য দোকানে রাখা মাল বিক্রি না হওয়া পর্যন্ত আপনার থাকে। মাল পাঠান, ফেরত নিন এবং তাদের বিক্রির রিপোর্ট অনুযায়ী বিল করুন।';

  @override
  String get consignmentSend => 'মাল পাঠান';

  @override
  String get consignmentBillSales => 'তাদের বিক্রির বিল';

  @override
  String get consignmentTakeBack => 'মাল ফেরত নিন';

  @override
  String get consignmentConsignee => 'কনসাইনি';

  @override
  String get consignmentHeld => 'তাদের কাছে';

  @override
  String get consignmentValueAtCost => 'খরচ অনুযায়ী মূল্য';

  @override
  String get consignmentSold => 'বিক্রি';

  @override
  String get consignmentAgeing => 'পুরনো মাল';

  @override
  String consignmentItemsAgeing(String n) {
    return '150 দিনের বেশি পুরনো আইটেম: $n';
  }

  @override
  String get consignmentFine => 'সব নতুন';

  @override
  String get consignmentNone => 'এখনও কোনো মাল কনসাইনমেন্টে নেই।';

  @override
  String consignmentReconcileTitle(String name) {
    return 'মিলান: $name';
  }

  @override
  String get consignmentReconcileHint =>
      'তাদের দোকানে গোনা সংখ্যা লিখুন। কম পড়া পিস বিক্রি ধরে তাদের বিল করা হবে। মাল পাঠানোর ছয় মাসের মধ্যে বিল করতে হবে।';

  @override
  String get consignmentSent => 'পাঠানো';

  @override
  String get consignmentReturned => 'ফেরত এসেছে';

  @override
  String get consignmentCounted => 'গোনা';

  @override
  String get consignmentInvoiceBy => 'বিলের শেষ তারিখ';

  @override
  String consignmentMismatch(String n) {
    return '$n পার্থক্য';
  }

  @override
  String consignmentShortage(String n) {
    return 'গোনায় কম পিস: $n';
  }

  @override
  String get consignmentShortageNarration => 'স্টক গোনায় বিক্রি পাওয়া গেছে';

  @override
  String get consignmentBillShortage => 'ঘাটতি বিক্রি ধরে বিল করুন';

  @override
  String get consignmentRegister => 'চলাচল';

  @override
  String get consignmentKindsSend => 'পাঠানো';

  @override
  String get consignmentKindsReturn => 'ফেরত এসেছে';

  @override
  String get consignmentKindsSale => 'বিক্রি ও বিল হয়েছে';

  @override
  String get consignmentFormsSend => 'কনসাইনমেন্টে মাল পাঠান';

  @override
  String get consignmentFormsReturn => 'মাল ফেরত নিন';

  @override
  String get consignmentFormsSales => 'তাদের বিক্রির রিপোর্ট';

  @override
  String get consignmentFormHintsSend =>
      'মাল তাদের দোকানে যায় এবং আপনার হিসাবে থাকে। দর ফাঁকা রাখলে তাদের মূল্য তালিকা বা আইটেমের বিক্রয় দর লাগবে।';

  @override
  String get consignmentFormHintsReturn =>
      'অবিক্রীত পিস আপনার মূল গুদামে ফেরে।';

  @override
  String get consignmentFormHintsSales =>
      'প্রতিটি বিক্রির রিপোর্ট তাদের দোকানের মাল থেকে তাদের নামে ট্যাক্স ইনভয়েস হয়। ক্রেডিট সীমা ছাড়ালেও সতর্কতাসহ হয়।';

  @override
  String get consignmentAgreedRate => 'নির্ধারিত দর';

  @override
  String get consignmentAddLine => 'আইটেম যোগ করুন';

  @override
  String get consignmentSaveSend => 'পাঠান';

  @override
  String get consignmentSaveReturn => 'ফেরত নিন';

  @override
  String get consignmentSaveSales => 'ইনভয়েস তৈরি করুন';

  @override
  String get consignmentErrorsMoreThanHeld =>
      'এটি তাদের কাছে থাকা মালের চেয়ে বেশি।';

  @override
  String get consignmentErrorsNotACustomer => 'একটি গ্রাহক অ্যাকাউন্ট বাছুন।';

  @override
  String get consignmentErrorsDuplicateItem => 'একই আইটেম দুবার আছে।';

  @override
  String get consignmentErrorsUnknownItem => 'একটি আইটেম আর নেই।';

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
  String get reportsParticulars => 'বিবরণ';

  @override
  String get reportsTradingIncome => 'বিক্রি ও প্রত্যক্ষ আয়';

  @override
  String get reportsTradingExpense => 'কেনা ও প্রত্যক্ষ খরচ';

  @override
  String get reportsGrossProfit => 'মোট লাভ';

  @override
  String get reportsOtherIncome => 'পরোক্ষ আয়';

  @override
  String get reportsOtherExpense => 'পরোক্ষ খরচ';

  @override
  String get reportsNetProfit => 'নিট লাভ';

  @override
  String get reportsNetLoss => 'নিট ক্ষতি';

  @override
  String get reportsAssets => 'সম্পদ';

  @override
  String get reportsLiabilities => 'দায় ও মূলধন';

  @override
  String get reportsProfitAndLoss => 'লাভ-ক্ষতি হিসাব';

  @override
  String get reportsDifference => 'পার্থক্য';

  @override
  String get reportsOpeningDifference => 'প্রারম্ভিক ব্যালান্সে পার্থক্য';

  @override
  String get reportsOpening => 'প্রারম্ভিক ব্যালান্স';

  @override
  String get reportsClosing => 'সমাপনী ব্যালান্স';

  @override
  String get reportsNoData => 'এই সময়ে দেখানোর কিছু নেই।';

  @override
  String reportsLedgerTitle(String account) {
    return 'খতিয়ান: $account';
  }

  @override
  String get reportsStockNote => 'পর্ব 3-এ মাল আসার পর সমাপনী স্টক যোগ হবে।';

  @override
  String get reportsOpeningStock => 'প্রারম্ভিক স্টক';

  @override
  String get reportsClosingStock => 'সমাপনী স্টক';

  @override
  String get reportsBuilderTitle => 'রিপোর্ট বিল্ডার';

  @override
  String get reportsBuilderSubtitle =>
      'বিক্রি, কেনা, খরচ, খতিয়ানের এন্ট্রি বা সময় যেভাবে দরকার সাজিয়ে যোগফল করুন; সংরক্ষণ করুন বা ইমেলে পান।';

  @override
  String get reportsBuilderDataset => 'ডেটা';

  @override
  String get reportsBuilderDatasetsSales => 'বিক্রি';

  @override
  String get reportsBuilderDatasetsPurchases => 'কেনা';

  @override
  String get reportsBuilderDatasetsExpenses => 'খরচ';

  @override
  String get reportsBuilderDatasetsLedger => 'খতিয়ানের এন্ট্রি';

  @override
  String get reportsBuilderDatasetsTime => 'টাইমশিট';

  @override
  String get reportsBuilderGroupBy => 'অনুযায়ী সাজান (3টি পর্যন্ত)';

  @override
  String get reportsBuilderMeasures => 'দেখান';

  @override
  String get reportsBuilderDimsMonth => 'মাস';

  @override
  String get reportsBuilderDimsDay => 'দিন';

  @override
  String get reportsBuilderDimsCustomer => 'গ্রাহক';

  @override
  String get reportsBuilderDimsItem => 'পণ্য';

  @override
  String get reportsBuilderDimsHsn => 'HSN';

  @override
  String get reportsBuilderDimsState => 'রাজ্য';

  @override
  String get reportsBuilderDimsSupplier => 'সরবরাহকারী';

  @override
  String get reportsBuilderDimsCategory => 'ধরন';

  @override
  String get reportsBuilderDimsEmployee => 'কর্মচারী';

  @override
  String get reportsBuilderDimsProject => 'প্রকল্প';

  @override
  String get reportsBuilderDimsAccount => 'খাতা';

  @override
  String get reportsBuilderDimsGroup => 'গ্রুপ';

  @override
  String get reportsBuilderDimsType => 'ভাউচারের ধরন';

  @override
  String get reportsBuilderMeasureNamesQty => 'পরিমাণ';

  @override
  String get reportsBuilderMeasureNamesTaxable => 'করযোগ্য মূল্য';

  @override
  String get reportsBuilderMeasureNamesTax => 'জিএসটি';

  @override
  String get reportsBuilderMeasureNamesTotal => 'মোট';

  @override
  String get reportsBuilderMeasureNamesDocuments => 'নথি';

  @override
  String get reportsBuilderMeasureNamesAmount => 'অঙ্ক';

  @override
  String get reportsBuilderMeasureNamesItc => 'জিএসটি ক্রেডিট';

  @override
  String get reportsBuilderMeasureNamesDebit => 'ডেবিট';

  @override
  String get reportsBuilderMeasureNamesCredit => 'ক্রেডিট';

  @override
  String get reportsBuilderMeasureNamesNet => 'নিট';

  @override
  String get reportsBuilderMeasureNamesHours => 'ঘণ্টা';

  @override
  String get reportsBuilderMeasureNamesCost => 'খরচ';

  @override
  String get reportsBuilderMeasureNamesBillableValue => 'বিলযোগ্য মূল্য';

  @override
  String get reportsBuilderPeriod => 'সময়কাল';

  @override
  String get reportsBuilderPresetsToday => 'আজ';

  @override
  String get reportsBuilderPresetsYesterday => 'গতকাল';

  @override
  String get reportsBuilderPresetsThisMonth => 'এই মাস';

  @override
  String get reportsBuilderPresetsLastMonth => 'গত মাস';

  @override
  String get reportsBuilderPresetsThisQuarter => 'এই ত্রৈমাসিক';

  @override
  String get reportsBuilderPresetsLastQuarter => 'গত ত্রৈমাসিক';

  @override
  String get reportsBuilderPresetsThisFy => 'এই আর্থিক বছর';

  @override
  String get reportsBuilderPresetsLastFy => 'গত আর্থিক বছর';

  @override
  String get reportsBuilderPresetsCustom => 'তারিখ বেছে নিন';

  @override
  String get reportsBuilderRun => 'চালান';

  @override
  String get reportsBuilderCsv => 'CSV ডাউনলোড';

  @override
  String get reportsBuilderSave => 'রিপোর্ট সংরক্ষণ';

  @override
  String get reportsBuilderName => 'রিপোর্টের নাম';

  @override
  String get reportsBuilderSchedule => 'ইমেল করুন';

  @override
  String get reportsBuilderFrequenciesNone => 'ইমেল করবেন না';

  @override
  String get reportsBuilderFrequenciesDaily => 'প্রতিদিন (গতকালের হিসাব)';

  @override
  String get reportsBuilderFrequenciesWeekly =>
      'প্রতি সপ্তাহে (গত সোমবার থেকে রবিবার)';

  @override
  String get reportsBuilderFrequenciesMonthly => 'প্রতি মাসে (গত মাস)';

  @override
  String get reportsBuilderHour => 'সময়';

  @override
  String get reportsBuilderWeekday => 'বার';

  @override
  String get reportsBuilderWeekdays0 => 'রবিবার';

  @override
  String get reportsBuilderWeekdays1 => 'সোমবার';

  @override
  String get reportsBuilderWeekdays2 => 'মঙ্গলবার';

  @override
  String get reportsBuilderWeekdays3 => 'বুধবার';

  @override
  String get reportsBuilderWeekdays4 => 'বৃহস্পতিবার';

  @override
  String get reportsBuilderWeekdays5 => 'শুক্রবার';

  @override
  String get reportsBuilderWeekdays6 => 'শনিবার';

  @override
  String get reportsBuilderDay => 'তারিখে (1–28)';

  @override
  String get reportsBuilderRecipients => 'যাঁদের ইমেল করবেন (কমা দিয়ে আলাদা)';

  @override
  String get reportsBuilderSaved => 'সংরক্ষিত।';

  @override
  String get reportsBuilderTotal => 'মোট';

  @override
  String get reportsBuilderNoRows => 'এই সময়ের কোনো ডেটা নেই।';

  @override
  String get reportsBuilderSavedTitle => 'সংরক্ষিত রিপোর্ট';

  @override
  String reportsBuilderNextRun(String date) {
    return 'পরের ইমেল: $date';
  }

  @override
  String reportsBuilderLastError(String error) {
    return 'শেষবার ব্যর্থ: $error';
  }

  @override
  String get reportsBuilderDelete => 'মুছুন';

  @override
  String get reportsBuilderNone => 'এখনো কোনো রিপোর্ট সংরক্ষিত নেই।';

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
  String get reportsErrorsUnknownDataset => 'কিসের রিপোর্ট চান বেছে নিন।';

  @override
  String get reportsErrorsUnknownMeasure =>
      'দেখানোর জন্য অন্তত একটি সংখ্যা বেছে নিন।';

  @override
  String get reportsErrorsUnknownDimension => 'এখানে সেই সাজানো চলে না।';

  @override
  String get reportsErrorsInvalidPeriod => 'তারিখগুলো দেখে নিন।';

  @override
  String get reportsErrorsRecipientsRequired => 'অন্তত একটি ইমেল ঠিকানা দিন।';

  @override
  String get reportsErrorsInvalidHour => 'সময় বেছে নিন।';

  @override
  String get reportsErrorsInvalidWeekday => 'সপ্তাহের দিন বেছে নিন।';

  @override
  String get reportsErrorsInvalidDay => '1 থেকে 28-এর মধ্যে তারিখ বেছে নিন।';

  @override
  String get reportsErrorsUnknownFilter => 'এখানে সেই ফিল্টার চলে না।';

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
  String get ownerReportsColourSizeTitle => 'রং ও সাইজ রিপোর্ট';

  @override
  String get ownerReportsColourSizeSubtitle =>
      'প্রতিটি ডিজাইন রং ও সাইজের গ্রিডে, স্টক বা বিক্রি পিস সহ।';

  @override
  String get ownerReportsAgeingTitle => 'স্টকের বয়স ও অচল স্টক';

  @override
  String get ownerReportsAgeingSubtitle =>
      'আজকের স্টক কতদিন আছে (আগে আসা আগে বিক্রি), আর কী বিক্রি বন্ধ হয়েছে।';

  @override
  String get ownerReportsRegisterTitle => 'বিক্রির রেজিস্টার';

  @override
  String get ownerReportsRegisterSubtitle =>
      'সময়ের প্রতিটি ইনভয়েস, কাউন্টার বিল ও ফেরত, কীভাবে দেওয়া হয়েছে সহ।';

  @override
  String get ownerReportsDesign => 'ডিজাইন';

  @override
  String get ownerReportsName => 'নাম';

  @override
  String get ownerReportsBrand => 'ব্র্যান্ড';

  @override
  String get ownerReportsColour => 'রং';

  @override
  String get ownerReportsSize => 'সাইজ';

  @override
  String get ownerReportsSold => 'বিক্রি';

  @override
  String get ownerReportsStock => 'স্টক';

  @override
  String get ownerReportsSales => 'বিক্রি';

  @override
  String get ownerReportsReportType => 'দেখান';

  @override
  String get ownerReportsFrom => 'থেকে';

  @override
  String get ownerReportsTo => 'পর্যন্ত';

  @override
  String get ownerReportsAsOf => 'এই তারিখে';

  @override
  String get ownerReportsStore => 'গুদাম';

  @override
  String get ownerReportsAllStores => 'আমাদের সব গুদাম';

  @override
  String get ownerReportsAllBrands => 'সব ব্র্যান্ড';

  @override
  String get ownerReportsCategory => 'বিভাগ';

  @override
  String get ownerReportsAllCategories => 'সব বিভাগ';

  @override
  String get ownerReportsSearchDesign => 'ডিজাইন নং বা নাম';

  @override
  String ownerReportsTotalSold(String n) {
    return 'বিক্রি পিস: $n';
  }

  @override
  String ownerReportsTotalStock(String n) {
    return 'স্টকে পিস: $n';
  }

  @override
  String get ownerReportsExcel => 'Excel';

  @override
  String ownerReportsMrp(String v) {
    return 'MRP $v';
  }

  @override
  String get ownerReportsTotal => 'মোট';

  @override
  String get ownerReportsNoPhoto => 'ছবি নেই';

  @override
  String get ownerReportsNothing => 'এই বাছাইয়ে কিছু নেই।';

  @override
  String get ownerReportsItem => 'আইটেম';

  @override
  String get ownerReportsValue => 'মূল্য';

  @override
  String get ownerReportsDeadAfter => 'অচল কখন';

  @override
  String ownerReportsDeadAfterDays(String n) {
    return 'অচল: $n দিন বিক্রি নেই';
  }

  @override
  String get ownerReportsOnlyDead => 'শুধু অচল স্টক';

  @override
  String ownerReportsByAge(String v, String n) {
    return 'বয়স অনুযায়ী স্টক: $v, $n পিস';
  }

  @override
  String ownerReportsDeadTitle(String n) {
    return 'অচল স্টক ($n দিন বিক্রি নেই)';
  }

  @override
  String ownerReportsDeadDetail(String items, String qty) {
    return 'আইটেম: $items, পিস: $qty';
  }

  @override
  String get ownerReportsDeadHint =>
      'ছাড়, সরবরাহকারীকে ফেরত বা অন্য গুদামে পাঠানোর যোগ্য।';

  @override
  String get ownerReportsDead => 'অচল';

  @override
  String get ownerReportsLastSold => 'শেষ বিক্রি';

  @override
  String get ownerReportsIdleDays => 'বিক্রিহীন দিন';

  @override
  String ownerReportsIdle(String date, String n) {
    return '$date ($n দিন আগে)';
  }

  @override
  String get ownerReportsNeverSold => 'কখনো বিক্রি হয়নি';

  @override
  String get ownerReportsDate => 'তারিখ';

  @override
  String get ownerReportsNumber => 'নং';

  @override
  String get ownerReportsKind => 'নথি';

  @override
  String get ownerReportsParty => 'গ্রাহক';

  @override
  String get ownerReportsColsPieces => 'পিস';

  @override
  String get ownerReportsColsGross => 'মোট অঙ্ক';

  @override
  String get ownerReportsColsDiscount => 'ছাড়';

  @override
  String get ownerReportsColsTaxable => 'করযোগ্য';

  @override
  String get ownerReportsColsTax => 'GST';

  @override
  String get ownerReportsColsTotal => 'বিলের অঙ্ক';

  @override
  String get ownerReportsColsCash => 'নগদ';

  @override
  String get ownerReportsColsUpi => 'UPI';

  @override
  String get ownerReportsColsCard => 'কার্ড';

  @override
  String get ownerReportsColsCredit => 'বাকি';

  @override
  String get ownerReportsKindsInvoice => 'ইনভয়েস';

  @override
  String get ownerReportsKindsBill => 'কাউন্টার বিল';

  @override
  String get ownerReportsKindsCreditNote => 'ক্রেডিট নোট';

  @override
  String get ownerReportsKindsCounterReturn => 'কাউন্টার ফেরত';

  @override
  String get ownerReportsSearchRegister => 'নম্বর বা গ্রাহক';

  @override
  String get ownerReportsAllKinds => 'সব নথি';

  @override
  String ownerReportsDocuments(String n) {
    return 'নথি: $n';
  }

  @override
  String get ownerReportsRegisterHint =>
      'ফেরত মাইনাস সারিতে। রঙিন সারিতে ছাড় ছিল; কাটা সারি বাতিল, মোটে ধরা হয়নি।';

  @override
  String get ownerReportsCompareLastYear => 'গত বছরের সঙ্গে তুলনা';

  @override
  String get ownerReportsThisPeriod => 'এই সময়';

  @override
  String get ownerReportsSameLastYear => 'গত বছরের একই সময়';

  @override
  String get ownerReportsChange => 'পরিবর্তন';

  @override
  String get ownerReportsErrorsInvalidPeriod => 'শুরুর তারিখ শেষের পরে।';

  @override
  String get ownerReportsWithMaterials => 'কাপড় ও ট্রিম সহ';

  @override
  String get ownerReportsAvgBill => 'গড় বিল';

  @override
  String get ownerReportsPercentOfSales => '% of sales';

  @override
  String get fyTitle => 'আর্থিক বছর';

  @override
  String get fySubtitle =>
      'হিসাব চূড়ান্ত হলে সময়কাল লক করুন: যেমন জিএসটি রিটার্ন দাখিলের পর। লক তারিখ পর্যন্ত কেউ এন্ট্রি পোস্ট বা বাতিল করতে পারবে না।';

  @override
  String get fyYear => 'বছর';

  @override
  String get fyPeriod => 'সময়কাল';

  @override
  String get fyLockedUpTo => 'পর্যন্ত লক';

  @override
  String get fyOpen => 'খোলা';

  @override
  String get fyLock => 'লক করুন';

  @override
  String get fyUnlock => 'লক সরান';

  @override
  String get fyErrorsLockOutsideYear =>
      'লক তারিখ এই আর্থিক বছরের মধ্যে হতে হবে।';

  @override
  String get appConnectTitle => 'এই ডিভাইস যুক্ত করুন';

  @override
  String get appConnectSubtitle =>
      'আপনার Varchasv অ্যাকাউন্ট দিয়ে একবার সাইন ইন করুন। তারপর অ্যাপ ইন্টারনেট ছাড়াই চলে এবং অনলাইনে থাকলে সিঙ্ক হয়।';

  @override
  String get appServer => 'সার্ভারের ঠিকানা';

  @override
  String get appConnect => 'যুক্ত করুন';

  @override
  String get appConnecting => 'যুক্ত হচ্ছে…';

  @override
  String get appNoBusiness =>
      'এই অ্যাকাউন্ট এখনো কোনো ব্যবসার অংশ নয়। আগে ওয়েবসাইটে একটি তৈরি করুন।';

  @override
  String get appCantReach =>
      'সার্ভারে পৌঁছানো যাচ্ছে না। ঠিকানা আর ইন্টারনেট সংযোগ দেখে নিন।';

  @override
  String get appSyncTitle => 'সিঙ্ক';

  @override
  String get appSyncNow => 'এখন সিঙ্ক করুন';

  @override
  String appLastSync(String time) {
    return 'শেষ সিঙ্ক $time';
  }

  @override
  String get appNeverSynced => 'এখনো সিঙ্ক হয়নি';

  @override
  String appPending(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$countটি পরিবর্তন আপলোডের অপেক্ষায়',
      one: '$countটি পরিবর্তন আপলোডের অপেক্ষায়',
      zero: 'সব আপলোড হয়ে গেছে',
    );
    return '$_temp0';
  }

  @override
  String appRefused(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'সার্ভার $countটি পরিবর্তন ফিরিয়ে দিয়েছে',
      one: 'সার্ভার $countটি পরিবর্তন ফিরিয়ে দিয়েছে',
    );
    return '$_temp0';
  }

  @override
  String get appRetry => 'ফিরিয়ে দেওয়া পরিবর্তন আবার চেষ্টা করুন';

  @override
  String get appOffline =>
      'অফলাইন: আপনার কাজ এই ডিভাইসে সংরক্ষিত, পরে আপলোড হবে।';

  @override
  String get appSyncing => 'সিঙ্ক হচ্ছে…';

  @override
  String get appDevice => 'এই ডিভাইস';

  @override
  String appDeviceCode(String code) {
    return 'ডিভাইস কোড $code';
  }

  @override
  String get appBusiness => 'ব্যবসা';

  @override
  String get appSignOut => 'এই ডিভাইস থেকে সাইন আউট করুন';

  @override
  String appSignOutWarning(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$countটি পরিবর্তন এখনো আপলোড হয়নি, হারিয়ে যাবে।',
      one: '$countটি পরিবর্তন এখনো আপলোড হয়নি, হারিয়ে যাবে।',
      zero: 'এতে এই ডিভাইস থেকে আপনার হিসাবের স্থানীয় কপি মুছে যাবে।',
    );
    return '$_temp0';
  }

  @override
  String get appBadgePending => 'আপলোডের অপেক্ষায়';

  @override
  String get appBadgeFailed => 'ফিরিয়ে দেওয়া';

  @override
  String get appBadgeSynced => 'আপলোড হয়েছে';

  @override
  String get appNoVouchers => 'এখনো কোনো ভাউচার নেই। যোগ করতে + চাপুন।';

  @override
  String get appAddAccount => 'খাতা যোগ করুন';

  @override
  String get appNoPermission => 'আপনার এটি করার অনুমতি নেই।';

  @override
  String get appToday => 'আজ';

  @override
  String get appPreviousDay => 'আগের দিন';

  @override
  String get appNextDay => 'পরের দিন';

  @override
  String get appNotSyncedYet => 'সিঙ্কের অপেক্ষায়';

  @override
  String get appFieldTitle => 'মাঠের কাজ';

  @override
  String get appFieldNewOrder => 'নতুন অর্ডার';

  @override
  String get appFieldNewClaim => 'নতুন খরচের দাবি';

  @override
  String get appFieldOrders => 'এই ডিভাইসের অর্ডার';

  @override
  String get appFieldClaims => 'এই ডিভাইসের দাবি';

  @override
  String appFieldSentAs(String number) {
    return '$number হিসেবে আপলোড হয়েছে';
  }

  @override
  String appFieldApprox(String amount) {
    return 'জিএসটি সহ প্রায় ₹$amount; চূড়ান্ত অঙ্ক আপলোডের সময় হিসাব হয়';
  }

  @override
  String get appFieldAddItem => 'পণ্য যোগ করুন';

  @override
  String get appFieldQty => 'পরিমাণ';

  @override
  String get appFieldRate => 'দর';

  @override
  String get appFieldSave => 'সংরক্ষণ করুন';

  @override
  String get appFieldSaved => 'এই ডিভাইসে সংরক্ষিত; অনলাইনে এলে আপলোড হবে।';

  @override
  String get appFieldNone => 'এখনো কিছু নেই।';

  @override
  String get appOverviewTitle => 'সংক্ষিপ্ত চিত্র';

  @override
  String appOverviewAsOf(String time) {
    return '$time অনুযায়ী হিসাব';
  }

  @override
  String appOverviewOffline(String time) {
    return '$time-এর হিসাব দেখানো হচ্ছে। নতুন করতে ইন্টারনেটে যুক্ত হন।';
  }

  @override
  String get appOverviewNever => 'আজকের হিসাব দেখতে ইন্টারনেটে যুক্ত হন।';

  @override
  String get appOverviewRefresh => 'রিফ্রেশ';

  @override
  String get appApprovalsTitle => 'অনুমোদন';

  @override
  String get appApprovalsNone => 'আপনার অপেক্ষায় কিছু নেই।';

  @override
  String appApprovalsHours(String project, String hours) {
    return '$project · $hours ঘণ্টা';
  }

  @override
  String get appApprovalsNeedOnline => 'অনুমোদনের জন্য ইন্টারনেট লাগে।';

  @override
  String get itemsTitle => 'পণ্য';

  @override
  String get itemsSubtitle =>
      'আপনার মজুত মাল এবং কেনা-বেচার পরিষেবা, HSN/SAC ও জিএসটি হার সহ।';

  @override
  String get itemsNew => 'নতুন পণ্য';

  @override
  String get itemsName => 'পণ্যের নাম';

  @override
  String get itemsKind => 'ধরন';

  @override
  String get itemsGoods => 'মাল';

  @override
  String get itemsService => 'পরিষেবা';

  @override
  String get itemsSku => 'SKU / কোড';

  @override
  String get itemsBarcode => 'বারকোড';

  @override
  String get itemsHsn => 'HSN / SAC';

  @override
  String get itemsGstRate => 'জিএসটি হার';

  @override
  String get itemsUom => 'একক';

  @override
  String get itemsPurchaseRate => 'ক্রয় দর';

  @override
  String get itemsSaleRate => 'বিক্রয় দর';

  @override
  String get itemsMrp => 'MRP';

  @override
  String get itemsReorderLevel => 'পুনরায় অর্ডার স্তর';

  @override
  String get itemsReorderQty => 'পুনরায় অর্ডার পরিমাণ';

  @override
  String get itemsTrackBatches => 'ব্যাচ নম্বর ও মেয়াদ রাখুন';

  @override
  String get itemsInStock => 'স্টকে';

  @override
  String get itemsEmpty => 'এখনো কোনো পণ্য নেই।';

  @override
  String get itemsErrorsInvalidHsn => 'HSN কোডে 4, 6 বা 8 অঙ্ক থাকে।';

  @override
  String get itemsErrorsInvalidSac => 'SAC কোডে 99 দিয়ে শুরু 6 অঙ্ক থাকে।';

  @override
  String get itemsErrorsItemNameTaken => 'এই নামের পণ্য আগে থেকেই আছে।';

  @override
  String get itemsErrorsSkuTaken => 'অন্য একটি পণ্য এই কোড ব্যবহার করছে।';

  @override
  String get itemsErrorsUnknownUom => 'একক বেছে নিন।';

  @override
  String get itemsErrorsSameAsBaseUnit => 'এটি ইতিমধ্যে আইটেমের নিজের একক।';

  @override
  String get itemsErrorsDuplicateUnit => 'প্রতিটি একক একবারই যোগ করা যায়।';

  @override
  String get itemsErrorsInvalidFactor =>
      'এতে মূল এককের কতগুলি আছে, 0-এর বেশি লিখুন।';

  @override
  String get itemsErrorsShortCodeTaken =>
      'Another item already has this short code.';

  @override
  String get itemsErrorsInvalidShortCode =>
      'A short code is letters and numbers only, up to 12.';

  @override
  String get itemsLeadTimeDays => 'লিড টাইম (দিন)';

  @override
  String get itemsWeightG => 'Weight of one piece (grams)';

  @override
  String get itemsVolumeCc => 'Volume of one piece (cubic cm)';

  @override
  String get itemsWeightVolumeHint =>
      'Used to share freight over a delivery by weight or volume.';

  @override
  String get itemsGstSlab => 'জিএসটি হার';

  @override
  String get itemsSlabNone => 'নির্দিষ্ট হার';

  @override
  String get itemsSlabApparelKey48e2b717 => 'পোশাক: প্রতি পিসের দাম অনুযায়ী';

  @override
  String get itemsSlabFootwearKey38729277 => 'জুতো: প্রতি জোড়ার দাম অনুযায়ী';

  @override
  String get itemsSlabPieces => 'এক এককে পিস';

  @override
  String get itemsSlabPiecesHint =>
      'এক একক হিসেবে বিক্রি হওয়া সেটের দাম জিএসটি যাচাইয়ের জন্য এতগুলি পিসে ভাগ করা হয়। সেটকে এক পিস ধরতে 1 লিখুন।';

  @override
  String get itemsByPrice => 'দাম অনুযায়ী';

  @override
  String get itemsSlabApparel =>
      'ছাড়ের পরে প্রতি পিস ₹2,500 পর্যন্ত 5%, তার বেশি 18% (22 সেপ্টেম্বর 2025 থেকে)';

  @override
  String get itemsSlabFootwear =>
      'ছাড়ের পরে প্রতি জোড়া ₹2,500 পর্যন্ত 5%, তার বেশি 18% (22 সেপ্টেম্বর 2025 থেকে)';

  @override
  String get itemsOtherUnits => 'অন্যান্য একক';

  @override
  String get itemsUnitFactor => 'মূল এককে কতগুলি';

  @override
  String get itemsOfBaseUnit => 'মূল একক';

  @override
  String get itemsAddUnit => 'একক যোগ করুন';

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
  String get stylesTitle => 'স্টাইল';

  @override
  String get stylesSubtitle =>
      'রং ও সাইজে বিক্রি হওয়া ডিজাইন। প্রতিটি রং ও সাইজ আলাদা আইটেম, যার নিজস্ব বারকোড ও স্টক আছে।';

  @override
  String get stylesSizesAndColors => 'সাইজ ও রং';

  @override
  String get stylesSizesAndColorsSubtitle =>
      'স্টাইল যোগ করার সময় যে সাইজ স্কেল ও রং থেকে বেছে নেন।';

  @override
  String get stylesNew => 'নতুন স্টাইল';

  @override
  String get stylesCreate => 'স্টাইল তৈরি করুন';

  @override
  String get stylesCode => 'ডিজাইন নং';

  @override
  String get stylesCodeHint => 'প্রতিটি SKU-তে ব্যবহার হয়, যেমন KT-101-NVY-M।';

  @override
  String get stylesName => 'নাম';

  @override
  String get stylesBrand => 'ব্র্যান্ড';

  @override
  String get stylesCategory => 'বিভাগ';

  @override
  String get stylesSeason => 'সিজন';

  @override
  String get stylesSeasonExample => 'উৎসব 2026';

  @override
  String get stylesCollection => 'কালেকশন';

  @override
  String get stylesSizeScale => 'সাইজ স্কেল';

  @override
  String get stylesSizes => 'সাইজ';

  @override
  String get stylesSizesExample => 'S, M, L, XL';

  @override
  String get stylesColors => 'রং';

  @override
  String get stylesColor => 'রং';

  @override
  String get stylesFits => 'ফিট';

  @override
  String get stylesFitsHint =>
      'রং ও সাইজ ছাড়া তৃতীয় বিকল্প, কমা দিয়ে আলাদা।';

  @override
  String get stylesFitsExample => 'স্লিম, রেগুলার';

  @override
  String get stylesVariants => 'ভ্যারিয়েন্ট';

  @override
  String get stylesSaleRate => 'বিক্রয় দর';

  @override
  String stylesWillCreate(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'এতে $countটি আইটেম তৈরি হবে, প্রতিটি রং ও সাইজের জন্য একটি।',
      one: 'এতে $countটি আইটেম তৈরি হবে।',
      zero: 'সাইজ ও রং বেছে নিন।',
    );
    return '$_temp0';
  }

  @override
  String get stylesEmpty =>
      'এখনও কোনো স্টাইল নেই। একটি যোগ করুন, তার সব রং ও সাইজ একসাথে তৈরি হবে।';

  @override
  String get stylesNoMatch => 'আপনার খোঁজের সঙ্গে কোনো স্টাইল মেলেনি।';

  @override
  String get stylesSearchStyles => 'ডিজাইন নং, নাম বা ব্র্যান্ড দিয়ে খুঁজুন';

  @override
  String get stylesNoStyles => 'কোনো স্টাইল পাওয়া যায়নি।';

  @override
  String get stylesChooseStyle => 'স্টাইল বেছে নিন';

  @override
  String get stylesOtherStyle => 'অন্য স্টাইল';

  @override
  String get stylesAddBySize => 'সাইজ অনুযায়ী যোগ করুন';

  @override
  String stylesAddPieces(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$countটি পিস যোগ করুন',
      one: '$countটি পিস যোগ করুন',
    );
    return '$_temp0';
  }

  @override
  String get stylesStockUnder =>
      'প্রতিটি ঘরের নিচের ছোট সংখ্যাটি হাতে থাকা স্টক।';

  @override
  String get stylesFreeUnder =>
      'Under each box: pieces free to promise, then pieces on order from suppliers (+).';

  @override
  String get stylesStockGrid => 'রং ও সাইজ অনুযায়ী স্টক';

  @override
  String get stylesAllWarehouses => 'সব গুদাম';

  @override
  String get stylesDetails => 'স্টাইলের বিবরণ';

  @override
  String get stylesApplyPrices => 'এই দর প্রতিটি সাইজে প্রয়োগ করুন';

  @override
  String get stylesAddVariants => 'রং বা সাইজ যোগ করুন';

  @override
  String get stylesAddVariantsHint =>
      'নতুন রং, সাইজ বা দুটোই বেছে নিন। স্টাইলে আগে থেকে থাকা ভ্যারিয়েন্ট যেমন আছে থাকবে।';

  @override
  String get stylesSets => 'সেট';

  @override
  String get stylesNoSets => 'এখনও কোনো সেট নেই।';

  @override
  String get stylesNewSet => 'নতুন সেট';

  @override
  String get stylesNewSetHint =>
      'এক রঙের সাইজ অনুপাতের সেট, এক একক হিসেবে বিক্রি হয়। স্টক তার পিস হিসেবে চলে।';

  @override
  String get stylesRatio => 'সাইজের পিস';

  @override
  String get stylesSetAsOnePiece => 'জিএসটির জন্য পুরো সেটকে এক পিস ধরুন';

  @override
  String stylesCreateSet(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$countটি পিসের সেট তৈরি করুন',
      one: '$countটি পিসের সেট তৈরি করুন',
    );
    return '$_temp0';
  }

  @override
  String get stylesSizeScales => 'সাইজ স্কেল';

  @override
  String get stylesScaleName => 'স্কেলের নাম';

  @override
  String get stylesColorName => 'রঙের নাম';

  @override
  String get stylesColorCode => 'কোড';

  @override
  String get stylesSwatch => 'রঙের নমুনা';

  @override
  String get stylesArchive => 'আর্কাইভ করুন';

  @override
  String get stylesRestore => 'ফিরিয়ে আনুন';

  @override
  String get stylesErrorsStyleCodeTaken =>
      'এই ডিজাইন নং অন্য একটি স্টাইলে আগে থেকেই আছে।';

  @override
  String get stylesErrorsColorsAndSizesRequired =>
      'অন্তত একটি রং ও একটি সাইজ বেছে নিন।';

  @override
  String get stylesErrorsUnknownColor => 'এই রংটি আপনার তালিকায় নেই।';

  @override
  String get stylesErrorsVariantMissing =>
      'এই স্টাইলে ওই রঙের ওই সাইজ নেই। আগে সেটি যোগ করুন।';

  @override
  String get stylesErrorsRatioRequired => 'সেটে অন্তত একটি সাইজের পিস লিখুন।';

  @override
  String get stylesErrorsPackExists => 'এই সেটটি আগে থেকেই আছে।';

  @override
  String get stylesErrorsScaleNameTaken =>
      'এই নামে একটি সাইজ স্কেল আগে থেকেই আছে।';

  @override
  String get stylesErrorsColorTaken => 'এই নাম বা কোডে একটি রং আগে থেকেই আছে।';

  @override
  String get stylesErrorsSizesRequired => 'অন্তত একটি সাইজ লিখুন।';

  @override
  String get stylesErrorsColorCodeRequired => 'রঙের কোড লিখুন।';

  @override
  String get stylesSummaryTaxonomy => 'ডিজাইন';

  @override
  String get stylesSummaryCode => 'ডিজাইন নং';

  @override
  String get stylesSummaryName => 'নাম';

  @override
  String get stylesSummaryBrand => 'ব্র্যান্ড';

  @override
  String get stylesSummaryCategory => 'শ্রেণি';

  @override
  String get stylesSummarySeason => 'মরসুম';

  @override
  String get stylesSummaryCollection => 'কালেকশন';

  @override
  String get stylesSummarySizes => 'সাইজ';

  @override
  String get stylesSummaryColours => 'রং';

  @override
  String get stylesSummaryPricing => 'দাম ও খরচ';

  @override
  String stylesSummaryMarkup(String pct) {
    return 'মার্ক-আপ $pct%';
  }

  @override
  String get stylesSummaryCost => 'ক্রয় দর';

  @override
  String get stylesSummarySaleRate => 'বিক্রয় দর';

  @override
  String stylesSummaryRange(String from, String to) {
    return '$from থেকে $to';
  }

  @override
  String get stylesSummaryPieces => 'স্টকে পিস';

  @override
  String get stylesSummarySkus => 'রং ও সাইজের আইটেম';

  @override
  String get stylesSummaryValueAtCost => 'খরচে স্টক';

  @override
  String get stylesSummaryMedia => 'ছবি';

  @override
  String stylesSummaryPhotos(String n) {
    return '$nটি আছে';
  }

  @override
  String get stylesSummaryNoPhotos => 'এখনও কোনো ছবি নেই।';

  @override
  String get stylesSummaryManagePhotos => 'ছবি যোগ বা বদল করুন';

  @override
  String get stylesAttributes => 'স্টাইলের বর্ণনা (আপনার তালিকা থেকে)';

  @override
  String get catalogueTitle => 'ছবির ক্যাটালগ';

  @override
  String get catalogueSubtitle =>
      'প্রতিটি ডিজাইন ও রং ছবি, দর, স্টক ও বিক্রি সহ। পার্টির জন্য ডিজাইন বাছুন, তারপর প্রিন্ট, এক্সপোর্ট বা শেয়ার করুন।';

  @override
  String get catalogueAllColours => 'সব রং';

  @override
  String get cataloguePhotos => 'ছবি';

  @override
  String get catalogueView => 'দিক';

  @override
  String get catalogueViewsFront => 'সামনে';

  @override
  String get catalogueViewsBack => 'পিছনে';

  @override
  String get catalogueViewsDetail => 'খুঁটিনাটি';

  @override
  String get catalogueViewsModel => 'মডেলে';

  @override
  String get catalogueViewsOther => 'অন্য';

  @override
  String get catalogueUploading => 'আপলোড হচ্ছে…';

  @override
  String get catalogueAddPhotos => 'ছবি যোগ করুন';

  @override
  String get cataloguePhotoHint =>
      'আপলোডের আগে ছবি এই ডিভাইসেই ছোট করা হয়। ফোনে ক্যামেরা দিয়ে তোলা যায়।';

  @override
  String get catalogueShownFirst => 'প্রথমে দেখায়';

  @override
  String get catalogueShowFirst => 'প্রথমে দেখান';

  @override
  String get catalogueNoPhotos => 'এখনও কোনো ছবি নেই।';

  @override
  String catalogueRecords(String n) {
    return 'দেখানো ডিজাইন: $n';
  }

  @override
  String get catalogueTileSize => 'টাইলের আকার';

  @override
  String get catalogueSort => 'সাজানো';

  @override
  String get catalogueSortsCode => 'ডিজাইন নং অনুযায়ী';

  @override
  String get catalogueSortsNewest => 'নতুন আগে';

  @override
  String get catalogueSortsBest => 'সবচেয়ে বেশি বিক্রি';

  @override
  String get catalogueSortsPriceLow => 'দাম: কম থেকে বেশি';

  @override
  String get catalogueSortsPriceHigh => 'দাম: বেশি থেকে কম';

  @override
  String get catalogueSortsStock => 'সবচেয়ে বেশি স্টক';

  @override
  String catalogueCart(String n) {
    return 'কার্ট ($n)';
  }

  @override
  String get catalogueNoPhoto => 'ছবি নেই';

  @override
  String catalogueStock(String n) {
    return 'স্টক: $n';
  }

  @override
  String catalogueSold(String n) {
    return '90 দিনে বিক্রি: $n';
  }

  @override
  String get catalogueAdded => 'কার্টে';

  @override
  String get catalogueAdd => 'যোগ';

  @override
  String get catalogueNone => 'এই ফিল্টারে কোনো ডিজাইন মেলেনি।';

  @override
  String get cataloguePrevious => 'আগের';

  @override
  String get catalogueNext => 'পরের';

  @override
  String catalogueShowing(String from, String to, String total) {
    return '$total-এর মধ্যে $from থেকে $to';
  }

  @override
  String get catalogueSelections => 'সংরক্ষিত বাছাই';

  @override
  String catalogueDesigns(String n) {
    return 'ডিজাইন: $n';
  }

  @override
  String get catalogueSharedBadge => 'লিংক চালু';

  @override
  String get catalogueNoSelections =>
      'এখনও কোনো বাছাই নেই। ডিজাইন কার্টে যোগ করে সংরক্ষণ করুন।';

  @override
  String get catalogueSearch => 'বারকোড, ডিজাইন বা নাম';

  @override
  String get cataloguePriceFor => 'দাম কার জন্য';

  @override
  String get catalogueSaleRate => 'বিক্রয় দর';

  @override
  String get catalogueInStockOnly => 'শুধু স্টকে থাকা';

  @override
  String get catalogueWithPhotoOnly => 'শুধু ছবি সহ';

  @override
  String get catalogueRate => 'দর';

  @override
  String get catalogueRateFrom => 'দর থেকে';

  @override
  String get catalogueRateTo => 'দর পর্যন্ত';

  @override
  String get catalogueReceived => 'এর মধ্যে এসেছে';

  @override
  String get catalogueReceivedFrom => 'থেকে এসেছে';

  @override
  String get catalogueReceivedTo => 'পর্যন্ত এসেছে';

  @override
  String get catalogueApply => 'প্রয়োগ করুন';

  @override
  String get catalogueBrand => 'ব্র্যান্ড';

  @override
  String get catalogueCategory => 'বিভাগ';

  @override
  String get catalogueSeason => 'মরসুম';

  @override
  String get catalogueClear => 'ফিল্টার মুছুন';

  @override
  String catalogueDefaultName(String party) {
    return '$party-এর জন্য';
  }

  @override
  String get catalogueUntitled => 'নতুন বাছাই';

  @override
  String get catalogueCartTitle => 'কার্ট';

  @override
  String get catalogueCartEmpty => 'কার্ট খালি। কোনো ডিজাইনে যোগ চাপুন।';

  @override
  String get catalogueSelectionName => 'বাছাইয়ের নাম';

  @override
  String get catalogueForParty => 'পার্টির জন্য';

  @override
  String get catalogueAnyone => 'যে কেউ';

  @override
  String get catalogueSaveSelection => 'বাছাই সংরক্ষণ';

  @override
  String get catalogueEmptyCart => 'কার্ট খালি করুন';

  @override
  String get catalogueColsCode => 'ডিজাইন নং';

  @override
  String get catalogueColsName => 'নাম';

  @override
  String get catalogueColsSize => 'সাইজ';

  @override
  String get catalogueColsRate => 'দর';

  @override
  String get catalogueColsMrp => 'MRP';

  @override
  String get catalogueColsStock => 'স্টক';

  @override
  String get cataloguePrintPdf => 'প্রিন্ট বা PDF';

  @override
  String get catalogueExportExcel => 'Excel-এ এক্সপোর্ট';

  @override
  String get catalogueShowPrices => 'দাম দেখান';

  @override
  String get catalogueShowStock => 'স্টকে থাকা সাইজ দেখান';

  @override
  String get catalogueDeleteConfirm =>
      'এই বাছাই মুছবেন? শেয়ার করা লিংক বন্ধ হবে।';

  @override
  String get catalogueDelete => 'বাছাই মুছুন';

  @override
  String get catalogueShareTitle => 'শেয়ার করুন';

  @override
  String catalogueSharedUntil(String date) {
    return 'একটি লিংক $date পর্যন্ত চালু। নতুন বানালে পুরনোটি বন্ধ হবে।';
  }

  @override
  String get catalogueShareHint =>
      'লগইন ছাড়াই এই ক্যাটালগ খোলে এমন লিংক বানান, তারপর কপি করুন বা WhatsApp-এ পাঠান।';

  @override
  String get catalogueLinkWorksFor => 'লিংক চলবে';

  @override
  String catalogueDays(String n) {
    return '$n দিন';
  }

  @override
  String get catalogueNewLink => 'নতুন লিংক বানান';

  @override
  String get catalogueMakeLink => 'লিংক বানান';

  @override
  String get catalogueStopSharing => 'শেয়ার বন্ধ করুন';

  @override
  String get catalogueLink => 'লিংক';

  @override
  String get catalogueCopied => 'লিংক কপি হয়েছে।';

  @override
  String get catalogueCopy => 'কপি';

  @override
  String get catalogueWhatsappTo => 'WhatsApp নম্বর';

  @override
  String catalogueSentDemo(String to) {
    return '$to-তে পাঠানো হিসেবে রেকর্ড হয়েছে (ডেমো: এখনও WhatsApp প্রদানকারী সেট নেই)।';
  }

  @override
  String catalogueSent(String to) {
    return '$to-তে WhatsApp-এ পাঠানো হয়েছে।';
  }

  @override
  String get catalogueSendWhatsapp => 'WhatsApp-এ পাঠান';

  @override
  String catalogueOrderHint(String party) {
    return '$party-এর জন্য সেলস অর্ডার বানাতে সাইজ অনুযায়ী পরিমাণ লিখুন।';
  }

  @override
  String catalogueMrp(String v) {
    return 'MRP $v';
  }

  @override
  String catalogueOrderTotal(String pieces, String value) {
    return 'পিস: $pieces, কর ছাড়া $value';
  }

  @override
  String catalogueOrderNarration(String name) {
    return 'ক্যাটালগ বাছাই $name থেকে';
  }

  @override
  String get catalogueMakeOrder => 'সেলস অর্ডার বানান';

  @override
  String catalogueForPartyLine(String party) {
    return '$party-এর জন্য';
  }

  @override
  String get catalogueSelectionSubtitle => 'একটি ক্যাটালগ বাছাই';

  @override
  String get catalogueLinkExpiredTitle => 'এই ক্যাটালগ আর শেয়ার করা নেই';

  @override
  String get catalogueLinkExpired =>
      'লিংকের মেয়াদ শেষ বা বদলানো হয়েছে। প্রেরকের কাছে নতুন লিংক চান।';

  @override
  String get catalogueErrorsUnknownStyle => 'সেই ডিজাইন আর নেই।';

  @override
  String get catalogueErrorsUnknownColor => 'এই ডিজাইনে এই রং নেই।';

  @override
  String get catalogueErrorsUnknownFile => 'ছবি আপলোড হয়নি। আবার চেষ্টা করুন।';

  @override
  String get catalogueErrorsFileType => 'JPEG, PNG বা WebP ছবি দিন।';

  @override
  String get catalogueErrorsFileTooLarge => 'ছবিটি খুব বড়।';

  @override
  String get catalogueErrorsFileEmpty => 'ছবিটি খালি।';

  @override
  String get catalogueErrorsDuplicateImage =>
      'এই ছবি এই ডিজাইন ও রঙে আগেই আছে।';

  @override
  String get catalogueErrorsNoLines => 'অন্তত একটি ডিজাইন যোগ করুন।';

  @override
  String get catalogueErrorsDuplicateLine =>
      'একটি ডিজাইন ও রং তালিকায় দুবার আছে।';

  @override
  String get catalogueErrorsUnknownAccount => 'তালিকা থেকে পার্টি বাছুন।';

  @override
  String get catalogueErrorsInvalidDays => 'লিংক 1 থেকে 90 দিন চলতে পারে।';

  @override
  String get catalogueErrorsShareLinkStale =>
      'সেই লিংক আর চালু নেই। আগে নতুন লিংক বানান।';

  @override
  String get catalogueErrorsInvalidPhone =>
      '10 সংখ্যার ভারতীয় মোবাইল নম্বর লিখুন।';

  @override
  String get catalogueErrorsSendFailed =>
      'WhatsApp বার্তাটি নেয়নি। পরে চেষ্টা করুন।';

  @override
  String get labelsTitle => 'বারকোড ও দামের লেবেল';

  @override
  String get labelsSubtitle =>
      'লেবেল রোল, A4 শিট বা হ্যাং ট্যাগে বারকোড, MRP ও সাইজসহ ট্যাগ ছাপুন।';

  @override
  String get labelsSearch => 'বারকোড স্ক্যান করুন বা নাম লিখুন';

  @override
  String get labelsWholeDesign => 'পুরো ডিজাইন';

  @override
  String get labelsAddOneEach => 'প্রতি সাইজের একটি';

  @override
  String get labelsAddStock => 'স্টকের প্রতি পিসে একটি';

  @override
  String get labelsItem => 'আইটেম';

  @override
  String get labelsBarcode => 'বারকোড';

  @override
  String get labelsMrp => 'MRP';

  @override
  String get labelsPrice => 'দাম';

  @override
  String get labelsLabels => 'লেবেল';

  @override
  String get labelsNoBarcode => 'নেই';

  @override
  String get labelsRemove => 'সরান';

  @override
  String get labelsEmpty =>
      'লেবেল যোগ করতে আইটেম স্ক্যান বা খুঁজুন, অথবা ডিজাইন বাছুন।';

  @override
  String get labelsStock => 'লেবেলের ধরন';

  @override
  String get labelsTemplatesRoll50x25 => 'রোল, 50 x 25 mm, এক সারি';

  @override
  String get labelsTemplatesRoll38x25x2 => 'রোল, 38 x 25 mm, দুই সারি';

  @override
  String get labelsTemplatesA4x65 => 'A4 শিট, 65 লেবেল (38.1 x 21.2 mm)';

  @override
  String get labelsTemplatesTag50x75 => 'হ্যাং ট্যাগ, 50 x 75 mm';

  @override
  String get labelsTemplatesA4x48 => 'A4 sheet, 48 labels (45.7 x 21.2 mm)';

  @override
  String get labelsTemplatesA4x40 => 'A4 sheet, 40 labels (45.7 x 25.4 mm)';

  @override
  String get labelsTemplatesA4x24 => 'A4 sheet, 24 labels (63.5 x 33.9 mm)';

  @override
  String get labelsFieldsBusiness => 'ব্যবসার নাম';

  @override
  String get labelsFieldsName => 'আইটেমের নাম';

  @override
  String get labelsFieldsDesign => 'ডিজাইন নং';

  @override
  String get labelsFieldsColourSize => 'রং ও সাইজ';

  @override
  String get labelsFieldsMrp => 'MRP';

  @override
  String get labelsFieldsPrice => 'বিক্রয় দাম';

  @override
  String get labelsFieldsExtra => 'অতিরিক্ত লাইন';

  @override
  String get labelsFieldsPhoto => 'Item photo';

  @override
  String get labelsExtraText => 'অতিরিক্ত লাইনের লেখা';

  @override
  String get labelsExtraHint => 'যেমন তৈরির মাস বা প্রস্তুতকারকের ঠিকানা।';

  @override
  String get labelsPreview => 'আসল মাপে প্রিভিউ';

  @override
  String get labelsPreviewEmpty => 'লেবেল দেখতে আইটেম যোগ করুন।';

  @override
  String labelsPrint(String n) {
    return '$nটি লেবেল ছাপুন';
  }

  @override
  String get labelsPrintHint =>
      'প্রিন্ট উইন্ডো লেবেলের মাপে খোলে; লেবেল প্রিন্টার বাছুন ও মার্জিন শূন্য রাখুন।';

  @override
  String get labelsNothingToPrint =>
      'ছাপার কিছু নেই। ইনভেন্টরিতে লেবেল বাছুন, তারপর প্রিন্ট চাপুন।';

  @override
  String get labelsForBill => 'এই মালের লেবেল ছাপুন';

  @override
  String get labelsPrintLabels => 'লেবেল ছাপুন';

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
  String get shareSendWhatsApp => 'হোয়াটসঅ্যাপে পাঠান';

  @override
  String get shareSend => 'পাঠান';

  @override
  String get shareMobile => 'মোবাইল নম্বর';

  @override
  String shareSentTo(String to) {
    return '$to নম্বরে হোয়াটসঅ্যাপ পাঠানো হয়েছে';
  }

  @override
  String get shareAgain => 'আবার পাঠান';

  @override
  String get shareFailed => 'পাঠানো যায়নি। নম্বর দেখে আবার চেষ্টা করুন।';

  @override
  String get shareAutoFailed =>
      'বিল নিজে থেকে হোয়াটসঅ্যাপে যায়নি। আবার পাঠান।';

  @override
  String get shareRemind => 'মনে করান';

  @override
  String get shareRemindAll => 'সব বকেয়াদারকে মনে করান';

  @override
  String get shareRemindAllConfirm =>
      'বকেয়া বিল থাকা প্রত্যেক গ্রাহককে হোয়াটসঅ্যাপে পেমেন্টের রিমাইন্ডার পাঠাবেন?';

  @override
  String get shareReminded => 'রিমাইন্ডার পাঠানো হয়েছে';

  @override
  String shareRemindedAll(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$nটি রিমাইন্ডার পাঠানো হয়েছে',
      zero: 'কোনো রিমাইন্ডার পাঠানো হয়নি',
    );
    return '$_temp0';
  }

  @override
  String shareNoPhone(String names) {
    return 'মোবাইল নম্বর নেই, ফোন করুন: $names';
  }

  @override
  String get shareLogTitle => 'হোয়াটসঅ্যাপ লগ';

  @override
  String get shareLogSubtitle =>
      'গ্রাহকদের পাঠানো সব বিল, ইনভয়েস, রিমাইন্ডার ও বার্তা, নতুনগুলো আগে।';

  @override
  String get shareFilterAll => 'সব';

  @override
  String get shareFilterSent => 'পাঠানো';

  @override
  String get shareFilterFailed => 'ব্যর্থ';

  @override
  String get shareThisMonth => 'সংখ্যা এই মাসের';

  @override
  String get shareWhen => 'কখন';

  @override
  String get shareToCol => 'কাকে';

  @override
  String get shareKind => 'ধরন';

  @override
  String get shareMessage => 'বার্তা';

  @override
  String get shareStatus => 'অবস্থা';

  @override
  String shareBy(String name) {
    return '$name পাঠিয়েছেন';
  }

  @override
  String get shareNone =>
      'এখনও কোনো বার্তা নেই। হোয়াটসঅ্যাপে পাঠানো বিল, ইনভয়েস ও রিমাইন্ডার এখানে দেখা যাবে।';

  @override
  String get shareKindsBillShare => 'কাউন্টার বিল';

  @override
  String get shareKindsInvoiceShare => 'ইনভয়েস';

  @override
  String get shareKindsPaymentReminderLink => 'পেমেন্ট রিমাইন্ডার';

  @override
  String get shareKindsPaymentReminder => 'পেমেন্ট রিমাইন্ডার';

  @override
  String get shareKindsOrderConfirmation => 'অর্ডার নিশ্চিতকরণ';

  @override
  String get shareKindsFollowUp => 'ফলো-আপ';

  @override
  String get shareExpiredTitle => 'এই লিংকটি আর চালু নেই';

  @override
  String get shareExpired => 'লিংকের মেয়াদ শেষ। দোকানকে আবার পাঠাতে বলুন।';

  @override
  String get shareStatement => 'হিসাব বিবরণী';

  @override
  String shareStatementFor(String name) {
    return '$name-এর হিসাব বিবরণী';
  }

  @override
  String shareAsOf(String date) {
    return '$date পর্যন্ত';
  }

  @override
  String get shareBalance => 'বকেয়া টাকা';

  @override
  String shareOverdue(String amount) {
    return '₹$amount মেয়াদোত্তীর্ণ';
  }

  @override
  String get shareBill => 'বিল';

  @override
  String get shareDate => 'তারিখ';

  @override
  String get shareDue => 'দেয় তারিখ';

  @override
  String get shareLate => 'দেরি';

  @override
  String get shareAmount => 'টাকা';

  @override
  String shareDays(num n) {
    return '$n দিন';
  }

  @override
  String get shareNotDue => 'এখনও দেয় নয়';

  @override
  String get shareNothingOpen => 'কিছুই বকেয়া নেই। ধন্যবাদ।';

  @override
  String shareAdvance(String amount) {
    return 'বাদ, অগ্রিম দেওয়া: ₹$amount';
  }

  @override
  String get sharePayTo => 'এখানে টাকা দিন';

  @override
  String get shareStatementNote =>
      'আপনি টাকা দিয়ে থাকলে এই বিবরণী উপেক্ষা করুন বা পেমেন্টের তথ্য আমাদের পাঠান।';

  @override
  String get shareErrorsInvalidPhone => '10 সংখ্যার মোবাইল নম্বর দিন।';

  @override
  String get shareErrorsNothingOutstanding => 'কিছুই বকেয়া নেই।';

  @override
  String get shareErrorsSendFailed =>
      'হোয়াটসঅ্যাপ বার্তাটি নেয়নি। আবার চেষ্টা করুন।';

  @override
  String get shareErrorsOutside24hWindow =>
      'এই গ্রাহক 24 ঘণ্টায় বার্তা দেননি, তাই হোয়াটসঅ্যাপের অনুমোদিত টেমপ্লেট লাগবে। মেসেজ টেমপ্লেটে তার অনুমোদিত নাম দিন।';

  @override
  String get shareErrorsBillVoid => 'এই বিলটি বাতিল হয়েছে।';

  @override
  String get shareErrorsInvoiceCancelled => 'এই ইনভয়েসটি বাতিল হয়েছে।';

  @override
  String get shareErrorsUnknownTemplate =>
      'মেসেজ টেমপ্লেট আর্কাইভ হয়েছে। মেসেজ টেমপ্লেটে তা ফিরিয়ে আনুন।';

  @override
  String get launcherTitle => 'সব কাজ';

  @override
  String get launcherSubtitle =>
      'প্রতিটি এন্ট্রি, স্ক্রিন ও রিপোর্ট এক জায়গায়। তারা চেপে টাইল আমার মেনুতে যোগ করুন।';

  @override
  String get launcherFilter => 'কাজ খুঁজতে লিখুন';

  @override
  String get launcherPin => 'আমার মেনুতে যোগ করুন';

  @override
  String get launcherUnpin => 'আমার মেনু থেকে সরান';

  @override
  String get launcherSaveFailed => 'আমার মেনু সংরক্ষণ হয়নি। আবার চেষ্টা করুন।';

  @override
  String get launcherNoMatch => 'এর সঙ্গে কিছু মেলে না।';

  @override
  String get launcherDone => 'হয়ে গেছে';

  @override
  String get launcherEdit => 'টাইল বদলান';

  @override
  String get launcherAddTiles => 'টাইল যোগ করুন';

  @override
  String get launcherReset => 'আগের টাইলে ফিরুন';

  @override
  String get launcherMoveLeft => 'আগে সরান';

  @override
  String get launcherMoveRight => 'পরে সরান';

  @override
  String get launcherEmpty => 'এখনও কোনো টাইল নেই। সব কাজ থেকে যোগ করুন।';

  @override
  String get launcherMyMenu => 'আমার মেনু';

  @override
  String launcherMyMenuSubtitle(String name) {
    return 'নমস্কার $name। আপনার নিজের টাইল; টাইল বদলান দিয়ে বদলান।';
  }

  @override
  String get launcherWaiting => 'আপনার অপেক্ষায়';

  @override
  String get launcherSalesToday => 'আজকের বিক্রি';

  @override
  String get launcherToCollect => 'আদায় করতে হবে';

  @override
  String get launcherToPay => 'দিতে হবে';

  @override
  String launcherOverdue(String amount) {
    return '$amount মেয়াদোত্তীর্ণ';
  }

  @override
  String get launcherFullDashboard => 'পুরো ড্যাশবোর্ড';

  @override
  String get launcherGroupsEntries => 'নতুন এন্ট্রি';

  @override
  String get launcherGroupsPos => 'শোরুম কাউন্টার';

  @override
  String get launcherGroupsSales => 'বিক্রি';

  @override
  String get launcherGroupsPurchase => 'ক্রয়';

  @override
  String get launcherGroupsInventory => 'স্টক';

  @override
  String get launcherGroupsManufacturing => 'উৎপাদন ও জব ওয়ার্ক';

  @override
  String get launcherGroupsAccounts => 'হিসাব ও GST';

  @override
  String get launcherGroupsBanking => 'ব্যাংকিং';

  @override
  String get launcherGroupsReports => 'রিপোর্ট';

  @override
  String get launcherGroupsCrm => 'গ্রাহক ও হোয়াটসঅ্যাপ';

  @override
  String get launcherGroupsHr => 'কর্মী ও বেতন';

  @override
  String get launcherGroupsExpenses => 'খরচ';

  @override
  String get launcherGroupsAssets => 'স্থায়ী সম্পদ';

  @override
  String get launcherGroupsProjects => 'প্রকল্প';

  @override
  String get launcherGroupsHome => 'হোম';

  @override
  String get launcherGroupsSettings => 'সেটিং';

  @override
  String get launcherLaunchpad => 'লঞ্চপ্যাড';

  @override
  String launcherPinned(String n) {
    return '$nটি পিন করা';
  }

  @override
  String get launcherRecent => 'সম্প্রতি খোলা';

  @override
  String get launcherMoney => 'আজকের টাকা';

  @override
  String launcherVsYesterday(String pct) {
    return 'গতকালের তুলনায় $pct%';
  }

  @override
  String launcherCounterBills(num n) {
    return '$nটি কাউন্টার বিল';
  }

  @override
  String get launcherCashToday => 'কাউন্টারে নগদ';

  @override
  String get launcherUpiToday => 'কাউন্টারে UPI';

  @override
  String get launcherCardToday => 'কাউন্টারে কার্ড';

  @override
  String get launcherOverdueToCollect => 'মেয়াদোত্তীর্ণ আদায়';

  @override
  String get launcherAllTab => 'সবকিছু';

  @override
  String get launcherGridView => 'টাইল';

  @override
  String get launcherListView => 'তালিকা';

  @override
  String get launcherOpen => 'খুলুন';

  @override
  String launcherCount(String n) {
    return '$nটি স্ক্রিন ও এন্ট্রি যা আপনি খুলতে পারেন';
  }

  @override
  String get menuHMasters => 'মাস্টার';

  @override
  String get menuHTransaction => 'লেনদেন';

  @override
  String get menuHReports => 'রিপোর্ট';

  @override
  String get menuHAccountReports => 'হিসাব রিপোর্ট';

  @override
  String get menuHPayroll => 'বেতন';

  @override
  String get menuHUtility => 'ইউটিলিটি';

  @override
  String get menuHChat => 'চ্যাট';

  @override
  String get menuHExit => 'প্রস্থান';

  @override
  String get menuSoon => 'শীঘ্রই';

  @override
  String get menuNotBuilt => 'এখনও তৈরি হয়নি; তালিকায় আছে।';

  @override
  String get menuFilter => 'ফিল্টার';

  @override
  String get menuHome => 'হোম';

  @override
  String get menuOpenScreens => 'খোলা স্ক্রিন';

  @override
  String get menuGAccount => 'হিসাব';

  @override
  String get menuGStock => 'স্টক';

  @override
  String get menuGParameters => 'প্যারামিটার';

  @override
  String get menuGPromotion => 'প্রোমোশন মাস্টার';

  @override
  String get menuGSales => 'বিক্রয় লেনদেন';

  @override
  String get menuGAccounting => 'হিসাব লেনদেন';

  @override
  String get menuGPurchase => 'ক্রয় লেনদেন';

  @override
  String get menuGJobwork => 'জবওয়ার্ক লেনদেন';

  @override
  String get menuGOther => 'অন্যান্য লেনদেন';

  @override
  String get menuGSalesReports => 'বিক্রয় রিপোর্ট';

  @override
  String get menuGStockReports => 'স্টক রিপোর্ট';

  @override
  String get menuGCustomReports => 'নিজস্ব রিপোর্ট ও যাচাই';

  @override
  String get menuGAccountReportsGroup => 'হিসাব রিপোর্ট গ্রুপ';

  @override
  String get menuGFinalReportGroup => 'চূড়ান্ত রিপোর্ট গ্রুপ';

  @override
  String get menuGMasterGroup => 'মাস্টার গ্রুপ';

  @override
  String get menuGPayrollTransactionGroup => 'বেতন লেনদেন গ্রুপ';

  @override
  String get menuGReportGroup => 'রিপোর্ট গ্রুপ';

  @override
  String get menuGUtilityGroup => 'ইউটিলিটি গ্রুপ';

  @override
  String get menuGBarcodeGroup => 'বারকোড গ্রুপ';

  @override
  String get menuGExtraUtility => 'অতিরিক্ত ইউটিলিটি';

  @override
  String get menuGUserManagement => 'ব্যবহারকারী ব্যবস্থাপনা';

  @override
  String get menuGSoftwareUtility => 'সফটওয়্যার ইউটিলিটি';

  @override
  String get menuGChatGroup => 'চ্যাট ও গ্রাহক';

  @override
  String get menuIAccountMaster => 'খাতা মাস্টার';

  @override
  String get menuIBankMaster => 'ব্যাংক মাস্টার';

  @override
  String get menuIOpeningBalance => 'প্রারম্ভিক জের';

  @override
  String get menuIBalanceSheetGroup => 'ব্যালেন্স শিট গ্রুপ';

  @override
  String get menuIAccountGroup => 'খাতা গ্রুপ';

  @override
  String get menuIAccountCategory => 'খাতা শ্রেণি';

  @override
  String get menuIRegionMaster => 'অঞ্চল মাস্টার';

  @override
  String get menuICustomerSubCategory => 'গ্রাহক উপ-শ্রেণি';

  @override
  String get menuIRemarksMaster => 'মন্তব্য মাস্টার';

  @override
  String get menuICompanyMaster => 'কোম্পানি মাস্টার';

  @override
  String get menuICountryMaster => 'দেশ মাস্টার';

  @override
  String get menuIDepartmentMaster => 'বিভাগ মাস্টার';

  @override
  String get menuIManufactureCompany => 'প্রস্তুতকারক কোম্পানি';

  @override
  String get menuIBrandMaster => 'ব্র্যান্ড মাস্টার';

  @override
  String get menuIProductMaster => 'পণ্য মাস্টার';

  @override
  String get menuIStyleMaster => 'স্টাইল মাস্টার';

  @override
  String get menuIItemGroup => 'আইটেম গ্রুপ';

  @override
  String get menuIItemMaster => 'আইটেম মাস্টার';

  @override
  String get menuIDesignMaster => 'ডিজাইন মাস্টার';

  @override
  String get menuIColorMaster => 'রং মাস্টার';

  @override
  String get menuISizeGroupMaster => 'সাইজ গ্রুপ মাস্টার';

  @override
  String get menuISizeMaster => 'সাইজ মাস্টার';

  @override
  String get menuIFabric => 'কাপড়';

  @override
  String get menuISleeves => 'হাতা';

  @override
  String get menuINeck => 'গলা';

  @override
  String get menuIFit => 'ফিট';

  @override
  String get menuISeason => 'মরসুম';

  @override
  String get menuIStyleAttr => 'স্টাইল';

  @override
  String get menuIGender => 'লিঙ্গ';

  @override
  String get menuITypeMaster => 'ধরন মাস্টার';

  @override
  String get menuISubCategory9 => 'উপ-শ্রেণি 9';

  @override
  String get menuISubCategory10 => 'উপ-শ্রেণি 10';

  @override
  String get menuIMaterialMaster => 'উপাদান মাস্টার';

  @override
  String get menuIFixedBarcode => 'স্থির বারকোড';

  @override
  String get menuIMinMaxStock => 'ন্যূনতম সর্বোচ্চ স্টক';

  @override
  String get menuIOpeningStock => 'প্রারম্ভিক স্টক';

  @override
  String get menuISeasonMaster => 'মরসুম মাস্টার';

  @override
  String get menuIProcessMaster => 'প্রক্রিয়া মাস্টার';

  @override
  String get menuIOrderType => 'অর্ডারের ধরন';

  @override
  String get menuIWarehouses => 'গুদাম ও স্টোর';

  @override
  String get menuIDayBookMaster => 'ডেবুক মাস্টার';

  @override
  String get menuILedgerParameter => 'খাতা প্যারামিটার';

  @override
  String get menuISalesmanMaster => 'বিক্রয়কর্মী মাস্টার';

  @override
  String get menuITaxMaster => 'কর মাস্টার';

  @override
  String get menuITdsMaster => 'TDS মাস্টার';

  @override
  String get menuITcsTaxMaster => 'TCS কর মাস্টার';

  @override
  String get menuIFinanceYearMaster => 'অর্থবর্ষ মাস্টার';

  @override
  String get menuIHsnCodeMaster => 'HSN কোড মাস্টার';

  @override
  String get menuISalesReturnReason => 'বিক্রয় ফেরতের কারণ';

  @override
  String get menuISalesmanCommTarget => 'বিক্রয়কর্মী কমিশন লক্ষ্য';

  @override
  String get menuIItemDiscountSetup => 'আইটেম ছাড় সেটআপ';

  @override
  String get menuIPromoMaster => 'প্রোমো মাস্টার';

  @override
  String get menuISisSetup => 'SIS সেটআপ';

  @override
  String get menuIItemCommissionSetup => 'আইটেম কমিশন সেটআপ';

  @override
  String get menuISourceMaster => 'উৎস মাস্টার';

  @override
  String get menuISalesOrderWh => 'বিক্রয় অর্ডার (পাইকারি)';

  @override
  String get menuIWhSalesOrderCancel => 'পাইকারি অর্ডার বাতিল';

  @override
  String get menuIDeliveryOrder => 'ডেলিভারি অর্ডার (D.O)';

  @override
  String get menuIDeliveryChallan => 'ডেলিভারি চালান';

  @override
  String get menuISalesBillWh => 'বিক্রয় বিল (পাইকারি)';

  @override
  String get menuIDeliveryChallanReturnWh => 'ডেলিভারি চালান ফেরত (পাইকারি)';

  @override
  String get menuICreditNoteWh => 'ক্রেডিট নোট (পাইকারি)';

  @override
  String get menuIAdvanceReceipt => 'অগ্রিম রসিদ';

  @override
  String get menuICashPayRec => 'নগদ প্রদান/প্রাপ্তি';

  @override
  String get menuIBankPayRec => 'ব্যাংক প্রদান/প্রাপ্তি';

  @override
  String get menuIBillWiseReceipt => 'বিল অনুযায়ী রসিদ';

  @override
  String get menuICardReceipt => 'কার্ড রসিদ';

  @override
  String get menuIJournalVoucher => 'জার্নাল ভাউচার';

  @override
  String get menuIContraVoucher => 'কনট্রা ভাউচার';

  @override
  String get menuIPurchaseOrder => 'ক্রয় অর্ডার';

  @override
  String get menuIInwardChallan => 'ইনওয়ার্ড চালান';

  @override
  String get menuIPurchase => 'ক্রয়';

  @override
  String get menuIGoodsReturn => 'মাল ফেরত';

  @override
  String get menuIDebitNote => 'ডেবিট নোট';

  @override
  String get menuIGstJv => 'GST JV';

  @override
  String get menuIJobIssue => 'জব ইস্যু';

  @override
  String get menuIJobReceipt => 'জব রসিদ';

  @override
  String get menuIJobWorkIssue => 'জবওয়ার্ক ইস্যু';

  @override
  String get menuIJobWorkReceipt => 'জবওয়ার্ক রসিদ';

  @override
  String get menuIStockAdjustment => 'স্টক সমন্বয়';

  @override
  String get menuISampleIssue => 'নমুনা ইস্যু';

  @override
  String get menuISampleReceive => 'নমুনা প্রাপ্তি';

  @override
  String get menuIQuotation => 'কোটেশন';

  @override
  String get menuILrTransportEntry => 'LR/পরিবহন এন্ট্রি';

  @override
  String get menuIEWayBill => 'ই-ওয়ে বিল';

  @override
  String get menuIRePackingBox => 'রিপ্যাকিং বাক্স';

  @override
  String get menuIReOpenBox => 'বাক্স আবার খুলুন';

  @override
  String get menuILedgerReport => 'খতিয়ান রিপোর্ট';

  @override
  String get menuICashBookReport => 'নগদ খাতা রিপোর্ট';

  @override
  String get menuIBankReport => 'ব্যাংক রিপোর্ট';

  @override
  String get menuIBankReconciliation => 'ব্যাংক মিলকরণ';

  @override
  String get menuIGroupMonthSummary => 'গ্রুপ/মাস সারাংশ';

  @override
  String get menuICashBankExpense => 'নগদ ব্যাংক খরচ';

  @override
  String get menuICashFlowReportGroup => 'নগদ প্রবাহ রিপোর্ট';

  @override
  String get menuIBillToBillAdjustment => 'বিল থেকে বিল সমন্বয়';

  @override
  String get menuIMsmeReport => 'MSME রিপোর্ট';

  @override
  String get menuIOutstandingPayable => 'বকেয়া প্রদেয়';

  @override
  String get menuIOutstandingReceivable => 'বকেয়া প্রাপ্য';

  @override
  String get menuIDebtorsList => 'দেনাদার তালিকা';

  @override
  String get menuICreditorList => 'পাওনাদার তালিকা';

  @override
  String get menuIInterestReport => 'সুদ রিপোর্ট';

  @override
  String get menuIDepreciationAssetReport => 'অবচয় সম্পদ রিপোর্ট';

  @override
  String get menuIJournalVoucherReport => 'জার্নাল ভাউচার রিপোর্ট';

  @override
  String get menuIGstReport => 'GST রিপোর্ট';

  @override
  String get menuITdsReport => 'TDS রিপোর্ট';

  @override
  String get menuITdsForm26q => 'TDS ফর্ম 26Q';

  @override
  String get menuIFinalReport => 'চূড়ান্ত রিপোর্ট';

  @override
  String get menuIRcmRegister => 'RCM রেজিস্টার';

  @override
  String get menuITcsReport => 'TCS রিপোর্ট';

  @override
  String get menuIEmployee => 'কর্মী';

  @override
  String get menuIEmployeeKyc => 'কর্মী KYC আপডেট';

  @override
  String get menuISalaryDeduction => 'বেতন কর্তন';

  @override
  String get menuIWeekOff => 'সাপ্তাহিক ছুটি';

  @override
  String get menuIWeekOffCancel => 'সাপ্তাহিক ছুটি বাতিল';

  @override
  String get menuIHolidays => 'ছুটির দিন';

  @override
  String get menuIDesignation => 'পদবি';

  @override
  String get menuIDepartment => 'বিভাগ';

  @override
  String get menuIShiftMaster => 'শিফট মাস্টার';

  @override
  String get menuIDailyAttendance => 'দৈনিক উপস্থিতি';

  @override
  String get menuILeaveApplication => 'ছুটির আবেদন';

  @override
  String get menuIAdvanceSalary => 'অগ্রিম বেতন (উপাড়)';

  @override
  String get menuILoanIssue => 'ঋণ প্রদান';

  @override
  String get menuILoanReceipt => 'ঋণ আদায়';

  @override
  String get menuIMonthlySalary => 'মাসিক বেতন';

  @override
  String get menuIStipend => 'বৃত্তি';

  @override
  String get menuISalaryPayment => 'বেতন প্রদান';

  @override
  String get menuIStipendPayment => 'বৃত্তি প্রদান';

  @override
  String get menuIIncentive => 'প্রণোদনা';

  @override
  String get menuIOtherDeduction => 'অন্যান্য কর্তন';

  @override
  String get menuIAdvanceLoanRequest => 'অগ্রিম ও ঋণ অনুরোধ';

  @override
  String get menuIMonthlyAttendanceRegister => 'মাসিক উপস্থিতি রেজিস্টার';

  @override
  String get menuIDayWiseAttendanceRegister => 'দিনভিত্তিক উপস্থিতি রেজিস্টার';

  @override
  String get menuISalarySlipRegister => 'বেতন স্লিপ রেজিস্টার';

  @override
  String get menuIPtReport => 'PT রিপোর্ট';

  @override
  String get menuILeaveReport => 'ছুটির রিপোর্ট';

  @override
  String get menuIMenuLogSessionReport => 'মেনু লগ সেশন রিপোর্ট';

  @override
  String get menuIPayrollParameter => 'বেতন প্যারামিটার';

  @override
  String get menuIDeviceSettings => 'ডিভাইস সেটিং';

  @override
  String get menuIBarcodePrint => 'বারকোড প্রিন্ট';

  @override
  String get menuIBarcodeSearch => 'বারকোড অনুসন্ধান';

  @override
  String get menuIBarcodeDesignImage => 'বারকোড/ডিজাইন ছবি';

  @override
  String get menuIRateUpdation => 'দর হালনাগাদ';

  @override
  String get menuIImageCatalogue => 'ছবি ক্যাটালগ';

  @override
  String get menuISalesDiscountMaster => 'বিক্রয় ছাড় মাস্টার';

  @override
  String get menuISalesDiscountDesignWise => 'ডিজাইন অনুযায়ী বিক্রয় ছাড়';

  @override
  String get menuISalesmanCommission => 'বিক্রয়কর্মী কমিশন';

  @override
  String get menuIDayClose => 'দিন বন্ধ';

  @override
  String get menuISms => 'SMS';

  @override
  String get menuIEmail => 'ইমেল';

  @override
  String get menuIBulkMessenger => 'বাল্ক মেসেঞ্জার';

  @override
  String get menuILogHistoryReport => 'লগ ইতিহাস রিপোর্ট';

  @override
  String get menuIOutstandingAdj => 'বকেয়া সমন্বয়';

  @override
  String get menuIResetPhysicalStock => 'প্রকৃত স্টক রিসেট';

  @override
  String get menuIPhysicalStockVerification => 'প্রকৃত স্টক যাচাই';

  @override
  String get menuIMerge => 'একত্রীকরণ';

  @override
  String get menuISalesStockLedgerDiff => 'বিক্রয় স্টক খতিয়ান পার্থক্য';

  @override
  String get menuINoteReport => 'নোট রিপোর্ট';

  @override
  String get menuIEInvoiceUpload => 'ই-ইনভয়েস আপলোড';

  @override
  String get menuIEWayBillUpload => 'ই-ওয়ে বিল আপলোড';

  @override
  String get menuIAutoOutstandingReminder => 'স্বয়ংক্রিয় বকেয়া রিমাইন্ডার';

  @override
  String get menuIUsers => 'ব্যবহারকারী';

  @override
  String get menuIUserGroup => 'ব্যবহারকারী গ্রুপ';

  @override
  String get menuICurrentDateSetting => 'বর্তমান তারিখ সেটিং';

  @override
  String get menuIDataLockTillDate => 'তারিখ পর্যন্ত ডেটা লক';

  @override
  String get menuIMyDevices => 'আমার ডিভাইস';

  @override
  String get menuILedgerStockPosting => 'খতিয়ান ও স্টক পোস্টিং';

  @override
  String get menuIReportType => 'রিপোর্টের ধরন';

  @override
  String get menuIUserParameter => 'ব্যবহারকারী প্যারামিটার';

  @override
  String get menuIBalanceTransfer => 'জের স্থানান্তর';

  @override
  String get menuIDatabaseBackup => 'ডেটাবেস ব্যাকআপ';

  @override
  String get menuISoftwareUpdate => 'সফটওয়্যার আপডেট';

  @override
  String get menuIDbUpdates => 'DB আপডেট';

  @override
  String get menuIScheduleBackup => 'ব্যাকআপ সময়সূচি';

  @override
  String get menuIExportVouchersPdf => 'ভাউচার PDF-এ রপ্তানি';

  @override
  String get menuIEmployeeDepartment => 'বিভাগ';

  @override
  String get menuISensitiveChanges => 'সংবেদনশীল পরিবর্তন';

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
  String get menuITransporterMaster => 'ট্রান্সপোর্টার মাস্টার';

  @override
  String get menuIStockTransfer => 'স্টক ট্রান্সফার';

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
      'এই ব্যবসার নিজস্ব তালিকা। এন্ট্রি মুছে না দিয়ে আর্কাইভ করুন, যাতে পুরনো নথিতে তার মান থেকে যায়।';

  @override
  String get listsName => 'নাম';

  @override
  String get listsCode => 'কোড';

  @override
  String get listsNote => 'নোট';

  @override
  String get listsNewEntry => 'নতুন এন্ট্রি';

  @override
  String listsShowArchived(String n) {
    return 'আর্কাইভ করা দেখান ($n)';
  }

  @override
  String listsEntries(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$nটি এন্ট্রি',
      one: '$nটি এন্ট্রি',
    );
    return '$_temp0';
  }

  @override
  String get listsArchive => 'আর্কাইভ করুন';

  @override
  String get listsRestore => 'ফিরিয়ে আনুন';

  @override
  String get listsNoMatch => 'খোঁজের সঙ্গে কোনো এন্ট্রি মেলেনি।';

  @override
  String get listsEmpty =>
      'এই তালিকায় এখনও কিছু নেই। প্রথম এন্ট্রি উপরের লাইনে লিখুন।';

  @override
  String get listsEmptyReadOnly => 'এই তালিকায় এখনও কিছু নেই।';

  @override
  String get listsOtherLists => 'তালিকা';

  @override
  String get listsErrorsLookupTaken =>
      'এই তালিকায় এই নামের এন্ট্রি আগে থেকেই আছে।';

  @override
  String get listsErrorsEndBeforeStart => 'শেষের তারিখ শুরুর তারিখের আগে।';

  @override
  String get limitsTitle => 'সর্বনিম্ন ও সর্বোচ্চ স্টক';

  @override
  String get limitsSubtitle =>
      'প্রতিটি পণ্যের স্টক গুদামে সর্বনিম্ন ও সর্বোচ্চ কত থাকবে তা ঠিক করুন। সর্বনিম্নের নিচে থাকা পণ্যে চিহ্ন পড়ে, যাতে বোঝা যায় কী অর্ডার করতে হবে।';

  @override
  String get limitsWarehouse => 'গুদাম';

  @override
  String limitsOnlyBelow(String n) {
    return 'শুধু সর্বনিম্নের নিচে ($n)';
  }

  @override
  String limitsSaved(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$nটি সারি সংরক্ষিত',
      one: '$nটি সারি সংরক্ষিত',
    );
    return '$_temp0';
  }

  @override
  String limitsSaveN(String n) {
    return '$nটি পরিবর্তিত সারি সংরক্ষণ করুন';
  }

  @override
  String get limitsItem => 'পণ্য';

  @override
  String get limitsInStock => 'স্টকে আছে';

  @override
  String get limitsMin => 'সর্বনিম্ন';

  @override
  String get limitsMax => 'সর্বোচ্চ';

  @override
  String get limitsToOrder => 'অর্ডার করতে হবে';

  @override
  String get limitsBelow => 'সর্বনিম্নের নিচে';

  @override
  String get limitsNoMatch => 'কোনো পণ্য মেলেনি।';

  @override
  String get limitsEmpty =>
      'এখনও কোনো পণ্য নেই। আগে পণ্য বা স্টাইল যোগ করুন, তারপর এখানে সীমা ঠিক করুন।';

  @override
  String get limitsErrorsMaxBelowMin =>
      'সর্বোচ্চ সর্বনিম্নের চেয়ে কম হতে পারে না।';

  @override
  String get billReceiptTitleReceivable => 'বিল অনুযায়ী রসিদ';

  @override
  String get billReceiptTitlePayable => 'বিল অনুযায়ী পেমেন্ট';

  @override
  String get billReceiptSubtitleReceivable =>
      'পাওয়া টাকা লিখুন এবং কোন বিলগুলোর জন্য তা বেছে নিন। বাকি টাকা অ্যাকাউন্টে থাকে এবং সবচেয়ে পুরনো বিল মেটায়।';

  @override
  String get billReceiptSubtitlePayable =>
      'সরবরাহকারীকে দেওয়া পেমেন্ট লিখুন এবং কোন বিলগুলোর জন্য তা বেছে নিন। বাকি টাকা অ্যাকাউন্টে থাকে এবং সবচেয়ে পুরনো বিল মেটায়।';

  @override
  String get billReceiptTabReceipt => 'রসিদ';

  @override
  String get billReceiptTabPayment => 'পেমেন্ট';

  @override
  String get billReceiptCustomer => 'গ্রাহক';

  @override
  String get billReceiptSupplier => 'সরবরাহকারী';

  @override
  String get billReceiptChoose => 'পক্ষ বেছে নিন';

  @override
  String get billReceiptAccount => 'নগদ বা ব্যাংক অ্যাকাউন্ট';

  @override
  String get billReceiptAmountReceived => 'প্রাপ্ত টাকা';

  @override
  String get billReceiptAmountPaid => 'দেওয়া টাকা';

  @override
  String get billReceiptReference => 'রেফারেন্স (চেক, UPI আইডি)';

  @override
  String get billReceiptOpenBills => 'বকেয়া বিল';

  @override
  String billReceiptAdvance(String amount) {
    return 'আগে থেকেই অ্যাকাউন্টে: $amount';
  }

  @override
  String get billReceiptFillOldest => 'সবচেয়ে পুরনো থেকে ভরুন';

  @override
  String get billReceiptClear => 'মুছুন';

  @override
  String get billReceiptBill => 'বিল';

  @override
  String get billReceiptDueOn => 'দেয় তারিখ';

  @override
  String get billReceiptPending => 'বাকি';

  @override
  String get billReceiptPayNow => 'এখন মেটান';

  @override
  String billReceiptLate(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n দিন দেরি',
      one: '$n দিন দেরি',
    );
    return '$_temp0';
  }

  @override
  String get billReceiptNoBills => 'এই পক্ষের কোনো বকেয়া বিল নেই।';

  @override
  String get billReceiptOnBills => 'বিলে';

  @override
  String get billReceiptOnAccount => 'অ্যাকাউন্টে';

  @override
  String get billReceiptSaveReceipt => 'রসিদ সংরক্ষণ করুন';

  @override
  String get billReceiptSavePayment => 'পেমেন্ট সংরক্ষণ করুন';

  @override
  String billReceiptSaved(String number) {
    return '$number হিসেবে সংরক্ষিত';
  }

  @override
  String get billReceiptErrorsOverAllocated =>
      'বিলগুলোর মোট টাকা দেওয়া টাকার চেয়ে বেশি।';

  @override
  String get billReceiptErrorsBillNotOpen =>
      'এর মধ্যে একটি বিল আর বকেয়া নেই। পেজ রিলোড করে আবার চেষ্টা করুন।';

  @override
  String get billReceiptErrorsOverBill =>
      'একটি টাকার অঙ্ক বিলের বকেয়ার চেয়ে বেশি।';

  @override
  String get billReceiptErrorsAmountRequired => 'টাকার অঙ্ক লিখুন।';

  @override
  String get billReceiptErrorsBillTwice => 'একই বিল দুবার আছে।';

  @override
  String get gstjvTitle => 'জিএসটি জার্নাল ভাউচার';

  @override
  String get gstjvSubtitle =>
      'জিএসটি আলাদাভাবে সমন্বয় করুন: ক্রেডিট থেকে কর দিন, ক্রেডিট উল্টে দিন বা নিন, অথবা প্রদেয় কর বাড়ান বা কমান। এতে পণ্য বা পার্টির বিল থাকে না।';

  @override
  String get gstjvTax => 'কর';

  @override
  String get gstjvCreditAvailable => 'উপলব্ধ ক্রেডিট';

  @override
  String get gstjvLiabilityOwed => 'প্রদেয় কর';

  @override
  String get gstjvHeadCgst => 'সিজিএসটি';

  @override
  String get gstjvHeadSgst => 'এসজিএসটি';

  @override
  String get gstjvHeadIgst => 'আইজিএসটি';

  @override
  String get gstjvHeadCess => 'সেস';

  @override
  String get gstjvKind => 'কী সমন্বয় করছেন';

  @override
  String get gstjvKindsSetoff => 'ক্রেডিট থেকে কর দিন';

  @override
  String get gstjvKindsItcReverse => 'ইনপুট ক্রেডিট উল্টে দিন';

  @override
  String get gstjvKindsItcClaim => 'ইনপুট ক্রেডিট নিন';

  @override
  String get gstjvKindsLiabilityAdd => 'প্রদেয় কর বাড়ান';

  @override
  String get gstjvKindsLiabilityCut => 'প্রদেয় কর কমান';

  @override
  String get gstjvHelpSetoff =>
      'ইনপুট ক্রেডিট দিয়ে আউটপুট কর মেটায়। আইজিএসটি ক্রেডিট আইজিএসটি, সিজিএসটি ও এসজিএসটি মেটায়; সিজিএসটি ও এসজিএসটি ক্রেডিট নিজের কর ও আইজিএসটি মেটায়।';

  @override
  String get gstjvHelpItcReverse =>
      'ইনপুট কর অ্যাকাউন্ট থেকে ক্রেডিট ফেরত নেয়, যেমন আটকানো ক্রেডিট বা হারানো পণ্যের ক্রেডিট। অন্য দিকটি আপনার বাছাই করা অ্যাকাউন্টে যায়।';

  @override
  String get gstjvHelpItcClaim =>
      'ইনপুট কর অ্যাকাউন্টে ক্রেডিট যোগ করে, যেমন আগের মাসে বাদ পড়া ক্রেডিট। অন্য দিকটি আপনার বাছাই করা অ্যাকাউন্ট থেকে আসে।';

  @override
  String get gstjvHelpLiabilityAdd =>
      'প্রদেয় কর বাড়ায়, যেমন রিভার্স চার্জ বা দাবির কর। অন্য দিকটি আপনার বাছাই করা অ্যাকাউন্টে ধরা হয়।';

  @override
  String get gstjvHelpLiabilityCut =>
      'প্রদেয় কর কমায়, যেমন শুধু-কর ক্রেডিট নোট। অন্য দিকটি আপনার বাছাই করা অ্যাকাউন্টে যায়।';

  @override
  String get gstjvPay => 'যে কর দেবেন';

  @override
  String get gstjvUsing => 'যে ক্রেডিট ব্যবহার হবে';

  @override
  String get gstjvAmount => 'পরিমাণ';

  @override
  String get gstjvAddRow => 'সারি যোগ করুন';

  @override
  String get gstjvRemoveRow => 'এই সারি সরান';

  @override
  String get gstjvCounter => 'এন্ট্রির অন্য দিক';

  @override
  String get gstjvChooseCounter => 'অ্যাকাউন্ট বাছুন';

  @override
  String get gstjvPost => 'ভাউচার জমা দিন';

  @override
  String gstjvPosted(String number) {
    return 'জমা হয়েছে $number';
  }

  @override
  String get gstjvErrorsSetoffNotAllowed =>
      'ওই ক্রেডিট দিয়ে ওই কর মেটানো যায় না।';

  @override
  String get gstjvErrorsAmountRequired => 'পরিমাণ লিখুন।';

  @override
  String get gstjvErrorsCounterAccountRequired =>
      'এন্ট্রির অন্য দিকের অ্যাকাউন্ট বাছুন।';

  @override
  String get gstjvErrorsInvalidAmount => 'সঠিক পরিমাণ লিখুন।';

  @override
  String get deliveryOrdersTitle => 'ডেলিভারি অর্ডার';

  @override
  String get deliveryOrdersSubtitle =>
      'গুদামকে জানান কী পাঠাতে হবে। চালান না বানানো পর্যন্ত স্টক নড়ে না।';

  @override
  String get deliveryOrdersNew => 'নতুন ডেলিভারি অর্ডার';

  @override
  String get deliveryOrdersDate => 'তারিখ';

  @override
  String get deliveryOrdersNumber => 'ক্রমিক নং';

  @override
  String get deliveryOrdersCustomer => 'গ্রাহক';

  @override
  String get deliveryOrdersStatusLabel => 'অবস্থা';

  @override
  String get deliveryOrdersPieces => 'পিস';

  @override
  String get deliveryOrdersSent => 'পাঠানো';

  @override
  String get deliveryOrdersBilled => 'বিল হয়েছে';

  @override
  String get deliveryOrdersEmpty => 'এখনও কোনো ডেলিভারি অর্ডার নেই।';

  @override
  String get deliveryOrdersStatusOpen => 'খোলা';

  @override
  String get deliveryOrdersStatusClosed => 'বন্ধ';

  @override
  String get deliveryOrdersStatusCancelled => 'বাতিল';

  @override
  String get deliveryOrdersDeliverBy => 'যার মধ্যে পৌঁছাবে';

  @override
  String get deliveryOrdersTransporter => 'ট্রান্সপোর্টার';

  @override
  String get deliveryOrdersItem => 'পণ্য';

  @override
  String get deliveryOrdersQty => 'পরিমাণ';

  @override
  String get deliveryOrdersChooseItem => 'পণ্য বাছুন';

  @override
  String get deliveryOrdersRemoveLine => 'এই সারি সরান';

  @override
  String get deliveryOrdersSave => 'ডেলিভারি অর্ডার সংরক্ষণ করুন';

  @override
  String deliveryOrdersFromOrder(String number) {
    return 'বিক্রয় অর্ডার $number অনুযায়ী';
  }

  @override
  String deliveryOrdersFromDeliveryOrder(String number) {
    return 'ডেলিভারি অর্ডার $number অনুযায়ী';
  }

  @override
  String get deliveryOrdersFromOrderButton => 'ডেলিভারি অর্ডার';

  @override
  String get deliveryOrdersOrdered => 'অর্ডার';

  @override
  String get deliveryOrdersToSend => 'এখনও পাঠানো বাকি';

  @override
  String get deliveryOrdersNotBilled => 'এখনও বিল হয়নি';

  @override
  String get deliveryOrdersChallans => 'বানানো চালান';

  @override
  String get deliveryOrdersNoChallans => 'এখনও কোনো চালান বানানো হয়নি।';

  @override
  String get deliveryOrdersMakeChallan => 'চালান বানান';

  @override
  String get deliveryOrdersClose => 'অর্ডার বন্ধ করুন';

  @override
  String get deliveryOrdersCancel => 'অর্ডার বাতিল করুন';

  @override
  String deliveryOrdersDeliverByOn(String date) {
    return '$date এর মধ্যে পৌঁছাতে হবে';
  }

  @override
  String get deliveryOrdersErrorsOverDelivery =>
      'এটি বিক্রয় অর্ডারে পৌঁছানো বাকি মালের চেয়ে বেশি।';

  @override
  String get deliveryOrdersErrorsOverDispatch =>
      'এটি এই ডেলিভারি অর্ডারে পাঠানো বাকি মালের চেয়ে বেশি।';

  @override
  String get deliveryOrdersErrorsDeliveryOrderNotOpen =>
      'এই ডেলিভারি অর্ডার বন্ধ বা বাতিল।';

  @override
  String get deliveryOrdersErrorsDeliveryOrderHasDispatch =>
      'এই অর্ডারের বিপরীতে মাল চলে গেছে, তাই বাতিল করা যাবে না। বরং বন্ধ করুন।';

  @override
  String get deliveryOrdersErrorsDeliveryOrderCustomerMismatch =>
      'এই ডেলিভারি অর্ডার অন্য গ্রাহকের।';

  @override
  String get deliveryOrdersErrorsDeliveryOrderItemMismatch =>
      'ওই পণ্য ডেলিভারি অর্ডারে নেই।';

  @override
  String get deliveryOrdersErrorsUnknownDeliveryOrderLine =>
      'ডেলিভারি অর্ডারের ওই সারি পাওয়া যায়নি।';

  @override
  String get loanRequestsTitle => 'অগ্রিম ও ঋণের অনুরোধ';

  @override
  String get loanRequestsSubtitle =>
      'কর্মীর হয়ে অগ্রিম বা ঋণ চান। অনুমোদনের অধিকারী কেউ অনুমোদন না করা পর্যন্ত কিছু দেওয়া হয় না।';

  @override
  String get loanRequestsEmployee => 'কর্মী';

  @override
  String get loanRequestsChooseEmployee => 'কর্মী বাছুন';

  @override
  String get loanRequestsKind => 'ধরন';

  @override
  String get loanRequestsKindsAdvance => 'বেতন অগ্রিম';

  @override
  String get loanRequestsKindsLoan => 'ঋণ';

  @override
  String get loanRequestsAmount => 'পরিমাণ';

  @override
  String get loanRequestsInstalment => 'মাসে আদায়';

  @override
  String get loanRequestsReason => 'কারণ';

  @override
  String get loanRequestsSend => 'অনুরোধ পাঠান';

  @override
  String get loanRequestsWaiting => 'সিদ্ধান্তের অপেক্ষায়';

  @override
  String get loanRequestsNonePending => 'কোনো অনুরোধ অপেক্ষায় নেই।';

  @override
  String get loanRequestsHistory => 'সিদ্ধান্ত হয়েছে';

  @override
  String loanRequestsPerMonth(String amount) {
    return 'মাসে $amount';
  }

  @override
  String get loanRequestsDecide => 'সিদ্ধান্ত নিন';

  @override
  String get loanRequestsPaidFrom => 'যেখান থেকে দেবেন';

  @override
  String get loanRequestsNote => 'মন্তব্য';

  @override
  String get loanRequestsApprove => 'অনুমোদন করে দিন';

  @override
  String get loanRequestsReject => 'প্রত্যাখ্যান করুন';

  @override
  String get loanRequestsStatusApproved => 'অনুমোদিত';

  @override
  String get loanRequestsStatusRejected => 'প্রত্যাখ্যাত';

  @override
  String get loanRequestsErrorsRequestAlreadyDecided =>
      'এই অনুরোধে সিদ্ধান্ত হয়ে গেছে।';

  @override
  String get loanRequestsErrorsPaymentDetailsRequired =>
      'যে অ্যাকাউন্ট থেকে দেবেন তা ও তারিখ বাছুন।';

  @override
  String get stipendsTitle => 'বৃত্তি';

  @override
  String get stipendsSubtitle =>
      'শিক্ষানবিশ বা অ্যাপ্রেন্টিসকে মাসিক বৃত্তি দিন। প্রতি জনের জন্য মাসে একটি পেমেন্ট, পিএফ বা ইএসআই ছাড়া।';

  @override
  String get stipendsMonth => 'মাস';

  @override
  String get stipendsShow => 'দেখান';

  @override
  String get stipendsEmployee => 'কর্মী';

  @override
  String get stipendsChooseEmployee => 'কর্মী বাছুন';

  @override
  String get stipendsAmount => 'পরিমাণ';

  @override
  String get stipendsPaidFrom => 'যেখান থেকে দেবেন';

  @override
  String get stipendsRemarks => 'মন্তব্য';

  @override
  String get stipendsPay => 'বৃত্তি দিন';

  @override
  String get stipendsCancel => 'বাতিল';

  @override
  String get stipendsCancelled => 'বাতিল';

  @override
  String get stipendsTotal => 'এই মাসে দেওয়া';

  @override
  String get stipendsEmpty => 'এই মাসে কোনো বৃত্তি দেওয়া হয়নি।';

  @override
  String get stipendsErrorsStipendAlreadyPaid =>
      'এই ব্যক্তিকে ওই মাসের বৃত্তি আগেই দেওয়া হয়েছে। আবার দিতে আগে সেটি বাতিল করুন।';

  @override
  String get rateUpdateTitle => 'রেট হালনাগাদ';

  @override
  String get rateUpdateSubtitle =>
      'একসঙ্গে একদল পণ্যের বিক্রয় রেট, এমআরপি বা ক্রয় রেট বদলান। আগে প্রিভিউ দেখুন; প্রয়োগ না করা পর্যন্ত কিছু বদলায় না।';

  @override
  String get rateUpdateWho => 'কোন পণ্য';

  @override
  String get rateUpdateHow => 'কী বদলাবেন';

  @override
  String get rateUpdateAny => 'যেকোনো';

  @override
  String get rateUpdateBrand => 'ব্র্যান্ড';

  @override
  String get rateUpdateCategory => 'বিভাগ';

  @override
  String get rateUpdateSeason => 'মরসুম';

  @override
  String get rateUpdateStyle => 'স্টাইল';

  @override
  String get rateUpdateEverything =>
      'সব পণ্য (ব্র্যান্ড, বিভাগ, মরসুম বা স্টাইল বাছা হয়নি)';

  @override
  String get rateUpdateField => 'রেট';

  @override
  String get rateUpdateFieldsSaleRate => 'বিক্রয় রেট';

  @override
  String get rateUpdateFieldsMrp => 'এমআরপি';

  @override
  String get rateUpdateFieldsPurchaseRate => 'ক্রয় রেট';

  @override
  String get rateUpdateMode => 'বদলের উপায়';

  @override
  String get rateUpdateModesPercent => 'শতাংশ';

  @override
  String get rateUpdateModesAmount => 'টাকা';

  @override
  String get rateUpdateModesSet => 'রেট ঠিক করুন';

  @override
  String get rateUpdateValuePercent => 'শতাংশ (ছাড়ের জন্য বিয়োগ চিহ্ন)';

  @override
  String get rateUpdateValueAmount => 'টাকা (কমাতে বিয়োগ চিহ্ন)';

  @override
  String get rateUpdateValueSet => 'নতুন রেট';

  @override
  String get rateUpdateRound => 'গোল করুন';

  @override
  String get rateUpdateRounds1 => 'কাছের টাকা';

  @override
  String get rateUpdateRounds5 => 'কাছের 5';

  @override
  String get rateUpdateRounds10 => 'কাছের 10';

  @override
  String get rateUpdateRoundsNone => 'না';

  @override
  String get rateUpdateRoundsEnds9 => 'পরের 9-এ শেষ হওয়া দাম';

  @override
  String get rateUpdatePreview => 'প্রিভিউ';

  @override
  String get rateUpdateApply => 'পরিবর্তন প্রয়োগ করুন';

  @override
  String rateUpdateSummary(String matched, String changed) {
    return '$matchedটি পণ্য মিলেছে, $changedটি বদলাবে।';
  }

  @override
  String rateUpdateApplied(String n) {
    return 'হয়েছে: $nটি পণ্য বদলেছে।';
  }

  @override
  String rateUpdateAboveMrp(String n) {
    return '$nটি এমআরপির ওপরে যাবে, তাই প্রয়োগ করা যাবে না।';
  }

  @override
  String get rateUpdateItem => 'পণ্য';

  @override
  String get rateUpdateWas => 'আগে';

  @override
  String get rateUpdateNow => 'এখন';

  @override
  String get rateUpdateErrorsScopeRequired =>
      'ব্র্যান্ড, বিভাগ, মরসুম বা স্টাইল বাছুন, অথবা সব পণ্যে টিক দিন।';

  @override
  String get rateUpdateErrorsInvalidValue => 'সঠিক মান লিখুন।';

  @override
  String get rateUpdateErrorsAboveMrp =>
      'কিছু বিক্রয় রেট এমআরপির ওপরে যাবে। আগে এমআরপি বাড়ান বা ছোট পরিবর্তন করুন।';

  @override
  String get rateUpdateErrorsTooManyItems =>
      'এটি ৫,০০০-এর বেশি পণ্য। পরিসর কমান।';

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
  String get barcodeSearchTitle => 'বারকোড অনুসন্ধান';

  @override
  String get barcodeSearchSubtitle =>
      'পণ্য, তার রেট ও স্টক দেখতে বারকোড, এসকেইউ বা নামের অংশ স্ক্যান বা টাইপ করুন।';

  @override
  String get barcodeSearchScan => 'বারকোড, এসকেইউ বা নাম';

  @override
  String get barcodeSearchFind => 'খুঁজুন';

  @override
  String get barcodeSearchItem => 'পণ্য';

  @override
  String get barcodeSearchBarcode => 'বারকোড';

  @override
  String get barcodeSearchSaleRate => 'বিক্রয় রেট';

  @override
  String get barcodeSearchMrp => 'এমআরপি';

  @override
  String get barcodeSearchStock => 'স্টকে';

  @override
  String get barcodeSearchNone => 'কোনো পণ্য মেলেনি।';

  @override
  String get transfersTitle => 'স্টক ট্রান্সফার';

  @override
  String get transfersSubtitle =>
      'গুদামের মধ্যে পাঠানো স্টক। এটি এখন উৎস থেকে বেরোয় এবং অন্য দিক গুনে না নেওয়া পর্যন্ত পথে দেখায়।';

  @override
  String get transfersNew => 'নতুন ট্রান্সফার';

  @override
  String get transfersDate => 'তারিখ';

  @override
  String get transfersNumber => 'ক্রমিক নং';

  @override
  String get transfersFrom => 'থেকে';

  @override
  String get transfersTo => 'প্রতি';

  @override
  String get transfersStatusLabel => 'অবস্থা';

  @override
  String get transfersSent => 'পাঠানো';

  @override
  String get transfersReceived => 'প্রাপ্ত';

  @override
  String get transfersShort => 'কম';

  @override
  String get transfersEmpty => 'এখনও কোনো ট্রান্সফার নেই।';

  @override
  String get transfersStatusInTransit => 'পথে';

  @override
  String get transfersStatusReceived => 'প্রাপ্ত';

  @override
  String get transfersStatusCancelled => 'ফেরত নেওয়া';

  @override
  String get transfersChooseWarehouse => 'গুদাম বাছুন';

  @override
  String get transfersTransporter => 'ট্রান্সপোর্টার';

  @override
  String get transfersVehicle => 'গাড়ির নম্বর';

  @override
  String get transfersItem => 'পণ্য';

  @override
  String get transfersQty => 'পরিমাণ';

  @override
  String get transfersChooseItem => 'পণ্য বাছুন';

  @override
  String get transfersRemoveLine => 'এই সারি সরান';

  @override
  String get transfersSend => 'স্টক পাঠান';

  @override
  String get transfersReceive => 'স্টক গ্রহণ করুন';

  @override
  String get transfersCallBack => 'ফেরত নিন';

  @override
  String get transfersReceivedOnLabel => 'প্রাপ্তির তারিখ';

  @override
  String transfersReceivedOn(String date) {
    return '$date তারিখে প্রাপ্ত';
  }

  @override
  String transfersShortNote(String n) {
    return '$n পিস কম। ঘাটতি নথিভুক্ত হয় এবং স্টক থেকে বাদ যায়।';
  }

  @override
  String get transfersErrorsTransferNotInTransit =>
      'এই ট্রান্সফার ইতিমধ্যে গ্রহণ বা ফেরত নেওয়া হয়েছে।';

  @override
  String get transfersErrorsTransferAlreadyReceived =>
      'এটি গ্রহণ করা হয়েছে, তাই ফেরত নেওয়া যাবে না।';

  @override
  String get transfersErrorsReceivedMoreThanSent =>
      'পাঠানোর চেয়ে বেশি গ্রহণ দেখানো হয়েছে।';

  @override
  String get transfersErrorsReceivedBeforeSent =>
      'গ্রহণের তারিখ পাঠানোর তারিখের আগে।';

  @override
  String get transfersErrorsReceiptLineMissing =>
      'প্রতিটি সারির প্রাপ্ত পরিমাণ লিখুন।';

  @override
  String get transfersErrorsItemTwice => 'একটি পণ্য তালিকায় দুবার আছে।';

  @override
  String get transfersErrorsUnknownWarehouse => 'দুটি সাধারণ গুদাম বাছুন।';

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
  String get booksTitle => 'হিসাবের বই';

  @override
  String get booksSubtitle =>
      'নগদ ও ব্যাংকের লেনদেন, কোনো গ্রুপের মাসওয়ারি হিসাব, নগদ ও ব্যাংক থেকে খরচ, আর টাকা কোথা থেকে এল ও কোথায় গেল।';

  @override
  String get booksCash => 'নগদ বই';

  @override
  String get booksBank => 'ব্যাংক বই';

  @override
  String get booksGroup => 'গ্রুপ মাসওয়ারি';

  @override
  String get booksExpense => 'নগদ ও ব্যাংক খরচ';

  @override
  String get booksFlow => 'নগদ প্রবাহ';

  @override
  String get booksShow => 'দেখান';

  @override
  String get booksPickGroup => 'অ্যাকাউন্ট গ্রুপ';

  @override
  String get booksOpening => 'প্রারম্ভিক জের';

  @override
  String get booksReceipts => 'প্রাপ্তি';

  @override
  String get booksPayments => 'প্রদান';

  @override
  String get booksClosing => 'সমাপনী জের';

  @override
  String get booksAccounts => 'অ্যাকাউন্ট';

  @override
  String get booksByDay => 'দিনওয়ারি';

  @override
  String get booksMonth => 'মাস';

  @override
  String get booksDebit => 'ডেবিট';

  @override
  String get booksCredit => 'ক্রেডিট';

  @override
  String get booksExpenseAccount => 'খরচের অ্যাকাউন্ট';

  @override
  String get booksVouchers => 'ভাউচার';

  @override
  String get booksOtherSide => 'এন্ট্রির অপর পাশ';

  @override
  String get booksMoneyIn => 'আসা টাকা';

  @override
  String get booksMoneyOut => 'যাওয়া টাকা';

  @override
  String get booksNet => 'নিট';

  @override
  String get booksTotal => 'মোট';

  @override
  String get booksEmpty => 'এই সময়ে কিছু নেই।';

  @override
  String get booksNoAccounts => 'এই গ্রুপে এখনও কোনো অ্যাকাউন্ট নেই।';

  @override
  String get booksRcm => 'আরসিএম রেজিস্টার';

  @override
  String get booksAdjust => 'বিল থেকে বিল সমন্বয়';

  @override
  String get booksVoucher => 'ভাউচার';

  @override
  String get booksBill => 'মেটানো বিল';

  @override
  String get booksParty => 'পক্ষ';

  @override
  String get booksAmount => 'টাকা';

  @override
  String get booksSupplier => 'সরবরাহকারী';

  @override
  String get booksInvoice => 'সরবরাহকারীর বিল';

  @override
  String get booksTaxable => 'করযোগ্য';

  @override
  String get booksCgst => 'সিজিএসটি';

  @override
  String get booksSgst => 'এসজিএসটি / ইউটিজিএসটি';

  @override
  String get booksIgst => 'আইজিএসটি';

  @override
  String get booksCess => 'সেস';

  @override
  String get booksStatementLink =>
      'See the cash flow statement: operating, investing and financing';

  @override
  String get hubReportsTitle => 'রিপোর্ট';

  @override
  String get hubReportsSubtitle =>
      'প্রতিটি রিপোর্ট এক জায়গায়, কোন প্রশ্নের উত্তর দেয় সেই অনুযায়ী।';

  @override
  String get hubMastersTitle => 'মাস্টার';

  @override
  String get hubMastersSubtitle =>
      'যে রেকর্ডের উপর প্রতিটি বিল ও ভাউচার নির্ভর করে: কী বিক্রি করেন, কার সঙ্গে লেনদেন, দাম ও নিয়ম, স্টোর ও কাউন্টার।';

  @override
  String get hubGroupsMerchandise => 'পণ্য';

  @override
  String get hubGroupsParties => 'পার্টি ও মানুষ';

  @override
  String get hubGroupsCommercial => 'দাম, অফার ও কর';

  @override
  String get hubGroupsOperational => 'স্টোর, কাউন্টার ও নিয়ম';

  @override
  String get hubGroupsSales => 'বিক্রি';

  @override
  String get hubGroupsStock => 'স্টক';

  @override
  String get hubGroupsAccounts => 'হিসাব রিপোর্ট';

  @override
  String get hubGroupsTax => 'কর ও বিধিবদ্ধ';

  @override
  String get hubGroupsAudit => 'যাচাই ও অডিট';

  @override
  String get hubGroupsCustom => 'আপনার নিজের রিপোর্ট';

  @override
  String get hubAboutMerchandise => 'ডিজাইন, সাইজ, রং ও ছবি';

  @override
  String get hubAboutParties => 'গ্রাহক, সরবরাহকারী ও সব খাতা; কর্মী';

  @override
  String get hubAboutCommercial => 'জিনিস কত দামে বিক্রি হয় ও কোন GST লাগে';

  @override
  String get hubAboutOperational =>
      'স্টক কোথায় থাকে এবং কাউন্টার ও নম্বর কীভাবে চলে';

  @override
  String get hubAboutSales => 'কী বিক্রি হলো, কোথায়, কাকে';

  @override
  String get hubAboutStock => 'তাকে কী আছে ও কতদিন পড়ে আছে';

  @override
  String get hubAboutAccounts => 'কার কত পাওনা, লাভ ও খাতা';

  @override
  String get hubAboutTax => 'GST রিটার্ন, বেতন বিধিবদ্ধ ও কর অবচয়';

  @override
  String get hubAboutAudit => 'দেখার মতো ব্যতিক্রম ও কে কী বদলেছে';

  @override
  String get hubAboutCustom => 'নিজের রিপোর্ট বানান, সংরক্ষণ ও সময় ঠিক করুন';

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
  String get exchangeOpen => 'ফেরত বা বদল';

  @override
  String get exchangeTitle => 'এই বিলে ফেরত আসা মাল';

  @override
  String exchangeTaking(num pieces, String number) {
    return '$number থেকে $pieces পিস ফেরত';
  }

  @override
  String get exchangeCredit => 'ক্রেডিট';

  @override
  String get exchangeAdd => 'এই বিলে ফেরত নিন';

  @override
  String exchangeCreditUsed(String number) {
    return '$number-এর বিপরীতে ফেরত';
  }

  @override
  String exchangeCreditLeft(String amount) {
    return '$amount ক্রেডিট বাকি; এটি স্টোর ক্রেডিট থাকবে।';
  }

  @override
  String exchangeDone(String number, String amount) {
    return 'ফেরত $number এই বিল থেকে $amount কমিয়েছে।';
  }

  @override
  String exchangeLeftCode(String amount) {
    return '$amount স্টোর ক্রেডিট বাকি, কোড:';
  }

  @override
  String exchangeReceiptReturned(String number) {
    return 'ফেরত (বিল $number)';
  }

  @override
  String exchangeReceiptCredit(String amount, String code) {
    return 'স্টোর ক্রেডিট $amount, কোড $code';
  }

  @override
  String get inwardTransporter => 'ট্রান্সপোর্টার';

  @override
  String get inwardLrNumber => 'LR নম্বর';

  @override
  String get inwardLrDate => 'LR তারিখ';

  @override
  String get inwardMarkup => 'মার্ক-আপ %';

  @override
  String get inwardMarkupHint => 'খরচ থেকে MRP বসায়';

  @override
  String get inwardRounding => 'MRP গোল করুন';

  @override
  String get inwardRound1 => 'নিকটতম টাকা';

  @override
  String get inwardRound9 => 'শেষে 9 (1,299)';

  @override
  String get inwardRound10 => 'পরের 10';

  @override
  String get inwardRound50 => 'পরের 50';

  @override
  String get inwardCost => 'খরচ';

  @override
  String get inwardMrp => 'MRP';

  @override
  String get inwardMarkupCol => 'মার্ক-আপ';

  @override
  String get inwardMarkupTitle => 'খরচের উপর MRP, খরচের %';

  @override
  String get inwardMarginCol => 'মার্জিন';

  @override
  String get inwardMarginTitle => 'MRP থেকে খরচ পর্যন্ত কম, MRP-র %';

  @override
  String inwardTotals(String pieces, String value) {
    return '$pieces পিস, খরচ $value';
  }

  @override
  String get inwardLastPurchases => 'শেষ ক্রয়';

  @override
  String get inwardPickLine => 'আগের খরচ দেখতে একটি লাইন বাছুন।';

  @override
  String get inwardCurrentMrp => 'বর্তমান MRP';

  @override
  String get inwardInStock => 'স্টকে';

  @override
  String get inwardDate => 'তারিখ';

  @override
  String get inwardNeverBought => 'আগে কেনা হয়নি।';

  @override
  String get inwardPrintLabels => 'এই পিসগুলোর লেবেল ছাপুন';

  @override
  String get inwardDocument => 'চালান';

  @override
  String get inwardState => 'রাজ্য';

  @override
  String get inwardTransport => 'পরিবহন';

  @override
  String get inwardSizeCurve => 'সাইজ অনুযায়ী পিস';

  @override
  String get inwardTotalQty => 'পিস';

  @override
  String get inwardAtCost => 'খরচে';

  @override
  String get inwardAvgMarkup => 'মার্ক-আপ';

  @override
  String get inwardSerials => 'Serial numbers, one for each piece';

  @override
  String get countsTitle => 'স্টক গণনা';

  @override
  String get countsSubtitle =>
      'বারকোড স্ক্যান করে স্টোর গুনুন। অনুমোদনকারী পার্থক্য ও তার মূল্য দেখেন, অনুমোদনে খাতা ঠিক হয়।';

  @override
  String get countsWholeStore => 'পুরো স্টোর';

  @override
  String get countsWhat => 'কী গুনবেন';

  @override
  String get countsByAll => 'স্টোরের সব মাল';

  @override
  String get countsByBrand => 'একটি ব্র্যান্ড';

  @override
  String get countsByCategory => 'একটি শ্রেণি';

  @override
  String get countsByStyleId => 'একটি ডিজাইন';

  @override
  String get countsName => 'নাম';

  @override
  String get countsNamePlaceholder => 'যেমন কুর্তার দেয়াল';

  @override
  String get countsBlind => 'ব্লাইন্ড গণনা (গণনাকারী খাতার সংখ্যা দেখেন না)';

  @override
  String get countsBlindShort => 'ব্লাইন্ড গণনা';

  @override
  String get countsStart => 'গণনা শুরু করুন';

  @override
  String get countsScanHere => 'বারকোড স্ক্যান করুন';

  @override
  String get countsAdd => 'যোগ করুন';

  @override
  String get countsScanHint =>
      'প্রতিটি স্ক্যানে একটি পিস যোগ হয়। পাঁচটির জন্য 5*বারকোড লিখুন, বা নিচের তালিকায় সংখ্যা লিখুন।';

  @override
  String get countsOutOfScope => 'এই গণনায় ছিল না, যোগ হলো';

  @override
  String get countsStatusCounting => 'গণনা চলছে';

  @override
  String get countsStatusSubmitted => 'অনুমোদনের অপেক্ষায়';

  @override
  String get countsStatusApproved => 'অনুমোদিত, খাতা ঠিক করা হয়েছে';

  @override
  String get countsStatusCancelled => 'বাতিল';

  @override
  String get countsJournal => 'স্টক সমন্বয় দেখুন';

  @override
  String get countsPiecesCounted => 'গোনা পিস';

  @override
  String get countsItemsCounted => 'গোনা আইটেম';

  @override
  String get countsInBooks => 'খাতায়';

  @override
  String get countsShort => 'কম (মূল্য)';

  @override
  String get countsExcess => 'বেশি (মূল্য)';

  @override
  String get countsNet => 'নিট পার্থক্য';

  @override
  String get countsBlindNote =>
      'ব্লাইন্ড গণনা: জমা দেওয়ার পর খাতার সংখ্যা দেখা যাবে।';

  @override
  String get countsSubmit => 'গণনা শেষ করুন';

  @override
  String get countsReason => 'পার্থক্যের কারণ';

  @override
  String countsApproveAdjust(num n) {
    return 'অনুমোদন করুন ও $nটি আইটেম ঠিক করুন';
  }

  @override
  String get countsApproveNone => 'অনুমোদন করুন (কোনো পার্থক্য নেই)';

  @override
  String get countsRecount => 'আবার গুনতে ফেরত পাঠান';

  @override
  String get countsWaitingApproval =>
      'মালিক বা অ্যাডমিন পার্থক্য অনুমোদন করেন।';

  @override
  String get countsCancelConfirm =>
      'এই গণনা বাতিল করবেন? খাতায় কিছু বদলাবে না।';

  @override
  String get countsCancel => 'গণনা বাতিল করুন';

  @override
  String get countsOnlyDiff => 'শুধু পার্থক্য থাকা আইটেম দেখান';

  @override
  String get countsItem => 'আইটেম';

  @override
  String get countsCounted => 'গোনা';

  @override
  String get countsDiff => 'পার্থক্য';

  @override
  String get countsValue => 'মূল্য';

  @override
  String get countsNoDiff => 'খাতা থেকে কিছু আলাদা নয়।';

  @override
  String get countsNumber => 'গণনা';

  @override
  String get countsStarted => 'শুরু';

  @override
  String get countsState => 'অবস্থা';

  @override
  String get countsNone => 'এখনও কোনো গণনা নেই।';

  @override
  String get countsErrorsCountClosed => 'এই গণনা আর খোলা নেই।';

  @override
  String get countsErrorsCountNotSubmitted => 'আগে গণনা শেষ করুন।';

  @override
  String get countsErrorsReasonRequired => 'পার্থক্যের কারণ লিখুন।';

  @override
  String get countsErrorsUnknownBarcode => 'এই বারকোডের কোনো আইটেম নেই।';

  @override
  String get countsErrorsNothingToCount =>
      'সেই বাছাইয়ের সঙ্গে কোনো মাল মেলে না।';

  @override
  String get countsErrorsUnknownWarehouse => 'স্টোর বাছুন।';

  @override
  String get countsErrorsTooManyCodes =>
      'ফাইলে ৫,০০০-এর বেশি আলাদা বারকোড আছে। ভাগ করে অংশে আমদানি করুন।';

  @override
  String get countsImportTitle => 'স্ক্যানার ফাইল আমদানি করুন';

  @override
  String get countsImportHelp =>
      'হ্যান্ডহেল্ড স্ক্যানারের টেক্সট ফাইল: প্রতি লাইনে একটি বারকোড, বা বারকোড ও পরিমাণ (\"8901234567890,3\")। একই বারকোড যোগ হয়ে যায়।';

  @override
  String get countsImportMode => 'সংখ্যাগুলো নিয়ে কী করবেন';

  @override
  String get countsImportAdd => 'যা গোনা হয়েছে তাতে যোগ করুন';

  @override
  String get countsImportReplace => 'এই বারকোডগুলোর গণনা বদলান';

  @override
  String get countsImportChoose => 'ফাইল বেছে নিন';

  @override
  String get countsImportReading => 'পড়ছে...';

  @override
  String get countsImportTooBig => 'এই ফাইল খুব বড় (২ এমবির বেশি)।';

  @override
  String countsImportDone(num matched, String pieces) {
    String _temp0 = intl.Intl.pluralLogic(
      matched,
      locale: localeName,
      other: '$matchedটি পণ্য গোনা হয়েছে',
      one: '$matchedটি পণ্য গোনা হয়েছে',
    );
    return '$_temp0, $pieces পিস';
  }

  @override
  String countsImportExtra(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$nটি পণ্য এই গণনার তালিকায় ছিল না, যোগ করা হয়েছে।',
      one: '$nটি পণ্য এই গণনার তালিকায় ছিল না, যোগ করা হয়েছে।',
    );
    return '$_temp0';
  }

  @override
  String countsImportUnknown(num n, String list) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$nটি কোড কোনো পণ্য নয়: $list',
      one: '$nটি কোড কোনো পণ্য নয়: $list',
    );
    return '$_temp0';
  }

  @override
  String countsImportSkipped(num n, String list) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$nটি লাইন পড়া যায়নি (লাইন $list)',
      one: '$nটি লাইন পড়া যায়নি (লাইন $list)',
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
  String get stockTitle => 'স্টক সারাংশ';

  @override
  String stockSubtitle(String method) {
    return 'প্রতিটি পণ্যের পরিমাণ ও মূল্য। $method পদ্ধতিতে মূল্যায়ন।';
  }

  @override
  String get stockMethodAverage => 'চলমান গড়';

  @override
  String get stockMethodFifo => 'FIFO (আগে এলে আগে যায়)';

  @override
  String get stockWarehouse => 'গুদাম';

  @override
  String get stockAllWarehouses => 'সব গুদাম';

  @override
  String get stockQty => 'পরিমাণ';

  @override
  String get stockRate => 'দর';

  @override
  String get stockValue => 'মূল্য';

  @override
  String get stockTotalValue => 'মোট স্টকের মূল্য';

  @override
  String get stockBelowReorder => 'পুনরায় অর্ডার স্তরের নিচে';

  @override
  String get stockReorderTitle => 'পুনরায় অর্ডারের পণ্য';

  @override
  String get stockReorderEmpty => 'কোনো পণ্য পুনরায় অর্ডার স্তরের নিচে নেই।';

  @override
  String get stockSuggested => 'প্রস্তাবিত অর্ডার';

  @override
  String stockLedgerTitle(String item) {
    return 'স্টক খতিয়ান: $item';
  }

  @override
  String get stockIn => 'আগত';

  @override
  String get stockOut => 'নির্গত';

  @override
  String get stockSourceStockJournal => 'স্টক জার্নাল';

  @override
  String get stockSourceGrn => 'মাল প্রাপ্তি';

  @override
  String get stockSourcePurchaseBill => 'ক্রয় বিল';

  @override
  String get stockSourcePurchaseReturn => 'ক্রয় ফেরত';

  @override
  String get stockNegativeWarning =>
      'একটি পণ্যের স্টক শূন্যের নিচে গেছে। কোনো ক্রয় এন্ট্রি বাদ পড়েছে কিনা দেখুন।';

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
  String get sjTitle => 'স্টক জার্নাল';

  @override
  String get sjSubtitle =>
      'প্রারম্ভিক স্টক, গণনার পর সমন্বয়, গুদামের মধ্যে স্থানান্তর এবং খরচ।';

  @override
  String get sjNew => 'নতুন স্টক জার্নাল';

  @override
  String get sjKindsOpening => 'প্রারম্ভিক স্টক';

  @override
  String get sjKindsAdjustment => 'সমন্বয়';

  @override
  String get sjKindsTransfer => 'স্থানান্তর';

  @override
  String get sjKindsIssue => 'খরচ / ব্যবহার';

  @override
  String get sjKindHintsOpening =>
      'হিসাব শুরুর সময় আপনার কাছে থাকা স্টক। পরিমাণ ও দাম দিন।';

  @override
  String get sjKindHintsAdjustment =>
      'গণনার পর স্টক ঠিক করুন: পরিমাণ যোগ বা বাদ দিন।';

  @override
  String get sjKindHintsTransfer => 'গুদামের মধ্যে মাল বর্তমান দামে সরান।';

  @override
  String get sjKindHintsIssue =>
      'ব্যবসায় খরচ হওয়া মাল (নমুনা, নিজের ব্যবহার, উৎপাদন)।';

  @override
  String get sjDirection => 'যোগ / বাদ';

  @override
  String get sjAdd => 'যোগ';

  @override
  String get sjRemove => 'বাদ';

  @override
  String get sjToWarehouse => 'এই গুদামে';

  @override
  String get sjBatch => 'ব্যাচ';

  @override
  String get sjExpiry => 'মেয়াদ';

  @override
  String get sjPost => 'স্টক জার্নাল পোস্ট করুন';

  @override
  String get sjErrorsRateRequired => 'প্রারম্ভিক স্টকের দাম দিন।';

  @override
  String get sjErrorsServiceHasNoStock => 'পরিষেবার স্টক হয় না।';

  @override
  String get sjErrorsTransferNeedsTwoWarehouses => 'দুটি আলাদা গুদাম বেছে নিন।';

  @override
  String get sjErrorsBatchRequired => 'এই পণ্য ব্যাচ রাখে: ব্যাচ নম্বর দিন।';

  @override
  String get sjErrorsQtyMustBePositive => 'পরিমাণ শূন্যের বেশি হতে হবে।';

  @override
  String get purchaseSupplier => 'সরবরাহকারী';

  @override
  String get purchaseChooseSupplier => 'সরবরাহকারী বেছে নিন…';

  @override
  String get purchaseItem => 'পণ্য';

  @override
  String get purchaseChooseItem => 'পণ্য বেছে নিন…';

  @override
  String get purchaseQty => 'পরিমাণ';

  @override
  String get purchaseRate => 'দর';

  @override
  String get purchaseDiscount => 'ছাড়';

  @override
  String get purchaseGst => 'জিএসটি %';

  @override
  String get purchaseAmount => 'অঙ্ক';

  @override
  String get purchaseTaxable => 'করযোগ্য মূল্য';

  @override
  String get purchaseTotal => 'মোট';

  @override
  String get purchaseStatus => 'অবস্থা';

  @override
  String get purchaseStatusesOpen => 'খোলা';

  @override
  String get purchaseStatusesPartial => 'আংশিক এসেছে';

  @override
  String get purchaseStatusesReceived => 'এসেছে';

  @override
  String get purchaseStatusesClosed => 'বন্ধ';

  @override
  String get purchaseStatusesCancelled => 'বাতিল';

  @override
  String get purchaseStatusesPosted => 'পোস্ট হয়েছে';

  @override
  String get purchaseStatusesBilled => 'বিল হয়েছে';

  @override
  String get purchaseOrdersTitle => 'ক্রয় অর্ডার';

  @override
  String get purchaseOrdersSubtitle =>
      'সরবরাহকারীর কাছে কী অর্ডার দিয়েছেন আর কতটা এসেছে।';

  @override
  String get purchaseOrdersNew => 'নতুন ক্রয় অর্ডার';

  @override
  String get purchaseOrdersExpectedOn => 'প্রত্যাশিত তারিখ';

  @override
  String get purchaseOrdersOrdered => 'অর্ডার';

  @override
  String get purchaseOrdersReceived => 'এসেছে';

  @override
  String get purchaseOrdersBilled => 'বিল হয়েছে';

  @override
  String get purchaseOrdersReceive => 'মাল গ্রহণ করুন';

  @override
  String get purchaseOrdersBill => 'বিল লিখুন';

  @override
  String get purchaseOrdersClose => 'অর্ডার বন্ধ করুন';

  @override
  String get purchaseReceiptsTitle => 'ইনওয়ার্ড চালান';

  @override
  String get purchaseReceiptsSubtitle =>
      'আসা মাল (GRN)। প্রাপ্তিতে স্টক বাড়ে; বিল পরে আসে।';

  @override
  String get purchaseReceiptsNew => 'নতুন ইনওয়ার্ড চালান';

  @override
  String get purchaseReceiptsChallan => 'সরবরাহকারীর চালান নং';

  @override
  String get purchaseReceiptsBill => 'বিল লিখুন';

  @override
  String purchaseReceiptsFromOrder(String number) {
    return 'অর্ডার $number-এর বিপরীতে';
  }

  @override
  String get purchaseBillsTitle => 'ক্রয় বিল';

  @override
  String get purchaseBillsSubtitle =>
      'সরবরাহকারীর ইনভয়েস। প্রতিটি বিল ক্রয়, ইনপুট জিএসটি এবং সরবরাহকারীর খাতায় পোস্ট হয়।';

  @override
  String get purchaseBillsNew => 'নতুন ক্রয় বিল';

  @override
  String get purchaseBillsInvoiceNo => 'সরবরাহকারীর ইনভয়েস নং';

  @override
  String get purchaseBillsInvoiceDate => 'সরবরাহকারীর ইনভয়েসের তারিখ';

  @override
  String get purchaseBillsPostingDate => 'পোস্টিংয়ের তারিখ';

  @override
  String get purchaseBillsDueOn => 'পরিশোধের তারিখ';

  @override
  String get purchaseBillsReverseCharge => 'রিভার্স চার্জ (কর আমরা দিই)';

  @override
  String get purchaseBillsReturn => 'মাল ফেরত দিন';

  @override
  String get purchaseBillsReturned => 'ফেরত দেওয়া';

  @override
  String get purchaseBillsPost => 'বিল পোস্ট করুন';

  @override
  String purchaseBillsRateWarning(String line) {
    return 'লাইন $line-এ বিলের দর মাল প্রাপ্তি থেকে আলাদা। স্টক প্রাপ্তির দরেই থাকে।';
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
  String get purchaseReturnsTitle => 'ক্রয় ফেরত';

  @override
  String get purchaseReturnsSubtitle =>
      'সরবরাহকারীকে ফেরত পাঠানো মাল (ডেবিট নোট)।';

  @override
  String get purchaseReturnsNew => 'মাল ফেরত দিন';

  @override
  String get purchaseReturnsReason => 'কারণ';

  @override
  String get purchaseReturnsPost => 'ডেবিট নোট পোস্ট করুন';

  @override
  String purchaseReturnsBillNo(String number) {
    return 'বিল $number-এর বিপরীতে';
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
      'Sundry Creditors-এর অধীনের খাতা বেছে নিন।';

  @override
  String get purchaseErrorsUnknownSupplier => 'সরবরাহকারী বেছে নিন।';

  @override
  String get purchaseErrorsOverReceipt => 'এটি অর্ডারে বাকির চেয়ে বেশি।';

  @override
  String get purchaseErrorsOverBilling =>
      'এটি এসে পৌঁছানো ও এখনো বিল না হওয়া মালের চেয়ে বেশি।';

  @override
  String get purchaseErrorsOverReturn =>
      'এটি বিল হওয়া ও এখনো ফেরত না দেওয়া মালের চেয়ে বেশি।';

  @override
  String get purchaseErrorsDuplicateSupplierInvoice =>
      'এই সরবরাহকারীর ইনভয়েস আগেই লেখা হয়েছে।';

  @override
  String get purchaseErrorsBillHasReturns =>
      'আগে এই বিলের বিপরীতে ফেরতগুলো বাতিল করুন।';

  @override
  String get purchaseErrorsReceiptIsBilled =>
      'এই প্রাপ্তির বিল হয়ে গেছে; আগে বিল বাতিল করুন।';

  @override
  String get purchaseErrorsOrderHasReceipts =>
      'এই অর্ডারে মাল এসেছে; এটি বন্ধ করুন।';

  @override
  String get purchaseErrorsOrderNotOpen => 'এই অর্ডার বন্ধ।';

  @override
  String get purchaseErrorsInvoiceAfterPostingDate =>
      'সরবরাহকারীর ইনভয়েসের তারিখ পোস্টিংয়ের তারিখের পরে হতে পারে না।';

  @override
  String get purchaseErrorsNoLines => 'অন্তত একটি লাইন যোগ করুন।';

  @override
  String get purchaseErrorsItemArchived => 'একটি পণ্য আর্কাইভ করা।';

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
  String get purchaseReadButton => 'বিল পড়ুন';

  @override
  String get purchaseReadHint =>
      'সরবরাহকারীর বিলের ছবি বা PDF: ফর্ম পূরণ হয়ে যাবে, আপনি যাচাই করুন।';

  @override
  String get purchaseReadReading => 'বিল পড়া হচ্ছে…';

  @override
  String get purchaseReadDone =>
      'বিল থেকে পূরণ হয়েছে। সংরক্ষণের আগে প্রতিটি লাইন দেখে নিন।';

  @override
  String purchaseReadUnmatched(String items) {
    return 'এগুলোর জন্য পণ্য বেছে নিন: $items।';
  }

  @override
  String get purchaseReadDemo =>
      'স্বয়ংক্রিয় পড়া চালু নেই; বিলটি নিজে লিখুন।';

  @override
  String get purchaseReadNone => 'এই বিলটি পড়া গেল না; নিজে লিখুন।';

  @override
  String get inventorySettingsTitle => 'মালের সেটিংস';

  @override
  String get inventorySettingsValuation => 'স্টক মূল্যায়ন পদ্ধতি';

  @override
  String get inventorySettingsValuationHint =>
      'ব্যবহৃত ও অবশিষ্ট স্টকের মূল্য কীভাবে হিসাব হবে। বদলালে শুরু থেকে সব স্টকের মূল্য আবার হিসাব হয়।';

  @override
  String get inventorySettingsWarehouses => 'গুদাম';

  @override
  String get inventorySettingsAddWarehouse => 'গুদাম যোগ করুন';

  @override
  String get inventorySettingsWarehouseName => 'গুদামের নাম';

  @override
  String get inventorySettingsDefault => 'প্রধান';

  @override
  String get inventorySettingsNameTaken => 'এই নামের গুদাম আগে থেকেই আছে।';

  @override
  String get salesCustomer => 'গ্রাহক';

  @override
  String get salesChooseCustomer => 'গ্রাহক বেছে নিন…';

  @override
  String get salesPlaceOfSupply => 'সরবরাহের স্থান';

  @override
  String get salesExport => 'রপ্তানি';

  @override
  String get salesSez => 'SEZ গ্রাহক';

  @override
  String get salesLut => 'LUT-এর অধীনে (কর ছাড়া)';

  @override
  String get salesStatusesDelivered => 'পৌঁছে দেওয়া';

  @override
  String get salesStatusesInvoiced => 'ইনভয়েস হয়েছে';

  @override
  String get salesStatusesAccepted => 'গৃহীত';

  @override
  String get salesStatusesDeclined => 'প্রত্যাখ্যাত';

  @override
  String get salesStatusesConverted => 'রূপান্তরিত';

  @override
  String get salesStatusesExpired => 'মেয়াদোত্তীর্ণ';

  @override
  String get salesOrdersTitle => 'বিক্রয় অর্ডার';

  @override
  String get salesOrdersSubtitle => 'গ্রাহকরা কী অর্ডার দিয়েছেন আর কতটা গেছে।';

  @override
  String get salesOrdersNew => 'নতুন বিক্রয় অর্ডার';

  @override
  String get salesOrdersDeliverBy => 'পৌঁছানোর তারিখ';

  @override
  String get salesOrdersCustomerRef => 'গ্রাহকের PO নং';

  @override
  String get salesOrdersOrdered => 'অর্ডার';

  @override
  String get salesOrdersDelivered => 'পৌঁছে দেওয়া';

  @override
  String get salesOrdersInvoiced => 'ইনভয়েস হয়েছে';

  @override
  String get salesOrdersDeliver => 'মাল পাঠান';

  @override
  String get salesOrdersInvoice => 'ইনভয়েস তৈরি করুন';

  @override
  String get salesOrdersClose => 'অর্ডার বন্ধ করুন';

  @override
  String get salesDeliveriesPackOverride => 'Send before packing';

  @override
  String get salesDeliveriesPackOverrideReason =>
      'Why is it going out before it is packed?';

  @override
  String get salesDeliveriesTitle => 'ডেলিভারি চালান';

  @override
  String get salesDeliveriesSubtitle =>
      'ইনভয়েসের আগে (বা ছাড়া) পাঠানো মাল। ডেলিভারিতে স্টক কমে।';

  @override
  String get salesDeliveriesNew => 'নতুন ডেলিভারি চালান';

  @override
  String get salesDeliveriesInvoice => 'ইনভয়েস তৈরি করুন';

  @override
  String salesDeliveriesFromOrder(String number) {
    return 'অর্ডার $number-এর বিপরীতে';
  }

  @override
  String get salesDeliveriesReason => 'কারণ';

  @override
  String get salesDeliveriesValue => 'মূল্য';

  @override
  String get salesDeliveriesTransporter => 'পরিবহনকারী';

  @override
  String get salesDeliveriesVehicleNo => 'গাড়ির নং';

  @override
  String get salesDeliveriesPrint => 'চালান প্রিন্ট (3 কপি)';

  @override
  String salesDeliveriesInvoiceBy(String date) {
    return '$date-এর মধ্যে ইনভয়েস';
  }

  @override
  String salesDeliveriesReturnsMade(num count, String dates) {
    return 'মাল $count বার ফেরত এসেছে: $dates';
  }

  @override
  String get salesDeliveriesTakeBack => 'মাল ফেরত নিন';

  @override
  String get salesDeliveriesStillOut => 'এখনও বাইরে';

  @override
  String get salesDeliveriesCameBack => 'ফেরত এসেছে';

  @override
  String get salesDeliveriesSaveReturn => 'ফেরত সংরক্ষণ করুন';

  @override
  String get salesDeliveriesNewApproval => 'নতুন অনুমোদন মেমো';

  @override
  String get salesDeliveriesReasonsSupply => 'সরবরাহ, ইনভয়েস পরে';

  @override
  String get salesDeliveriesReasonsApproval => 'অনুমোদনে বিক্রি';

  @override
  String get salesDeliveriesReasonsJobWork => 'জব ওয়ার্ক';

  @override
  String get salesDeliveriesReasonsNotSupply =>
      'সরবরাহ নয় (নিজের ব্যবহার, মেরামত)';

  @override
  String get salesDeliveriesReasonsLots => 'কিস্তিতে সরবরাহ';

  @override
  String get salesDeliveriesReasonsExhibition => 'প্রদর্শনী বা মেলা';

  @override
  String get salesDeliveriesReasonsOther => 'অন্যান্য';

  @override
  String get salesDeliveriesReasonsSample => 'স্যাম্পল';

  @override
  String get salesDeliveriesReasonHintsSupply =>
      'মাল বিক্রি হয়েছে; ট্যাক্স ইনভয়েস পরে।';

  @override
  String get salesDeliveriesReasonHintsApproval =>
      'গ্রাহক যা বিকোয় তা রাখেন। ছয় মাসের মধ্যে ইনভয়েস করুন বা মাল ফেরত নিন।';

  @override
  String get salesDeliveriesReasonHintsJobWork =>
      'প্রক্রিয়াকরণের জন্য পাঠানো; মাল ফেরত আসবে।';

  @override
  String get salesDeliveriesReasonHintsNotSupply =>
      'বিক্রি ছাড়া মাল যায়, তাই ট্যাক্স দেখানো হয় না।';

  @override
  String get salesDeliveriesReasonHintsLots => 'একটি সরবরাহ কয়েক কিস্তিতে।';

  @override
  String get salesDeliveriesReasonHintsExhibition =>
      'প্রদর্শনীতে দেখানো; না বিকোনো মাল ফেরত আসবে।';

  @override
  String get salesDeliveriesReasonHintsOther => 'মালের অন্য কোনো চলাচল।';

  @override
  String get salesDeliveriesReasonHintsSample =>
      'দেখানো বা পরখ করার জন্য পাঠানো; বিক্রি নয়, তাই কর দেখানো হয় না। না রাখা পিস ফেরতে ফিরে আসে।';

  @override
  String get salesInvoicesTitle => 'বিক্রয় ইনভয়েস';

  @override
  String get salesInvoicesSubtitle =>
      'কর ইনভয়েস। প্রতিটি ইনভয়েস বিক্রয়, আউটপুট জিএসটি এবং গ্রাহকের খাতায় পোস্ট হয়।';

  @override
  String get salesInvoicesNew => 'নতুন ইনভয়েস';

  @override
  String get salesInvoicesDueOn => 'পরিশোধের তারিখ';

  @override
  String get salesInvoicesPost => 'ইনভয়েস সংরক্ষণ করুন';

  @override
  String get salesInvoicesPrint => 'প্রিন্ট';

  @override
  String get salesInvoicesCreditNote => 'ক্রেডিট নোট / ফেরত';

  @override
  String get salesInvoicesReturned => 'ফেরত এসেছে';

  @override
  String salesInvoicesWarningsCreditLimitExceeded(String detail) {
    return 'এতে গ্রাহক ধারের সীমা ছাড়িয়ে যান ($detail বাকি)।';
  }

  @override
  String salesInvoicesWarningsEwayBillRequired(String detail) {
    return '$detail-এর মাল: সরানোর আগে ই-ওয়ে বিল লাগবে।';
  }

  @override
  String salesInvoicesWarningsMissingHsn(String lineNo) {
    return 'লাইন $lineNo-এ HSN কোড নেই; কর ইনভয়েসে এটি লাগে।';
  }

  @override
  String get salesInvoicesWarningsNegativeStock =>
      'কিছু স্টক শূন্যের নিচে গেছে। কোনো ক্রয় এন্ট্রি বাদ পড়েছে কিনা দেখুন।';

  @override
  String salesInvoicesWarningsOverdueBills(String days) {
    return 'এই গ্রাহকের একটি বিল $days দিন বকেয়া।';
  }

  @override
  String get salesInvoicesPackingSlip => 'Packing slip';

  @override
  String get salesCreditNotesTitle => 'ক্রেডিট নোট';

  @override
  String get salesCreditNotesSubtitle => 'বিক্রয় ফেরত ও বিক্রির পর দাম কমানো।';

  @override
  String get salesCreditNotesNew => 'ক্রেডিট নোট';

  @override
  String get salesCreditNotesReason => 'কারণ';

  @override
  String get salesCreditNotesGoodsReturned => 'মাল স্টকে ফিরে এসেছে';

  @override
  String get salesCreditNotesPriceReduction => 'শুধু দাম কমানো (মাল ফেরত নয়)';

  @override
  String get salesCreditNotesCreditRate => 'প্রতি একক ক্রেডিট';

  @override
  String get salesCreditNotesPost => 'ক্রেডিট নোট পোস্ট করুন';

  @override
  String salesCreditNotesAgainstInvoice(String number) {
    return 'ইনভয়েস $number-এর বিপরীতে';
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
      'Sundry Debtors-এর অধীনের খাতা বেছে নিন।';

  @override
  String get salesErrorsUnknownCustomer => 'গ্রাহক বেছে নিন।';

  @override
  String get salesErrorsOverDelivery => 'এটি অর্ডারে বাকির চেয়ে বেশি।';

  @override
  String get salesErrorsOverInvoicing =>
      'এটি পাঠানো ও এখনো ইনভয়েস না হওয়া মালের চেয়ে বেশি।';

  @override
  String get salesErrorsOverReturn => 'যা বাইরে আছে তার চেয়ে বেশি ফেরত আসছে।';

  @override
  String get salesErrorsInvoiceHasCreditNotes =>
      'আগে এই ইনভয়েসের বিপরীতে ক্রেডিট নোট বাতিল করুন।';

  @override
  String get salesErrorsDeliveryIsInvoiced =>
      'এই চালানের ইনভয়েস হয়ে গেছে; আগে ইনভয়েস বাতিল করুন।';

  @override
  String get salesErrorsOrderHasDeliveries =>
      'এই অর্ডারে মাল গেছে; এটি বন্ধ করুন।';

  @override
  String get salesErrorsCancelIrnFirst => 'আগে ই-ইনভয়েস (IRN) বাতিল করুন।';

  @override
  String get salesErrorsCreditAboveInvoiceRate =>
      'ক্রেডিট ইনভয়েসের দরের বেশি হতে পারে না।';

  @override
  String get salesErrorsRateRequired => 'প্রতি একক ক্রেডিট দিন।';

  @override
  String get salesErrorsQuotationNotOpen =>
      'এই কোটেশন আগেই রূপান্তরিত বা বন্ধ।';

  @override
  String get salesErrorsQuotationConverted =>
      'এই কোটেশন রূপান্তরিত হয়েছে; আগে এর থেকে তৈরি অর্ডার বা ইনভয়েস বাতিল করুন।';

  @override
  String get salesErrorsQuotationCustomerMismatch =>
      'এই কোটেশন অন্য গ্রাহকের জন্য।';

  @override
  String get salesErrorsValidUntilBeforeDate =>
      '“পর্যন্ত বৈধ” কোটেশনের তারিখের আগে হতে পারে না।';

  @override
  String get salesErrorsCancelEwbFirst => 'আগে ই-ওয়ে বিল বাতিল করুন।';

  @override
  String get salesErrorsGstr1FiledForPeriod =>
      'এই মাসের GSTR-1 আগেই দাখিল হয়েছে। চলতি মাসের তারিখ দিন, বা জিএসটি পোর্টালে সংশোধন করুন।';

  @override
  String get salesErrorsAdvanceMoreThanTotal =>
      'অগ্রিম মোট টাকার বেশি হতে পারে না।';

  @override
  String get salesErrorsDeliveryHasReturns =>
      'এই চালানে মাল ফেরত এসেছে, তাই বাতিল করা যাবে না।';

  @override
  String get salesErrorsReturnBeforeChallan =>
      'ফেরতের তারিখ চালানের তারিখের আগে।';

  @override
  String get salesErrorsDeliveryCancelled => 'এই চালান বাতিল।';

  @override
  String get salesErrorsUnknownDeliveryLine => 'এই লাইনটি এই চালানে নেই।';

  @override
  String get salesErrorsCreditBlocked =>
      'এই বিক্রি গ্রাহককে ক্রেডিট সীমার উপরে নিয়ে যায়, এবং তাদের অ্যাকাউন্ট ব্লকে রাখা।';

  @override
  String get salesErrorsOverdueBlocked =>
      'এই গ্রাহকের একটি বিল অনুমোদিত সময়ের বেশি বকেয়া, এবং তাদের অ্যাকাউন্ট ব্লকে রাখা।';

  @override
  String get salesErrorsOverrideNotAllowed =>
      'শুধু মালিক বা অ্যাডমিন ক্রেডিট ব্লক ওভাররাইড করতে পারেন।';

  @override
  String get salesErrorsNotAnAgent =>
      'দালাল বা এজেন্ট হিসেবে চিহ্নিত খাতা বাছুন।';

  @override
  String get salesErrorsUnknownSalesman =>
      'আপনার কর্মীদের মধ্যে থেকে সেলসম্যান বাছুন।';

  @override
  String get salesErrorsUnknownOrder => 'সেই অর্ডার পাওয়া যায়নি।';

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
  String get salesQuotationsTitle => 'কোটেশন';

  @override
  String get salesQuotationsSubtitle =>
      'গ্রাহকদের জন্য দামের প্রস্তাব। রূপান্তরের আগে স্টক বা হিসাবে প্রভাব নেই।';

  @override
  String get salesQuotationsNew => 'নতুন কোটেশন';

  @override
  String get salesQuotationsSave => 'কোটেশন সংরক্ষণ';

  @override
  String get salesQuotationsValidUntil => 'পর্যন্ত বৈধ';

  @override
  String get salesQuotationsToOrder => 'অর্ডারে রূপান্তর';

  @override
  String get salesQuotationsToInvoice => 'ইনভয়েসে রূপান্তর';

  @override
  String get salesQuotationsAccept => 'গৃহীত হিসেবে চিহ্নিত করুন';

  @override
  String get salesQuotationsDecline => 'প্রত্যাখ্যাত হিসেবে চিহ্নিত করুন';

  @override
  String get salesQuotationsPrint => 'প্রিন্ট / PDF';

  @override
  String salesQuotationsConvertedTo(String kind) {
    String _temp0 = intl.Intl.selectLogic(kind, {
      'order': 'অর্ডারে',
      'other': 'ইনভয়েসে',
    });
    return '$_temp0 রূপান্তরিত';
  }

  @override
  String salesQuotationsFromQuotation(String number) {
    return 'কোটেশন $number থেকে';
  }

  @override
  String get salesQuotationsTerms => 'শর্তাবলি';

  @override
  String get salesProformasTitle => 'প্রোফর্মা ইনভয়েস';

  @override
  String get salesProformasSubtitle =>
      'মাল পাঠানোর আগে পেমেন্ট বা অগ্রিম চান। ইনভয়েস পর্যন্ত ট্যাক্স বা স্টকে প্রভাব নেই।';

  @override
  String get salesProformasNew => 'নতুন প্রোফর্মা ইনভয়েস';

  @override
  String get salesProformasSave => 'প্রোফর্মা সংরক্ষণ করুন';

  @override
  String get salesProformasAdvanceDue => 'চাওয়া অগ্রিম';

  @override
  String get salesProformasAdvanceHint => 'পুরো টাকা চাইতে খালি রাখুন';

  @override
  String get salesApprovalsTitle => 'অনুমোদনে পাঠানো মাল';

  @override
  String get salesApprovalsSubtitle =>
      'যে অনুমোদন মেমোর মাল এখনও গ্রাহকের কাছে। না বিকোনো মাল ফেরত নিন; বাকিটা ছয় মাসের মধ্যে ইনভয়েস করুন।';

  @override
  String salesApprovalsSummary(num count, String value) {
    return '$countটি মেমো খোলা, মূল্য $value';
  }

  @override
  String get salesApprovalsDaysOut => 'বাইরে দিন';

  @override
  String salesApprovalsDaysLeft(num days) {
    return '$days দিন বাকি';
  }

  @override
  String get salesApprovalsEmpty => 'অনুমোদনে কোনো মাল বাইরে নেই।';

  @override
  String get salesOverrideCredit => 'অনুমতি দিয়ে সংরক্ষণ করুন';

  @override
  String get salesSamplesTitle => 'বাইরে থাকা স্যাম্পল';

  @override
  String get salesSamplesSubtitle =>
      'পক্ষগুলোকে পাঠানো কিন্তু এখনও ফেরত না আসা স্যাম্পল। এগুলো বিক্রি নয়, কর লাগে না। যা রাখা হবে না তা ফেরত নিন।';

  @override
  String salesSamplesSummary(num count, String pieces) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$countটি চালান',
      one: '$countটি চালান',
    );
    return '$_temp0 এ $pieces পিস এখনও বাইরে';
  }

  @override
  String get salesSamplesNew => 'নতুন স্যাম্পল চালান';

  @override
  String get salesSamplesEmpty => 'কোনো স্যাম্পল বাইরে নেই।';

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
  String get einvoiceTitle => 'ই-ইনভয়েস';

  @override
  String get einvoiceStatusNotRequired => 'প্রয়োজন নেই';

  @override
  String get einvoiceStatusPending => 'IRN বাকি';

  @override
  String get einvoiceStatusGenerated => 'IRN তৈরি';

  @override
  String get einvoiceStatusCancelled => 'IRN বাতিল';

  @override
  String get einvoiceStatusFailed => 'IRN ব্যর্থ';

  @override
  String get einvoiceGenerate => 'IRN তৈরি করুন';

  @override
  String get einvoiceCancel => 'IRN বাতিল করুন';

  @override
  String get einvoiceCancelHint => 'IRN তৈরির 24 ঘণ্টার মধ্যেই বাতিল করা যায়।';

  @override
  String get einvoiceReasons1 => 'ডুপ্লিকেট';

  @override
  String get einvoiceReasons2 => 'ডেটা এন্ট্রির ভুল';

  @override
  String get einvoiceReasons3 => 'অর্ডার বাতিল';

  @override
  String get einvoiceReasons4 => 'অন্যান্য';

  @override
  String get einvoiceRemark => 'মন্তব্য';

  @override
  String get einvoiceIrn => 'IRN';

  @override
  String get einvoiceAckNo => 'প্রাপ্তিস্বীকার নং';

  @override
  String get einvoiceAckDate => 'প্রাপ্তিস্বীকার তারিখ';

  @override
  String get einvoiceSimulator =>
      'টেস্ট মোড: জিএসটি প্রদানকারী যুক্ত না হওয়া পর্যন্ত IRN বিল্ট-ইন সিমুলেটর থেকে আসে।';

  @override
  String get einvoiceErrorsEinvoiceBuyerGstinRequired =>
      'গ্রাহকের জিএসটিআইএন নেই; ই-ইনভয়েস শুধু নিবন্ধিত ক্রেতা ও রপ্তানির জন্য।';

  @override
  String get einvoiceErrorsEinvoiceInvalidDocNumber =>
      'এই ইনভয়েস নম্বর IRP-এর জন্য বৈধ নয়।';

  @override
  String get einvoiceErrorsEinvoiceInvalidPincode =>
      'গ্রাহক ও আপনার শাখার বৈধ পিন কোড দিন।';

  @override
  String get einvoiceErrorsEinvoiceAddressRequired =>
      'গ্রাহক ও আপনার শাখার ঠিকানা দিন।';

  @override
  String get einvoiceErrorsEinvoiceInvalidHsn =>
      'প্রতিটি পণ্যের HSN কোড লাগবে।';

  @override
  String get einvoiceErrorsEinvoiceTotalsMismatch => 'যোগফল মিলছে না।';

  @override
  String get einvoiceErrorsBranchGstinRequired =>
      'আগে আপনার শাখার জিএসটিআইএন দিন।';

  @override
  String get einvoiceErrorsDuplicateIrn => 'IRP-এ এই ইনভয়েস আগে থেকেই আছে।';

  @override
  String get einvoiceErrorsIrnCancelWindowPassed =>
      'এই IRN বাতিলের 24 ঘণ্টা পেরিয়ে গেছে। এর বদলে ক্রেডিট নোট দিন।';

  @override
  String get einvoiceErrorsIrnAlreadyGenerated => 'IRN আগেই তৈরি হয়েছে।';

  @override
  String get einvoiceErrorsCancelEwbFirst => 'আগে ই-ওয়ে বিল বাতিল করুন।';

  @override
  String get einvoiceErrorsProviderOutcomeUncertain =>
      'The provider may have accepted this request. Sending again is blocked. Check the submission review list and verify the provider status.';

  @override
  String get einvoiceErrorsProviderResourceAlreadyAccepted =>
      'The provider already accepted a different version of this operation. Reconcile its reference before trying another submission.';

  @override
  String get ewbTitle => 'ই-ওয়ে বিল';

  @override
  String get ewbGenerate => 'ই-ওয়ে বিল তৈরি করুন';

  @override
  String get ewbVehicleNo => 'গাড়ির নং';

  @override
  String get ewbDistance => 'দূরত্ব (কিমি)';

  @override
  String get ewbNumber => 'EWB নং';

  @override
  String get ewbValidUpto => 'পর্যন্ত বৈধ';

  @override
  String get ewbErrorsInvalidVehicleNo =>
      'এটি গাড়ির নম্বর মনে হচ্ছে না (যেমন WB02AB1234)।';

  @override
  String get ewbErrorsInvalidDistance => 'দূরত্ব কিমিতে দিন।';

  @override
  String get ewbErrorsEwbExtensionWindow =>
      'ই-ওয়ে বিলের মেয়াদ শেষের 8 ঘণ্টা আগে থেকে 8 ঘণ্টা পর পর্যন্তই বাড়ানো যায়।';

  @override
  String get ewbErrorsEwbCancelWindowPassed =>
      'এই ই-ওয়ে বিল বাতিলের 24 ঘণ্টা পেরিয়ে গেছে।';

  @override
  String get ewbErrorsEwbExpired =>
      'এই ই-ওয়ে বিলের মেয়াদ শেষ; মেয়াদ বাড়ান।';

  @override
  String get ewbErrorsNoActiveEwb => 'এই ইনভয়েসে কোনো সক্রিয় ই-ওয়ে বিল নেই।';

  @override
  String get ewbErrorsEwbAlreadyGenerated =>
      'এই ইনভয়েসে ই-ওয়ে বিল আগে থেকেই সক্রিয়।';

  @override
  String get ewbErrorsInvalidPincode => '6 অঙ্কের পিন কোড দিন।';

  @override
  String get ewbErrorsProviderOutcomeUncertain =>
      'The provider may have accepted this request. Sending again is blocked. Check the submission review list and verify the provider status.';

  @override
  String get ewbErrorsProviderResourceAlreadyAccepted =>
      'The provider already accepted a different version of this operation. Reconcile its reference before trying another submission.';

  @override
  String get ewbStatusActive => 'সক্রিয়';

  @override
  String get ewbStatusCancelled => 'বাতিল';

  @override
  String get ewbChangeVehicle => 'গাড়ি বদলান';

  @override
  String get ewbExtend => 'মেয়াদ বাড়ান';

  @override
  String get ewbCancel => 'ই-ওয়ে বিল বাতিল করুন';

  @override
  String get ewbNewVehicle => 'নতুন গাড়ির নং';

  @override
  String get ewbCurrentPlace => 'বর্তমান স্থান';

  @override
  String get ewbCurrentPincode => 'বর্তমান পিন কোড';

  @override
  String get ewbRemainingKm => 'বাকি দূরত্ব (কিমি)';

  @override
  String get ewbReason => 'কারণ';

  @override
  String get ewbRemark => 'মন্তব্য';

  @override
  String get ewbSave => 'সংরক্ষণ করুন';

  @override
  String get ewbExtendHint =>
      'ই-ওয়ে বিলের মেয়াদ শেষের 8 ঘণ্টা আগে থেকে 8 ঘণ্টা পর পর্যন্ত অনুমোদিত।';

  @override
  String get ewbCancelHint => 'তৈরির 24 ঘণ্টার মধ্যে, মাল না সরলে অনুমোদিত।';

  @override
  String ewbCancelledNote(String number) {
    return 'ই-ওয়ে বিল $number বাতিল হয়েছে। নতুন তৈরি করতে পারেন।';
  }

  @override
  String get ewbVehicleReasons1 => 'গাড়ি খারাপ';

  @override
  String get ewbVehicleReasons2 => 'ট্রান্সশিপমেন্ট';

  @override
  String get ewbVehicleReasons3 => 'অন্যান্য';

  @override
  String get ewbVehicleReasons4 => 'প্রথমবার';

  @override
  String get ewbExtendReasons1 => 'প্রাকৃতিক দুর্যোগ';

  @override
  String get ewbExtendReasons2 => 'আইনশৃঙ্খলা';

  @override
  String get ewbExtendReasons4 => 'ট্রান্সশিপমেন্ট';

  @override
  String get ewbExtendReasons5 => 'দুর্ঘটনা';

  @override
  String get ewbExtendReasons99 => 'অন্যান্য';

  @override
  String get ewbCancelReasons1 => 'ডুপ্লিকেট';

  @override
  String get ewbCancelReasons2 => 'অর্ডার বাতিল';

  @override
  String get ewbCancelReasons3 => 'ডেটা এন্ট্রির ভুল';

  @override
  String get ewbCancelReasons4 => 'অন্যান্য';

  @override
  String get ewbPrint => 'Print e-way bill';

  @override
  String get printTaxInvoice => 'কর ইনভয়েস';

  @override
  String get printCreditNote => 'ক্রেডিট নোট';

  @override
  String get printOriginal => 'প্রাপকের জন্য মূল কপি';

  @override
  String get printBillTo => 'বিল প্রাপক';

  @override
  String get printShipTo => 'মাল প্রাপক';

  @override
  String get printInvoiceNo => 'ইনভয়েস নং';

  @override
  String get printInvoiceDate => 'ইনভয়েসের তারিখ';

  @override
  String get printSno => '#';

  @override
  String get printHsn => 'HSN/SAC';

  @override
  String get printTaxSummary => 'কর সারাংশ';

  @override
  String get printRate => 'হার';

  @override
  String get printAmountInWords => 'কথায় অঙ্ক';

  @override
  String get printBank => 'ব্যাংকের তথ্য';

  @override
  String get printTerms => 'শর্তাবলি';

  @override
  String printForCompany(String company) {
    return '$company-এর পক্ষে';
  }

  @override
  String get printSignatory => 'অনুমোদিত স্বাক্ষরকারী';

  @override
  String get printComputerGenerated => 'এটি কম্পিউটারে তৈরি ইনভয়েস।';

  @override
  String get printReverseCharge => 'রিভার্স চার্জে প্রদেয় কর';

  @override
  String get printExportLut =>
      'IGST না দিয়ে LUT-এর অধীনে রপ্তানির জন্য সরবরাহ';

  @override
  String get printQuotation => 'কোটেশন';

  @override
  String get printQuotationNo => 'কোটেশন নং';

  @override
  String get printQuotationDate => 'কোটেশনের তারিখ';

  @override
  String get printQuotedTo => 'কোটেশন প্রাপক';

  @override
  String get printComputerGeneratedQuote =>
      'এটি কম্পিউটারে তৈরি কোটেশন। দেওয়া তারিখ পর্যন্ত দাম বৈধ।';

  @override
  String get printProforma => 'প্রোফর্মা ইনভয়েস';

  @override
  String get printProformaNo => 'প্রোফর্মা নং';

  @override
  String get printProformaDate => 'প্রোফর্মা তারিখ';

  @override
  String get printComputerGeneratedProforma =>
      'এটি প্রোফর্মা ইনভয়েস, ট্যাক্স ইনভয়েস নয়। সরবরাহের সময় ট্যাক্স ইনভয়েস দেওয়া হবে।';

  @override
  String get printDeliveryChallan => 'ডেলিভারি চালান';

  @override
  String get printApprovalMemo => 'অনুমোদন মেমো';

  @override
  String get printCopyConsignee => 'মূল কপি প্রাপকের জন্য';

  @override
  String get printCopyTransporter => 'দ্বিতীয় কপি পরিবহনকারীর জন্য';

  @override
  String get printCopyConsignor => 'তৃতীয় কপি প্রেরকের জন্য';

  @override
  String get printConsignee => 'প্রাপক';

  @override
  String get printChallanNo => 'চালান নং';

  @override
  String get printChallanDate => 'চালানের তারিখ';

  @override
  String get printInvoiceBy => 'ইনভয়েসের শেষ তারিখ';

  @override
  String get printValue => 'মূল্য';

  @override
  String get printNotASupply =>
      'সরবরাহ ছাড়া অন্য কারণে মাল পাঠানো হয়েছে। এই চালানে কোনো ট্যাক্স নেই।';

  @override
  String get printReceivedBy => 'গ্রহণকারী';

  @override
  String get printSignatureAndDate => 'স্বাক্ষর ও তারিখ';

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
  String get outstandingReceivablesTitle => 'পাওনা';

  @override
  String get outstandingReceivablesSubtitle =>
      'গ্রাহকদের কাছ থেকে পাওনা, সময় অনুযায়ী। প্রাপ্তি আগে সবচেয়ে পুরোনো বিল মেটায়।';

  @override
  String get outstandingPayablesTitle => 'দেনা';

  @override
  String get outstandingPayablesSubtitle =>
      'সরবরাহকারীদের দেনা, সময় অনুযায়ী। প্রদান আগে সবচেয়ে পুরোনো বিল মেটায়।';

  @override
  String get outstandingParty => 'পক্ষ';

  @override
  String get outstandingBalance => 'ব্যালান্স';

  @override
  String get outstandingNotDue => 'এখনো দেয় নয়';

  @override
  String get outstandingD030 => '1-30 দিন';

  @override
  String get outstandingD3160 => '31-60 দিন';

  @override
  String get outstandingD6190 => '61-90 দিন';

  @override
  String get outstandingAdvance => 'অগ্রিম';

  @override
  String get outstandingOpenItems => 'খোলা বিল';

  @override
  String outstandingOverdue(num days) {
    String _temp0 = intl.Intl.pluralLogic(
      days,
      locale: localeName,
      other: '$days দিন মেয়াদোত্তীর্ণ',
      one: '$days দিন মেয়াদোত্তীর্ণ',
      zero: 'দেয়',
    );
    return '$_temp0';
  }

  @override
  String get outstandingNone => 'কিছু বাকি নেই।';

  @override
  String get outstandingD91180 => '91 থেকে 180 দিন';

  @override
  String get outstandingD180plus => '180 দিনের বেশি';

  @override
  String get returnsTitle => 'জিএসটি রিটার্ন';

  @override
  String get returnsSubtitle =>
      'আপনার ইনভয়েস ও বিল থেকে প্রস্তুত GSTR-1 ও GSTR-3B।';

  @override
  String get returnsPeriod => 'কর সময়কাল';

  @override
  String get returnsGstr1 => 'GSTR-1';

  @override
  String get returnsGstr3b => 'GSTR-3B';

  @override
  String get returnsDownload => 'JSON ডাউনলোড';

  @override
  String get returnsSection => 'বিভাগ';

  @override
  String get returnsCount => 'ইনভয়েস';

  @override
  String get returnsTaxable => 'করযোগ্য মূল্য';

  @override
  String get returnsTax => 'কর';

  @override
  String get returnsB2b => 'B2B: নিবন্ধিত গ্রাহক';

  @override
  String get returnsB2cl => 'B2C বড়: অন্য রাজ্য, ₹1 লাখের বেশি';

  @override
  String get returnsB2cs => 'B2C ছোট';

  @override
  String get returnsExp => 'রপ্তানি';

  @override
  String get returnsCdn => 'ক্রেডিট নোট';

  @override
  String get returnsCancelled => 'বাতিল ইনভয়েস (নথি সারাংশে)';

  @override
  String get returnsOutward => '3.1(a) বহির্গামী করযোগ্য সরবরাহ';

  @override
  String get returnsZeroRated => '3.1(b) শূন্য হার (রপ্তানি, SEZ)';

  @override
  String get returnsNil => '3.1(c) শূন্য হার / ছাড়প্রাপ্ত';

  @override
  String get returnsRcm => '3.1(d) রিভার্স চার্জে অন্তর্গামী সরবরাহ';

  @override
  String get returnsItc => '4. ইনপুট ট্যাক্স ক্রেডিট';

  @override
  String get returnsSetOff => '6.1 করের পরিশোধ';

  @override
  String get returnsHead => 'করের ধরন';

  @override
  String get returnsLiability => 'প্রদেয় কর';

  @override
  String get returnsPaidByCredit => 'ক্রেডিট দিয়ে দেওয়া';

  @override
  String get returnsCash => 'নগদে দিন';

  @override
  String get returnsCarryForward => 'পরবর্তীতে নেওয়া ক্রেডিট';

  @override
  String get returnsFilingNote =>
      'রিটার্ন আপনার জিএসটি প্রদানকারীর মাধ্যমে দাখিল হয়। প্রদানকারী যুক্ত না হওয়া পর্যন্ত টেস্ট মোড বিল্ট-ইন সিমুলেটর ব্যবহার করে।';

  @override
  String get returnsDownloadExcel => 'Download workings (Excel)';

  @override
  String get gstSettingsTitle => 'জিএসটি ও ইনভয়েস';

  @override
  String get gstSettingsFilingMethod => 'GST ফাইলিং পদ্ধতি';

  @override
  String get gstSettingsManualFiling => 'ম্যানুয়াল ফাইলিং (হিসাবরক্ষক)';

  @override
  String get gstSettingsSimulatorProvider => 'GSP সিমুলেটর (শুধু ডেমো)';

  @override
  String get gstSettingsManualHint =>
      'আপনার হিসাবরক্ষক GST পোর্টালে রিটার্ন ফাইল করেন। এই পৃষ্ঠা ওয়ার্কপেপার তৈরি ও নথিবদ্ধ করে; রিটার্ন ফাইল করে না।';

  @override
  String get gstSettingsProviderHint =>
      'শুধু ডেমো: এই সংযোগ সিমুলেটর ব্যবহার করে, GSTN-এ কিছু পাঠায় না।';

  @override
  String get gstSettingsEinvoice => 'ই-ইনভয়েস (IRN) তৈরি করুন';

  @override
  String get gstSettingsEinvoiceHint =>
      '2017-18 থেকে যেকোনো বছরে টার্নওভার ₹5 কোটি ছাড়ালে বাধ্যতামূলক।';

  @override
  String get gstSettingsEwbThreshold => 'এর বেশি মূল্যে ই-ওয়ে বিল (₹)';

  @override
  String get gstSettingsBilingual =>
      'ইনভয়েস, বেতন স্লিপ ও ফর্ম 16 দুই ভাষায় প্রিন্ট করুন';

  @override
  String get gstSettingsPrintLanguage => 'প্রিন্টের দ্বিতীয় ভাষা';

  @override
  String get gstSettingsTerms => 'ইনভয়েসের শর্তাবলি';

  @override
  String get gstSettingsBank => 'ইনভয়েসে ব্যাংকের তথ্য';

  @override
  String get importTitle => 'ডেটা আমদানি';

  @override
  String get importSubtitle =>
      'স্প্রেডশিট বা Tally থেকে গ্রাহক, সরবরাহকারী ও পণ্য আনুন।';

  @override
  String get importParties => 'গ্রাহক ও সরবরাহকারী (CSV)';

  @override
  String get importItems => 'পণ্য (CSV)';

  @override
  String get importTally => 'Tally XML';

  @override
  String get importTemplate => 'নমুনা CSV ডাউনলোড';

  @override
  String get importTallyHint =>
      'Tally-তে: Display → List of Accounts → Alt+E (Export), XML ফরম্যাট। স্টক আইটেমও রাখুন।';

  @override
  String get importChoose => 'ফাইল বেছে নিন';

  @override
  String get importPreview => 'ফাইল যাচাই করুন';

  @override
  String importCommit(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$countটি সারি',
      one: '$countটি সারি',
    );
    return '$_temp0 আমদানি করুন';
  }

  @override
  String get importRow => 'সারি';

  @override
  String get importStatus => 'ফলাফল';

  @override
  String get importCreate => 'তৈরি হবে';

  @override
  String get importExists => 'আগে থেকেই আছে: বাদ দেওয়া হয়েছে';

  @override
  String get importDone => 'আমদানি হয়েছে।';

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
  String get filingTitle => 'জিএসটি পোর্টালে দাখিল';

  @override
  String get filingPortal => 'জিএসটি পোর্টাল সংযোগ';

  @override
  String get filingPortalHint =>
      'আগে আপনার জিএসটি পোর্টাল প্রোফাইলে “API access” চালু করুন। সেশন প্রায় 6 ঘণ্টা চলে।';

  @override
  String get filingUsername => 'জিএসটি পোর্টালের ইউজারনেম';

  @override
  String get filingSendOtp => 'OTP পাঠান';

  @override
  String get filingOtp => 'OTP';

  @override
  String get filingConnect => 'যুক্ত করুন';

  @override
  String filingConnected(String username, String time) {
    return '$username হিসেবে $time পর্যন্ত যুক্ত';
  }

  @override
  String get filingDisconnect => 'সংযোগ বিচ্ছিন্ন করুন';

  @override
  String filingSimulatorOtp(String otp) {
    return 'টেস্ট মোড: OTP হল $otp।';
  }

  @override
  String get filingUpload => 'আপলোড';

  @override
  String get filingUploadAgain => 'আবার আপলোড';

  @override
  String filingUploaded(String time) {
    return '$time-এ আপলোড হয়েছে';
  }

  @override
  String get filingGetOtp => 'EVC OTP পাঠান';

  @override
  String get filingEvcHint => 'OTP আপনার অনুমোদিত স্বাক্ষরকারীর মোবাইলে যায়।';

  @override
  String get filingFile => 'EVC দিয়ে দাখিল করুন';

  @override
  String filingFiled(String time) {
    return '$time-এ দাখিল হয়েছে';
  }

  @override
  String get filingArn => 'ARN';

  @override
  String get filingNotUploaded => 'আপলোড হয়নি';

  @override
  String get filingLocked =>
      'কোনো মাসের GSTR-1 দাখিলের পর সেই মাসের ইনভয়েস ও ক্রেডিট নোট লক হয়ে যায়।';

  @override
  String filingCashNote(String amount) {
    return 'দাখিলের আগে আপনার ইলেকট্রনিক নগদ খতিয়ানে $amount রাখুন (জিএসটি পোর্টালে চালান)।';
  }

  @override
  String get filingErrorsGstSessionRequired => 'আগে জিএসটি পোর্টালে যুক্ত হন।';

  @override
  String get filingErrorsGstSessionExpired =>
      'জিএসটি পোর্টালের সেশন শেষ। আবার যুক্ত হন।';

  @override
  String get filingErrorsInvalidOtp => 'এই OTP ঠিক নয়।';

  @override
  String get filingErrorsInvalidPortalUsername =>
      'আপনার জিএসটি পোর্টালের ইউজারনেম দিন।';

  @override
  String get filingErrorsUploadFirst => 'আগে রিটার্ন আপলোড করুন।';

  @override
  String get filingErrorsBooksChangedSinceUpload =>
      'আপলোডের পর আপনার হিসাব বদলেছে। আবার আপলোড করে দাখিল করুন।';

  @override
  String get filingErrorsReturnAlreadyFiled => 'এই রিটার্ন আগেই দাখিল হয়েছে।';

  @override
  String get filingErrorsCompanyPanRequired =>
      'কোম্পানি ও শাখায় ব্যবসার প্যান দিন।';

  @override
  String get filingErrorsInvalidPan => 'ব্যবসার প্যান বৈধ নয়।';

  @override
  String get filingErrorsBranchGstinRequired =>
      'আগে প্রধান কার্যালয়ের জিএসটিআইএন দিন।';

  @override
  String get filingErrorsProviderOutcomeUncertain =>
      'The provider may have accepted this request. Sending again is blocked. Check the submission review list and verify the provider status.';

  @override
  String get filingErrorsProviderResourceAlreadyAccepted =>
      'The provider already accepted a different version of this operation. Reconcile its reference before trying another submission.';

  @override
  String get hrEmployeesTitle => 'কর্মচারী';

  @override
  String get hrEmployeesSubtitle => 'আপনার দল, তাঁদের বেতন ও বিধিবদ্ধ তথ্য।';

  @override
  String get hrEmployeesNew => 'কর্মচারী যোগ করুন';

  @override
  String get hrEmployeesNone => 'এখনো কোনো কর্মচারী নেই।';

  @override
  String get hrSectionsPersonal => 'ব্যক্তিগত';

  @override
  String get hrSectionsJob => 'চাকরি';

  @override
  String get hrSectionsStatutory => 'PF, ESI ও কর';

  @override
  String get hrSectionsBank => 'বেতন প্রদান';

  @override
  String get hrSectionsSalary => 'বেতন কাঠামো';

  @override
  String get hrCode => 'কর্মচারী কোড';

  @override
  String get hrCodeHint => 'স্বয়ংক্রিয় নম্বরের জন্য খালি রাখুন';

  @override
  String get hrName => 'পুরো নাম';

  @override
  String get hrNameHi => 'হিন্দিতে নাম (ঐচ্ছিক)';

  @override
  String get hrGender => 'লিঙ্গ';

  @override
  String get hrGendersMale => 'পুরুষ';

  @override
  String get hrGendersFemale => 'মহিলা';

  @override
  String get hrGendersOther => 'অন্যান্য';

  @override
  String get hrDob => 'জন্মতারিখ';

  @override
  String get hrJoinedOn => 'যোগদানের তারিখ';

  @override
  String get hrLeftOn => 'ছেড়ে যাওয়ার তারিখ';

  @override
  String get hrFixedTerm => 'নির্দিষ্ট মেয়াদের কর্মচারী';

  @override
  String get hrDepartment => 'বিভাগ';

  @override
  String get hrDesignation => 'পদ';

  @override
  String get hrWorkState => 'কাজের রাজ্য';

  @override
  String get hrWorkStateHint => 'এতে বৃত্তি কর ঠিক হয়';

  @override
  String get hrPhone => 'মোবাইল';

  @override
  String get hrEmail => 'ইমেল';

  @override
  String get hrAddress => 'ঠিকানা';

  @override
  String get hrCity => 'শহর';

  @override
  String get hrPincode => 'পিন কোড';

  @override
  String get hrPan => 'প্যান';

  @override
  String get hrAadhaarLast4 => 'আধার (শুধু শেষ 4 অঙ্ক)';

  @override
  String get hrUan => 'UAN';

  @override
  String get hrEsiNumber => 'ESI IP নম্বর';

  @override
  String get hrPfMember => 'PF সদস্য';

  @override
  String get hrEpsEligible => 'পেনশন প্রকল্পে (EPS)';

  @override
  String get hrPfOnActual => 'পুরো বেতনে PF (₹15,000-এর বেশি)';

  @override
  String get hrDisabled => 'প্রতিবন্ধী ব্যক্তি (₹25,000 পর্যন্ত ESI)';

  @override
  String get hrTaxRegime => 'কর ব্যবস্থা';

  @override
  String get hrRegimesNew => 'নতুন ব্যবস্থা';

  @override
  String get hrRegimesOld => 'পুরোনো ব্যবস্থা';

  @override
  String get hrMetro => 'মেট্রো শহরে থাকেন (HRA-র জন্য)';

  @override
  String get hrPaymentMode => 'প্রদানের পদ্ধতি';

  @override
  String get hrPaymentModesBank => 'ব্যাংক ট্রান্সফার';

  @override
  String get hrPaymentModesCash => 'নগদ';

  @override
  String get hrPaymentModesCheque => 'চেক';

  @override
  String get hrBankName => 'ব্যাংক';

  @override
  String get hrBankIfsc => 'IFSC';

  @override
  String get hrBankAccount => 'অ্যাকাউন্ট নম্বর';

  @override
  String hrBankAccountHint(String last4) {
    return 'এনক্রিপ্ট করে রাখা। নথিতে: শেষে $last4';
  }

  @override
  String get hrMonthlyGross => 'মাসিক মোট বেতন';

  @override
  String get hrStatus => 'অবস্থা';

  @override
  String get hrStatusesActive => 'সক্রিয়';

  @override
  String get hrStatusesLeft => 'ছেড়ে গেছেন';

  @override
  String get hrSave => 'সংরক্ষণ করুন';

  @override
  String get hrSaved => 'সংরক্ষিত';

  @override
  String get hrCreate => 'কর্মচারী যোগ করুন';

  @override
  String get hrSalaryTitle => 'বেতন কাঠামো';

  @override
  String get hrSalaryEffectiveFrom => 'থেকে কার্যকর';

  @override
  String get hrSalaryComponent => 'উপাদান';

  @override
  String get hrSalaryMonthly => 'মাসিক (₹)';

  @override
  String get hrSalaryPfWage => 'বেসিক/DA (PF বেতন)';

  @override
  String get hrSalaryHra => 'HRA';

  @override
  String get hrSalaryEsiExcluded => 'ESI বেতনে নয়';

  @override
  String get hrSalaryAdd => 'উপাদান যোগ করুন';

  @override
  String get hrSalaryRevise => 'সংশোধন সংরক্ষণ';

  @override
  String get hrSalaryHistory => 'আগের কাঠামো';

  @override
  String get hrSalaryGross => 'মাসিক মোট';

  @override
  String get hrSalaryAnnual => 'বার্ষিক';

  @override
  String get hrSalaryDefaultsBasic => 'বেসিক';

  @override
  String get hrSalaryDefaultsHra => 'HRA';

  @override
  String get hrSalaryDefaultsSpecial => 'বিশেষ ভাতা';

  @override
  String get hrDeclarationTitle => 'কর ঘোষণা';

  @override
  String get hrDeclarationHint =>
      'TDS-এর জন্য ব্যবহৃত। স্ট্যান্ডার্ড ডিডাকশন ছাড়া অন্য ছাড় শুধু পুরোনো ব্যবস্থায়।';

  @override
  String get hrDeclarationFy => 'আর্থিক বছর';

  @override
  String get hrDeclarationRentPaid => 'বছরে দেওয়া ভাড়া';

  @override
  String get hrDeclarationC80 => '80C বিনিয়োগ (PF স্বয়ংক্রিয়ভাবে যোগ হয়)';

  @override
  String get hrDeclarationCcd1b => '80CCD(1B) NPS';

  @override
  String get hrDeclarationD80 => '80D স্বাস্থ্য বিমা';

  @override
  String get hrDeclarationHomeLoanInterest => 'গৃহঋণের সুদ';

  @override
  String get hrDeclarationOtherDeductions => 'অন্য ছাড় (80E, 80G…)';

  @override
  String get hrDeclarationOtherIncome => 'অন্য আয়';

  @override
  String get hrDeclarationPreviousEmployerSalary =>
      'এই বছরে আগের নিয়োগকর্তার বেতন';

  @override
  String get hrDeclarationPreviousEmployerTds =>
      'এই বছরে আগেই কাটা TDS (আগের নিয়োগকর্তা, বা Varchasv-এর আগে)';

  @override
  String get hrDeclarationSave => 'ঘোষণা সংরক্ষণ';

  @override
  String get hrAttendanceTitle => 'হাজিরা';

  @override
  String get hrAttendanceSubtitle =>
      'চিহ্নিত না করা কাজের দিন উপস্থিত ধরা হয়। অনুপস্থিত করতে দিনে ক্লিক করুন, তারপর অর্ধদিবস, তারপর আবার উপস্থিত।';

  @override
  String get hrAttendanceLegendPresent => 'উপস্থিত';

  @override
  String get hrAttendanceLegendAbsent => 'অনুপস্থিত';

  @override
  String get hrAttendanceLegendHalfDay => 'অর্ধদিবস';

  @override
  String get hrAttendanceLegendLeave => 'ছুটিতে';

  @override
  String get hrAttendanceLegendWeekOff => 'সাপ্তাহিক ছুটি';

  @override
  String get hrAttendanceLegendHoliday => 'ছুটির দিন';

  @override
  String get hrAttendanceLegendLate => 'দেরি';

  @override
  String get hrAttendanceLop => 'বেতন কাটা';

  @override
  String get hrAttendanceLocked =>
      'এই মাসের বেতন চূড়ান্ত, তাই হাজিরা বদলানো যাবে না।';

  @override
  String get hrAttendanceHolidays => 'ছুটির দিন';

  @override
  String get hrAttendanceAddHoliday => 'ছুটি যোগ করুন';

  @override
  String get hrAttendanceHolidayName => 'ছুটি';

  @override
  String get hrAttendanceNoEmployees => 'এই মাসে কেউ চাকরিতে ছিলেন না।';

  @override
  String get hrAttendanceSaving => 'সংরক্ষণ হচ্ছে…';

  @override
  String get hrLeaveTitle => 'ছুটি';

  @override
  String get hrLeaveSubtitle => 'আবেদন, অনুমোদন ও বাকি ছুটি।';

  @override
  String get hrLeaveNew => 'ছুটির আবেদন করুন';

  @override
  String get hrLeaveEmployee => 'কর্মচারী';

  @override
  String get hrLeaveType => 'ছুটির ধরন';

  @override
  String get hrLeaveFrom => 'থেকে';

  @override
  String get hrLeaveTo => 'পর্যন্ত';

  @override
  String get hrLeaveHalfDay => 'অর্ধদিবস';

  @override
  String get hrLeaveReason => 'কারণ';

  @override
  String get hrLeaveDays => 'দিন';

  @override
  String get hrLeaveSubmit => 'আবেদন জমা দিন';

  @override
  String get hrLeaveApprove => 'অনুমোদন';

  @override
  String get hrLeaveReject => 'প্রত্যাখ্যান';

  @override
  String get hrLeaveCancel => 'বাতিল';

  @override
  String get hrLeavePending => 'অনুমোদনের অপেক্ষায়';

  @override
  String get hrLeaveAll => 'সব আবেদন';

  @override
  String get hrLeaveBalances => 'বাকি ছুটি';

  @override
  String get hrLeaveOpening => 'আগের জের';

  @override
  String get hrLeaveQuota => 'এই বছর';

  @override
  String get hrLeaveTaken => 'নেওয়া';

  @override
  String get hrLeaveBalance => 'বাকি';

  @override
  String get hrLeaveNone => 'ছুটির কোনো আবেদন নেই।';

  @override
  String get hrLeaveStatusesPending => 'বাকি';

  @override
  String get hrLeaveStatusesApproved => 'অনুমোদিত';

  @override
  String get hrLeaveStatusesRejected => 'প্রত্যাখ্যাত';

  @override
  String get hrLeaveStatusesCancelled => 'বাতিল';

  @override
  String get hrSettleTitle => 'পূর্ণ ও চূড়ান্ত নিষ্পত্তি';

  @override
  String get hrSettleHint =>
      'কর্মচারীকে ছেড়ে যাওয়া হিসেবে চিহ্নিত করে এবং গ্র্যাচুইটি ও ছুটির নগদায়ন দেয়। শেষ মাসের বেতন পেরোল থেকে আসে।';

  @override
  String get hrSettleLeftOn => 'শেষ কাজের দিন';

  @override
  String get hrSettleServiceYears => 'চাকরির মেয়াদ (বছর)';

  @override
  String get hrSettleGratuity => 'গ্র্যাচুইটি';

  @override
  String get hrSettleNotEligible => 'প্রাপ্য নয় (5 বছরের কম)';

  @override
  String get hrSettleLeaveDays => 'নগদায়নের ছুটি (দিন)';

  @override
  String get hrSettleEncashment => 'ছুটির নগদায়ন';

  @override
  String get hrSettleOtherEarnings => 'অন্য পাওনা (বোনাস, নোটিশ বেতন)';

  @override
  String get hrSettleRecoveries => 'আদায় (অগ্রিম)';

  @override
  String get hrSettleRemarks => 'মন্তব্য';

  @override
  String get hrSettleTotal => 'নিট প্রদেয়';

  @override
  String get hrSettleConfirm =>
      'নিষ্পত্তি করে ছেড়ে যাওয়া হিসেবে চিহ্নিত করুন';

  @override
  String hrSettleDone(String date, String amount) {
    return '$date-এ নিষ্পত্তি: $amount';
  }

  @override
  String get hrPayslips => 'বেতন স্লিপ';

  @override
  String get hrErrorsInvalidPan => 'এই প্যান বৈধ নয় (যেমন ABCDE1234F)।';

  @override
  String get hrErrorsInvalidIfsc => 'এই IFSC বৈধ নয় (যেমন HDFC0001234)।';

  @override
  String get hrErrorsInvalidBankAccount => '6 থেকে 18 অঙ্ক দিন।';

  @override
  String get hrErrorsBasicRequired =>
      'অন্তত একটি উপাদানকে বেসিক/DA হিসেবে চিহ্নিত করুন।';

  @override
  String get hrErrorsNoComponents => 'অন্তত একটি বেতন উপাদান যোগ করুন।';

  @override
  String get hrErrorsDuplicateComponent => 'দুটি উপাদানের কোড একই।';

  @override
  String get hrErrorsEmployeeCodeTaken => 'এই কোড অন্য কর্মচারীর।';

  @override
  String get hrErrorsDobAfterJoining => 'জন্মতারিখ যোগদানের আগে হতে হবে।';

  @override
  String get hrErrorsBeforeJoining => 'এটি যোগদানের তারিখের আগে।';

  @override
  String get hrErrorsLeaveOverlap =>
      'এটি অন্য ছুটির আবেদনের সঙ্গে মিলে যাচ্ছে।';

  @override
  String get hrErrorsInsufficientLeaveBalance => 'যথেষ্ট ছুটি বাকি নেই।';

  @override
  String get hrErrorsNoWorkingDays => 'এই সব তারিখ ছুটি বা সাপ্তাহিক ছুটি।';

  @override
  String get hrErrorsHalfDaySingleDate => 'অর্ধদিবস একটি তারিখেরই হতে হবে।';

  @override
  String get hrErrorsLeaveCrossesYear => '31 মার্চ পেরোনো ছুটি ভাগ করে দিন।';

  @override
  String get hrErrorsNotEmployedOnDate => 'সেই তারিখে চাকরিতে ছিলেন না।';

  @override
  String get hrErrorsDayOnLeave =>
      'সেই দিন অনুমোদিত ছুটি আছে; আগে ছুটি বাতিল করুন।';

  @override
  String get hrErrorsPayrollFinalized => 'সেই মাসের বেতন আগেই চূড়ান্ত।';

  @override
  String get hrErrorsLeaveNotPending => 'এই আবেদনে আগেই সিদ্ধান্ত হয়েছে।';

  @override
  String get hrErrorsLeaveNotOpen => 'এই আবেদন আগেই বন্ধ।';

  @override
  String get hrErrorsLeftBeforeJoining => 'এটি যোগদানের তারিখের আগে।';

  @override
  String get hrErrorsNoSalaryStructure => 'আগে বেতন কাঠামো যোগ করুন।';

  @override
  String get hrErrorsAlreadyLeft => 'এই কর্মচারীর নিষ্পত্তি আগেই হয়েছে।';

  @override
  String get hrErrorsRecoveriesExceedDues =>
      'আদায় পাওনার চেয়ে বেশি হতে পারে না।';

  @override
  String get hrErrorsInvalidUan => 'UAN-এ 12 অঙ্ক থাকে।';

  @override
  String get hrErrorsInvalidEsiNumber => 'ESI IP নম্বরে 10 থেকে 17 অঙ্ক থাকে।';

  @override
  String get hrErrorsInvalidAadhaarLast4 => 'শুধু শেষ 4 অঙ্ক দিন।';

  @override
  String get hrErrorsInvalidPhone => '10 অঙ্কের মোবাইল নম্বর দিন।';

  @override
  String get hrErrorsToBeforeFrom => '“পর্যন্ত” “থেকে”-র আগে হতে পারে না।';

  @override
  String get hrErrorsUnknownLeaveType => 'ছুটির ধরন বেছে নিন।';

  @override
  String get hrErrorsUnknownEmployee => 'কর্মচারী বেছে নিন।';

  @override
  String get hrErrorsLoanNotActive => 'এই ঋণ সম্পূর্ণ শোধ হয়েছে বা বাতিল।';

  @override
  String get hrErrorsOverRecovery => 'এই টাকা ঋণে বাকি টাকার চেয়ে বেশি।';

  @override
  String get hrErrorsReceiptBeforeLoan =>
      'পরিশোধের তারিখ ঋণ দেওয়ার তারিখের আগে।';

  @override
  String get hrErrorsExpiryBeforeIssue =>
      'মেয়াদ শেষের তারিখ ইস্যুর তারিখের আগে।';

  @override
  String get hrErrorsNotAWeekOff =>
      'That date is not a week off for this person, so there is nothing to cancel.';

  @override
  String get hrErrorsAlreadyAWeekOff =>
      'That date is already a week off for this person.';

  @override
  String get hrLoansTitle => 'অগ্রিম ও ঋণ';

  @override
  String get hrLoansNew => 'অগ্রিম বা ঋণ দিন';

  @override
  String get hrLoansKind => 'ধরন';

  @override
  String get hrLoansKindsAdvance => 'বেতন অগ্রিম';

  @override
  String get hrLoansKindsLoan => 'ঋণ';

  @override
  String get hrLoansDate => 'দেওয়ার তারিখ';

  @override
  String get hrLoansAmount => 'অঙ্ক';

  @override
  String get hrLoansInstalment => 'মাসিক কিস্তি';

  @override
  String get hrLoansStartPeriod => 'আদায় শুরু';

  @override
  String get hrLoansPaidFrom => 'থেকে দেওয়া';

  @override
  String get hrLoansRemarks => 'মন্তব্য';

  @override
  String get hrLoansRecovered => 'আদায়';

  @override
  String get hrLoansBalance => 'বাকি';

  @override
  String get hrLoansStatusesActive => 'আদায় চলছে';

  @override
  String get hrLoansStatusesClosed => 'আদায় সম্পূর্ণ';

  @override
  String get hrLoansStatusesCancelled => 'বাতিল';

  @override
  String get hrLoansNone => 'কোনো অগ্রিম বা ঋণ নেই।';

  @override
  String get hrLoansCreate => 'দিন';

  @override
  String get hrLoansCancel => 'বাতিল';

  @override
  String get hrLoansReceive => 'পরিশোধ নিন';

  @override
  String get hrLoansReceiveAmount => 'প্রাপ্ত টাকা';

  @override
  String get hrLoansReceivedInto => 'কোন অ্যাকাউন্টে পাওয়া গেল';

  @override
  String get hrLoansReceiveSave => 'পরিশোধ সংরক্ষণ করুন';

  @override
  String get hrShiftsTitle => 'শিফট';

  @override
  String get hrShiftsName => 'শিফট';

  @override
  String get hrShiftsStart => 'শুরু';

  @override
  String get hrShiftsEnd => 'শেষ';

  @override
  String get hrShiftsGrace => 'ছাড় (মিনিট)';

  @override
  String get hrShiftsFullDay => 'পূর্ণদিবস (মিনিট)';

  @override
  String get hrShiftsHalfDay => 'অর্ধদিবস (মিনিট)';

  @override
  String get hrShiftsIsDefault => 'প্রধান';

  @override
  String get hrShiftsAdd => 'শিফট যোগ করুন';

  @override
  String get hrShiftsSave => 'সংরক্ষণ করুন';

  @override
  String get hrShiftsNone =>
      'এখনো কোনো শিফট নেই। পাঞ্চ 09:30–18:30 অনুযায়ী পড়া হয়।';

  @override
  String get hrShiftsShift => 'শিফট';

  @override
  String get hrShiftsNoShift => 'কোম্পানির প্রধান';

  @override
  String get hrPunchesTitle => 'পাঞ্চ আমদানি';

  @override
  String get hrPunchesHint =>
      'বায়োমেট্রিক মেশিনের CSV, কলাম: code, date (YYYY-MM-DD), in, out (24 ঘণ্টা HH:MM)। প্রতিটি দিন কর্মচারীর শিফট অনুযায়ী পড়া হয়।';

  @override
  String get hrPunchesTemplate => 'নমুনা CSV ডাউনলোড';

  @override
  String get hrPunchesChoose => 'CSV ফাইল বেছে নিন';

  @override
  String hrPunchesImport(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count দিন',
      one: '$count দিন',
    );
    return '$_temp0 আমদানি করুন';
  }

  @override
  String hrPunchesDone(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count দিন',
      one: '$count দিন',
    );
    return '$_temp0 আমদানি হয়েছে।';
  }

  @override
  String get hrPunchesRow => 'সারি';

  @override
  String get hrPunchesCode => 'কোড';

  @override
  String get hrPunchesDate => 'তারিখ';

  @override
  String get hrPunchesWorked => 'কাজ করেছেন';

  @override
  String get hrPunchesStatus => 'ফলাফল';

  @override
  String get hrPunchesLate => 'দেরি';

  @override
  String get hrDocumentsTitle => 'নথি ও কেওয়াইসি';

  @override
  String get hrDocumentsHelp =>
      'পরিচয় ও নিয়মমাফিক নথি। নম্বরের শুধু শেষ চারটি অক্ষর দেখা যায়। মেয়াদ শেষের আগে মনে করাতে মেয়াদ যোগ করুন।';

  @override
  String get hrDocumentsNone => 'এখনও কোনো নথি নেই।';

  @override
  String hrDocumentsExpires(String date) {
    return '$date তারিখে মেয়াদ শেষ';
  }

  @override
  String get hrDocumentsNoExpiry => 'মেয়াদ নেই';

  @override
  String get hrDocumentsExpired => 'মেয়াদ শেষ';

  @override
  String hrDocumentsDaysLeft(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n দিন বাকি',
      one: '$n দিন বাকি',
    );
    return '$_temp0';
  }

  @override
  String get hrDocumentsRemove => 'সরান';

  @override
  String get hrDocumentsKind => 'নথি';

  @override
  String get hrDocumentsNumber => 'নম্বর';

  @override
  String get hrDocumentsIssuedOn => 'ইস্যুর তারিখ';

  @override
  String get hrDocumentsExpiresOnLabel => 'মেয়াদ শেষের তারিখ';

  @override
  String get hrDocumentsAdd => 'নথি যোগ করুন';

  @override
  String get hrDocumentsKindsAadhaar => 'আধার';

  @override
  String get hrDocumentsKindsPan => 'প্যান';

  @override
  String get hrDocumentsKindsPassport => 'পাসপোর্ট';

  @override
  String get hrDocumentsKindsDrivingLicence => 'ড্রাইভিং লাইসেন্স';

  @override
  String get hrDocumentsKindsVoterId => 'ভোটার আইডি';

  @override
  String get hrDocumentsKindsBankProof => 'ব্যাংক প্রমাণ';

  @override
  String get hrDocumentsKindsPoliceVerification => 'পুলিশ যাচাই';

  @override
  String get hrDocumentsKindsMedicalFitness => 'চিকিৎসা ফিটনেস';

  @override
  String get hrDocumentsKindsContract => 'চুক্তি';

  @override
  String get hrDocumentsKindsOther => 'অন্যান্য';

  @override
  String get hrDocumentsExpiringTitle => 'মেয়াদ শেষ হতে চলা নথি';

  @override
  String get hrDocumentsExpiringSubtitle =>
      'কর্মরত কর্মীদের যে নথির মেয়াদ শেষ বা শীঘ্রই শেষ হবে, সবচেয়ে আগে যেটি সেটি ওপরে।';

  @override
  String get hrDocumentsWithin => 'এর মধ্যে মেয়াদ শেষ';

  @override
  String hrDocumentsWindowDays(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n দিন',
      one: '$n দিন',
    );
    return '$_temp0';
  }

  @override
  String get hrDocumentsShow => 'দেখান';

  @override
  String get hrDocumentsEmployee => 'কর্মী';

  @override
  String get hrDocumentsNoneExpiring => 'এই সময়ে কিছুর মেয়াদ শেষ হচ্ছে না।';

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
  String get payrollTitle => 'বেতন';

  @override
  String get payrollSubtitle =>
      'PF, ESI, বৃত্তি কর ও TDS হিসাব করে মাসিক বেতন, আপনার হিসাবে পোস্ট করা।';

  @override
  String get payrollRun => 'বেতন হিসাব করুন';

  @override
  String get payrollMonth => 'মাস';

  @override
  String get payrollNone => 'এখনো বেতন হিসাব হয়নি।';

  @override
  String payrollEmployees(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count জন কর্মচারী',
      one: '$count জন কর্মচারী',
    );
    return '$_temp0';
  }

  @override
  String get payrollStatusesDraft => 'খসড়া';

  @override
  String get payrollStatusesFinalized => 'চূড়ান্ত';

  @override
  String get payrollStatusesPaid => 'দেওয়া হয়েছে';

  @override
  String get payrollStatusesCancelled => 'বাতিল';

  @override
  String get payrollColsEmployee => 'কর্মচারী';

  @override
  String get payrollColsPaidDays => 'বেতনের দিন';

  @override
  String get payrollColsLop => 'বেতন কাটার দিন';

  @override
  String get payrollColsGross => 'মোট';

  @override
  String get payrollColsPf => 'PF';

  @override
  String get payrollColsEsi => 'ESI';

  @override
  String get payrollColsPt => 'বৃত্তি কর';

  @override
  String get payrollColsLwf => 'LWF';

  @override
  String get payrollColsTds => 'TDS';

  @override
  String get payrollColsOther => 'অন্যান্য';

  @override
  String get payrollColsNet => 'নিট বেতন';

  @override
  String get payrollRefresh => 'হাজিরা থেকে হালনাগাদ';

  @override
  String get payrollFinalize => 'চূড়ান্ত করে পোস্ট করুন';

  @override
  String get payrollFinalizeHint =>
      'বেতন, PF, ESI, বৃত্তি কর ও TDS প্রদেয় আপনার হিসাবে পোস্ট করে। তারপর মাসের হাজিরা লক হয়।';

  @override
  String get payrollPay => 'প্রদান লিখুন';

  @override
  String get payrollPayFrom => 'থেকে দেওয়া';

  @override
  String get payrollPayDate => 'প্রদানের তারিখ';

  @override
  String get payrollCancel => 'বেতন বাতিল';

  @override
  String get payrollFilesTitle => 'দাখিল ও প্রদানের ফাইল';

  @override
  String get payrollFilesEcr => 'EPF ECR';

  @override
  String get payrollFilesEsi => 'ESI অবদান';

  @override
  String get payrollFilesBank => 'ব্যাংক ট্রান্সফার';

  @override
  String payrollFilesMissing(String codes) {
    return 'বাদ পড়েছে (তথ্য নেই): $codes';
  }

  @override
  String get payrollTotalsGross => 'মোট বেতন';

  @override
  String get payrollTotalsDeductions => 'কাটা';

  @override
  String get payrollTotalsNet => 'নিট বেতন';

  @override
  String get payrollTotalsEmployer => 'নিয়োগকর্তার PF/ESI/LWF';

  @override
  String get payrollLopEdited => 'হাতে লেখা';

  @override
  String get payrollLopReset => 'হাজিরা ব্যবহার করুন';

  @override
  String get payrollAddDeduction => 'কাটা যোগ করুন';

  @override
  String get payrollDeductionName => 'কাটা';

  @override
  String get payrollDeductionAmount => 'অঙ্ক';

  @override
  String get payrollEdit => 'সম্পাদনা';

  @override
  String get payrollView => 'বেতন স্লিপ';

  @override
  String get payrollErrorsRunExists => 'সেই মাসের বেতন আগে থেকেই আছে।';

  @override
  String get payrollErrorsEarlierRunOpen =>
      'আগে আগের মাসের খসড়া চূড়ান্ত বা বাতিল করুন।';

  @override
  String get payrollErrorsRunNotDraft => 'শুধু খসড়া বদলানো যায়।';

  @override
  String get payrollErrorsRunEmpty => 'চূড়ান্ত করার মতো কোনো বেতন স্লিপ নেই।';

  @override
  String get payrollErrorsRunNotFinalized => 'আগে বেতন চূড়ান্ত করুন।';

  @override
  String get payrollErrorsRunPaid => 'দেওয়া বেতন বাতিল করা যায় না।';

  @override
  String get payrollErrorsLaterRunFinal =>
      'পরের মাস আগেই চূড়ান্ত; আগে সেটি বাতিল করুন।';

  @override
  String get payrollErrorsLopExceedsDays =>
      'বেতন কাটার দিন মাসের দিনের চেয়ে বেশি।';

  @override
  String get payrollErrorsDeductionsExceedPay => 'কাটা বেতনের চেয়ে বেশি।';

  @override
  String get payrollErrorsInvalidPeriod => 'মাস বেছে নিন।';

  @override
  String get payrollErrorsInvalidSettings => 'সেটিংস দেখে নিন।';

  @override
  String get payrollErrorsReservedCode =>
      'এই কোড স্বয়ংক্রিয় বকেয়ার জন্য সংরক্ষিত।';

  @override
  String get payrollErrorsInvalidInstalment =>
      'কিস্তি 0-এর বেশি এবং অঙ্কের বেশি নয় হতে হবে।';

  @override
  String get payrollErrorsRecoveryBeforeLoan =>
      'ঋণ দেওয়ার আগে আদায় শুরু হতে পারে না।';

  @override
  String get payrollErrorsEmployeeNotActive => 'এই কর্মচারী ছেড়ে গেছেন।';

  @override
  String get payrollErrorsLoanPartlyRecovered =>
      'এর কিছু অংশ আগেই আদায় হয়েছে; বাতিল করা যাবে না।';

  @override
  String get payrollErrorsChallanDetailsRequired =>
      'BSR কোড ও চালানের ক্রমিক নম্বর দিন।';

  @override
  String get payrollErrorsInvalidBsrCode => 'BSR কোডে 7 অঙ্ক থাকে।';

  @override
  String get payrollErrorsInvalidChallanSerial =>
      'চালানের ক্রমিক নম্বরে 5 অঙ্ক পর্যন্ত থাকে।';

  @override
  String get payrollErrorsInvalidTan => 'এই TAN বৈধ নয় (যেমন MUMA12345B)।';

  @override
  String get payrollErrorsNoFinalPayslips =>
      'সেই বছরের কোনো চূড়ান্ত বেতন স্লিপ নেই।';

  @override
  String get payrollErrorsInvalidTime => '09:30-এর মতো 24 ঘণ্টার সময় দিন।';

  @override
  String get payrollErrorsHalfDayLongerThanFull =>
      'অর্ধদিবস পূর্ণদিবসের চেয়ে লম্বা হতে পারে না।';

  @override
  String get payrollErrorsInvalidAmount => 'অঙ্ক দিন।';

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
  String get payrollSettingsTitle => 'বেতনের সেটিংস';

  @override
  String get payrollSettingsSubtitle =>
      'নিবন্ধন কোড, সাপ্তাহিক ছুটি ও রাজ্যের কর।';

  @override
  String get payrollSettingsPfCode => 'EPF প্রতিষ্ঠান কোড';

  @override
  String get payrollSettingsEsiCode => 'ESI নিয়োগকর্তা কোড';

  @override
  String get payrollSettingsLabourCode =>
      'শ্রম কোডের 50% বেতন নিয়ম প্রয়োগ করুন';

  @override
  String get payrollSettingsLabourCodeHint =>
      'সামাজিক সুরক্ষা কোড অনুযায়ী (21 নভে 2025 থেকে), ভাতা বেতনের অর্ধেকের বেশি হলে অতিরিক্ত অংশ PF বেতন ধরা হয়।';

  @override
  String get payrollSettingsWeeklyOffs => 'সাপ্তাহিক ছুটি';

  @override
  String get payrollSettingsLwf => 'শ্রমিক কল্যাণ তহবিল';

  @override
  String get payrollSettingsLwfEmployee => 'কর্মচারীর অংশ (₹)';

  @override
  String get payrollSettingsLwfEmployer => 'নিয়োগকর্তার অংশ (₹)';

  @override
  String get payrollSettingsLwfMonths => 'যে মাসে কাটা হয়';

  @override
  String get payrollSettingsEncashment => 'দৈনিক ছুটির নগদায়ন';

  @override
  String payrollSettingsDivisor(String n) {
    return 'মাসিক বেতন ÷ $n';
  }

  @override
  String get payrollSettingsSave => 'সংরক্ষণ করুন';

  @override
  String get payrollSettingsTan => 'TAN (কর কর্তন অ্যাকাউন্ট নম্বর)';

  @override
  String get payrollSlipTitle => 'বেতন স্লিপ';

  @override
  String payrollSlipFor(String month) {
    return '$month-এর বেতন স্লিপ';
  }

  @override
  String get payrollSlipEarnings => 'আয়';

  @override
  String get payrollSlipDeductions => 'কাটা';

  @override
  String get payrollSlipNetPay => 'নিট বেতন';

  @override
  String get payrollSlipInWords => 'কথায়';

  @override
  String get payrollSlipEmployer => 'নিয়োগকর্তার অবদান (কাটা নয়)';

  @override
  String get payrollSlipTax => 'আয়করের হিসাব';

  @override
  String get payrollSlipAnnualSalary => 'বছরের আনুমানিক বেতন';

  @override
  String get payrollSlipTaxableIncome => 'করযোগ্য আয়';

  @override
  String get payrollSlipAnnualTax => 'বছরের কর';

  @override
  String get payrollSlipDeductedSoFar => 'এখন পর্যন্ত কাটা';

  @override
  String get payrollSlipPfEmployee => 'প্রভিডেন্ট ফান্ড';

  @override
  String get payrollSlipEsiEmployee => 'ESI';

  @override
  String get payrollSlipPt => 'বৃত্তি কর';

  @override
  String get payrollSlipLwf => 'শ্রমিক কল্যাণ তহবিল';

  @override
  String get payrollSlipTds => 'আয়কর (TDS)';

  @override
  String get payrollSlipEps => 'পেনশন (EPS)';

  @override
  String get payrollSlipEpf => 'PF (নিয়োগকর্তা)';

  @override
  String get payrollSlipEdli => 'EDLI';

  @override
  String get payrollSlipAdmin => 'PF প্রশাসন';

  @override
  String get payrollSlipEsiEmployer => 'ESI (নিয়োগকর্তা)';

  @override
  String get payrollSlipComputerGenerated =>
      'এটি কম্পিউটারে তৈরি বেতন স্লিপ, স্বাক্ষর লাগে না।';

  @override
  String payrollSlipEstimated(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$countটি আগের মাস',
      one: '$countটি আগের মাস',
    );
    return 'বেতন কাঠামো থেকে অনুমিত $_temp0 অন্তর্ভুক্ত (Varchasv-এর আগে দেওয়া)।';
  }

  @override
  String get payrollExtraTitle => 'অতিরিক্ত আয় (শুধু এই মাস)';

  @override
  String get payrollExtraName => 'আয়';

  @override
  String get payrollExtraAmount => 'অঙ্ক';

  @override
  String get payrollExtraAdd => 'আয় যোগ করুন';

  @override
  String get payrollExtraEsiExcluded => 'ESI বেতনে নয় (যেমন বোনাস)';

  @override
  String get payrollLoanRecoveryTitle => 'ঋণ ও অগ্রিমের কিস্তি';

  @override
  String get payrollLoanRecoveryHint =>
      'এই মাসে বাদ দিতে 0 লিখুন; কিস্তি ব্যবহার করতে খালি করুন।';

  @override
  String get payrollRegister => 'বেতন রেজিস্টার';

  @override
  String get payrollEmail => 'বেতন স্লিপ ইমেল করুন';

  @override
  String payrollEmailed(String sent) {
    return '$sent ইমেল করা হয়েছে।';
  }

  @override
  String payrollNoEmail(String codes) {
    return 'ইমেল ঠিকানা নেই: $codes';
  }

  @override
  String get statutoryTitle => 'বিধিবদ্ধ দেনা ও TDS';

  @override
  String get statutorySubtitle =>
      'চূড়ান্ত বেতন থেকে PF, ESI, বৃত্তি কর, LWF ও TDS, কী দেওয়া হয়েছে, ত্রৈমাসিক TDS রিটার্ন ও ফর্ম 16।';

  @override
  String get statutoryFy => 'আর্থিক বছর';

  @override
  String get statutoryDues => 'দেনা ও প্রদান';

  @override
  String get statutoryKind => 'ধরন';

  @override
  String get statutoryKindsPf => 'PF';

  @override
  String get statutoryKindsEsi => 'ESI';

  @override
  String get statutoryKindsPt => 'বৃত্তি কর';

  @override
  String get statutoryKindsLwf => 'LWF';

  @override
  String get statutoryKindsTds => 'TDS';

  @override
  String get statutoryPeriod => 'বেতনের মাস';

  @override
  String get statutoryDue => 'দেয়';

  @override
  String get statutoryPaid => 'দেওয়া';

  @override
  String get statutoryBalance => 'বাকি';

  @override
  String get statutoryDueDate => 'শেষ তারিখ';

  @override
  String get statutoryPay => 'প্রদান লিখুন';

  @override
  String get statutoryPaidOn => 'দেওয়ার তারিখ';

  @override
  String get statutoryAccount => 'থেকে দেওয়া';

  @override
  String get statutoryReference => 'চালান / TRRN নং';

  @override
  String get statutoryBsrCode => 'BSR কোড';

  @override
  String get statutoryChallanSerial => 'চালানের ক্রমিক নং';

  @override
  String get statutoryRecord => 'প্রদান সংরক্ষণ';

  @override
  String get statutoryNone => 'এই বছরে এখনো চূড়ান্ত বেতন নেই।';

  @override
  String get statutoryOverdue => 'মেয়াদোত্তীর্ণ';

  @override
  String get statutoryQ24Title => 'ত্রৈমাসিক TDS রিটার্ন (ফর্ম 24Q)';

  @override
  String get statutoryQ24Quarter => 'ত্রৈমাসিক';

  @override
  String get statutoryQ24Quarters1 => 'Q1 · এপ্রিল–জুন';

  @override
  String get statutoryQ24Quarters2 => 'Q2 · জুলাই–সেপ্টে';

  @override
  String get statutoryQ24Quarters3 => 'Q3 · অক্টো–ডিসে';

  @override
  String get statutoryQ24Quarters4 => 'Q4 · জানু–মার্চ';

  @override
  String get statutoryQ24Deductees => 'কর্তিত ব্যক্তির সারি';

  @override
  String get statutoryQ24Challans => 'চালান';

  @override
  String get statutoryQ24TotalTds => 'TDS';

  @override
  String get statutoryQ24Download => 'কর্তিত ব্যক্তির সারি (CSV)';

  @override
  String get statutoryQ24DownloadAnnex2 => 'পরিশিষ্ট II (CSV)';

  @override
  String get statutoryQ24RpuHint =>
      'এগুলো NSDL রিটার্ন প্রিপারেশন ইউটিলিটি (RPU)-তে আমদানি করুন, FVU দিয়ে ফাইল যাচাই করুন, তারপর TIN-NSDL-এ আপলোড করুন।';

  @override
  String get statutoryQ24WarningsTanMissing => 'বেতনের সেটিংসে TAN দিন।';

  @override
  String statutoryQ24WarningsPanMissing(String detail) {
    return '$detail-এর প্যান নেই: প্যান ছাড়া 20% হারে কর কাটতে হবে।';
  }

  @override
  String statutoryQ24WarningsDepositMismatch(String detail) {
    return '$detail-এর জন্য কাটা ও জমা দেওয়া কর মিলছে না।';
  }

  @override
  String get statutoryForm16Title => 'ফর্ম 16';

  @override
  String get statutoryForm16Hint =>
      'পার্ট B বেতন থেকে। পার্ট A TRACES থেকে ডাউনলোড করে জুড়ুন; দুটিতেই নিয়োগকর্তার স্বাক্ষর।';

  @override
  String get statutoryForm16View => 'পার্ট B';

  @override
  String get form16Title => 'ফর্ম 16 · পার্ট B';

  @override
  String get form16Subtitle =>
      'বেতনের উৎসে কাটা করের জন্য ধারা 203 অনুযায়ী শংসাপত্র';

  @override
  String get form16Employer => 'নিয়োগকর্তা';

  @override
  String get form16Employee => 'কর্মচারী';

  @override
  String get form16Tan => 'TAN';

  @override
  String get form16Pan => 'প্যান';

  @override
  String get form16Ay => 'মূল্যায়ন বছর';

  @override
  String get form16Period => 'চাকরির সময়কাল';

  @override
  String get form16Salary => 'দেওয়া বেতন';

  @override
  String get form16Gross => 'মোট বেতন';

  @override
  String get form16Previous => 'আগের নিয়োগকর্তার বেতন';

  @override
  String get form16Exemptions => 'বাদ: ধারা 16 অনুযায়ী ছাড় ও কর্তন';

  @override
  String get form16HraExempt => 'বাড়িভাড়া ভাতা ছাড়';

  @override
  String get form16StandardDeduction => 'স্ট্যান্ডার্ড ডিডাকশন';

  @override
  String get form16Pt => 'বৃত্তি কর';

  @override
  String get form16HouseProperty => 'বাড়ি সম্পত্তি থেকে আয় (গৃহঋণের সুদ)';

  @override
  String get form16ChapterVIA => 'অধ্যায় VI-A অনুযায়ী ছাড়';

  @override
  String get form16TaxableIncome => 'মোট করযোগ্য আয়';

  @override
  String get form16Tax => 'মোট আয়ের উপর কর';

  @override
  String get form16Rebate => 'ধারা 87A অনুযায়ী রিবেট';

  @override
  String get form16Surcharge => 'সারচার্জ';

  @override
  String get form16Cess => 'স্বাস্থ্য ও শিক্ষা সেস';

  @override
  String get form16Total => 'প্রদেয় কর';

  @override
  String get form16Regime => 'কর ব্যবস্থা';

  @override
  String get form16TdsQuarterly => 'কাটা ও জমা দেওয়া কর';

  @override
  String get form16Quarter => 'ত্রৈমাসিক';

  @override
  String get form16Challans => 'চালান (BSR কোড · তারিখ · ক্রমিক নং)';

  @override
  String get form16TdsDeducted => 'মোট কাটা কর';

  @override
  String get form16Balance => 'প্রদেয় কর (ফেরতযোগ্য)';

  @override
  String get form16Verification =>
      'উপলব্ধ হিসাবের খাতা, নথি ও রেকর্ডের ভিত্তিতে উপরের তথ্য সত্য ও সঠিক বলে প্রত্যয়িত করা হচ্ছে।';

  @override
  String get form16Signature => 'কর কাটার দায়িত্বপ্রাপ্ত ব্যক্তির স্বাক্ষর';

  @override
  String get form16PartA => 'পার্ট A (TRACES থেকে) জুড়তে হবে।';

  @override
  String form16Missing(String months) {
    return '$months-এর বেতন স্লিপ এখানে নেই (Varchasv-এর আগে দেওয়া)। স্বাক্ষরের আগে সেই বেতন ও কর যোগ করুন।';
  }

  @override
  String get mfgBomsTitle => 'উপকরণ তালিকা (BOM)';

  @override
  String get mfgBomsSubtitle =>
      'আপনি যা তৈরি করেন তার প্রতিটিতে কী লাগে, অপচয়, কাজের কেন্দ্রের সময় ও ওভারহেড সহ।';

  @override
  String get mfgBomsNew => 'নতুন বিওএম';

  @override
  String get mfgBomsItem => 'তৈরি পণ্য';

  @override
  String get mfgBomsVersion => 'সংস্করণ';

  @override
  String get mfgBomsOutputQty => 'উৎপাদন (পরিমাণ)';

  @override
  String get mfgBomsOverhead => 'প্রতি ব্যাচে স্থির ওভারহেড (₹)';

  @override
  String get mfgBomsComponent => 'উপকরণ';

  @override
  String get mfgBomsQty => 'পরিমাণ';

  @override
  String get mfgBomsWastage => 'অপচয় %';

  @override
  String get mfgBomsOperations => 'প্রক্রিয়া';

  @override
  String get mfgBomsOperation => 'প্রক্রিয়া';

  @override
  String get mfgBomsWorkCentre => 'কাজের কেন্দ্র';

  @override
  String get mfgBomsMinutes => 'মিনিট';

  @override
  String get mfgBomsAddLine => 'উপকরণ যোগ করুন';

  @override
  String get mfgBomsAddOperation => 'প্রক্রিয়া যোগ করুন';

  @override
  String get mfgBomsSave => 'বিওএম সংরক্ষণ';

  @override
  String get mfgBomsMakeDefault => 'প্রধান হিসেবে ব্যবহার করুন';

  @override
  String get mfgBomsDefault => 'প্রধান';

  @override
  String get mfgBomsArchive => 'আর্কাইভ করুন';

  @override
  String get mfgBomsArchived => 'আর্কাইভ';

  @override
  String get mfgBomsUnitCost => 'প্রতি এককের খরচ';

  @override
  String get mfgBomsOverheadPerUnit => 'প্রতি এককের ওভারহেড';

  @override
  String get mfgBomsRate => 'দর';

  @override
  String get mfgBomsCost => 'খরচ';

  @override
  String get mfgBomsNone => 'এখনো কোনো বিওএম নেই।';

  @override
  String get mfgBomsNotes => 'নোট';

  @override
  String mfgBomsLines(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$countটি উপকরণ',
      one: '$countটি উপকরণ',
    );
    return '$_temp0';
  }

  @override
  String get mfgWorkCentresTitle => 'কাজের কেন্দ্র';

  @override
  String get mfgWorkCentresName => 'কাজের কেন্দ্র';

  @override
  String get mfgWorkCentresCostPerHour => 'প্রতি ঘণ্টার খরচ (₹)';

  @override
  String get mfgWorkCentresAdd => 'কাজের কেন্দ্র যোগ করুন';

  @override
  String get mfgWorkCentresSave => 'সংরক্ষণ করুন';

  @override
  String get mfgOrdersTitle => 'উৎপাদন অর্ডার';

  @override
  String get mfgOrdersSubtitle =>
      'উৎপাদনের পরিকল্পনা, শুরু ও সমাপ্তি। উপকরণ স্টক থেকে যায় আর উৎপাদন খরচে আসে।';

  @override
  String get mfgOrdersNew => 'নতুন উৎপাদন অর্ডার';

  @override
  String get mfgOrdersItem => 'পণ্য';

  @override
  String get mfgOrdersQty => 'পরিমাণ';

  @override
  String get mfgOrdersDate => 'তারিখ';

  @override
  String get mfgOrdersStatus => 'অবস্থা';

  @override
  String get mfgOrdersStatusesPlanned => 'পরিকল্পিত';

  @override
  String get mfgOrdersStatusesReleased => 'শুরু হয়েছে';

  @override
  String get mfgOrdersStatusesCompleted => 'সম্পূর্ণ';

  @override
  String get mfgOrdersStatusesCancelled => 'বাতিল';

  @override
  String get mfgOrdersProduced => 'উৎপাদিত';

  @override
  String get mfgOrdersRejected => 'বাতিল মাল';

  @override
  String get mfgOrdersRelease => 'শুরু করুন';

  @override
  String get mfgOrdersIssue => 'অতিরিক্ত উপকরণ দিন';

  @override
  String get mfgOrdersComplete => 'উৎপাদন লিখুন';

  @override
  String get mfgOrdersGoodQty => 'ভালো পরিমাণ';

  @override
  String get mfgOrdersRejectedQty => 'বাতিল';

  @override
  String get mfgOrdersClose => 'এরপর অর্ডার বন্ধ করুন';

  @override
  String get mfgOrdersRemaining => 'এখনো বানাতে হবে';

  @override
  String get mfgOrdersMaterials => 'বাকির জন্য উপকরণ';

  @override
  String get mfgOrdersEntries => 'ইতিহাস';

  @override
  String get mfgOrdersUnitCost => 'একক খরচ';

  @override
  String get mfgOrdersMaterialCost => 'উপকরণ খরচ';

  @override
  String get mfgOrdersOverheadCost => 'ওভারহেড';

  @override
  String get mfgOrdersKindsIssue => 'অতিরিক্ত উপকরণ';

  @override
  String get mfgOrdersKindsComplete => 'উৎপাদন';

  @override
  String get mfgOrdersReleaseNow => 'এখনই শুরু করুন';

  @override
  String get mfgOrdersNone => 'এখনো কোনো উৎপাদন অর্ডার নেই।';

  @override
  String get mfgOrdersSave => 'অর্ডার তৈরি করুন';

  @override
  String get mfgOrdersCancel => 'অর্ডার বাতিল করুন';

  @override
  String get mfgMrpTitle => 'মাল পরিকল্পনা (MRP)';

  @override
  String get mfgMrpSubtitle =>
      'খোলা বিক্রয় অর্ডার ও পুনরায় অর্ডার স্তর পূরণে কী বানাবেন আর কী কিনবেন, স্টক ও আগেই অর্ডার দেওয়া বাদ দিয়ে।';

  @override
  String get mfgMrpAsOf => 'এই তারিখ অনুযায়ী পরিকল্পনা';

  @override
  String get mfgMrpAction => 'কাজ';

  @override
  String get mfgMrpActionsMake => 'বানান';

  @override
  String get mfgMrpActionsBuy => 'কিনুন';

  @override
  String get mfgMrpQty => 'পরিমাণ';

  @override
  String get mfgMrpNeedBy => 'যে তারিখে লাগবে';

  @override
  String get mfgMrpReleaseBy => 'শুরু / অর্ডারের শেষ তারিখ';

  @override
  String get mfgMrpOnHand => 'হাতে';

  @override
  String get mfgMrpOnOrder => 'অর্ডারে';

  @override
  String get mfgMrpSupplier => 'সরবরাহকারী';

  @override
  String get mfgMrpConvert => 'বাছাই করাগুলোর অর্ডার তৈরি করুন';

  @override
  String mfgMrpCreated(String orders) {
    return '$orders তৈরি হয়েছে।';
  }

  @override
  String get mfgMrpNone => 'পরিকল্পনার দরকার নেই: স্টক ও অর্ডার চাহিদা মেটায়।';

  @override
  String get mfgJobWorkTitle => 'জব ওয়ার্ক';

  @override
  String get mfgJobWorkSubtitle =>
      'চালানে জব ওয়ার্কারের কাছে পাঠানো ও প্রক্রিয়ার পর ফেরত আসা মাল। কাঁচামাল এক বছরের মধ্যে ফেরত আসতে হবে (মূলধনী মাল তিন বছরে)।';

  @override
  String get mfgJobWorkSend => 'জব ওয়ার্কে পাঠান';

  @override
  String get mfgJobWorkReceive => 'ফেরত নিন';

  @override
  String get mfgJobWorkJobWorker => 'জব ওয়ার্কার';

  @override
  String get mfgJobWorkProcess => 'প্রক্রিয়া';

  @override
  String get mfgJobWorkSent => 'পাঠানো';

  @override
  String get mfgJobWorkPending => 'এখনো জব ওয়ার্কারের কাছে';

  @override
  String get mfgJobWorkReturnBy => 'ফেরতের শেষ তারিখ';

  @override
  String get mfgJobWorkOverdue => 'মেয়াদোত্তীর্ণ';

  @override
  String get mfgJobWorkReceived => 'ফেরত পাওয়া পণ্য';

  @override
  String get mfgJobWorkConsumed => 'ব্যবহৃত কাঁচামাল';

  @override
  String get mfgJobWorkCharges => 'জব চার্জ (₹)';

  @override
  String get mfgJobWorkFrom => 'চালান থেকে';

  @override
  String get mfgJobWorkItc04 => 'ITC-04 (ষাণ্মাসিক)';

  @override
  String get mfgJobWorkHalf => 'অর্ধবর্ষ';

  @override
  String get mfgJobWorkHalvesH1 => 'এপ্রিল–সেপ্টেম্বর';

  @override
  String get mfgJobWorkHalvesH2 => 'অক্টোবর–মার্চ';

  @override
  String get mfgJobWorkSentTable => 'পাঠানো মাল';

  @override
  String get mfgJobWorkReceivedTable => 'ফেরত আসা মাল';

  @override
  String get mfgJobWorkPendingTable => 'জব ওয়ার্কারের কাছে বাকি';

  @override
  String get mfgJobWorkNone => 'এখনো কোনো জব ওয়ার্ক নেই।';

  @override
  String get mfgJobWorkCapitalGoods => 'মূলধনী মাল';

  @override
  String get mfgErrorsBomCycle =>
      'এতে চক্র তৈরি হয়: পণ্যটির নিজেকেই দরকার হবে।';

  @override
  String get mfgErrorsBomEmpty => 'অন্তত একটি উপকরণ যোগ করুন।';

  @override
  String get mfgErrorsInvalidOutputQty => 'এক ব্যাচে কতটা তৈরি হয় দিন।';

  @override
  String get mfgErrorsDuplicateComponent => 'একটি উপকরণ দুবার আছে।';

  @override
  String get mfgErrorsUnknownWorkCentre => 'কাজের কেন্দ্র বেছে নিন।';

  @override
  String get mfgErrorsNoBom => 'এই পণ্যের কোনো সক্রিয় বিওএম নেই।';

  @override
  String get mfgErrorsBomArchived => 'সেই বিওএম আর্কাইভ করা।';

  @override
  String get mfgErrorsOrderNotPlanned => 'শুধু পরিকল্পিত অর্ডার শুরু করা যায়।';

  @override
  String get mfgErrorsOrderNotReleased => 'আগে অর্ডার শুরু করুন।';

  @override
  String get mfgErrorsSupplierRequired =>
      'কেনার পণ্যের জন্য সরবরাহকারী বেছে নিন।';

  @override
  String get mfgErrorsUnknownJobWorker =>
      'জব ওয়ার্কার হিসেবে সরবরাহকারী বা গ্রাহক বেছে নিন।';

  @override
  String get mfgErrorsUnknownChallan => 'পাঠানো চালান বেছে নিন।';

  @override
  String get mfgErrorsChallanCancelled => 'সেই চালান বাতিল।';

  @override
  String get mfgErrorsItemNotSent => 'এই পণ্য এই চালানে পাঠানো হয়নি।';

  @override
  String get mfgErrorsMoreThanSent =>
      'এটি জব ওয়ার্কারের কাছে বাকির চেয়ে বেশি।';

  @override
  String get mfgErrorsChallanHasReceipts =>
      'এই চালানে মাল ফেরত এসেছে; আগে সেগুলো বাতিল করুন।';

  @override
  String get posBillingTitle => 'বিলিং';

  @override
  String get posBillingTerminal => 'কাউন্টার';

  @override
  String get posBillingChooseTerminal => 'কাউন্টার বেছে নিন';

  @override
  String get posBillingOpenShift => 'শিফট শুরু করুন';

  @override
  String get posBillingOpeningCash => 'শুরুর নগদ (₹)';

  @override
  String get posBillingCloseShift => 'শিফট বন্ধ করুন';

  @override
  String get posBillingCountedCash => 'গোনা নগদ (₹)';

  @override
  String get posBillingExpected => 'প্রত্যাশিত';

  @override
  String get posBillingDifference => 'পার্থক্য';

  @override
  String get posBillingSearch => 'বারকোড স্ক্যান করুন বা পণ্য খুঁজুন';

  @override
  String get posBillingCart => 'বিল';

  @override
  String get posBillingEmpty => 'বিল শুরু করতে পণ্য যোগ করুন।';

  @override
  String get posBillingQty => 'পরিমাণ';

  @override
  String get posBillingPrice => 'দাম';

  @override
  String get posBillingAmount => 'অঙ্ক';

  @override
  String get posBillingDiscount => 'বিলে ছাড় (₹)';

  @override
  String get posBillingCustomer => 'গ্রাহকের মোবাইল (পয়েন্টের জন্য)';

  @override
  String get posBillingCustomerName => 'নাম';

  @override
  String posBillingPoints(String points) {
    return '$points পয়েন্ট';
  }

  @override
  String get posBillingRedeem => 'পয়েন্ট ব্যবহার করুন';

  @override
  String posBillingRedeemable(String points, String value) {
    return '$points পয়েন্ট পর্যন্ত (₹$value)';
  }

  @override
  String get posBillingPayments => 'প্রদান';

  @override
  String get posBillingModesCash => 'নগদ';

  @override
  String get posBillingModesUpi => 'UPI';

  @override
  String get posBillingModesCard => 'কার্ড';

  @override
  String get posBillingModesCredit => 'ধারে';

  @override
  String get posBillingReference => 'রেফারেন্স';

  @override
  String get posBillingAddPayment => 'ভাগ করে প্রদান';

  @override
  String get posBillingPay => 'বিল সম্পূর্ণ করুন';

  @override
  String get posBillingTotal => 'মোট';

  @override
  String get posBillingChange => 'ফেরত দিতে হবে';

  @override
  String get posBillingDue => 'এখনো বাকি';

  @override
  String get posBillingTaxable => 'করযোগ্য';

  @override
  String get posBillingTax => 'জিএসটি';

  @override
  String get posBillingRoundOff => 'রাউন্ড অফ';

  @override
  String posBillingDone(String number) {
    return 'বিল $number সংরক্ষিত';
  }

  @override
  String get posBillingPrint => 'রসিদ প্রিন্ট';

  @override
  String get posBillingNewBill => 'নতুন বিল';

  @override
  String get posBillingShiftTotals => 'এই শিফট';

  @override
  String get posBillingBills => 'বিল';

  @override
  String get posBillingDeviceTerminal =>
      'এই কাউন্টার নিজের ডিভাইস থেকে বিল করে (অফলাইন অ্যাপ)।';

  @override
  String posBillingApplyOffer(String name) {
    return 'Apply $name';
  }

  @override
  String get posBillsTitle => 'পিওএস বিল';

  @override
  String get posBillsSubtitle => 'একদিনের সব কাউন্টারের বিল।';

  @override
  String get posBillsDate => 'তারিখ';

  @override
  String get posBillsNumber => 'বিল নং';

  @override
  String get posBillsTime => 'সময়';

  @override
  String get posBillsMode => 'প্রদানের পদ্ধতি';

  @override
  String get posBillsVoid => 'বাতিল করুন';

  @override
  String get posBillsVoided => 'বাতিল';

  @override
  String get posBillsReason => 'কারণ';

  @override
  String get posBillsSummary => 'দিনের সারাংশ';

  @override
  String get posBillsTopItems => 'সবচেয়ে বেশি বিক্রি';

  @override
  String get posBillsMismatch => 'ডিভাইসের মোট আলাদা ছিল';

  @override
  String get posBillsNone => 'এই দিনে কোনো বিল নেই।';

  @override
  String get posSettingsTitle => 'কাউন্টার সেটিং';

  @override
  String get posSettingsSubtitle =>
      'দাম, লয়্যালটি পয়েন্ট, ছাড়ের সীমা ও কাউন্টার।';

  @override
  String get posSettingsPricesIncludeTax => 'দামে জিএসটি অন্তর্ভুক্ত';

  @override
  String get posSettingsLoyalty => 'লয়্যালটি পয়েন্ট';

  @override
  String get posSettingsLoyaltyEnabled => 'লয়্যালটি পয়েন্ট দিন';

  @override
  String get posSettingsPointsPer100 => 'প্রতি ₹100-এ পয়েন্ট';

  @override
  String get posSettingsPointValue => 'এক পয়েন্টের মূল্য (₹)';

  @override
  String get posSettingsMaxRedeem =>
      'পয়েন্টে দেওয়া যায় বিলের সর্বোচ্চ অংশ (%)';

  @override
  String get posSettingsFooter => 'রসিদের নিচের লেখা';

  @override
  String get posSettingsTerminals => 'কাউন্টার';

  @override
  String get posSettingsTerminalName => 'কাউন্টারের নাম';

  @override
  String get posSettingsWarehouse => 'থেকে বিক্রি';

  @override
  String get posSettingsDevice => 'অফলাইন ডিভাইস';

  @override
  String get posSettingsNoDevice => 'কোনোটি নয় (ওয়েব বিলিং)';

  @override
  String get posSettingsAddTerminal => 'কাউন্টার যোগ করুন';

  @override
  String get posSettingsSave => 'সংরক্ষণ করুন';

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
  String get posReceiptTaxInvoice => 'কর ইনভয়েস';

  @override
  String get posReceiptBillOfSupply => 'নগদ মেমো';

  @override
  String get posReceiptThanks => 'ধন্যবাদ! আবার আসবেন।';

  @override
  String posReceiptPointsEarned(String points, String balance) {
    return 'অর্জিত পয়েন্ট: $points · বাকি $balance';
  }

  @override
  String get posErrorsSessionNotOpen => 'আগে এই কাউন্টারে শিফট শুরু করুন।';

  @override
  String get posErrorsSessionAlreadyOpen => 'এই কাউন্টারে শিফট আগে থেকেই চলছে।';

  @override
  String get posErrorsSessionClosed => 'সেই শিফট বন্ধ।';

  @override
  String get posErrorsDeviceTerminal =>
      'এই কাউন্টার নিজের ডিভাইস থেকে বিল করে।';

  @override
  String get posErrorsTerminalOnOtherDevice => 'এই কাউন্টার অন্য ডিভাইসের।';

  @override
  String get posErrorsTooManyPoints =>
      'এই বিলে যত পয়েন্ট ব্যবহার করা যায় তার চেয়ে বেশি।';

  @override
  String get posErrorsLoyaltyNotAvailable => 'আগে গ্রাহকের মোবাইল নম্বর দিন।';

  @override
  String get posErrorsOverpaidNonCash =>
      'UPI ও কার্ড বাকি অঙ্কের বেশি হতে পারে না।';

  @override
  String get posErrorsUnderpaid => 'বিল পুরো মেটানো হয়নি।';

  @override
  String get posErrorsInvalidPayment => 'প্রদানের অঙ্ক দিন।';

  @override
  String get posErrorsCustomerRequiredForCredit =>
      'ধারে বিক্রির জন্য গ্রাহক বেছে নিন।';

  @override
  String get posErrorsDiscountExceedsAmount => 'ছাড় বিলের চেয়ে বেশি।';

  @override
  String get posErrorsVoidSameDayOnly => 'শুধু আজকের বিল বাতিল করা যায়।';

  @override
  String get posErrorsOrderNotOpen => 'সেই অর্ডার বন্ধ।';

  @override
  String get posErrorsBillNumberTaken => 'সেই বিল নম্বর আগেই ব্যবহৃত।';

  @override
  String get posErrorsInvalidPhone => '10 অঙ্কের মোবাইল নম্বর দিন।';

  @override
  String get posErrorsNoLines => 'অন্তত একটি পণ্য যোগ করুন।';

  @override
  String get posErrorsHelperIsSalesman =>
      'The helper cannot be the salesman on the same bill.';

  @override
  String get posErrorsOfferNoReturn =>
      'Goods bought on an offer that does not allow returns cannot be returned.';

  @override
  String get posDeviceNoTerminal =>
      'এই ডিভাইসে কোনো বিলিং কাউন্টার নেই। ওয়েবে পিওএস সেটিংস খুলে এই ডিভাইসে একটি কাউন্টার যুক্ত করুন, তারপর সিঙ্ক করুন।';

  @override
  String get posDeviceTodayBills => 'এই ডিভাইসে আজকের বিল';

  @override
  String get posDeviceWaiting => 'আপলোডের অপেক্ষায়';

  @override
  String get posDeviceUploaded => 'আপলোড হয়েছে';

  @override
  String posDeviceFailed(String error) {
    return 'গৃহীত হয়নি: $error';
  }

  @override
  String posDeviceMismatch(String total) {
    return 'সার্ভারের মোট $total';
  }

  @override
  String get posDeviceOfflineNote =>
      'বিলের নম্বর এই ডিভাইসে হয় এবং অনলাইনে এলে আপলোড হয়।';

  @override
  String get posDeviceNoFiscalYear =>
      'আজকের তারিখ কোনো আর্থিক বছরে নেই। আগে ক্লাউডের সঙ্গে সিঙ্ক করুন।';

  @override
  String get posPromoReferredBy => 'কে পাঠিয়েছেন (মোবাইল)';

  @override
  String posPromoReferredHint(String points) {
    return 'তিনি $points পয়েন্ট পাবেন';
  }

  @override
  String get posPromoCoupon => 'কুপন কোড';

  @override
  String posPromoCouponOk(String off) {
    return '$off ছাড়';
  }

  @override
  String get posPromoCard => 'ডিসকাউন্ট কার্ড';

  @override
  String get posPromoCardOff => 'ডিসকাউন্ট কার্ড';

  @override
  String posPromoCouponOff(String code) {
    return 'কুপন $code';
  }

  @override
  String posPromoVoucher(String code) {
    return 'গিফট ভাউচার $code';
  }

  @override
  String get posPromoToPay => 'দিতে হবে';

  @override
  String get posPromoVoucherCode => 'গিফট ভাউচার কোড';

  @override
  String get posPromoUseVoucher => 'ভাউচার ব্যবহার করুন';

  @override
  String get posPromoReferralPoints => 'রেফারেল পয়েন্ট';

  @override
  String get posPromoReferralPointsHint =>
      'যে সদস্যের পাঠানো গ্রাহক যোগ দিয়ে কেনেন (0 = বন্ধ)';

  @override
  String get posPromoErrorsCouponNotFound => 'এমন কুপন নেই, বা বন্ধ।';

  @override
  String get posPromoErrorsCouponNotValidToday => 'এই কুপন আজ বৈধ নয়।';

  @override
  String get posPromoErrorsCouponUsedUp => 'এই কুপন পুরো ব্যবহৃত।';

  @override
  String get posPromoErrorsCouponMinBill => 'বিল এই কুপনের ন্যূনতমের চেয়ে কম।';

  @override
  String get posPromoErrorsCardNotFound => 'এমন ডিসকাউন্ট কার্ড নেই, বা বন্ধ।';

  @override
  String get posPromoErrorsCardExpired => 'এই ডিসকাউন্ট কার্ডের মেয়াদ শেষ।';

  @override
  String get posPromoErrorsVoucherNotFound => 'ওই কোডের কোনো গিফট ভাউচার নেই।';

  @override
  String get posPromoErrorsVoucherNotUsable =>
      'এই গিফট ভাউচার পুরো ব্যবহৃত বা মেয়াদোত্তীর্ণ।';

  @override
  String get posPromoErrorsVoucherBalanceLow => 'ভাউচারে এত টাকা বাকি নেই।';

  @override
  String get posPromoErrorsVoucherMoreThanBill =>
      'ভাউচারের টাকা বিলের চেয়ে বেশি।';

  @override
  String get posPromoErrorsVoucherTwice => 'একই ভাউচার দুবার দেওয়া হয়েছে।';

  @override
  String get posPromoErrorsOnlineOnly =>
      'কুপন, কার্ড ও গিফট ভাউচারের জন্য অনলাইন কাউন্টার দরকার।';

  @override
  String get posCounterControls => 'কাউন্টার নিয়ন্ত্রণ';

  @override
  String get posCounterAllowRateChange => 'ক্যাশিয়ার দর বদলাতে পারেন';

  @override
  String get posCounterRequireSalesman => 'প্রতি লাইনে সেলসম্যান লাগবে';

  @override
  String get posCounterMaxLineDiscount => 'সর্বোচ্চ লাইন ছাড়, %';

  @override
  String get posCounterMaxBillDiscount => 'সর্বোচ্চ বিল ছাড়, %';

  @override
  String get posCounterLimitHint =>
      'ফাঁকা: সীমা নেই। বেশি হলে অনুমোদকের কারণ লাগবে।';

  @override
  String get posCounterSalesman => 'সেলসম্যান';

  @override
  String get posCounterNoSalesman => 'সেলসম্যান নেই';

  @override
  String get posCounterBillSalesman => 'বিলের সেলসম্যান';

  @override
  String get posCounterRate => 'দর';

  @override
  String get posCounterRateLocked => 'দর লক করা';

  @override
  String get posCounterDisc => 'ছাড় ₹';

  @override
  String get posCounterLineDiscount => 'লাইন ছাড় টাকায়';

  @override
  String posCounterVisits(String n) {
    return 'আসা: $n বার';
  }

  @override
  String posCounterSpent(String v) {
    return 'খরচ $v';
  }

  @override
  String posCounterReturned(String v) {
    return 'ফেরত $v';
  }

  @override
  String posCounterLastVisit(String date) {
    return 'শেষবার $date';
  }

  @override
  String get posCounterBuys => 'সাধারণত কেনেন';

  @override
  String get posCounterNewCustomer => 'নতুন গ্রাহক: এই বিলে যোগ দেবেন।';

  @override
  String get posCounterApprovalReason => 'অনুমোদনের কারণ';

  @override
  String get posCounterBrokenRate => 'দর বদলানো';

  @override
  String get posCounterBrokenLineDiscount => 'লাইন ছাড় সীমার বেশি';

  @override
  String get posCounterBrokenBillDiscount => 'বিল ছাড় সীমার বেশি';

  @override
  String get posCounterNeedsApprover => 'ম্যানেজারের অনুমোদন লাগবে';

  @override
  String get posCounterHold => 'বিল আটকে রাখুন';

  @override
  String posCounterHeldBills(String n) {
    return 'আটকানো বিল ($n)';
  }

  @override
  String get posCounterHoldLabel => 'কার জন্য? (ঐচ্ছিক)';

  @override
  String get posCounterHoldNow => 'রাখুন';

  @override
  String get posCounterUnnamed => 'গ্রাহক';

  @override
  String posCounterPieces(String n) {
    return 'পিস: $n';
  }

  @override
  String get posCounterResume => 'এটির বিল করুন';

  @override
  String get posCounterNoneHeld => 'কোনো আটকানো বিল নেই।';

  @override
  String get posCounterHoldFirst =>
      'অন্যটি নেওয়ার আগে চলতি বিল রাখুন বা শেষ করুন।';

  @override
  String get posCounterSizeStock => 'এখানে সাইজ অনুযায়ী স্টক';

  @override
  String get posCounterAddSize => 'এই রং ও সাইজ যোগ করুন';

  @override
  String get posCounterKeysSearch => 'স্ক্যান বা খোঁজ';

  @override
  String get posCounterKeysHold => 'বিল রাখুন';

  @override
  String get posCounterKeysHeld => 'আটকানো বিল';

  @override
  String get posCounterKeysCustomer => 'গ্রাহক';

  @override
  String get posCounterKeysDiscount => 'ছাড়';

  @override
  String get posCounterKeysCash => 'পুরো নগদ';

  @override
  String get posCounterKeysUpi => 'পুরো UPI';

  @override
  String get posCounterKeysCard => 'পুরো কার্ড';

  @override
  String get posCounterKeysPay => 'বিল শেষ';

  @override
  String get posCounterKeysExchange => 'ফেরত বা বদল';

  @override
  String get posCounterErrorsRateLocked =>
      'দর লক করা। ম্যানেজার কারণ দিয়ে অনুমতি দিতে পারেন।';

  @override
  String get posCounterErrorsDiscountOverLimit =>
      'লাইন ছাড় সীমার বেশি। ম্যানেজার কারণ দিয়ে অনুমতি দিতে পারেন।';

  @override
  String get posCounterErrorsBillDiscountOverLimit =>
      'বিল ছাড় সীমার বেশি। ম্যানেজার কারণ দিয়ে অনুমতি দিতে পারেন।';

  @override
  String get posCounterErrorsSalesmanRequired =>
      'প্রতিটি লাইনের সেলসম্যান বাছুন।';

  @override
  String get posCounterErrorsUnknownSalesman =>
      'সেই সেলসম্যান কর্মী তালিকায় নেই।';

  @override
  String get posCounterErrorsHeldBillGone =>
      'সেই আটকানো বিল আগেই নেওয়া হয়েছে।';

  @override
  String get posCounterAutoSendBill =>
      'গ্রাহক মোবাইল দিলে বিল নিজে থেকেই হোয়াটসঅ্যাপে পাঠান';

  @override
  String get posCounterBrowse => 'আইটেম দেখুন';

  @override
  String get posCounterItem => 'আইটেম';

  @override
  String posCounterPiecesInBill(String n) {
    return 'বিলে $n পিস';
  }

  @override
  String posCounterGrossAtRate(String v) {
    return 'দরে মোট $v';
  }

  @override
  String get posCounterOffers => 'ছাড় ও অফার';

  @override
  String get posCounterBreakdown => 'বিলের বিবরণ';

  @override
  String get posCounterInclGst => 'GST সহ';

  @override
  String get posCounterBillItems => 'বিলের আইটেম';

  @override
  String get posCounterScanToStart =>
      'বিল শুরু করতে বারকোড স্ক্যান করুন বা খুঁজুন। হোল্ড বিল নিতে F4 চাপুন।';

  @override
  String get posCounterBillHelper => 'Helper';

  @override
  String get posCounterSerials => 'Serial numbers, one for each piece';

  @override
  String get bankingAccountsTitle => 'ব্যাংক';

  @override
  String get bankingAccountsSubtitle =>
      'আপনার ব্যাংক স্টেটমেন্ট হিসাবের সঙ্গে মেলান।';

  @override
  String get bankingAccountsBookBalance => 'হিসাব অনুযায়ী';

  @override
  String get bankingAccountsStatementBalance => 'ব্যাংক অনুযায়ী';

  @override
  String bankingAccountsAsOf(String date) {
    return '$date তারিখে';
  }

  @override
  String bankingAccountsUnmatched(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'মেলানোর $countটি লাইন',
      one: 'মেলানোর $countটি লাইন',
    );
    return '$_temp0';
  }

  @override
  String get bankingAccountsAllMatched => 'সব মিলেছে';

  @override
  String get bankingAccountsNone =>
      'এখনো কোনো ব্যাংক অ্যাকাউন্ট নেই। খাতার তালিকায় Bank Accounts-এর অধীনে খাতা যোগ করুন।';

  @override
  String get bankingAccountsReconcile => 'মেলান';

  @override
  String get bankingAccountsNoStatement => 'এখনো স্টেটমেন্ট নেই';

  @override
  String get bankingProfileTitle => 'ব্যাংকের তথ্য';

  @override
  String get bankingProfileBankName => 'ব্যাংক';

  @override
  String get bankingProfileLast4 => 'অ্যাকাউন্ট (শেষ 4 অঙ্ক)';

  @override
  String get bankingProfileIfsc => 'IFSC';

  @override
  String get bankingProfileSave => 'সংরক্ষণ করুন';

  @override
  String get bankingImportTitle => 'স্টেটমেন্ট আমদানি';

  @override
  String get bankingImportHint =>
      'নেট ব্যাংকিং থেকে স্টেটমেন্ট CSV-তে ডাউনলোড করুন (Excel থেকে: Save As → CSV)। কলাম শিরোনাম দেখে চেনা হয়, তাই বেশিরভাগ ভারতীয় ব্যাংক চলে।';

  @override
  String get bankingImportFile => 'স্টেটমেন্ট ফাইল (CSV)';

  @override
  String get bankingImportButton => 'আমদানি করুন';

  @override
  String bankingImportDone(String added, String duplicates, String matched) {
    return '$addedটি লাইন যোগ হয়েছে, $duplicatesটি আগে থেকেই ছিল, $matchedটি নিজে থেকেই মিলেছে।';
  }

  @override
  String get bankingFeedTitle => 'ব্যাংক ফিড';

  @override
  String get bankingFeedHint =>
      'আপনি সম্মতি দিলে লেনদেন RBI অ্যাকাউন্ট অ্যাগ্রিগেটর ব্যবস্থার মাধ্যমে আসে। প্রদানকারী যুক্ত না হওয়া পর্যন্ত সিমুলেটর কাজ করে।';

  @override
  String get bankingFeedConnect => 'যুক্ত করুন';

  @override
  String get bankingFeedFetch => 'এখন আনুন';

  @override
  String get bankingFeedDisconnect => 'সংযোগ বিচ্ছিন্ন করুন';

  @override
  String get bankingFeedStatusesActive => 'যুক্ত';

  @override
  String get bankingFeedStatusesPending => 'সম্মতির অপেক্ষায়';

  @override
  String get bankingFeedStatusesRevoked => 'বিচ্ছিন্ন';

  @override
  String bankingFeedFetched(String date) {
    return '$date পর্যন্ত আনা হয়েছে';
  }

  @override
  String bankingFeedDone(String added, String matched) {
    return '$addedটি নতুন লেনদেন, $matchedটি মিলেছে।';
  }

  @override
  String get bankingTabsOpen => 'মেলাতে হবে';

  @override
  String get bankingTabsMatched => 'মিলেছে';

  @override
  String get bankingTabsIgnored => 'উপেক্ষিত';

  @override
  String get bankingTabsBrs => 'মিলন বিবরণী';

  @override
  String get bankingLinesDate => 'তারিখ';

  @override
  String get bankingLinesDescription => 'বিবরণ';

  @override
  String get bankingLinesWithdrawal => 'উত্তোলন';

  @override
  String get bankingLinesDeposit => 'জমা';

  @override
  String get bankingLinesBalance => 'ব্যালান্স';

  @override
  String get bankingLinesSuggestion => 'মনে হচ্ছে';

  @override
  String get bankingLinesAccept => 'মেলান';

  @override
  String get bankingLinesCreate => 'এন্ট্রি করুন';

  @override
  String get bankingLinesIgnore => 'উপেক্ষা করুন';

  @override
  String get bankingLinesByHand => 'এন্ট্রি খুঁজুন';

  @override
  String get bankingLinesUnmatch => 'মিল সরান';

  @override
  String get bankingLinesRestore => 'ফিরিয়ে আনুন';

  @override
  String get bankingLinesAccount => 'এই খাতায় পোস্ট করুন';

  @override
  String get bankingLinesNarration => 'বিবরণ';

  @override
  String bankingLinesRule(String account) {
    return 'নিয়ম: $account';
  }

  @override
  String get bankingLinesApplyRules => 'নিয়ম অনুযায়ী সব পোস্ট করুন';

  @override
  String bankingLinesRulesDone(String count) {
    return '$countটি এন্ট্রি পোস্ট হয়েছে।';
  }

  @override
  String get bankingLinesNone => 'এখানে কিছু নেই।';

  @override
  String bankingLinesEntries(String from, String to) {
    return '$from থেকে $to পর্যন্ত না মেলা এন্ট্রি';
  }

  @override
  String get bankingLinesMatchSelected => 'বাছাই করা মেলান';

  @override
  String bankingLinesSelectedTotal(String total, String amount) {
    return '$amount-এর মধ্যে $total বাছাই';
  }

  @override
  String get bankingLinesReasonsAmount => 'একই অঙ্ক';

  @override
  String get bankingLinesReasonsSameDay => 'একই দিন';

  @override
  String get bankingLinesReasonsReference => 'একই রেফারেন্স';

  @override
  String get bankingLinesReasonsParty => 'পক্ষের নাম';

  @override
  String get bankingLinesIgnoreReason => 'Why is this line being set aside?';

  @override
  String get bankingLinesIgnoreHint =>
      'The reason and your name are kept. The line stays a difference in the reconciliation until an entry is made for it.';

  @override
  String get bankingLinesIgnoreSubmit => 'Set aside';

  @override
  String get bankingBrsAsOf => 'এই তারিখে';

  @override
  String get bankingBrsPerBooks => 'হিসাব অনুযায়ী ব্যালান্স';

  @override
  String get bankingBrsNotPresented =>
      'যোগ: দেওয়া কিন্তু এখনো জমা না পড়া চেক';

  @override
  String get bankingBrsNotCredited => 'বাদ: ব্যাংক এখনো জমা করেনি এমন জমা';

  @override
  String get bankingBrsBankDebits => 'বাদ: হিসাবে নেই এমন ব্যাংক ডেবিট';

  @override
  String get bankingBrsBankCredits => 'যোগ: হিসাবে নেই এমন ব্যাংক ক্রেডিট';

  @override
  String get bankingBrsPerBank => 'ব্যাংক অনুযায়ী ব্যালান্স';

  @override
  String bankingBrsStatement(String date) {
    return '$date-এ স্টেটমেন্ট ব্যালান্স';
  }

  @override
  String get bankingBrsDifference => 'পার্থক্য';

  @override
  String get bankingBrsBalanced => 'মিলেছে';

  @override
  String get bankingRulesTitle => 'ব্যাংক নিয়ম';

  @override
  String get bankingRulesSubtitle =>
      'এই শব্দগুলো থাকা স্টেটমেন্ট লাইন এক ক্লিকে খাতায় পোস্ট হয় (ব্যাংক চার্জ, সুদ, স্থায়ী নির্দেশ)।';

  @override
  String get bankingRulesContains => 'বিবরণে আছে';

  @override
  String get bankingRulesDirection => 'টাকা';

  @override
  String get bankingRulesDirectionsIn => 'এসেছে';

  @override
  String get bankingRulesDirectionsOut => 'গেছে';

  @override
  String get bankingRulesDirectionsAny => 'এসেছে বা গেছে';

  @override
  String get bankingRulesAccount => 'এখানে পোস্ট করুন';

  @override
  String get bankingRulesNarration => 'বিবরণ';

  @override
  String get bankingRulesPriority => 'অগ্রাধিকার';

  @override
  String get bankingRulesAdd => 'নিয়ম যোগ করুন';

  @override
  String get bankingRulesSave => 'সংরক্ষণ করুন';

  @override
  String get bankingSettlementsTitle => 'গেটওয়ে সেটলমেন্ট';

  @override
  String get bankingSettlementsSubtitle =>
      'Razorpay, PhonePe, Paytm ইত্যাদির প্রদান: সংগ্রহ বাদ ফেরত, ফি ও ফি-র উপর জিএসটি, ব্যাংকে একটি জমা হিসেবে।';

  @override
  String get bankingSettlementsProvider => 'গেটওয়ে';

  @override
  String get bankingSettlementsBank => 'যেখানে জমা';

  @override
  String get bankingSettlementsClearing => 'সংগ্রহ এখানে লেখা হয়েছিল';

  @override
  String get bankingSettlementsFile => 'সেটলমেন্ট রিপোর্ট (CSV)';

  @override
  String get bankingSettlementsImport => 'আমদানি করুন';

  @override
  String bankingSettlementsDone(String posted, String skipped, String matched) {
    return '$postedটি প্রদান পোস্ট হয়েছে, $skippedটি আগেই হয়েছিল, $matchedটি ব্যাংকের সঙ্গে মিলেছে।';
  }

  @override
  String get bankingSettlementsSettlementId => 'সেটলমেন্ট';

  @override
  String get bankingSettlementsSettledOn => 'সেটলের তারিখ';

  @override
  String get bankingSettlementsPayments => 'প্রদান';

  @override
  String get bankingSettlementsGross => 'সংগৃহীত';

  @override
  String get bankingSettlementsRefunds => 'ফেরত';

  @override
  String get bankingSettlementsFees => 'ফি';

  @override
  String get bankingSettlementsTax => 'ফি-র উপর জিএসটি';

  @override
  String get bankingSettlementsNet => 'প্রদত্ত';

  @override
  String get bankingSettlementsMatched => 'ব্যাংকে';

  @override
  String get bankingSettlementsNone => 'এখনো কোনো সেটলমেন্ট নেই।';

  @override
  String get bankingErrorsNoHeader =>
      'শিরোনামের সারি পাওয়া যায়নি। কলাম শিরোনাম সহ স্টেটমেন্ট CSV হিসেবে সংরক্ষণ করুন।';

  @override
  String get bankingErrorsNoRows => 'ফাইলে কোনো লেনদেন পাওয়া যায়নি।';

  @override
  String get bankingErrorsBadAmount => 'ফাইলের একটি অঙ্ক পড়া যায়নি।';

  @override
  String get bankingErrorsUnknownFormat =>
      'এটি সেটলমেন্ট রিপোর্ট মনে হচ্ছে না (settlement id, amount ও fee কলাম লাগে)।';

  @override
  String get bankingErrorsInvalidFile => 'ফাইল পড়া যায়নি।';

  @override
  String get bankingErrorsNotABankAccount =>
      'Bank Accounts-এর অধীনের খাতা বেছে নিন।';

  @override
  String get bankingErrorsFeedNotConnected => 'আগে ব্যাংক ফিড যুক্ত করুন।';

  @override
  String get bankingErrorsLineAlreadyMatched => 'সেই লাইন আগেই মিলেছে।';

  @override
  String get bankingErrorsVoucherNotOpen => 'সেই এন্ট্রি আগেই মিলেছে বা বাতিল।';

  @override
  String get bankingErrorsWrongDirection =>
      'আসা টাকা শুধু প্রাপ্তির সঙ্গে, যাওয়া টাকা শুধু প্রদানের সঙ্গে মেলে।';

  @override
  String get bankingErrorsAmountsDiffer =>
      'এন্ট্রিগুলোর যোগফল লাইনের অঙ্কের সমান নয়।';

  @override
  String get bankingErrorsSameAccount => 'অন্য খাতা বেছে নিন।';

  @override
  String get bankingErrorsInvalidIfsc => 'বৈধ IFSC দিন।';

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
  String get assetsRegisterTitle => 'স্থায়ী সম্পদ';

  @override
  String get assetsRegisterSubtitle =>
      'রেজিস্টার, কোম্পানি আইন অনুযায়ী অবচয় ও আয়কর ব্লক তালিকা।';

  @override
  String get assetsRegisterNew => 'সম্পদ যোগ করুন';

  @override
  String get assetsRegisterCode => 'কোড';

  @override
  String get assetsRegisterName => 'সম্পদ';

  @override
  String get assetsRegisterClass => 'শ্রেণি';

  @override
  String get assetsRegisterPurchased => 'কেনা';

  @override
  String get assetsRegisterPutToUse => 'থেকে ব্যবহারে';

  @override
  String get assetsRegisterCost => 'দাম';

  @override
  String get assetsRegisterAccumulated => 'আজ পর্যন্ত অবচয়';

  @override
  String get assetsRegisterBookValue => 'বই মূল্য';

  @override
  String get assetsRegisterStatus => 'অবস্থা';

  @override
  String get assetsRegisterStatusesActive => 'ব্যবহারে';

  @override
  String get assetsRegisterStatusesDisposed => 'বিক্রি / বাতিল';

  @override
  String get assetsRegisterLocation => 'স্থান';

  @override
  String get assetsRegisterSerialNo => 'ক্রমিক নং';

  @override
  String get assetsRegisterCustodian => 'যাঁর কাছে';

  @override
  String get assetsRegisterNone => 'এখনো কোনো সম্পদ নেই।';

  @override
  String get assetsClassesTitle => 'সম্পদের শ্রেণি';

  @override
  String get assetsClassesPresets => 'প্রমিত শ্রেণি যোগ করুন';

  @override
  String get assetsClassesPreset => 'শ্রেণি';

  @override
  String get assetsClassesAdd => 'যোগ করুন';

  @override
  String get assetsClassesCustom => 'অথবা নিজে তৈরি করুন';

  @override
  String get assetsClassesName => 'নাম';

  @override
  String get assetsClassesMethod => 'পদ্ধতি';

  @override
  String get assetsClassesMethodsSlm => 'সরলরেখা';

  @override
  String get assetsClassesMethodsWdv => 'ক্রমহ্রাসমান মূল্য (WDV)';

  @override
  String get assetsClassesLife => 'ব্যবহারযোগ্য আয়ু (বছর)';

  @override
  String get assetsClassesResidual => 'অবশিষ্ট মূল্য %';

  @override
  String get assetsClassesItBlock => 'আয়কর ব্লক';

  @override
  String get assetsClassesItRate => 'করের হার %';

  @override
  String get assetsClassesBlocksBuilding => 'ভবন';

  @override
  String get assetsClassesBlocksPlantMachinery => 'প্ল্যান্ট ও যন্ত্রপাতি';

  @override
  String get assetsClassesBlocksFurniture => 'আসবাব ও ফিটিংস';

  @override
  String get assetsClassesBlocksComputers => 'কম্পিউটার ও সফটওয়্যার';

  @override
  String get assetsClassesBlocksIntangibles => 'অস্পৃশ্য সম্পদ';

  @override
  String get assetsFormAcquisition => 'কীভাবে এসেছে';

  @override
  String get assetsFormAcquisitionsSupplier => 'ধারে কেনা';

  @override
  String get assetsFormAcquisitionsPaid => 'নগদ বা ব্যাংক থেকে দেওয়া';

  @override
  String get assetsFormAcquisitionsOpening => 'আগে থেকেই হিসাবে (জের)';

  @override
  String get assetsFormSupplier => 'সরবরাহকারী';

  @override
  String get assetsFormPaidFrom => 'থেকে দেওয়া';

  @override
  String get assetsFormGstRate => 'জিএসটি হার % (ইনপুট ক্রেডিট নেওয়া)';

  @override
  String get assetsFormSupplierGstin => 'সরবরাহকারীর জিএসটিআইএন';

  @override
  String get assetsFormInvoiceRef => 'বিল নং';

  @override
  String get assetsFormOpeningAccumulated => 'আগে নেওয়া অবচয়';

  @override
  String get assetsFormNotes => 'নোট';

  @override
  String get assetsFormSave => 'সম্পদ যোগ করুন';

  @override
  String get assetsDetailHistory => 'নেওয়া অবচয়';

  @override
  String get assetsDetailPeriod => 'সময়কাল';

  @override
  String get assetsDetailDays => 'দিন';

  @override
  String get assetsDetailVoucher => 'এন্ট্রি';

  @override
  String get assetsDetailDispose => 'বিক্রি বা বাতিল করুন';

  @override
  String get assetsDetailDisposeDate => 'তারিখ';

  @override
  String get assetsDetailSaleValue => 'বিক্রয় মূল্য (₹, বাতিল হলে 0)';

  @override
  String get assetsDetailReceivedIn => 'যেখানে পাওয়া';

  @override
  String get assetsDetailSaleGst => 'বিক্রিতে জিএসটি %';

  @override
  String get assetsDetailBuyerState =>
      'ক্রেতার রাজ্য (আপনার রাজ্যের বাইরে হলে)';

  @override
  String get assetsDetailDisposeButton => 'বিক্রি লিখুন';

  @override
  String assetsDetailDisposed(String date, String value) {
    return '$date-এ $value-তে বিক্রি';
  }

  @override
  String get assetsDetailProfit => 'বিক্রিতে লাভ';

  @override
  String get assetsDetailLoss => 'বিক্রিতে ক্ষতি';

  @override
  String get assetsDetailPurchase => 'ক্রয় এন্ট্রি';

  @override
  String get assetsDepreciationTitle => 'অবচয়';

  @override
  String get assetsDepreciationSubtitle =>
      'মাস, ত্রৈমাসিক বা বছরের অবচয় নিন। প্রতিটি সম্পদ শেষবার যেখানে থেমেছিল সেখান থেকে চলে।';

  @override
  String get assetsDepreciationFrom => 'থেকে';

  @override
  String get assetsDepreciationTo => 'পর্যন্ত';

  @override
  String get assetsDepreciationPreview => 'হিসাব করুন';

  @override
  String get assetsDepreciationPost => 'অবচয় পোস্ট করুন';

  @override
  String get assetsDepreciationTotal => 'মোট';

  @override
  String get assetsDepreciationRuns => 'এন্ট্রি';

  @override
  String get assetsDepreciationNone => 'এই সময়ে নেওয়ার মতো কিছু নেই।';

  @override
  String get assetsDepreciationCancel => 'এন্ট্রি বাতিল';

  @override
  String assetsDepreciationAssets(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$countটি সম্পদ',
      one: '$countটি সম্পদ',
    );
    return '$_temp0';
  }

  @override
  String get assetsItTitle => 'আয়কর অবচয়';

  @override
  String get assetsItSubtitle =>
      'ব্লক অনুযায়ী, কর অডিট রিপোর্টের মতো (ফর্ম 3CD, ধারা 18)। 180 দিনের কম ব্যবহৃত সংযোজনে অর্ধেক হার।';

  @override
  String get assetsItFy => 'বছর';

  @override
  String get assetsItBlock => 'ব্লক';

  @override
  String get assetsItRate => 'হার';

  @override
  String get assetsItOpening => 'প্রারম্ভিক WDV';

  @override
  String get assetsItAddFull => 'সংযোজন (180 দিন বা বেশি)';

  @override
  String get assetsItAddHalf => 'সংযোজন (180 দিনের কম)';

  @override
  String get assetsItSales => 'বিক্রি';

  @override
  String get assetsItDepreciation => 'অবচয়';

  @override
  String get assetsItClosing => 'সমাপনী WDV';

  @override
  String get assetsItGain => 'স্বল্পমেয়াদি লাভ';

  @override
  String get assetsItLoss => 'স্বল্পমেয়াদি ক্ষতি';

  @override
  String get assetsItOpeningTitle => 'প্রারম্ভিক ক্রমহ্রাসমান মূল্য';

  @override
  String get assetsItOpeningHint =>
      'আপনার শেষ কর রিটার্ন থেকে প্রথম বছরের শুরুর প্রতিটি ব্লকের WDV দিন; পরের বছরগুলো নিজে থেকেই চলবে।';

  @override
  String get assetsItSave => 'সংরক্ষণ করুন';

  @override
  String get assetsItTotal => 'মোট';

  @override
  String get assetsItNone => 'এই বছরে কোনো সম্পদ নেই।';

  @override
  String get assetsErrorsClassExists => 'সেই শ্রেণি আগে থেকেই আছে।';

  @override
  String get assetsErrorsClassIncomplete => 'নাম, আয়ু ও কর ব্লক পূরণ করুন।';

  @override
  String get assetsErrorsUnknownPreset => 'শ্রেণি বেছে নিন।';

  @override
  String get assetsErrorsInvalidLife => 'ব্যবহারযোগ্য আয়ু বছরে দিন।';

  @override
  String get assetsErrorsInvalidResidual =>
      'ক্রমহ্রাসমান পদ্ধতিতে অবশিষ্ট মূল্য 0%-এর বেশি লাগবে।';

  @override
  String get assetsErrorsUnknownClass => 'শ্রেণি বেছে নিন।';

  @override
  String get assetsErrorsClassArchived => 'সেই শ্রেণি আর্কাইভ করা।';

  @override
  String get assetsErrorsInvalidCost => 'দাম দিন।';

  @override
  String get assetsErrorsUsedBeforeBought =>
      'কেনার আগে ব্যবহারে থাকতে পারে না।';

  @override
  String get assetsErrorsAccountRequired => 'খাতা বেছে নিন।';

  @override
  String get assetsErrorsNotASupplier => 'সরবরাহকারী বেছে নিন।';

  @override
  String get assetsErrorsNotCashOrBank => 'নগদ বা ব্যাংক খাতা বেছে নিন।';

  @override
  String get assetsErrorsSupplierGstinRequired =>
      'ইনপুট ক্রেডিট নিতে সরবরাহকারীর জিএসটিআইএন দিন।';

  @override
  String get assetsErrorsPeriodCrossesYear =>
      'সময়কাল একটি আর্থিক বছরের মধ্যে হতে হবে।';

  @override
  String get assetsErrorsNothingToDepreciate =>
      'এই সময়ে নেওয়ার মতো কিছু নেই।';

  @override
  String get assetsErrorsLaterRunExists =>
      'পরের এন্ট্রিতে এই সম্পদের অবচয় আছে; আগে সেটি বাতিল করুন।';

  @override
  String get assetsErrorsAssetDisposed =>
      'এই এন্ট্রির একটি সম্পদ বিক্রি হয়ে গেছে।';

  @override
  String get assetsErrorsAlreadyDisposed => 'এই সম্পদ আগেই বিক্রি হয়েছে।';

  @override
  String get assetsErrorsSoldBeforeUse => 'বিক্রির তারিখ ব্যবহার শুরুর আগে।';

  @override
  String get assetsErrorsDepreciatedPastSale =>
      'বিক্রির তারিখের পরের অবচয় নেওয়া হয়েছে; আগে সেই এন্ট্রি বাতিল করুন।';

  @override
  String get assetsErrorsInvalidDepreciation => 'অবচয় হিসাব করা যায়নি।';

  @override
  String get assetsErrorsInvalidFy => 'বছর বেছে নিন।';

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
  String get expensesClaimsTitle => 'খরচের দাবি';

  @override
  String get expensesClaimsSubtitle =>
      'কর্মীরা খরচের দাবি করেন; অনুমোদনে তা হিসাবে ওঠে (যেখানে চলে সেখানে জিএসটি ক্রেডিট সহ) এবং প্রদানে নিষ্পত্তি হয়।';

  @override
  String get expensesClaimsNew => 'নতুন দাবি';

  @override
  String get expensesClaimsNumber => 'দাবি';

  @override
  String get expensesClaimsEmployee => 'কর্মচারী';

  @override
  String get expensesClaimsDate => 'তারিখ';

  @override
  String get expensesClaimsClaimTitle => 'উদ্দেশ্য';

  @override
  String get expensesClaimsTotal => 'অঙ্ক';

  @override
  String get expensesClaimsItc => 'জিএসটি ক্রেডিট';

  @override
  String get expensesClaimsStatus => 'অবস্থা';

  @override
  String get expensesClaimsStatusesDraft => 'খসড়া';

  @override
  String get expensesClaimsStatusesSubmitted => 'অনুমোদনের অপেক্ষায়';

  @override
  String get expensesClaimsStatusesApproved => 'অনুমোদিত';

  @override
  String get expensesClaimsStatusesRejected => 'প্রত্যাখ্যাত';

  @override
  String get expensesClaimsStatusesPaid => 'দেওয়া হয়েছে';

  @override
  String get expensesClaimsStatusesCancelled => 'বাতিল';

  @override
  String get expensesClaimsWaiting => 'অনুমোদনের অপেক্ষায়';

  @override
  String get expensesClaimsToPay => 'অনুমোদিত, দিতে হবে';

  @override
  String get expensesClaimsNone => 'এখনো কোনো দাবি নেই।';

  @override
  String get expensesClaimsAll => 'সব';

  @override
  String get expensesFormTitle => 'খরচের দাবি';

  @override
  String get expensesFormProject => 'প্রকল্প';

  @override
  String get expensesFormLines => 'খরচ';

  @override
  String get expensesFormCategory => 'ধরন';

  @override
  String get expensesFormDescription => 'বিবরণ';

  @override
  String get expensesFormAmount => 'অঙ্ক (₹)';

  @override
  String get expensesFormGstRate => 'জিএসটি %';

  @override
  String get expensesFormVendor => 'বিক্রেতা';

  @override
  String get expensesFormVendorGstin => 'বিক্রেতার জিএসটিআইএন';

  @override
  String get expensesFormInvoiceNo => 'বিল নং';

  @override
  String get expensesFormReceipt => 'রসিদ';

  @override
  String get expensesFormUpload => 'জুড়ুন';

  @override
  String get expensesFormRead => 'রসিদ পড়ুন';

  @override
  String get expensesFormReading => 'পড়া হচ্ছে…';

  @override
  String get expensesFormReadDone => 'রসিদ থেকে পূরণ হয়েছে। দেখে নিন।';

  @override
  String get expensesFormReadNone => 'এই রসিদ পড়া গেল না; নিজে তথ্য দিন।';

  @override
  String get expensesFormReadDemo =>
      'স্বয়ংক্রিয় পড়া চালু নেই; নিজে তথ্য দিন।';

  @override
  String get expensesFormAddLine => 'খরচ যোগ করুন';

  @override
  String get expensesFormSaveDraft => 'খসড়া সংরক্ষণ';

  @override
  String get expensesFormSubmit => 'অনুমোদনের জন্য পাঠান';

  @override
  String get expensesFormItcHint =>
      'বিল কোম্পানির নামে বিক্রেতার জিএসটিআইএন সহ কর ইনভয়েস হলে এবং ধরন অনুমতি দিলে জিএসটি ক্রেডিট নেওয়া হয়।';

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
  String get expensesDetailApprove => 'অনুমোদন';

  @override
  String get expensesDetailReject => 'প্রত্যাখ্যান';

  @override
  String get expensesDetailReason => 'কারণ';

  @override
  String get expensesDetailPay => 'দিন';

  @override
  String get expensesDetailPayFrom => 'থেকে দিন';

  @override
  String get expensesDetailPaidOn => 'প্রদানের তারিখ';

  @override
  String get expensesDetailEdit => 'সম্পাদনা';

  @override
  String get expensesDetailSubmit => 'পাঠান';

  @override
  String get expensesDetailCancel => 'দাবি বাতিল';

  @override
  String get expensesDetailVoucher => 'খরচের এন্ট্রি';

  @override
  String get expensesDetailPaymentVoucher => 'প্রদান';

  @override
  String expensesDetailRejected(String reason) {
    return 'প্রত্যাখ্যাত: $reason';
  }

  @override
  String get expensesDetailReceipt => 'রসিদ দেখুন';

  @override
  String get expensesCategoriesTitle => 'খরচের ধরন';

  @override
  String get expensesCategoriesSubtitle =>
      'কোন খরচ কোন খাতায় যায়, সীমা, এবং জিএসটি ক্রেডিট আটকানো কিনা (ধারা 17(5))।';

  @override
  String get expensesCategoriesName => 'ধরন';

  @override
  String get expensesCategoriesAccount => 'খাতা';

  @override
  String get expensesCategoriesBlocked => 'জিএসটি ক্রেডিট নেই';

  @override
  String get expensesCategoriesLimit => 'প্রতি দাবির সীমা (₹)';

  @override
  String get expensesCategoriesReceiptAbove => 'এর বেশি হলে রসিদ লাগবে (₹)';

  @override
  String get expensesCategoriesAdd => 'ধরন যোগ করুন';

  @override
  String get expensesCategoriesSave => 'সংরক্ষণ করুন';

  @override
  String get expensesCategoriesPerKm => 'Rs per km';

  @override
  String get expensesCategoriesPerDay => 'Rs per day away';

  @override
  String get expensesErrorsNoLines => 'অন্তত একটি খরচ যোগ করুন।';

  @override
  String get expensesErrorsUnknownCategory => 'ধরন বেছে নিন।';

  @override
  String get expensesErrorsCategoryArchived => 'সেই ধরন আর্কাইভ করা।';

  @override
  String get expensesErrorsInvalidAmount => 'অঙ্ক দিন।';

  @override
  String get expensesErrorsReceiptRequired => 'এই খরচের রসিদ জুড়ুন।';

  @override
  String get expensesErrorsOverLimit => 'এটি ধরনের প্রতি দাবির সীমার বেশি।';

  @override
  String get expensesErrorsInvalidGstin => 'বিক্রেতার জিএসটিআইএন বৈধ নয়।';

  @override
  String get expensesErrorsUnknownEmployee => 'কর্মচারী বেছে নিন।';

  @override
  String get expensesErrorsUnknownProject => 'প্রকল্প বেছে নিন।';

  @override
  String get expensesErrorsClaimLocked =>
      'শুধু খসড়া বা প্রত্যাখ্যাত দাবি বদলানো যায়।';

  @override
  String get expensesErrorsClaimNotSubmitted =>
      'দাবিটি অনুমোদনের অপেক্ষায় নেই।';

  @override
  String get expensesErrorsClaimNotApproved => 'আগে দাবি অনুমোদন করুন।';

  @override
  String get expensesErrorsClaimPaid =>
      'দেওয়া দাবি বাতিল করা যায় না; আগে প্রদান বাতিল করুন।';

  @override
  String get expensesErrorsPaidBeforeClaim => 'প্রদানের তারিখ দাবির আগে।';

  @override
  String get expensesErrorsCategoryExists => 'সেই ধরন আগে থেকেই আছে।';

  @override
  String get expensesErrorsNotAnExpenseAccount => 'খরচের খাতা বেছে নিন।';

  @override
  String get expensesErrorsFileType => 'ছবি (JPG, PNG, WebP) বা PDF জুড়ুন।';

  @override
  String get expensesErrorsFileTooLarge => 'ফাইল 5 MB-এর বেশি।';

  @override
  String get expensesErrorsFileEmpty => 'ফাইল খালি।';

  @override
  String get expensesErrorsTravelAmountMismatch =>
      'A trip is paid by the travel policy, so the amount cannot be typed over it.';

  @override
  String get expensesErrorsKmRequired => 'Enter the kilometres travelled.';

  @override
  String get expensesErrorsTripNeedsPlaces => 'Say where the trip started.';

  @override
  String get projectsListTitle => 'প্রকল্প';

  @override
  String get projectsListSubtitle => 'প্রতিটি কাজের টাস্ক, সময়, খরচ ও বিলিং।';

  @override
  String get projectsListNew => 'নতুন প্রকল্প';

  @override
  String get projectsListCode => 'কোড';

  @override
  String get projectsListName => 'প্রকল্প';

  @override
  String get projectsListCustomer => 'গ্রাহক';

  @override
  String get projectsListBilling => 'বিলিং';

  @override
  String get projectsListBillingsFixed => 'নির্দিষ্ট দাম';

  @override
  String get projectsListBillingsTimeMaterial => 'সময় ও উপকরণ';

  @override
  String get projectsListBillingsNonBillable => 'অভ্যন্তরীণ';

  @override
  String get projectsListStatus => 'অবস্থা';

  @override
  String get projectsListStatusesActive => 'সক্রিয়';

  @override
  String get projectsListStatusesOnHold => 'স্থগিত';

  @override
  String get projectsListStatusesCompleted => 'সম্পূর্ণ';

  @override
  String get projectsListStatusesCancelled => 'বাতিল';

  @override
  String get projectsListRevenue => 'বিল হয়েছে';

  @override
  String get projectsListCost => 'খরচ';

  @override
  String get projectsListMargin => 'মার্জিন';

  @override
  String get projectsListHours => 'ঘণ্টা';

  @override
  String get projectsListNone => 'এখনো কোনো প্রকল্প নেই।';

  @override
  String get projectsFormContractValue => 'চুক্তির মূল্য (₹)';

  @override
  String get projectsFormBudgetCost => 'বাজেট খরচ (₹)';

  @override
  String get projectsFormBudgetHours => 'বাজেট ঘণ্টা';

  @override
  String get projectsFormBillRate => 'প্রতি ঘণ্টার বিল দর (₹)';

  @override
  String get projectsFormBillingItem => 'ইনভয়েসে (পরিষেবা পণ্য)';

  @override
  String get projectsFormStartOn => 'শুরু';

  @override
  String get projectsFormEndOn => 'শেষ';

  @override
  String get projectsFormNotes => 'নোট';

  @override
  String get projectsFormSave => 'প্রকল্প সংরক্ষণ';

  @override
  String get projectsDetailLabour => 'শ্রম';

  @override
  String get projectsDetailExpenses => 'খরচ';

  @override
  String get projectsDetailPurchases => 'কেনা';

  @override
  String get projectsDetailUnbilled => 'বিল না হওয়া সময়';

  @override
  String projectsDetailBudgetUsed(String pct) {
    return 'বাজেটের $pct%';
  }

  @override
  String projectsDetailHoursUsed(String pct) {
    return 'ঘণ্টার $pct%';
  }

  @override
  String projectsDetailMarginPct(String pct) {
    return '$pct% মার্জিন';
  }

  @override
  String get projectsDetailTasks => 'টাস্ক';

  @override
  String get projectsDetailTask => 'টাস্ক';

  @override
  String get projectsDetailAssignee => 'দায়িত্বপ্রাপ্ত';

  @override
  String get projectsDetailEstimate => 'অনুমান (ঘণ্টা)';

  @override
  String get projectsDetailLogged => 'লেখা (ঘণ্টা)';

  @override
  String get projectsDetailDue => 'শেষ তারিখ';

  @override
  String get projectsDetailTaskStatusesTodo => 'করতে হবে';

  @override
  String get projectsDetailTaskStatusesDoing => 'চলছে';

  @override
  String get projectsDetailTaskStatusesDone => 'সম্পূর্ণ';

  @override
  String get projectsDetailAddTask => 'টাস্ক যোগ করুন';

  @override
  String get projectsDetailMembers => 'দল ও দর';

  @override
  String get projectsDetailMember => 'ব্যক্তি';

  @override
  String get projectsDetailMemberRate => 'বিল দর (₹/ঘণ্টা)';

  @override
  String get projectsDetailAddMember => 'যোগ করুন';

  @override
  String get projectsDetailMilestones => 'মাইলস্টোন';

  @override
  String get projectsDetailMilestone => 'মাইলস্টোন';

  @override
  String get projectsDetailAmount => 'অঙ্ক (₹)';

  @override
  String get projectsDetailAddMilestone => 'মাইলস্টোন যোগ করুন';

  @override
  String get projectsDetailBill => 'ইনভয়েস করুন';

  @override
  String projectsDetailBilled(String number) {
    return 'ইনভয়েস $number';
  }

  @override
  String get projectsDetailTime => 'সময়';

  @override
  String get projectsDetailBillTime => 'অনুমোদিত ঘণ্টার ইনভয়েস করুন';

  @override
  String get projectsDetailBillUpTo => 'পর্যন্ত';

  @override
  String get projectsDetailInvoices => 'ইনভয়েস';

  @override
  String get projectsDetailEdit => 'প্রকল্প সম্পাদনা';

  @override
  String get projectsDetailRemove => 'সরান';

  @override
  String projectsDetailInvoiced(String number) {
    return 'ইনভয়েস $number তৈরি হয়েছে।';
  }

  @override
  String get projectsTimeTitle => 'টাইমশিট';

  @override
  String get projectsTimeSubtitle =>
      'প্রকল্পে ঘণ্টা লিখুন; অনুমোদিত বিলযোগ্য ঘণ্টার ইনভয়েস করা যায়।';

  @override
  String get projectsTimeLog => 'সময় লিখুন';

  @override
  String get projectsTimeEmployee => 'কর্মচারী';

  @override
  String get projectsTimeProject => 'প্রকল্প';

  @override
  String get projectsTimeTask => 'টাস্ক';

  @override
  String get projectsTimeDate => 'তারিখ';

  @override
  String get projectsTimeHours => 'ঘণ্টা';

  @override
  String get projectsTimeBillable => 'বিলযোগ্য';

  @override
  String get projectsTimeNote => 'নোট';

  @override
  String get projectsTimeSave => 'লিখুন';

  @override
  String get projectsTimeApprove => 'অনুমোদন';

  @override
  String get projectsTimeReject => 'প্রত্যাখ্যান';

  @override
  String projectsTimeSelected(String count) {
    return '$countটি বাছাই';
  }

  @override
  String get projectsTimeStatusesSubmitted => 'জমা দেওয়া';

  @override
  String get projectsTimeStatusesApproved => 'অনুমোদিত';

  @override
  String get projectsTimeStatusesRejected => 'প্রত্যাখ্যাত';

  @override
  String get projectsTimeStatusesBilled => 'ইনভয়েস হয়েছে';

  @override
  String get projectsTimeTotal => 'মোট';

  @override
  String get projectsTimeNone => 'কোনো সময় লেখা নেই।';

  @override
  String get projectsTimeCostRate => 'খরচ/ঘণ্টা';

  @override
  String get projectsTimeBillRate => 'বিল/ঘণ্টা';

  @override
  String get projectsTimeDelete => 'মুছুন';

  @override
  String get projectsErrorsNotACustomer => 'গ্রাহক বেছে নিন।';

  @override
  String get projectsErrorsUnknownItem => 'পরিষেবা পণ্য বেছে নিন।';

  @override
  String get projectsErrorsEndsBeforeStart => 'শেষের তারিখ শুরুর আগে।';

  @override
  String get projectsErrorsProjectCustomerRequired =>
      'আগে প্রকল্পের গ্রাহক ঠিক করুন।';

  @override
  String get projectsErrorsBillingItemRequired =>
      'প্রকল্পে ইনভয়েসের পণ্য বেছে নিন।';

  @override
  String get projectsErrorsMilestoneBilled =>
      'সেই মাইলস্টোনের ইনভয়েস আগেই হয়েছে।';

  @override
  String get projectsErrorsProjectNotActive => 'প্রকল্পটি সক্রিয় নয়।';

  @override
  String get projectsErrorsInvalidHours => '0 থেকে 24-এর মধ্যে ঘণ্টা দিন।';

  @override
  String get projectsErrorsTooManyHours => 'এক দিনে 24 ঘণ্টার বেশি।';

  @override
  String get projectsErrorsUnknownTask => 'এই প্রকল্পের টাস্ক বেছে নিন।';

  @override
  String get projectsErrorsTimesheetLocked =>
      'অনুমোদিত বা ইনভয়েস হওয়া সময় বদলানো যায় না।';

  @override
  String get projectsErrorsNothingToBill =>
      'ইনভয়েসের মতো কোনো অনুমোদিত বিলযোগ্য ঘণ্টা নেই।';

  @override
  String get projectsErrorsNotTimeAndMaterial =>
      'শুধু সময়-ও-উপকরণ প্রকল্পে ঘণ্টা অনুযায়ী বিল হয়।';

  @override
  String get projectsErrorsNotEmployedOnDate =>
      'সেই তারিখে কর্মচারী চাকরিতে ছিলেন না।';

  @override
  String get projectsErrorsUnknownEmployee => 'কর্মচারী বেছে নিন।';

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
      other: '$count জন গ্রাহকের',
      one: '$count জন গ্রাহকের',
    );
    return '$_temp0 পরিশোধ 60 দিনের বেশি দেরি: $amount';
  }

  @override
  String alertsGstOverdue(String form, String period, String days) {
    return '$period-এর $form $days দিন দেরিতে';
  }

  @override
  String alertsGstDue(String form, String period, String days) {
    return '$period-এর $form $days দিনের মধ্যে দাখিল করতে হবে';
  }

  @override
  String alertsLowStock(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$countটি পণ্য',
      one: '$countটি পণ্য',
    );
    return '$_temp0 পুনরায় অর্ডার স্তরের নিচে';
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
    return '$countটি ব্যাংক স্টেটমেন্ট লাইন এক সপ্তাহের বেশি মেলানোর অপেক্ষায়';
  }

  @override
  String alertsClaimsWaiting(String count) {
    return '$countটি খরচের দাবি 3 দিনের বেশি অনুমোদনের অপেক্ষায়';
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
      other: '$countটি ফলো-আপ দেরিতে',
      one: '$countটি ফলো-আপ দেরিতে',
    );
    return '$_temp0';
  }

  @override
  String alertsNegativeCash(String name, String amount) {
    return '$name-এ ঋণাত্মক ব্যালান্স ($amount): কোনো এন্ট্রি বাদ পড়েছে বা ভুল';
  }

  @override
  String alertsApprovalInvoiceDue(num count) {
    return '$countটি অনুমোদন মেমো ছয় মাসের ইনভয়েস সীমার কাছে';
  }

  @override
  String alertsApprovalsOut(num count) {
    return '$countটি অনুমোদন মেমোর মাল 30 দিনের বেশি বাইরে';
  }

  @override
  String alertsSensitiveChanges(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$countটি সংবেদনশীল পরিবর্তন',
      one: '$countটি সংবেদনশীল পরিবর্তন',
    );
    return 'গত ৭ দিনে $_temp0 (ব্যাংক বিবরণ, ধারের শর্ত, কর সেটিং বা অধিকার)';
  }

  @override
  String alertsKycExpiring(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$countটি কর্মী নথি',
      one: '$countটি কর্মী নথি',
    );
    return '$_temp0 মেয়াদ শেষ বা ৩০ দিনের মধ্যে শেষ হবে';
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
  String get checksTitle => 'যাচাই';

  @override
  String get checksSubtitle =>
      'আপনার সিএ দেখার আগে আবার দেখার মতো এন্ট্রি: আয়কর আইনের নগদ সীমা, সম্ভাব্য ডুপ্লিকেট বিল, খরচের চেয়ে কম দামে বিক্রি, শূন্যের নিচে স্টক।';

  @override
  String get checksNone => 'অস্বাভাবিক কিছু পাওয়া যায়নি।';

  @override
  String checksKindsCash40A3(String party, String amount) {
    return '$party-কে নগদ দেওয়া: এক দিনে $amount। এক ব্যক্তিকে এক দিনে ₹10,000-এর বেশি নগদ খরচ মেনে নেওয়া হয় না (ধারা 40A(3)); ব্যাংকে দিন।';
  }

  @override
  String checksKindsCash269ST(String party, String amount) {
    return '$party-এর কাছ থেকে নগদ পাওয়া: এক দিনে $amount। ₹2 লাখ বা বেশি নগদ নেওয়া নিষেধ (ধারা 269ST); জরিমানা সেই অঙ্কের সমান।';
  }

  @override
  String checksKindsDuplicateBill(
    String supplier,
    String amount,
    String first,
    String second,
  ) {
    return '$supplier এক সপ্তাহে দুবার $amount-এর বিল দিয়েছে ($first ও $second)। একটি কি ডুপ্লিকেট?';
  }

  @override
  String checksKindsBelowCost(
    String number,
    String item,
    String rate,
    String cost,
  ) {
    return '$number: $item $rate-এ বিক্রি, ক্রয় দর $cost-এর কম।';
  }

  @override
  String checksKindsNegativeStock(String item, String qty, String uom) {
    return '$item এখন $qty $uom: স্টকের চেয়ে বেশি বিক্রি বা দেওয়া হয়েছে।';
  }

  @override
  String get assistantTitle => 'সহকারী';

  @override
  String get assistantSubtitle =>
      'বিক্রি, পাওনা-দেনা, লাভ, স্টক বা জিএসটি নিয়ে জিজ্ঞাসা করুন। এটি আপনার হিসাব পড়ে; কখনো বদলায় না।';

  @override
  String get assistantPlaceholder => 'প্রশ্ন করুন…';

  @override
  String get assistantSend => 'জিজ্ঞাসা';

  @override
  String get assistantThinking => 'খোঁজা হচ্ছে…';

  @override
  String get assistantClear => 'নতুন কথোপকথন';

  @override
  String get assistantDemo =>
      'বিল্ট-ইন সহকারী: সাধারণ প্রশ্নের উত্তর দেয়। যেকোনো প্রশ্নের জন্য AI পরিষেবা যুক্ত করুন।';

  @override
  String get assistantClaude =>
      'আপনার হিসাব থেকে, আপনার অ্যাক্সেস অনুযায়ী Claude উত্তর দিয়েছে।';

  @override
  String get assistantSuggestionsS1 => 'কার কাছে আমাদের সবচেয়ে বেশি পাওনা?';

  @override
  String get assistantSuggestionsS2 => 'এই মাসে বিক্রি কেমন?';

  @override
  String get assistantSuggestionsS3 => 'এই মাসে আমাদের লাভ কত?';

  @override
  String get assistantSuggestionsS4 => 'কোন পণ্য পুনরায় অর্ডার স্তরের নিচে?';

  @override
  String get assistantSuggestionsS5 => 'আমার দেখা উচিত এমন কোনো এন্ট্রি আছে?';

  @override
  String assistantTools(String tools) {
    return 'দেখা হয়েছে: $tools';
  }

  @override
  String get assistantErrorsAssistantBusy =>
      'সহকারী ব্যস্ত; এক মিনিট পরে আবার চেষ্টা করুন।';

  @override
  String get assistantErrorsAssistantFailed => 'সহকারী এখন উত্তর দিতে পারল না।';

  @override
  String get assistantErrorsEmptyQuestion => 'একটি প্রশ্ন লিখুন।';

  @override
  String get crmLeadsTitle => 'লিড';

  @override
  String get crmLeadsSubtitle =>
      'প্রথম জিজ্ঞাসা থেকে অর্ডার পর্যন্ত সম্ভাব্য গ্রাহক।';

  @override
  String get crmLeadsNew => 'নতুন লিড';

  @override
  String get crmLeadsName => 'যোগাযোগের ব্যক্তি';

  @override
  String get crmLeadsOrganisation => 'ব্যবসা';

  @override
  String get crmLeadsPhone => 'মোবাইল';

  @override
  String get crmLeadsEmail => 'ইমেল';

  @override
  String get crmLeadsGstin => 'জিএসটিআইএন';

  @override
  String get crmLeadsState => 'রাজ্য';

  @override
  String get crmLeadsCity => 'শহর';

  @override
  String get crmLeadsSource => 'উৎস';

  @override
  String get crmLeadsSourcesWalkIn => 'সরাসরি এসেছেন';

  @override
  String get crmLeadsSourcesReferral => 'সুপারিশ';

  @override
  String get crmLeadsSourcesWebsite => 'ওয়েবসাইট';

  @override
  String get crmLeadsSourcesIndiamart => 'IndiaMART';

  @override
  String get crmLeadsSourcesJustdial => 'Justdial';

  @override
  String get crmLeadsSourcesWhatsapp => 'WhatsApp';

  @override
  String get crmLeadsSourcesTradeFair => 'বাণিজ্য মেলা';

  @override
  String get crmLeadsSourcesOther => 'অন্যান্য';

  @override
  String get crmLeadsStage => 'পর্যায়';

  @override
  String get crmLeadsStagesNew => 'নতুন';

  @override
  String get crmLeadsStagesContacted => 'যোগাযোগ হয়েছে';

  @override
  String get crmLeadsStagesQualified => 'যোগ্য';

  @override
  String get crmLeadsStagesProposal => 'প্রস্তাব পাঠানো';

  @override
  String get crmLeadsStagesWon => 'পাওয়া গেছে';

  @override
  String get crmLeadsStagesLost => 'হাতছাড়া';

  @override
  String get crmLeadsValue => 'প্রত্যাশিত মূল্য (₹)';

  @override
  String get crmLeadsExpectedClose => 'প্রত্যাশিত সমাপ্তি';

  @override
  String get crmLeadsOwner => 'দায়িত্বপ্রাপ্ত';

  @override
  String get crmLeadsNotes => 'নোট';

  @override
  String get crmLeadsNextFollowUp => 'পরের ফলো-আপ';

  @override
  String get crmLeadsSave => 'সংরক্ষণ করুন';

  @override
  String get crmLeadsNone => 'এখনো কোনো লিড নেই।';

  @override
  String get crmLeadsSearch => 'নাম, ব্যবসা, মোবাইল বা শহর খুঁজুন';

  @override
  String crmLeadsWeighted(String amount) {
    return 'ওজনযুক্ত $amount';
  }

  @override
  String get crmLeadsConvert => 'পাওয়া গেছে: গ্রাহক বানান';

  @override
  String get crmLeadsLost => 'হাতছাড়া হিসেবে চিহ্নিত করুন';

  @override
  String get crmLeadsLostReason => 'কেন হাতছাড়া হল?';

  @override
  String get crmLeadsEdit => 'লিড সম্পাদনা';

  @override
  String get crmActivitiesTitle => 'ফলো-আপ';

  @override
  String get crmActivitiesSubtitle =>
      'কল, মিটিং ও কাজ, যেটি আগে দেয় সেটি আগে।';

  @override
  String get crmActivitiesAdd => 'যোগ করুন';

  @override
  String get crmActivitiesKind => 'ধরন';

  @override
  String get crmActivitiesKindsCall => 'কল';

  @override
  String get crmActivitiesKindsMeeting => 'মিটিং';

  @override
  String get crmActivitiesKindsTask => 'কাজ';

  @override
  String get crmActivitiesKindsNote => 'নোট';

  @override
  String get crmActivitiesKindsWhatsapp => 'WhatsApp';

  @override
  String get crmActivitiesKindsEmail => 'ইমেল';

  @override
  String get crmActivitiesSubject => 'কী করতে হবে বা কী হয়েছে';

  @override
  String get crmActivitiesDue => 'কখন';

  @override
  String get crmActivitiesDone => 'সম্পূর্ণ হিসেবে চিহ্নিত করুন';

  @override
  String get crmActivitiesReopen => 'অসম্পূর্ণ হিসেবে চিহ্নিত করুন';

  @override
  String get crmActivitiesNotes => 'নোট';

  @override
  String get crmActivitiesNone => 'এখানে কিছু নেই।';

  @override
  String get crmActivitiesOpen => 'খোলা';

  @override
  String get crmActivitiesAll => 'সব';

  @override
  String get crmActivitiesLate => 'দেরি';

  @override
  String get crmMessagesSend => 'WhatsApp পাঠান';

  @override
  String get crmMessagesTemplate => 'টেমপ্লেট';

  @override
  String crmMessagesSent(String to) {
    return '$to-কে পাঠানো হয়েছে।';
  }

  @override
  String crmMessagesFailed(String error) {
    return 'পাঠানো যায়নি: $error';
  }

  @override
  String get crmMessagesDemo =>
      'ডেমো মোড: WhatsApp Business যুক্ত না হওয়া পর্যন্ত বার্তা লেখা থাকে কিন্তু পৌঁছায় না।';

  @override
  String get crmMessagesRemind => 'পরিশোধের অনুস্মারক পাঠান';

  @override
  String get crmTemplatesTitle => 'বার্তার টেমপ্লেট';

  @override
  String get crmTemplatesSubtitle =>
      'নাম, অঙ্ক ও তারিখের জন্য নম্বরযুক্ত ফাঁকা জায়গা সহ WhatsApp বার্তা। গ্রাহককে আগে বার্তা পাঠাতে টেমপ্লেট Meta-র অনুমোদিত হতে হবে; তার অনুমোদিত নাম দিন।';

  @override
  String get crmTemplatesName => 'নাম (a–z, 0–9, _)';

  @override
  String get crmTemplatesBody => 'লেখা';

  @override
  String get crmTemplatesCategory => 'বিভাগ';

  @override
  String get crmTemplatesCategoriesUtility => 'আপডেট (বিল, অনুস্মারক)';

  @override
  String get crmTemplatesCategoriesMarketing => 'মার্কেটিং';

  @override
  String get crmTemplatesProviderName => 'Meta-য় অনুমোদিত নাম';

  @override
  String get crmTemplatesAdd => 'টেমপ্লেট যোগ করুন';

  @override
  String get crmTemplatesSave => 'সংরক্ষণ করুন';

  @override
  String get crmCustomerTitle => 'গ্রাহক';

  @override
  String get crmCustomerBalance => 'ব্যালান্স';

  @override
  String get crmCustomerSalesThisYear => 'এই বছরের বিক্রি';

  @override
  String get crmCustomerSalesLastYear => 'গত বছর';

  @override
  String get crmCustomerOpenItems => 'খোলা বিল';

  @override
  String get crmCustomerInvoices => 'সাম্প্রতিক ইনভয়েস';

  @override
  String get crmCustomerReceipts => 'সম্প্রতি পাওয়া টাকা';

  @override
  String get crmCustomerOrders => 'খোলা কোটেশন ও অর্ডার';

  @override
  String get crmCustomerActivities => 'কার্যকলাপ';

  @override
  String crmCustomerFromLead(String code, String source) {
    return 'লিড $code থেকে ($source)';
  }

  @override
  String get crmCustomerLedger => 'খতিয়ান বিবরণী';

  @override
  String get crmErrorsInvalidPhone => '10 অঙ্কের ভারতীয় মোবাইল নম্বর দিন।';

  @override
  String get crmErrorsInvalidGstin => 'জিএসটিআইএন বৈধ নয়।';

  @override
  String get crmErrorsConvertToWin =>
      'লিড পেতে “পাওয়া গেছে: গ্রাহক বানান” ব্যবহার করুন।';

  @override
  String get crmErrorsLostReasonRequired => 'কেন হাতছাড়া হল জানান।';

  @override
  String get crmErrorsAlreadyConverted => 'এই লিড আগেই গ্রাহক।';

  @override
  String get crmErrorsLeadOrCustomerRequired => 'লিড বা গ্রাহক বেছে নিন।';

  @override
  String get crmErrorsUnknownTemplate => 'টেমপ্লেট বেছে নিন।';

  @override
  String get crmErrorsMissingParam =>
      'টেমপ্লেটের প্রতিটি ফাঁকা জায়গা পূরণ করুন।';

  @override
  String get crmErrorsTemplateTooLong => 'টেমপ্লেট খুব লম্বা।';

  @override
  String get crmErrorsTemplateExists => 'এই নামের টেমপ্লেট আগে থেকেই আছে।';

  @override
  String get crmErrorsNothingOutstanding => 'এই গ্রাহকের কাছে কিছু বাকি নেই।';

  @override
  String get crmErrorsInvalidTemplateName =>
      'শুধু ছোট হাতের অক্ষর, অঙ্ক ও _ ব্যবহার করুন।';

  @override
  String get crmErrorsUnknownAccount => 'গ্রাহক বেছে নিন।';

  @override
  String get crmErrorsInvalidStage => 'পর্যায় বেছে নিন।';

  @override
  String get priceListsTitle => 'মূল্য তালিকা';

  @override
  String get priceListsSubtitle =>
      'পাইকারি, পরিবেশক বা খুচরা দর। তালিকাভুক্ত গ্রাহক নতুন অর্ডার ও ইনভয়েসে তার দর পান।';

  @override
  String get priceListsOne => 'মূল্য তালিকা';

  @override
  String get priceListsNone => 'নেই (বিক্রয় দর)';

  @override
  String get priceListsNew => 'নতুন মূল্য তালিকা';

  @override
  String get priceListsName => 'নাম';

  @override
  String get priceListsDiscountPct => 'বিক্রয় দরে ছাড় (%)';

  @override
  String get priceListsDiscountHint =>
      'নির্দিষ্ট দর ছাড়া প্রতিটি আইটেমে প্রযোজ্য';

  @override
  String get priceListsFixedRates => 'নির্দিষ্ট দর';

  @override
  String get priceListsCustomers => 'গ্রাহক';

  @override
  String get priceListsEmpty => 'এখনও কোনো মূল্য তালিকা নেই।';

  @override
  String get priceListsAddRate => 'নির্দিষ্ট দর যোগ করুন';

  @override
  String get priceListsErrorsPriceListNameTaken =>
      'এই নামে মূল্য তালিকা আগে থেকেই আছে।';

  @override
  String get priceListsErrorsDuplicateItem => 'একটি আইটেম দুবার আছে।';

  @override
  String get agentsTitle => 'দালাল ও এজেন্ট';

  @override
  String get agentsSubtitle =>
      'প্রতিটি এজেন্টের আনা গ্রাহকদের কাছ থেকে পাওয়া টাকার উপর কমিশন। মাল ফেরত এলে কমিশন ফেরত যায়।';

  @override
  String get agentsIsAgent => 'দালাল বা এজেন্ট (কমিশন পান)';

  @override
  String get agentsCommissionPct => 'কমিশন (%)';

  @override
  String get agentsCommissionHint =>
      'করযোগ্য মূল্যের উপর, গ্রাহক যেমন টাকা দেন';

  @override
  String get agentsAgent => 'এজেন্ট';

  @override
  String get agentsNoAgent => 'কোনো এজেন্ট নেই';

  @override
  String get agentsSalesman => 'সেলসম্যান';

  @override
  String get agentsNoSalesman => 'কোনো সেলসম্যান নেই';

  @override
  String get agentsEarned => 'অর্জিত';

  @override
  String get agentsBilled => 'বিল হয়েছে';

  @override
  String get agentsDue => 'বকেয়া';

  @override
  String get agentsInvoice => 'চালান';

  @override
  String get agentsBase => 'করযোগ্য মূল্য';

  @override
  String get agentsReceived => 'প্রাপ্ত';

  @override
  String get agentsNoInvoices => 'এখনও কোনো চালান নেই।';

  @override
  String get agentsMakeBill => 'দালালি বিল করুন';

  @override
  String get agentsEmpty =>
      'এখনও কোনো এজেন্ট নেই। হিসাবের তালিকায় কোনো খাতাকে দালাল বা এজেন্ট হিসেবে চিহ্নিত করুন।';

  @override
  String get agentsBills => 'দালালি বিল';

  @override
  String get agentsNumber => 'নম্বর';

  @override
  String get agentsCommission => 'কমিশন';

  @override
  String get agentsTds => 'টিডিএস';

  @override
  String get agentsNet => 'নিট প্রদেয়';

  @override
  String get agentsNoBills => 'এখনও কোনো দালালি বিল নেই।';

  @override
  String agentsBillFor(String name, String amount) {
    return '$name-কে বকেয়া $amount কমিশনের বিল করুন।';
  }

  @override
  String get agentsTdsRate => 'টিডিএস হার (%)';

  @override
  String get agentsTdsHint =>
      'ফাঁকা রাখুন: বছরের কমিশন ₹20,000 ছাড়ালে 194H অনুযায়ী 2%';

  @override
  String get agentsPost => 'বিল পোস্ট করুন';

  @override
  String get agentsCancelBill => 'বিল বাতিল করুন';

  @override
  String get agentsErrorsNothingToBill =>
      'সেই তারিখে এই এজেন্টের কিছু বকেয়া নেই।';

  @override
  String get agentsErrorsNotAnAgent =>
      'দালাল বা এজেন্ট হিসেবে চিহ্নিত খাতা বাছুন।';

  @override
  String get targetsTitle => 'সেলসম্যান লক্ষ্য';

  @override
  String get targetsSubtitle =>
      'কমিশন স্ল্যাবসহ মাসিক লক্ষ্য, প্রত্যেক সেলসম্যানের বিক্রি (ফেরত বাদে) অনুযায়ী।';

  @override
  String get targetsPrevious => 'আগের মাস';

  @override
  String get targetsNext => 'পরের মাস';

  @override
  String get targetsEdit => 'লক্ষ্য ঠিক করুন';

  @override
  String get targetsChooseSalesman => 'সেলসম্যান বাছুন';

  @override
  String get targetsTarget => 'লক্ষ্য';

  @override
  String get targetsSlabs => 'স্ল্যাব';

  @override
  String get targetsSlabsHint =>
      'স্ল্যাব = লক্ষ্যের কত শতাংশ : কমিশন শতাংশ। যেমন 0:1, 100:2 মানে লক্ষ্যের নিচে 1% আর লক্ষ্যে বা তার বেশি হলে 2%।';

  @override
  String get targetsAdd => 'সেলসম্যান যোগ করুন';

  @override
  String get targetsCopyLast => 'আগের মাস থেকে কপি করুন';

  @override
  String get targetsAchieved => 'অর্জিত';

  @override
  String get targetsProgress => 'লক্ষ্যের';

  @override
  String get targetsRate => 'হার';

  @override
  String targetsInvoices(num n) {
    return '$nটি চালান';
  }

  @override
  String targetsReturns(String amount) {
    return 'ফেরত $amount';
  }

  @override
  String get targetsNoTarget => 'লক্ষ্য নেই';

  @override
  String get targetsEmpty => 'এই মাসে কোনো লক্ষ্য বা সেলসম্যানের বিক্রি নেই।';

  @override
  String get targetsNote =>
      'বিক্রি = সেলসম্যানের চালানের করযোগ্য মূল্য, সেই মাসে সেই চালানে দেওয়া ক্রেডিট নোট বাদে।';

  @override
  String get targetsErrorsInvalid =>
      'প্রতিটি সারিতে সেলসম্যান, টাকায় লক্ষ্য আর 0:1, 100:2 এর মতো স্ল্যাব চাই।';

  @override
  String get targetsErrorsDuplicateSalesman => 'একজন সেলসম্যান দুবার আছেন।';

  @override
  String get targetsErrorsDuplicateSlab => 'দুটি স্ল্যাব একই শতাংশ থেকে শুরু।';

  @override
  String get targetsErrorsUnknownEmployee =>
      'আপনার কর্মীদের মধ্যে থেকে সেলসম্যান বাছুন।';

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
  String get schemesTitle => 'স্কিম ও অফার';

  @override
  String get schemesSubtitle =>
      'কাউন্টারে নিজে থেকেই লাগু হওয়া অফার: শতাংশ ছাড়, টাকার ছাড়, X কিনুন Y পান, স্ল্যাব ও কম্বো।';

  @override
  String get schemesNew => 'নতুন স্কিম';

  @override
  String get schemesName => 'নাম';

  @override
  String get schemesOffer => 'অফার';

  @override
  String get schemesOn => 'কিসের উপর';

  @override
  String get schemesDates => 'তারিখ';

  @override
  String get schemesOff => 'বন্ধ';

  @override
  String get schemesEmpty => 'এখনও কোনো স্কিম নেই।';

  @override
  String get schemesRules =>
      'প্রতিটি সারিতে সর্বোচ্চ একটি স্কিম লাগে, আর বিলে সেই মিশ্রণ লাগে যাতে গ্রাহকের সবচেয়ে বেশি সাশ্রয় হয়। নিজস্ব ছাড়ের সারিতে স্কিম লাগে না।';

  @override
  String get schemesEverything => 'সবকিছু';

  @override
  String get schemesAlways => 'সবসময়';

  @override
  String get schemesNow => 'এখন থেকে';

  @override
  String get schemesNoEnd => 'শেষ তারিখ নেই';

  @override
  String schemesRange(String from, String to) {
    return '$from থেকে $to';
  }

  @override
  String get schemesKind => 'ধরন';

  @override
  String get schemesStartsOn => 'থেকে';

  @override
  String get schemesEndsOn => 'পর্যন্ত';

  @override
  String get schemesPct => 'ছাড় (%)';

  @override
  String get schemesOffPct => 'বাড়তি পিসে ছাড় (%)';

  @override
  String get schemesOffPctHint => '100 মানে বিনামূল্যে';

  @override
  String get schemesAmount => 'ছাড়ের টাকা (₹)';

  @override
  String get schemesMinValue => 'এই পণ্যে ন্যূনতম (₹)';

  @override
  String get schemesBuy => 'কিনুন';

  @override
  String get schemesGet => 'পান';

  @override
  String get schemesSlabs => 'স্ল্যাব';

  @override
  String get schemesQtySlabsHint => 'পিস : শতাংশ ছাড়, যেমন 3:10, 5:20';

  @override
  String get schemesValueSlabsHint => 'টাকা : শতাংশ ছাড়, যেমন 2000:5, 5000:10';

  @override
  String get schemesComboPrice => 'কম্বো দাম (₹)';

  @override
  String get schemesComboItems => 'কম্বোর পণ্য';

  @override
  String get schemesItem => 'পণ্য';

  @override
  String get schemesQty => 'পরিমাণ';

  @override
  String get schemesAddItem => 'পণ্য যোগ করুন';

  @override
  String get schemesAddStyle => 'স্টাইল যোগ করুন';

  @override
  String get schemesScopeHint =>
      'সব পণ্যের জন্য এগুলো ফাঁকা রাখুন; নইলে এর যেকোনো একটির সাথে মেলা পণ্য ধরা হবে।';

  @override
  String get schemesBrands => 'ব্র্যান্ড';

  @override
  String get schemesCategories => 'বিভাগ';

  @override
  String get schemesStyles => 'স্টাইল';

  @override
  String get schemesItems => 'পণ্য';

  @override
  String get schemesCommaHint => 'কমা দিয়ে আলাদা করুন';

  @override
  String get schemesActive => 'চালু';

  @override
  String get schemesKindsPercent => 'শতাংশ ছাড়';

  @override
  String get schemesKindsAmountOff => 'টাকার ছাড়';

  @override
  String get schemesKindsQtySlab => 'পরিমাণ স্ল্যাব';

  @override
  String get schemesKindsValueSlab => 'মূল্য স্ল্যাব';

  @override
  String get schemesKindsBuyGet => 'X কিনুন Y পান';

  @override
  String get schemesKindsCombo => 'কম্বো বা হ্যাম্পার';

  @override
  String get schemesKindHintPercent => 'প্রতিটি অন্তর্ভুক্ত পণ্যে একই শতাংশ';

  @override
  String get schemesKindHintAmountOff =>
      'নির্দিষ্ট টাকার ছাড়, মূল্য অনুযায়ী ভাগ';

  @override
  String get schemesKindHintQtySlab => 'বেশি পিস, বেশি শতাংশ';

  @override
  String get schemesKindHintValueSlab => 'বড় বিল, বেশি শতাংশ';

  @override
  String get schemesKindHintBuyGet =>
      'প্রতিটি দলের সবচেয়ে সস্তাগুলো বিনামূল্যে বা ছাড়ে';

  @override
  String get schemesKindHintCombo => 'একটি দামে পণ্যের সেট';

  @override
  String schemesSumPercent(String pct) {
    return '$pct% ছাড়';
  }

  @override
  String schemesSumMin(String amount) {
    return '$amount বা তার বেশিতে';
  }

  @override
  String schemesSumAmountOff(String amount) {
    return '$amount ছাড়';
  }

  @override
  String schemesSumQtySlab(String from, String pct) {
    return '$from+ পিস $pct%';
  }

  @override
  String schemesSumValueSlab(String from, String pct) {
    return '$from+ $pct%';
  }

  @override
  String schemesSumBuyGetFree(String buy, String get) {
    return '$buyটি কিনুন $getটি বিনামূল্যে';
  }

  @override
  String schemesSumBuyGetOff(String buy, String get, String pct) {
    return '$buyটি কিনুন $getটিতে $pct% ছাড়';
  }

  @override
  String schemesSumCombo(String n, String price) {
    return '$nটি পণ্য $price-এ';
  }

  @override
  String get schemesErrorsSchemeIncomplete =>
      'এই ধরনের স্কিমের জন্য দরকারি তথ্য দিন।';

  @override
  String get schemesErrorsSchemeNameTaken =>
      'এই নামে একটি স্কিম আগে থেকেই আছে।';

  @override
  String get schemesErrorsEndsBeforeStart => 'শেষ তারিখ শুরুর তারিখের আগে।';

  @override
  String get schemesErrorsDuplicateSlab => 'দুটি স্ল্যাব একই জায়গা থেকে শুরু।';

  @override
  String get schemesErrorsUnknownItem => 'আপনার তালিকা থেকে পণ্য বাছুন।';

  @override
  String get schemesErrorsUnknownStyle => 'আপনার তালিকা থেকে স্টাইল বাছুন।';

  @override
  String get schemesErrorsSlabs => 'স্ল্যাব এভাবে লিখুন: 3:10, 5:20।';

  @override
  String get schemesErrorsNumber => 'টাকা ও শতাংশ সংখ্যা হতে হবে।';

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
  String get interestTitle => 'বকেয়ার উপর সুদ';

  @override
  String get interestSubtitle =>
      'প্রতিটি বিলে নির্ধারিত তারিখের পরের দিনগুলির সরল সুদ, গ্রাহকের হারে।';

  @override
  String get interestPartyRates => 'যাদের সুদের হার নির্ধারিত সেই গ্রাহক।';

  @override
  String interestUsingRate(String rate) {
    return 'নিজস্ব হার নেই এমন গ্রাহকদের হিসাব $rate% হারে।';
  }

  @override
  String get interestPartyRatesOnly => 'শুধু হার থাকা গ্রাহক';

  @override
  String interestTryRate(String rate) {
    return 'সবার হিসাব $rate% হারে করুন';
  }

  @override
  String get interestRate => 'হার';

  @override
  String get interestOverdue => 'বকেয়া';

  @override
  String get interestInterest => 'সুদ';

  @override
  String interestDueOn(String date) {
    return 'নির্ধারিত $date';
  }

  @override
  String get interestNone => 'সুদ ধরার মতো বকেয়া বিল নেই।';

  @override
  String get interestGstNote =>
      'দেরিতে পেমেন্টের সুদ সরবরাহ মূল্যের অংশ (CGST আইন ধারা 15(2)(d)); পণ্যের হারে GST সহ বিল করুন।';

  @override
  String get integrityTitle => 'সামঞ্জস্য যাচাই';

  @override
  String get integritySubtitle =>
      'আপনার হিসাব কি নিজেদের মধ্যে মেলে? প্রতিটি যাচাই এমন দুটি জিনিস মেলায় যা মিলতেই হবে, আর পার্থক্য তার রেকর্ড সহ দেখায়।';

  @override
  String get integrityAllGood =>
      'সব যাচাই পাস করেছে। আপনার হিসাব নিজেদের মধ্যে মেলে।';

  @override
  String integrityProblems(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$nটি যাচাইয়ে নজর দিতে হবে',
      one: '$nটি যাচাইয়ে নজর দিতে হবে',
    );
    return '$_temp0';
  }

  @override
  String get integrityPass => 'পাস';

  @override
  String get integrityFail => 'পার্থক্য';

  @override
  String get integrityWarn => 'এটি দেখুন';

  @override
  String get integrityRecords => 'রেকর্ড';

  @override
  String get integrityFirstTwenty => 'প্রথম ২০টি দেখানো হয়েছে।';

  @override
  String get integrityVouchersBalanceTitle => 'প্রতিটি ভাউচার সমান';

  @override
  String get integrityVouchersBalanceHelp =>
      'প্রতিটি ভাউচারে ডেবিট ও ক্রেডিট সমান। যেটি নয় সেটি এখানে দেখা যায়।';

  @override
  String get integrityTrialBalanceTitle => 'ট্রায়াল ব্যালেন্স মেলে';

  @override
  String get integrityTrialBalanceHelp =>
      'প্রারম্ভিক জের ও প্রতিটি এন্ট্রির যোগফল শূন্য হওয়া উচিত। পার্থক্য সাধারণত হয় যখন প্রারম্ভিক জের অপর পাশ, যেমন মালিকের মূলধন, ছাড়া লেখা হয়।';

  @override
  String get integrityInvoicesMatchLedgerTitle =>
      'বিক্রয় বিল খাতার সঙ্গে মেলে';

  @override
  String get integrityInvoicesMatchLedgerHelp =>
      'প্রতিটি পোস্ট করা বিল তার মোট টাকা গ্রাহকের অ্যাকাউন্টে দিয়েছে।';

  @override
  String get integrityBillsMatchLedgerTitle => 'ক্রয় বিল খাতার সঙ্গে মেলে';

  @override
  String get integrityBillsMatchLedgerHelp =>
      'রিভার্স চার্জ বাদে প্রতিটি পোস্ট করা বিল মোট টাকা সরবরাহকারীর অ্যাকাউন্টে দিয়েছে।';

  @override
  String get integrityDocumentsPostedTitle =>
      'পোস্ট করা নথির খাতার এন্ট্রি আছে';

  @override
  String get integrityDocumentsPostedHelp =>
      'যে পোস্ট করা বিলের পিছনে ভাউচার নেই তা এখানে দেখা যায়।';

  @override
  String get integrityCancelledReversedTitle => 'বাতিল ভাউচারের নিট শূন্য';

  @override
  String get integrityCancelledReversedHelp =>
      'ভাউচার বাতিল করলে সে যে অ্যাকাউন্টগুলো ছুঁয়েছিল প্রতিটির উল্টো এন্ট্রি হতে হবে।';

  @override
  String get integrityReceivablesMatchTitle =>
      'গ্রাহকদের কাছে পাওনা খাতার সঙ্গে মেলে';

  @override
  String get integrityReceivablesMatchHelp =>
      'বকেয়া তালিকার যোগফল গ্রাহকদের খাতার জেরের সমান।';

  @override
  String get integrityPayablesMatchTitle =>
      'সরবরাহকারীদের দেনা খাতার সঙ্গে মেলে';

  @override
  String get integrityPayablesMatchHelp =>
      'বকেয়া তালিকার যোগফল সরবরাহকারীদের খাতার জেরের সমান।';

  @override
  String get integrityGiftVoucherLiabilityTitle =>
      'গিফট ভাউচারের দায় অব্যবহৃত ভাউচারের সঙ্গে মেলে';

  @override
  String get integrityGiftVoucherLiabilityHelp =>
      'গিফট ভাউচারের খাতা সক্রিয় ভাউচারে থাকা জেরের সমান।';

  @override
  String get integrityNegativeStockTitle => 'কোনো স্টক শূন্যের নিচে নয়';

  @override
  String get integrityNegativeStockHelp =>
      'খাতায় দেখানো স্টকের চেয়ে বেশি বিক্রি বা দেওয়া পণ্য। এটি সত্যিকারের সময়ের ফারাক হতে পারে; বাদ পড়া প্রাপ্তি লিখুন।';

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
  String get sensitiveTitle => 'সংবেদনশীল পরিবর্তন';

  @override
  String get sensitiveSubtitle =>
      'যে পরিবর্তন টাকা সরাতে বা দরজা খুলতে পারে: ব্যাংক বিবরণ, ধারের শর্ত, কর সেটিং, কার কী অধিকার, সময়কাল লক ও বেতন সেটিং। সবচেয়ে নতুন আগে।';

  @override
  String get sensitiveKindBank => 'ব্যাংক বিবরণ';

  @override
  String get sensitiveKindCredit => 'ধারের শর্ত';

  @override
  String get sensitiveKindTax => 'কর ও কোম্পানি সেটিং';

  @override
  String get sensitiveKindPermissions => 'কার কী অধিকার';

  @override
  String get sensitiveKindPeriod => 'সময়কাল লক ও নম্বরিং';

  @override
  String get sensitiveKindPayroll => 'বেতন সেটিং';

  @override
  String get sensitiveKindOverride => 'ধারের সীমা অতিক্রম';

  @override
  String get sensitiveKindDevice => 'ডিভাইস';

  @override
  String get sensitiveAll => 'সব ধরন';

  @override
  String get sensitiveNone => 'এই সময়ে কোনো সংবেদনশীল পরিবর্তন নেই।';

  @override
  String get sensitiveShow => 'দেখান';

  @override
  String get cfoTitle => 'মালিকের দৃষ্টি';

  @override
  String get cfoSubtitle =>
      'বিক্রি থেকে মুনাফা পর্যন্ত, এই সময়ের ছবি, গত বছরের একই সময়ের সঙ্গে। আপনার খাতায় আয়কর না থাকলে করের আগে ও পরের মুনাফা একই দেখায়।';

  @override
  String get cfoThisPeriod => 'এই সময়';

  @override
  String get cfoLastYear => 'গত বছরের একই সময়';

  @override
  String get cfoGrowth => 'বৃদ্ধি';

  @override
  String get cfoRevenue => 'রাজস্ব';

  @override
  String get cfoCostOfGoods => 'বিক্রীত পণ্যের খরচ';

  @override
  String get cfoGrossProfit => 'মোট মুনাফা';

  @override
  String get cfoGrossMargin => 'মোট মার্জিন';

  @override
  String get cfoOperatingExpenses => 'পরিচালন খরচ';

  @override
  String get cfoOtherIncome => 'অন্যান্য আয়';

  @override
  String get cfoDepreciation => 'অবচয়';

  @override
  String get cfoEbitda => 'EBITDA (অবচয়ের আগের মুনাফা)';

  @override
  String get cfoNetProfit => 'নিট মুনাফা';

  @override
  String get cfoMonthly => 'মাসওয়ারি মোট মার্জিন';

  @override
  String get lrTitle => 'এলআর ও পরিবহন এন্ট্রি';

  @override
  String get lrSubtitle =>
      'ট্রান্সপোর্টারের মাধ্যমে পাঠানো পণ্য: এলআর নম্বর, বিল, ভাড়া, আর গ্রাহকের কাছে পৌঁছেছে কিনা।';

  @override
  String get lrTransporter => 'ট্রান্সপোর্টার';

  @override
  String get lrLrNumber => 'এলআর নম্বর';

  @override
  String get lrInvoice => 'বিল';

  @override
  String get lrNoInvoice => 'বিল নেই';

  @override
  String get lrDestination => 'গন্তব্য';

  @override
  String get lrPackages => 'প্যাকেজ';

  @override
  String get lrWeight => 'ওজন (কেজি)';

  @override
  String get lrFreight => 'ভাড়া';

  @override
  String get lrFreightBy => 'ভাড়া কে দেবে';

  @override
  String get lrPaid => 'আমরা দিয়েছি';

  @override
  String get lrToPay => 'গ্রাহক দেবেন';

  @override
  String get lrAdd => 'পাঠানো পণ্য যোগ করুন';

  @override
  String get lrStatus => 'অবস্থা';

  @override
  String get lrAllStatuses => 'সব অবস্থা';

  @override
  String get lrStatusesBooked => 'বুক করা হয়েছে';

  @override
  String get lrStatusesInTransit => 'পথে';

  @override
  String get lrStatusesDelivered => 'পৌঁছেছে';

  @override
  String lrDeliveredOn(String date) {
    return '$date তারিখে পৌঁছেছে';
  }

  @override
  String lrDaysOut(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: 'পাঠানোর $n দিন',
      one: 'পাঠানোর $n দিন',
    );
    return '$_temp0';
  }

  @override
  String get lrEmpty => 'এখনও কোনো পণ্য পাঠানো হয়নি। উপরে প্রথমটি যোগ করুন।';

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
  String get lrErrorsLrTaken => 'এই ট্রান্সপোর্টারের এই এলআর নম্বর আগেই আছে।';

  @override
  String get lrErrorsUnknownInvoice => 'সেই বিল পাওয়া যায়নি।';

  @override
  String get lrErrorsDeliveredBeforeSent =>
      'পৌঁছানোর তারিখ পাঠানোর তারিখের আগে।';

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
  String get hsnTitle => 'এইচএসএন ও এসএসি কোড';

  @override
  String get hsnSubtitle =>
      'আপনার ব্যবসায় ব্যবহৃত কোড, সহজ বর্ণনা সহ। পণ্য ও স্টাইলের ফর্ম এই তালিকা থেকে পরামর্শ দেয়। এখানকার হার শুধু সুবিধার জন্য: পোশাক ও জুতোয় দামের স্ল্যাব অনুযায়ী কর লাগে।';

  @override
  String get hsnCode => 'কোড';

  @override
  String get hsnDescription => 'বর্ণনা';

  @override
  String get hsnKind => 'ধরন';

  @override
  String get hsnGoods => 'পণ্য (এইচএসএন)';

  @override
  String get hsnService => 'পরিষেবা (এসএসি)';

  @override
  String get hsnRate => 'হার';

  @override
  String get hsnAddStandard => 'প্রচলিত পোশাকের কোড যোগ করুন';

  @override
  String hsnStandardAdded(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$nটি কোড যোগ হয়েছে। আগের কোড বদলায়নি।',
      one: '$nটি কোড যোগ হয়েছে। আগের কোড বদলায়নি।',
    );
    return '$_temp0';
  }

  @override
  String get hsnShowArchived => 'আর্কাইভ করা দেখান';

  @override
  String get hsnEmpty =>
      'এখনও কোনো কোড নেই। উপরে যোগ করুন, বা প্রচলিত পোশাকের কোড যোগ করুন।';

  @override
  String get hsnErrorsHsnTaken => 'এই কোড তালিকায় আগেই আছে।';

  @override
  String get hsnErrorsInvalidHsn =>
      'এইচএসএন কোডে ৪, ৬ বা ৮ অঙ্ক থাকে (এসএসি কোডে ৬)।';

  @override
  String get notesTitle => 'আমার নোট';

  @override
  String get notesPrivate => 'এগুলো শুধু আপনিই দেখতে পান।';

  @override
  String get notesNone => 'কিছু লেখা নেই। নিচে একটি মনে করার কথা লিখুন।';

  @override
  String get notesPlaceholder => 'নোট বা মনে করার কথা লিখুন';

  @override
  String get notesRemindOn => 'এই দিনে মনে করান';

  @override
  String get notesAdd => 'যোগ করুন';

  @override
  String get notesToday => 'আজ';

  @override
  String notesOverdue(String date) {
    return '$date তারিখে ছিল';
  }

  @override
  String notesMarkDone(String note) {
    return 'সম্পন্ন: $note';
  }

  @override
  String get notesRemove => 'নোট মুছুন';

  @override
  String get movementTitle => 'দ্রুত ও ধীরে বিক্রি হওয়া পণ্য';

  @override
  String movementSubtitle(String days, String fastMin) {
    return 'গত $days দিনে কী বিক্রি হয়েছে। দ্রুত মানে $fastMin বা বেশি পিস; ধীর মানে কিছু বিক্রি কিন্তু এর কম; অচল মানে কিছুই নয়। অচল পণ্য আগে।';
  }

  @override
  String get movementWindow => 'পিছনে দেখুন';

  @override
  String movementWindowDays(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n দিন',
      one: '$n দিন',
    );
    return '$_temp0';
  }

  @override
  String get movementFastFrom => 'দ্রুতের সীমা (পিস)';

  @override
  String get movementIncludeFabric => 'কাপড় ও ট্রিম অন্তর্ভুক্ত করুন';

  @override
  String get movementClassFast => 'দ্রুত';

  @override
  String get movementClassSlow => 'ধীর';

  @override
  String get movementClassNone => 'অচল';

  @override
  String movementItems(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$nটি পণ্য',
      one: '$nটি পণ্য',
    );
    return '$_temp0';
  }

  @override
  String movementPiecesInStock(String n) {
    return 'স্টকে $n পিস';
  }

  @override
  String get movementItem => 'পণ্য';

  @override
  String get movementStatus => 'গতি';

  @override
  String movementSold(String days) {
    return '$days দিনে বিক্রি';
  }

  @override
  String get movementInStock => 'স্টকে';

  @override
  String get movementStockValue => 'স্টকের মূল্য';

  @override
  String get movementLastSold => 'শেষ বিক্রি';

  @override
  String movementDaysAgo(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n দিন আগে',
      one: '$n দিন আগে',
    );
    return '$_temp0';
  }

  @override
  String get movementNever => 'কখনও না';

  @override
  String get movementEmpty => 'দেখানোর মতো স্টক নেই।';

  @override
  String get movementFirstRows => 'প্রথম ৫০০টি পণ্য দেখানো হয়েছে।';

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
  String get tdsErrorsUnknownSection => 'Pick a section from the list.';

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
      'Enter a number in the right form, such as 12 or 1250.50. Rates cannot be over 100.';

  @override
  String get datedErrorsValueRequired => 'A value is needed for this field.';

  @override
  String get datedErrorsDateNotFuture =>
      'Pick a date after today. For today, change the record itself.';

  @override
  String get datedErrorsChangeAlreadyScheduled =>
      'A change to this field is already waiting for that date.';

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
      'Paste the lines of their statement, one per line: date (YYYY-MM-DD), reference, amount, description. An amount is positive when it adds to what is owed (to you for a customer, by you for a supplier) and negative when it reduces it.';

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
  String get reconPaste => 'Their statement';

  @override
  String get reconPasteHint =>
      'Commas or tabs between the columns. Lines that do not start with a date are skipped.';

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
      'বিবরণীর একটি লাইন নির্বাচিত মিলকরণের সময়কালের বাইরে রয়েছে।';

  @override
  String get reconErrorsStatementTotalsMismatch =>
      'বিবরণীর প্রারম্ভিক ব্যালান্স ও পেস্ট করা লেনদেনের যোগফল তার সমাপনী ব্যালান্সের সমান নয়। ধনাত্মক/ঋণাত্মক চিহ্ন ও বাদ পড়া লাইন পরীক্ষা করুন।';

  @override
  String get reconErrorsReconBooksChanged =>
      'এই মিলকরণ প্রস্তুতির পরে খাতা বদলেছে। বর্তমান হিসাববই ব্যবহার করে নতুন মিলকরণ শুরু করুন।';

  @override
  String get reconErrorsReconBalanceNotReady =>
      'পর্যালোচনার আগে অব্যাখ্যাত ব্যালান্স ও প্রস্তাবিত সংশোধনের নিষ্পত্তি করুন।';

  @override
  String get reconErrorsReconWriteoffsPending =>
      'বন্ধ করার আগে প্রতিটি অপেক্ষমান অবলোপন অনুমোদন বা প্রত্যাখ্যান করুন।';

  @override
  String get reconErrorsCannotReviewOwnReconciliation =>
      'অন্য কোনো অনুমোদিত হিসাবরক্ষক বা মালিককে এই ব্যালান্সের মিলকরণ পর্যালোচনা করতে হবে। এটি আপনি প্রস্তুত করেছেন।';

  @override
  String get reconErrorsInvalidOwner =>
      'ব্যতিক্রমের দায়িত্ব দেওয়ার জন্য এই ব্যবসার একজন সক্রিয় সদস্য বেছে নিন।';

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
  String get reconBalanceTitle => 'ব্যালান্সের মিলকরণ';

  @override
  String get reconBalanceStatementOpening =>
      'তাঁদের বিবরণীর প্রারম্ভিক ব্যালান্স';

  @override
  String get reconBalanceStatementClosing => 'তাঁদের বিবরণীর সমাপনী ব্যালান্স';

  @override
  String get reconBalanceLedgerOpening =>
      'প্রস্তুতির সময় খাতার প্রারম্ভিক ব্যালান্স';

  @override
  String get reconBalanceLedgerClosing =>
      'প্রস্তুতির সময় খাতার সমাপনী ব্যালান্স';

  @override
  String get reconBalanceOpeningDifference => 'প্রারম্ভিক ব্যালান্সের পার্থক্য';

  @override
  String get reconBalanceBalanceDifference =>
      'সমাপনী ব্যালান্সের পার্থক্য (তাঁদের বিয়োগ আপনার)';

  @override
  String get reconBalanceTimingAdjustment =>
      'যোগ / বিয়োগ: সময়ের ব্যবধানের ব্যাখ্যাত বিষয়';

  @override
  String get reconBalanceProposedAdjustment =>
      'যোগ / বিয়োগ: হিসাববইয়ে প্রস্তাবিত সংশোধন';

  @override
  String get reconBalanceApprovedAdjustment => 'যোগ / বিয়োগ: অনুমোদিত অবলোপন';

  @override
  String get reconBalanceMatchingDifference => 'মিল করা গোষ্ঠীর মধ্যে পার্থক্য';

  @override
  String get reconBalanceUnexplained => 'ব্যালান্সের অব্যাখ্যাত পার্থক্য';

  @override
  String get reconBalanceDateWindow => 'মিলের তারিখসীমা (দিন)';

  @override
  String get reconBalanceTolerance =>
      'মিলের জন্য গ্রহণযোগ্য অঙ্কের পার্থক্য (INR)';

  @override
  String get reconBalanceInputHint =>
      'তাঁদের বিবরণীতে ছাপা প্রারম্ভিক ও সমাপনী ব্যালান্স লিখুন, প্রযোজ্য ক্ষেত্রে শূন্যও লিখুন। গ্রাহকের কাছে প্রাপ্য বা সরবরাহকারীকে প্রদেয়ের জন্য ধনাত্মক অঙ্ক এবং অগ্রিমের জন্য ঋণাত্মক অঙ্ক ব্যবহার করুন। প্রারম্ভিক ব্যালান্স ও পেস্ট করা সব লেনদেনের যোগফল সমাপনী ব্যালান্সের সমান হতে হবে। তারিখসীমা ও গ্রহণযোগ্য পার্থক্য শুধু মিলের প্রস্তাব দেয়; এগুলি পার্থক্য অনুমোদন করে না।';

  @override
  String get reconBalanceReviewHint =>
      'কারণ ও দায়িত্বপ্রাপ্ত ব্যক্তি দায়িত্ব বোঝায়, ব্যালান্স মেলার নিশ্চয়তা নয়। সময়ের ব্যবধানের বিষয়গুলি বকেয়া থাকে। প্রস্তাবিত সংশোধন হিসাববই বদলায় না। অনুমোদিত অবলোপনের জন্য আলাদা জার্নাল অনুমোদন থাকে। প্রস্তুতির পরে হিসাববই বদলালে নতুন মিলকরণ শুরু করুন। আলাদা পর্যালোচক ব্যালান্সের মিলকরণ অনুমোদন করেন।';

  @override
  String get reconBalanceNotProvided => 'নথিভুক্ত নেই';

  @override
  String get reconBalancePreparedBy => 'প্রস্তুত করেছেন';

  @override
  String get reconBalanceReviewedBy => 'পর্যালোচনা করেছেন';

  @override
  String get reconBalanceNote =>
      'ব্যাখ্যা / বিল, ফেরত, দাবি বা পরিবহন খরচের সূত্র';

  @override
  String get reconBalanceStatusTransactionOnly =>
      'শুধু লেনদেনের মিল: ব্যালান্স নিশ্চিত হয়নি';

  @override
  String get reconBalanceStatusBooksChanged =>
      'হিসাববই বদলেছে: আবার প্রস্তুত করুন';

  @override
  String get reconBalanceStatusNeedsReview =>
      'পার্থক্যগুলির পর্যালোচনা প্রয়োজন';

  @override
  String get reconBalanceStatusTimingDifferences =>
      'সময়ের ব্যবধানের ব্যাখ্যাত পার্থক্য রয়ে গেছে';

  @override
  String get reconBalanceStatusAgreed => 'ব্যালান্স মিলে গেছে';

  @override
  String get reconBalanceStatusAdjustmentsApproved =>
      'সমন্বয় অনুমোদিত: এন্ট্রির সময়কাল যাচাই করুন';

  @override
  String get reconBalanceLedgerMovement => 'সময়কালে খাতার লেনদেন';

  @override
  String get reconBalanceStatementMovement => 'সময়কালে বিবরণীর লেনদেন';

  @override
  String get reconBalanceMovementDifference =>
      'লেনদেনের পার্থক্য (আপনার বিয়োগ তাঁদের)';

  @override
  String get reconBalanceExplainedClosing =>
      'প্রস্তাবিত বিষয়সহ ব্যাখ্যাত সমাপনী ব্যালান্স';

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
      'Add one or more changes, give each a worst, expected and best value, then run the numbers.';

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
  String get biHeadline => 'This month so far, against the same days last year';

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
  String get fixedBarcodeTitle => 'নির্দিষ্ট বারকোড';

  @override
  String get fixedBarcodeSubtitle =>
      'বারকোড নেই এমন সক্রিয় পণ্যে বেছে বারকোড দিন।';

  @override
  String get fixedBarcodeSearch => 'নাম বা SKU দিয়ে পণ্য খুঁজুন';

  @override
  String get fixedBarcodeSelectVisible => 'দেখানো সব পণ্য বেছে নিন';

  @override
  String fixedBarcodeSelected(String count) {
    return '$countটি বেছে নেওয়া হয়েছে';
  }

  @override
  String fixedBarcodeSelectItem(String name) {
    return '$name বেছে নিন';
  }

  @override
  String get fixedBarcodeEmpty => 'বারকোড দেওয়ার মতো সক্রিয় পণ্য নেই।';

  @override
  String get fixedBarcodeNoResults => 'এই অনুসন্ধানে কোনো পণ্য পাওয়া যায়নি।';

  @override
  String get fixedBarcodeAssign => 'বারকোড দিন';

  @override
  String get fixedBarcodeAssigning => 'বারকোড দেওয়া হচ্ছে…';

  @override
  String fixedBarcodeAssigned(String count) {
    return '$countটি বারকোড দেওয়া হয়েছে।';
  }

  @override
  String get fixedBarcodeFailed => 'বারকোড দেওয়া যায়নি। আবার চেষ্টা করুন।';

  @override
  String get fixedBarcodePrint => 'লেবেল ছাপাতে এগিয়ে যান';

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
  String get ledgerViewTitle => 'খাতার বিবরণী';

  @override
  String get ledgerViewSubtitle =>
      'প্রারম্ভিক ব্যালান্স থেকে বিল, প্রাপ্তি, ফেরত ও সমন্বয়ের মাধ্যমে সমাপনী ব্যালান্সের হিসাব দেখুন।';

  @override
  String get ledgerViewExportCsv => 'CSV রপ্তানি করুন';

  @override
  String get ledgerViewSearchHint => 'ভাউচার, বিবরণ বা সংশ্লিষ্ট পক্ষ';

  @override
  String get ledgerViewVoucherType => 'ভাউচারের ধরন';

  @override
  String get ledgerViewAllTypes => 'সব ধরনের ভাউচার';

  @override
  String get ledgerViewEntrySide => 'এন্ট্রির দিক';

  @override
  String get ledgerViewBothSides => 'ডেবিট ও ক্রেডিট';

  @override
  String get ledgerViewPeriodSummary => 'পুরো সময়কালের ব্যালান্স ও লেনদেন';

  @override
  String ledgerViewPeriodEntries(String count) {
    return 'সময়কালে $countটি এন্ট্রি';
  }

  @override
  String get ledgerViewBalanceEquation =>
      'প্রারম্ভিক ব্যালান্স + ডেবিট - ক্রেডিট = সমাপনী ব্যালান্স। Dr ও Cr ব্যালান্সের দিক নির্দেশ করে।';

  @override
  String ledgerViewShowing(String shown, String total) {
    return '$totalটি এন্ট্রির মধ্যে $shownটি দেখানো হচ্ছে';
  }

  @override
  String get ledgerViewClearFilters => 'এন্ট্রির ফিল্টার সরান';

  @override
  String get ledgerViewFilteredNote =>
      'শুধু মিলে যাওয়া এন্ট্রি দেখানো হচ্ছে। সেগুলির চলতি ব্যালান্স মূল হিসাববইয়ের ব্যালান্সই থাকে; উপরের সারাংশ সব সময় পুরো সময়কালের। CSV ও প্রিন্টে বর্তমান এন্ট্রি ফিল্টার প্রযোজ্য হয়।';

  @override
  String ledgerViewTableCaption(String account) {
    return '$account-এর খাতার এন্ট্রি';
  }

  @override
  String get ledgerViewShownSubtotal => 'দেখানো এন্ট্রিগুলির উপমোট';

  @override
  String get ledgerViewFilteredTotal => 'ফিল্টার করা লেনদেন';

  @override
  String get ledgerViewFullClosingAbove =>
      'সম্পূর্ণ সমাপনী ব্যালান্স উপরে দেখানো হয়েছে';

  @override
  String get ledgerViewNoMatches =>
      'এই ফিল্টারের সঙ্গে কোনো এন্ট্রি মেলেনি। পুরো সময়কাল দেখতে এন্ট্রির ফিল্টার সরান।';

  @override
  String get ledgerViewNoParticulars => 'সংশ্লিষ্ট পক্ষ নথিভুক্ত নেই';

  @override
  String get ledgerViewReversal => 'বিপরীত এন্ট্রি';

  @override
  String get ledgerViewInvalidPeriod =>
      'সঠিক তারিখ বেছে নিন। শুরুর তারিখ শেষের তারিখের আগে বা একই দিনে হতে হবে।';

  @override
  String get ledgerViewBalanceMismatch =>
      'প্রারম্ভিক ব্যালান্স ও সময়কালের লেনদেনের যোগফল সমাপনী ব্যালান্সের সঙ্গে মিলছে না। এই বিবরণী ব্যবহারের আগে হিসাবরক্ষককে দিয়ে খাতা পরীক্ষা করান।';

  @override
  String get ledgerViewBackToLedgers => 'সব খাতায় ফিরে যান';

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
  String get settingsUiSectionHeader => 'Invoice header';

  @override
  String get settingsUiSectionTotals => 'Totals and taxes';

  @override
  String get settingsUiSectionFooter => 'Invoice footer';

  @override
  String get settingsUiSectionPaper => 'Paper and colour';

  @override
  String get settingsUiSectionStock => 'Stock';

  @override
  String get settingsUiSectionSecurity => 'Security';

  @override
  String get settingsUiSectionPurchase => 'Supplier bill checks';

  @override
  String get settingsUiSectionAmounts => 'Amounts';

  @override
  String get settingsUiSectionRoll => 'Counter receipt: paper';

  @override
  String get settingsUiSectionReceipt => 'Counter receipt: what shows';

  @override
  String get settingsUiSectionItems => 'Item table';

  @override
  String get settingsUiPrefShowCompany => 'Company name';

  @override
  String get settingsUiPrefShowAddress => 'Address';

  @override
  String get settingsUiPrefShowGstin => 'GSTIN';

  @override
  String get settingsUiPrefShowPan => 'PAN';

  @override
  String get settingsUiPrefShowTaxSummary => 'Tax summary by rate';

  @override
  String get settingsUiPrefShowWords => 'Amount in words';

  @override
  String get settingsUiPrefShowBank => 'Bank details';

  @override
  String get settingsUiPrefShowTerms => 'Terms and conditions';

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
  String get settingsUiPrefExtraLines => 'Blank lines at the end';

  @override
  String get settingsUiPrefShowCustomer => 'Customer';

  @override
  String get settingsUiPrefShowTaxTable => 'Tax by rate';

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
  String get settingsUiOptThemeLandscape1 => 'Landscape 1';

  @override
  String get settingsUiOptThemeLandscape2 => 'Landscape 2';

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
      'The supplier\'s side (a debit is a bill they raised)';

  @override
  String get supplierStatementImportOurs =>
      'Our side (a debit is a payment we made)';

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
      'Only the latest import of each kind can be undone, and only while nothing uses what it made.';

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
      'Something already uses what this import created, so it cannot be taken back.';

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
      'This is a plan built on the figures below and the changes you set, not a prediction. Sales and purchases carry on at the pace of the last thirteen weeks, GST is assumed to repeat each month, and running costs come from the profit and loss, which includes depreciation and interest.';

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
  String get cashForecastBasisWeeklyCosts => 'Running costs a week';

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
