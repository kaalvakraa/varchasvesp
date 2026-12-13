// ignore: unused_import
import 'package:intl/intl.dart' as intl;

import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for Hindi (`hi`).
class AppLocalizationsHi extends AppLocalizations {
  AppLocalizationsHi([String locale = 'hi']) : super(locale);

  @override
  String get brandName => 'वर्चस्व';

  @override
  String get brandFull => 'वर्चस्व ईआरपी सिस्टम्स';

  @override
  String get brandTagline =>
      'हिसाब-किताब, जीएसटी, स्टॉक और पेरोल, ऑनलाइन और ऑफ़लाइन, आपकी भाषा में।';

  @override
  String get commonSave => 'सहेजें';

  @override
  String get commonSaving => 'सहेजा जा रहा है…';

  @override
  String get commonSaved => 'सहेज लिया गया';

  @override
  String get commonCancel => 'रद्द करें';

  @override
  String get commonEdit => 'बदलें';

  @override
  String get commonAdd => 'जोड़ें';

  @override
  String get commonClose => 'बंद करें';

  @override
  String get commonLoading => 'लोड हो रहा है…';

  @override
  String get commonOptional => 'वैकल्पिक';

  @override
  String get commonLanguage => 'भाषा';

  @override
  String get commonTheme => 'थीम';

  @override
  String get commonLight => 'लाइट';

  @override
  String get commonDark => 'डार्क';

  @override
  String get commonSystem => 'सिस्टम';

  @override
  String commonComingSoon(String phase) {
    return 'चरण $phase में आ रहा है';
  }

  @override
  String get commonNone => 'कोई नहीं';

  @override
  String get commonYes => 'हाँ';

  @override
  String get commonNo => 'नहीं';

  @override
  String get commonSearch => 'खोजें';

  @override
  String get commonAll => 'सभी';

  @override
  String get commonFrom => 'से';

  @override
  String get commonTo => 'तक';

  @override
  String get commonAsOf => 'तारीख तक';

  @override
  String get commonTotal => 'कुल';

  @override
  String get commonDebit => 'नामे (डेबिट)';

  @override
  String get commonCredit => 'जमा (क्रेडिट)';

  @override
  String get commonBalance => 'शेष';

  @override
  String get commonDate => 'तारीख';

  @override
  String get commonNarration => 'विवरण';

  @override
  String get commonActions => 'कार्य';

  @override
  String get commonBack => 'वापस';

  @override
  String get commonApply => 'दिखाएँ';

  @override
  String get commonRemove => 'हटाएँ';

  @override
  String get commonCopy => 'कॉपी करें';

  @override
  String get commonCopied => 'कॉपी हो गया';

  @override
  String get commonDr => 'नामे';

  @override
  String get commonCr => 'जमा';

  @override
  String get commonView => 'देखें';

  @override
  String get commonArchived => 'संग्रहीत';

  @override
  String get commonPrint => 'प्रिंट';

  @override
  String commonListCapped(String count) {
    return 'नवीनतम $count दस्तावेज़ दिखाए जा रहे हैं। पुराने देखने के लिए तारीख़ें चुनें।';
  }

  @override
  String get commonClear => 'Clear';

  @override
  String get commonNothingFound => 'Nothing found';

  @override
  String get authLoginTitle => 'अपने व्यवसाय में साइन इन करें';

  @override
  String get authLoginSubtitle => 'फिर से स्वागत है।';

  @override
  String get authSignupTitle => 'वर्चस्व पर अपना व्यवसाय शुरू करें';

  @override
  String get authSignupSubtitle =>
      '₹40 लाख से कम टर्नओवर वाले व्यवसायों के लिए मुफ़्त। कार्ड की ज़रूरत नहीं।';

  @override
  String get authEmail => 'ईमेल';

  @override
  String get authPassword => 'पासवर्ड';

  @override
  String get authPasswordHint => 'कम से कम 8 अक्षर';

  @override
  String get authName => 'आपका नाम';

  @override
  String get authBusinessName => 'व्यवसाय का नाम';

  @override
  String get authState => 'राज्य';

  @override
  String get authGstin => 'जीएसटीआईएन';

  @override
  String get authGstinHint =>
      'अगर आप जीएसटी में पंजीकृत नहीं हैं तो खाली छोड़ें';

  @override
  String get authIndustry => 'व्यवसाय का प्रकार';

  @override
  String get authLogin => 'साइन इन करें';

  @override
  String get authSignup => 'खाता बनाएँ';

  @override
  String get authLogout => 'साइन आउट';

  @override
  String get authNoAccount => 'वर्चस्व पर नए हैं?';

  @override
  String get authHaveAccount => 'पहले से खाता है?';

  @override
  String get authCreateOne => 'खाता बनाएँ';

  @override
  String get authSignInInstead => 'साइन इन करें';

  @override
  String get authErrorsInvalidCredentials => 'ईमेल और पासवर्ड मेल नहीं खाते।';

  @override
  String get authErrorsEmailTaken => 'इस ईमेल से पहले से एक खाता मौजूद है।';

  @override
  String get authErrorsGstinLength => 'जीएसटीआईएन में 15 अक्षर होते हैं।';

  @override
  String get authErrorsGstinFormat => 'यह जीएसटीआईएन जैसा नहीं दिखता।';

  @override
  String get authErrorsGstinState =>
      'जीएसटीआईएन एक अज्ञात राज्य कोड से शुरू होता है।';

  @override
  String get authErrorsGstinChecksum =>
      'इस जीएसटीआईएन में टाइपिंग की गलती है: अंतिम अक्षर मेल नहीं खाता।';

  @override
  String get authErrorsGstinStateMismatch =>
      'यह जीएसटीआईएन चुने गए राज्य का नहीं है।';

  @override
  String get authErrorsValidation => 'कृपया चिह्नित फ़ील्ड जाँचें।';

  @override
  String get authErrorsGeneric => 'कुछ गड़बड़ हो गई। कृपया फिर से कोशिश करें।';

  @override
  String get authErrorsInvalidOrExpiredLink =>
      'यह लिंक समाप्त हो गया है या पहले ही इस्तेमाल हो चुका है। नया लिंक मँगाएँ।';

  @override
  String get authErrorsWrongPassword => 'आपका मौजूदा पासवर्ड गलत है।';

  @override
  String get authErrorsPasswordsDiffer => 'दोनों पासवर्ड मेल नहीं खाते।';

  @override
  String get authErrorsNeedsChangeDate =>
      'आपको दस्तावेज़ पर पिछली तारीख डालने का अधिकार नहीं। आज की तारीख रखें, या मालिक से अधिकार माँगें।';

  @override
  String get authErrorsNeedsFutureDate =>
      'आपको दस्तावेज़ पर आगे की तारीख डालने का अधिकार नहीं। आज की तारीख रखें, या मालिक से अधिकार माँगें।';

  @override
  String get authErrorsNeedsSellBelowCost =>
      'एक पंक्ति का भाव उसकी लागत से कम है। लागत से कम पर बेचने का आपको अधिकार नहीं; भाव बढ़ाएँ या मालिक से पूछें।';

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
  String get authForgotLink => 'पासवर्ड भूल गए?';

  @override
  String get authForgotTitle => 'अपना पासवर्ड रीसेट करें';

  @override
  String get authForgotSubtitle =>
      'अपने खाते का ईमेल डालें, हम नया पासवर्ड चुनने के लिए एक लिंक भेजेंगे।';

  @override
  String get authSendLink => 'रीसेट लिंक भेजें';

  @override
  String authForgotSent(String email) {
    return 'अगर $email का खाता है, तो रीसेट लिंक भेजा जा रहा है। यह एक बार काम करता है और एक घंटे में समाप्त हो जाता है।';
  }

  @override
  String get authBackToLogin => 'साइन इन पर वापस जाएँ';

  @override
  String get authResetTitle => 'नया पासवर्ड चुनें';

  @override
  String get authNewPassword => 'नया पासवर्ड';

  @override
  String get authConfirmPassword => 'नया पासवर्ड दोबारा लिखें';

  @override
  String get authSetPassword => 'पासवर्ड सेट करें';

  @override
  String get authResetDone =>
      'आपका पासवर्ड बदल गया है और आप हर जगह से साइन आउट हो गए हैं। नए पासवर्ड से साइन इन करें।';

  @override
  String get authShowPassword => 'Show password';

  @override
  String get authHidePassword => 'Hide password';

  @override
  String get shellGoTo => 'यहाँ जाएँ…';

  @override
  String get shellGoToPlaceholder => 'कोई स्क्रीन खोलें या नई एंट्री शुरू करें';

  @override
  String shellNoMatch(String query) {
    return '“$query” से कुछ नहीं मिला।';
  }

  @override
  String get shellTallyKeys =>
      'टैली की कुंजियाँ टेक्स्ट फ़ील्ड के बाहर कहीं भी चलती हैं: F4 कॉन्ट्रा, F5 भुगतान, F6 प्राप्ति, F7 जर्नल, F8 बिक्री, F9 ख़रीद।';

  @override
  String get shellCreate => 'नया';

  @override
  String get shellEntries => 'नई एंट्री';

  @override
  String get shellScreens => 'स्क्रीन';

  @override
  String get shellMenu => 'मेन्यू';

  @override
  String shellFy(String years) {
    return 'वि.व. $years';
  }

  @override
  String shellNewVoucher(String type) {
    return '$type वाउचर';
  }

  @override
  String get shellFold => 'मेनू छोटा करें';

  @override
  String get shellUnfold => 'मेनू खोलें';

  @override
  String get accountTitle => 'मेरा खाता';

  @override
  String get accountSubtitle =>
      'आपका नाम और पासवर्ड, जो आपके हर व्यवसाय के लिए इस्तेमाल होता है।';

  @override
  String get accountProfile => 'प्रोफ़ाइल';

  @override
  String get accountSave => 'सहेजें';

  @override
  String get accountSaved => 'सहेजा गया';

  @override
  String get accountPasswordTitle => 'पासवर्ड बदलें';

  @override
  String get accountCurrentPassword => 'मौजूदा पासवर्ड';

  @override
  String get accountPasswordChanged =>
      'पासवर्ड बदल गया। आपके दूसरे डिवाइस साइन आउट कर दिए गए हैं।';

  @override
  String get industryApparel => 'परिधान और कपड़ा';

  @override
  String get industryGeneral => 'सामान्य';

  @override
  String get industryTrading => 'ट्रेडिंग / वितरण';

  @override
  String get industryManufacturing => 'निर्माण (मैन्युफैक्चरिंग)';

  @override
  String get industryRetail => 'खुदरा दुकान';

  @override
  String get industryServices => 'सेवाएँ';

  @override
  String get navDashboard => 'डैशबोर्ड';

  @override
  String get navSales => 'बिक्री';

  @override
  String get navPurchase => 'खरीद';

  @override
  String get navInventory => 'स्टॉक';

  @override
  String get navAccounts => 'लेखा';

  @override
  String get navGst => 'जीएसटी';

  @override
  String get navHr => 'एचआर और पेरोल';

  @override
  String get navReports => 'रिपोर्ट';

  @override
  String get navSettings => 'सेटिंग्स';

  @override
  String get navCompany => 'कंपनी और शाखाएँ';

  @override
  String get navNumberSeries => 'नंबर सीरीज़';

  @override
  String get navAuditLog => 'ऑडिट ट्रेल';

  @override
  String get navTools => 'टूल्स';

  @override
  String get navTeam => 'टीम और भूमिकाएँ';

  @override
  String get navChart => 'खातों की सूची';

  @override
  String get navVouchers => 'वाउचर और कूपन';

  @override
  String get navTrialBalance => 'तलपट (ट्रायल बैलेंस)';

  @override
  String get navProfitLoss => 'लाभ-हानि';

  @override
  String get navBalanceSheet => 'तुलन पत्र (बैलेंस शीट)';

  @override
  String get navFinancialYears => 'वित्त वर्ष';

  @override
  String get navItems => 'आइटम';

  @override
  String get navStock => 'स्टॉक सारांश';

  @override
  String get navStockJournals => 'स्टॉक जर्नल';

  @override
  String get navReorder => 'पुनः ऑर्डर';

  @override
  String get navPurchaseOrders => 'खरीद ऑर्डर';

  @override
  String get navGoodsReceipts => 'इनवर्ड चालान';

  @override
  String get navPurchaseBills => 'खरीद बिल';

  @override
  String get navPurchaseReturns => 'खरीद वापसी';

  @override
  String get navSalesOrders => 'बिक्री ऑर्डर';

  @override
  String get navDeliveryNotes => 'डिलीवरी चालान';

  @override
  String get navSalesInvoices => 'बिक्री इनवॉइस';

  @override
  String get navCreditNotes => 'क्रेडिट नोट';

  @override
  String get navReceivables => 'लेनदारी (प्राप्य)';

  @override
  String get navPayables => 'देनदारी (देय)';

  @override
  String get navGstReturns => 'जीएसटी रिटर्न';

  @override
  String get navGstSettings => 'जीएसटी और इनवॉइस';

  @override
  String get navImport => 'डेटा आयात';

  @override
  String get navQuotations => 'कोटेशन';

  @override
  String get navEmployees => 'कर्मचारी';

  @override
  String get navAttendance => 'हाज़िरी';

  @override
  String get navLeave => 'छुट्टी';

  @override
  String get navPayroll => 'वेतन';

  @override
  String get navPayrollSettings => 'वेतन';

  @override
  String get navStatutory => 'वैधानिक और टीडीएस';

  @override
  String get navManufacturing => 'उत्पादन';

  @override
  String get navBoms => 'सामग्री सूची (BOM)';

  @override
  String get navProduction => 'उत्पादन आदेश';

  @override
  String get navMrp => 'सामग्री योजना';

  @override
  String get navJobWork => 'जॉब वर्क';

  @override
  String get navPos => 'पॉइंट ऑफ़ सेल';

  @override
  String get navPosBilling => 'बिलिंग';

  @override
  String get navPosBills => 'बिल';

  @override
  String get navPosSettings => 'काउंटर सेटिंग';

  @override
  String get navBanking => 'बैंकिंग';

  @override
  String get navBankAccounts => 'बैंक मिलान';

  @override
  String get navBankRules => 'बैंक नियम';

  @override
  String get navSettlements => 'गेटवे सेटलमेंट';

  @override
  String get navAssets => 'स्थायी संपत्ति';

  @override
  String get navAssetRegister => 'संपत्ति रजिस्टर';

  @override
  String get navDepreciation => 'मूल्यह्रास';

  @override
  String get navItDepreciation => 'आयकर मूल्यह्रास';

  @override
  String get navExpenses => 'व्यय';

  @override
  String get navExpenseClaims => 'व्यय दावे';

  @override
  String get navExpenseCategories => 'व्यय श्रेणियाँ';

  @override
  String get navProjects => 'परियोजनाएँ';

  @override
  String get navProjectList => 'परियोजनाएँ';

  @override
  String get navTimesheets => 'टाइमशीट';

  @override
  String get navAssistant => 'सहायक';

  @override
  String get navCrm => 'सीआरएम';

  @override
  String get navLeads => 'लीड';

  @override
  String get navFollowUps => 'फ़ॉलो-अप';

  @override
  String get navMessageTemplates => 'संदेश टेम्पलेट';

  @override
  String get navReportBuilder => 'रिपोर्ट बनाएँ';

  @override
  String get navSavedReports => 'सहेजी रिपोर्ट';

  @override
  String get navChecks => 'जाँच';

  @override
  String get navStyles => 'स्टाइल';

  @override
  String get navProformas => 'प्रोफ़ॉर्मा इनवॉइस';

  @override
  String get navApprovals => 'अप्रूवल पर माल';

  @override
  String get navPriceLists => 'मूल्य सूची';

  @override
  String get navInterest => 'बकाया पर ब्याज';

  @override
  String get navAgents => 'एजेंट कमीशन';

  @override
  String get navTargets => 'सेल्समैन लक्ष्य';

  @override
  String get navSchemes => 'स्कीम और ऑफ़र';

  @override
  String get navPosReturns => 'वापसी और बदलाव';

  @override
  String get navAlterations => 'ऑल्टरेशन';

  @override
  String get navTailoring => 'सिलाई';

  @override
  String get navConsignment => 'कंसाइनमेंट';

  @override
  String get navCatalogue => 'इमेज कैटलॉग';

  @override
  String get navInsights => 'बिज़नेस इनसाइट्स';

  @override
  String get navSalesRegister => 'बिक्री रजिस्टर';

  @override
  String get navColourSize => 'रंग-साइज़ रिपोर्ट';

  @override
  String get navStockAgeing => 'स्टॉक की उम्र';

  @override
  String get navLabels => 'बारकोड लेबल';

  @override
  String get navMessageLog => 'व्हाट्सऐप लॉग';

  @override
  String get navMyMenu => 'मेरा मेनू';

  @override
  String get navAllActions => 'सभी काम';

  @override
  String get navStockCounts => 'स्टॉक गिनती';

  @override
  String get navWorkspace => 'कार्यक्षेत्र';

  @override
  String get navSalesPos => 'बिक्री और काउंटर';

  @override
  String get navPromotions => 'ऑफ़र और दाम';

  @override
  String get navFinance => 'खाते और बैंकिंग';

  @override
  String get navOperations => 'खर्च, प्रोजेक्ट और संपत्ति';

  @override
  String get navMasters => 'मास्टर';

  @override
  String get navReportsHub => 'सभी रिपोर्ट';

  @override
  String get navMastersHub => 'सभी मास्टर';

  @override
  String get navSizesColours => 'साइज़ और रंग';

  @override
  String get navBandWorkspace => 'कार्यक्षेत्र';

  @override
  String get navBandCommerce => 'बिक्री';

  @override
  String get navBandSupply => 'खरीद और स्टॉक';

  @override
  String get navBandProduction => 'उत्पादन और संचालन';

  @override
  String get navBandMoney => 'पैसा और लोग';

  @override
  String get navBandInsight => 'रिपोर्ट';

  @override
  String get navBandAdmin => 'सेटअप';

  @override
  String get navIntegrity => 'अखंडता जाँच';

  @override
  String get navCfoView => 'मालिक का नज़रिया';

  @override
  String get navStockMovement => 'तेज़ और धीमे बिकने वाला माल';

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
    return 'नमस्ते, $name';
  }

  @override
  String dashboardSubtitle(String business) {
    return 'आज $business की स्थिति।';
  }

  @override
  String get dashboardSetupTitle => 'सेटअप पूरा करें';

  @override
  String get dashboardSetupCompany => 'कंपनी का विवरण और पैन जोड़ें';

  @override
  String get dashboardSetupBranch => 'हर शाखा का जीएसटीआईएन जोड़ें';

  @override
  String get dashboardSetupSeries => 'इनवॉइस नंबर सीरीज़ जाँचें';

  @override
  String get dashboardRoadmapTitle => 'आगे क्या आ रहा है';

  @override
  String get dashboardCalcTitle => 'झटपट जीएसटी कैलकुलेटर';

  @override
  String get dashboardCalcSubtitle =>
      'आपूर्ति के स्थान से सीजीएसटी/एसजीएसटी या आईजीएसटी निकालता है।';

  @override
  String get dashboardKSalesToday => 'आज की बिक्री';

  @override
  String dashboardKVsYesterday(String amount) {
    return 'कल $amount';
  }

  @override
  String get dashboardKSalesMonth => 'इस महीने की बिक्री';

  @override
  String dashboardKVsLastMonth(String amount) {
    return 'पिछले महीने इन्हीं दिनों $amount';
  }

  @override
  String get dashboardKReceivables => 'लेना है';

  @override
  String dashboardKOverdue(String amount) {
    return '$amount बकाया';
  }

  @override
  String get dashboardKPayables => 'देना है';

  @override
  String dashboardKDueSoon(String amount) {
    return '7 दिन में $amount देय';
  }

  @override
  String get dashboardKProfit => 'इस महीने का लाभ';

  @override
  String dashboardKGrossProfit(String amount) {
    return 'सकल लाभ $amount';
  }

  @override
  String get dashboardKStockValue => 'स्टॉक का मूल्य';

  @override
  String dashboardKLowStock(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count आइटम',
      one: '$count आइटम',
    );
    return '$_temp0 पुनः ऑर्डर स्तर से नीचे';
  }

  @override
  String get dashboardKPipeline => 'बिक्री पाइपलाइन';

  @override
  String dashboardKWeighted(String count, String amount) {
    return '$count खुली लीड · भारित $amount';
  }

  @override
  String get dashboardKApprovals => 'आपकी प्रतीक्षा में';

  @override
  String get dashboardKClaims => 'व्यय दावे';

  @override
  String get dashboardKTimesheets => 'टाइमशीट';

  @override
  String get dashboardKLeave => 'अवकाश अनुरोध';

  @override
  String get dashboardKNothingWaiting => 'कुछ प्रतीक्षा में नहीं।';

  @override
  String get dashboardKSalesTrend => 'पिछले 30 दिन की बिक्री';

  @override
  String get dashboardKCashBank => 'नकद और बैंक';

  @override
  String get dashboardKTopCustomers => 'इस महीने के शीर्ष ग्राहक';

  @override
  String get dashboardKTopItems => 'इस महीने सबसे ज़्यादा बिके';

  @override
  String get dashboardKTopDebtors => 'सबसे बड़ी वसूली';

  @override
  String get dashboardKAlerts => 'ध्यान दें';

  @override
  String get dashboardKNoAlerts => 'सब ठीक है।';

  @override
  String get dashboardKAsk => 'सहायक से पूछें';

  @override
  String dashboardKYesterday(String amount) {
    return 'कल $amount';
  }

  @override
  String get dashboardPosition => 'पैसे की स्थिति';

  @override
  String dashboardAccounts(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count खाते',
      one: '$count खाता',
    );
    return '$_temp0';
  }

  @override
  String get insightsTitle => 'बिज़नेस इनसाइट्स';

  @override
  String get insightsSubtitle =>
      'किसी भी अवधि की बिक्री, मुनाफ़ा, स्टॉक और पैसा, पिछले साल की उसी अवधि से तुलना।';

  @override
  String get insightsNoLastYear => 'इस साल नया';

  @override
  String get insightsPts => 'अंक';

  @override
  String get insightsVsLastYear => 'पिछले साल से';

  @override
  String get insightsNoSales => 'इस अवधि में कोई बिक्री नहीं।';

  @override
  String get insightsHideTable => 'तालिका छिपाएँ';

  @override
  String get insightsShowTable => 'तालिका में देखें';

  @override
  String get insightsPresetsThisMonth => 'इस महीने';

  @override
  String get insightsPresetsLastMonth => 'पिछला महीना';

  @override
  String get insightsPresetsThisFy => 'इस वित्त वर्ष';

  @override
  String get insightsPresetsLastFy => 'पिछला वित्त वर्ष';

  @override
  String get insightsPresetsLast12 => 'पिछले 12 महीने';

  @override
  String get insightsFrom => 'से';

  @override
  String get insightsTo => 'तक';

  @override
  String get insightsApply => 'दिखाएँ';

  @override
  String insightsCompared(String from, String to) {
    return 'बदलाव $from से $to की तुलना में हैं।';
  }

  @override
  String get insightsKpiSales => 'बिक्री';

  @override
  String get insightsKpiPieces => 'बिके पीस';

  @override
  String get insightsKpiAvgBill => 'औसत बिल';

  @override
  String get insightsKpiProfit => 'मार्जिन';

  @override
  String get insightsKpiPurchases => 'ख़रीद';

  @override
  String get insightsKpiStock => 'अभी स्टॉक';

  @override
  String get insightsKpiReceivable => 'वसूलना है';

  @override
  String get insightsKpiPayable => 'चुकाना है';

  @override
  String get insightsBeforeTax => 'GST से पहले, वापसी घटाकर';

  @override
  String insightsBillsCount(String n) {
    return 'बिल: $n';
  }

  @override
  String insightsAvgRate(String v) {
    return '$v प्रति पीस';
  }

  @override
  String insightsPiecesCount(String n) {
    return '$n पीस';
  }

  @override
  String get insightsOwedToUs => 'ग्राहकों से';

  @override
  String get insightsWeOwe => 'सप्लायरों को';

  @override
  String get insightsTrend => 'बिक्री का रुझान';

  @override
  String get insightsByMonth => 'महीनेवार, GST से पहले';

  @override
  String get insightsByDay => 'दिनवार, GST से पहले';

  @override
  String get insightsWeekday => 'व्यस्त दिन';

  @override
  String get insightsWeekdaySub => 'हफ़्ते के दिन के हिसाब से बिक्री';

  @override
  String get insightsDaysD1 => 'सोम';

  @override
  String get insightsDaysD2 => 'मंगल';

  @override
  String get insightsDaysD3 => 'बुध';

  @override
  String get insightsDaysD4 => 'गुरु';

  @override
  String get insightsDaysD5 => 'शुक्र';

  @override
  String get insightsDaysD6 => 'शनि';

  @override
  String get insightsDaysD7 => 'रवि';

  @override
  String get insightsDesigns => 'सबसे अच्छे डिज़ाइन';

  @override
  String get insightsByValue => 'बिक्री मूल्य से';

  @override
  String get insightsSalesmen => 'सबसे अच्छे सेल्समैन';

  @override
  String get insightsSalesmenSub => 'काउंटर लाइनें और इनवॉइस जो उन्होंने बेचे';

  @override
  String get insightsNoSalesmen => 'अभी किसी बिक्री पर सेल्समैन नहीं।';

  @override
  String get insightsCustomers => 'बड़े ग्राहक';

  @override
  String get insightsCustomersSub => 'इनवॉइस वाले ग्राहक, वापसी घटाकर';

  @override
  String get insightsBrands => 'ब्रांड';

  @override
  String get insightsTenders => 'ग्राहकों ने कैसे भुगतान किया';

  @override
  String get insightsTendersSub => 'GST सहित: काउंटर भुगतान और उधार इनवॉइस';

  @override
  String get insightsModesCash => 'नकद';

  @override
  String get insightsModesUpi => 'UPI';

  @override
  String get insightsModesCard => 'कार्ड';

  @override
  String get insightsModesCredit => 'काउंटर उधार';

  @override
  String get insightsModesInvoice => 'इनवॉइस';

  @override
  String get insightsAgeing => 'बिक्री की उम्र';

  @override
  String get insightsAgeingSub => 'बिकने से पहले माल कितने समय रहा';

  @override
  String get insightsAge => 'उम्र';

  @override
  String get insightsPieces => 'पीस';

  @override
  String get insightsValue => 'मूल्य';

  @override
  String get insightsAgesD030 => '0 से 30 दिन';

  @override
  String get insightsAgesD3160 => '31 से 60 दिन';

  @override
  String get insightsAgesD6190 => '61 से 90 दिन';

  @override
  String get insightsAgesD91180 => '91 से 180 दिन';

  @override
  String get insightsAgesD181365 => '6 से 12 महीने';

  @override
  String get insightsAgesY12 => '1 से 2 साल';

  @override
  String get insightsAgesY2plus => '2 साल से ज़्यादा';

  @override
  String get insightsErrorsInvalidPeriod => 'शुरुआत की तारीख़ अंत के बाद है।';

  @override
  String insightsOnCost(String v) {
    return 'मानक लागत से $v ज़्यादा';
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
  String get calcFrom => 'आपूर्तिकर्ता का राज्य';

  @override
  String get calcTo => 'आपूर्ति का स्थान';

  @override
  String get calcQty => 'मात्रा';

  @override
  String get calcRate => 'दर (₹)';

  @override
  String get calcGstRate => 'जीएसटी %';

  @override
  String get calcTaxable => 'कर योग्य मूल्य';

  @override
  String get calcCgst => 'सीजीएसटी';

  @override
  String get calcSgst => 'एसजीएसटी';

  @override
  String get calcUtgst => 'यूटीजीएसटी';

  @override
  String get calcIgst => 'आईजीएसटी';

  @override
  String get calcRoundOff => 'राउंड ऑफ़';

  @override
  String get calcTotal => 'कुल';

  @override
  String get calcInWords => 'शब्दों में';

  @override
  String get calcCess => 'सेस';

  @override
  String get companyTitle => 'कंपनी और शाखाएँ';

  @override
  String get companySubtitle =>
      'कानूनी विवरण, और हर जीएसटीआईएन या स्थान के लिए एक शाखा।';

  @override
  String get companyName => 'दिखाने वाला नाम';

  @override
  String get companyLegalName => 'कानूनी नाम';

  @override
  String get companyPan => 'पैन';

  @override
  String get companyBooksBegin => 'खाते शुरू होने की तारीख';

  @override
  String get companyBranches => 'शाखाएँ';

  @override
  String get companyAddBranch => 'शाखा जोड़ें';

  @override
  String get companyBranchName => 'शाखा का नाम';

  @override
  String get companyHeadOffice => 'मुख्य कार्यालय';

  @override
  String get companyUnregistered => 'पंजीकृत नहीं';

  @override
  String get companyCity => 'शहर';

  @override
  String get companyPincode => 'पिन कोड';

  @override
  String get seriesTitle => 'नंबर सीरीज़';

  @override
  String get seriesSubtitle =>
      'इनवॉइस और वाउचर के नंबर कैसे बनते हैं। जीएसटी में अधिकतम 16 अक्षर: अक्षर, अंक, - और /।';

  @override
  String get seriesDocType => 'दस्तावेज़';

  @override
  String get seriesPattern => 'पैटर्न';

  @override
  String get seriesNext => 'अगला नंबर';

  @override
  String get seriesFy => 'वित्त वर्ष';

  @override
  String get seriesTokens =>
      'टोकन: FY = 25-26, FYL = 2025-26, SEQ:5 = 00001, DEV = डिवाइस कोड (ऑफ़लाइन ऐप)';

  @override
  String get seriesTypesSalesInvoice => 'बिक्री इनवॉइस';

  @override
  String get seriesTypesCreditNote => 'क्रेडिट नोट';

  @override
  String get seriesTypesDebitNote => 'डेबिट नोट';

  @override
  String get seriesTypesPurchaseBill => 'खरीद बिल';

  @override
  String get seriesTypesReceipt => 'रसीद';

  @override
  String get seriesTypesPayment => 'भुगतान';

  @override
  String get seriesTypesJournal => 'जर्नल वाउचर';

  @override
  String get seriesErrorsSeriesTooLong =>
      'इस पैटर्न के नंबर 16 अक्षरों से लंबे हो जाएँगे।';

  @override
  String get seriesErrorsSeriesBadChars =>
      'केवल अक्षर, अंक, - और / की अनुमति है।';

  @override
  String get seriesErrorsSeriesEmpty => 'पैटर्न में SEQ टोकन होना ज़रूरी है।';

  @override
  String get seriesErrorsSeriesCannotGoBack =>
      'अगला नंबर पहले जारी नंबरों से कम नहीं हो सकता।';

  @override
  String get auditTitle => 'ऑडिट ट्रेल';

  @override
  String get auditSubtitle =>
      'हर बदलाव, किसने किया और कब। प्रविष्टियाँ बदली या हटाई नहीं जा सकतीं।';

  @override
  String get auditWhen => 'कब';

  @override
  String get auditWho => 'किसने';

  @override
  String get auditWhat => 'क्या';

  @override
  String get auditDetails => 'विवरण';

  @override
  String get auditLoadMore => 'पुरानी प्रविष्टियाँ देखें';

  @override
  String get auditActionsCreate => 'बनाया';

  @override
  String get auditActionsUpdate => 'बदला';

  @override
  String get auditActionsLogin => 'साइन इन किया';

  @override
  String get auditActionsDelete => 'हटाया';

  @override
  String get auditActionsCancel => 'रद्द किया';

  @override
  String get auditVerify => 'ऑडिट ट्रेल जाँचें';

  @override
  String get auditVerifying => 'जाँच हो रही है...';

  @override
  String auditVerifyOk(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: 'सभी $n प्रविष्टियाँ सुरक्षित हैं। कुछ बदला या हटाया नहीं गया।',
      one: 'सभी $n प्रविष्टि सुरक्षित है। कुछ बदला या हटाया नहीं गया।',
    );
    return '$_temp0';
  }

  @override
  String auditVerifyBroken(String seq, String reason) {
    return 'प्रविष्टि संख्या $seq पिछली प्रविष्टियों से मेल नहीं खाती ($reason)। ऑडिट ट्रेल बदला या खराब हुआ है। एक प्रति रखें और सहायता से संपर्क करें।';
  }

  @override
  String get auditReasonGap => 'एक प्रविष्टि गायब है';

  @override
  String get auditReasonLink => 'क्रम टूटा हुआ है';

  @override
  String get auditReasonContent => 'प्रविष्टि बदली गई है';

  @override
  String get auditReasonAnchor =>
      'the saved copy no longer matches: an entry at or after it was removed or changed';

  @override
  String get auditVerifyFailed => 'जाँच नहीं हो सकी। फिर कोशिश करें।';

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
  String get backupTitle => 'बैकअप और एक्सपोर्ट';

  @override
  String get backupSubtitle =>
      'आपका डेटा आपका है। जब चाहें पूरा डाउनलोड करें, ऐसी फ़ाइलों में जो Varchasv के बिना भी खुलती हैं।';

  @override
  String get backupDownload => 'सब कुछ डाउनलोड करें (ZIP)';

  @override
  String get backupWhat => 'आपको क्या मिलता है';

  @override
  String get backupItem1 =>
      'हर तालिका Excel के लिए CSV फ़ाइल में और सटीक मानों वाली JSON फ़ाइल में।';

  @override
  String get backupItem2 => 'आपके अपलोड किए हर दस्तावेज़ जैसे के तैसे।';

  @override
  String get backupItem3 =>
      'हर तालिका समझाने वाली README, और चेकसम की सूची ताकि आप बाद में दिखा सकें कि कुछ नहीं बदला।';

  @override
  String get backupLeftOut =>
      'Passwords, login and share tokens, tax-portal sessions, the backup passphrase and employee bank account numbers are left out. Your encrypted backup keeps the bank account numbers, so a restore puts them back.';

  @override
  String get backupKeep =>
      'फ़ाइल को सुरक्षित जगह रखें। इसमें आपके ग्राहक, आपूर्तिकर्ता, कीमतें और बही-खाते हैं।';

  @override
  String get backupSlow =>
      'बड़े कारोबार में तैयार होने में एक मिनट लग सकता है।';

  @override
  String get backupAuditLink => 'जाँचें कि आपका ऑडिट ट्रेल अछूता है';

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
  String get roadmapAccounts => 'लेखा और जीएसटी रिटर्न';

  @override
  String get roadmapInventory => 'स्टॉक और खरीद';

  @override
  String get roadmapSales => 'बिक्री, ई-इनवॉइस और ई-वे बिल';

  @override
  String get roadmapOffline =>
      'विंडोज़, मैक, लिनक्स, एंड्रॉइड और आईओएस के लिए ऑफ़लाइन ऐप';

  @override
  String get roadmapPayroll => 'एचआर और पेरोल';

  @override
  String get switcherTitle => 'आपके व्यवसाय';

  @override
  String get switcherAddBusiness => 'व्यवसाय जोड़ें';

  @override
  String get switcherCreate => 'व्यवसाय बनाएँ';

  @override
  String get teamTitle => 'टीम और भूमिकाएँ';

  @override
  String get teamSubtitle =>
      'इस व्यवसाय का उपयोग कौन कर सकता है और हर व्यक्ति क्या कर सकता है।';

  @override
  String get teamMembers => 'सदस्य';

  @override
  String get teamInvite => 'आमंत्रित करें';

  @override
  String get teamInviteTitle => 'किसी को आमंत्रित करें';

  @override
  String get teamEmail => 'ईमेल';

  @override
  String get teamRole => 'भूमिका';

  @override
  String get teamStatus => 'स्थिति';

  @override
  String get teamActive => 'सक्रिय';

  @override
  String get teamSuspended => 'निलंबित';

  @override
  String get teamYou => 'आप';

  @override
  String get teamPendingInvites => 'लंबित आमंत्रण';

  @override
  String get teamExpires => 'समाप्ति';

  @override
  String get teamRevoke => 'वापस लें';

  @override
  String get teamSuspend => 'निलंबित करें';

  @override
  String get teamReactivate => 'फिर से सक्रिय करें';

  @override
  String get teamRemove => 'हटाएँ';

  @override
  String get teamInviteLink => 'आमंत्रण लिंक';

  @override
  String get teamInviteLinkHint =>
      'हमने इसे ईमेल कर दिया है। आप इसे व्हाट्सऐप पर भी भेज सकते हैं: यह एक बार चलता है और 7 दिन में समाप्त हो जाता है।';

  @override
  String get teamRoles => 'भूमिकाएँ';

  @override
  String get teamNewRole => 'नई भूमिका';

  @override
  String get teamRoleName => 'भूमिका का नाम';

  @override
  String get teamPermissions => 'अनुमतियाँ';

  @override
  String get teamSystemRole => 'बिल्ट-इन';

  @override
  String teamMembersCount(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count सदस्य',
      one: '$count सदस्य',
    );
    return '$_temp0';
  }

  @override
  String get teamModulesCompany => 'कंपनी';

  @override
  String get teamModulesUsers => 'टीम';

  @override
  String get teamModulesAccounts => 'लेखा';

  @override
  String get teamModulesSales => 'बिक्री';

  @override
  String get teamModulesPurchase => 'खरीद';

  @override
  String get teamModulesInventory => 'स्टॉक';

  @override
  String get teamModulesGst => 'जीएसटी';

  @override
  String get teamModulesHr => 'एचआर';

  @override
  String get teamModulesPayroll => 'पेरोल';

  @override
  String get teamModulesReports => 'रिपोर्ट';

  @override
  String get teamModulesSettings => 'सेटिंग्स';

  @override
  String get teamModulesBanking => 'बैंकिंग';

  @override
  String get teamModulesAssets => 'स्थायी संपत्ति';

  @override
  String get teamModulesExpenses => 'व्यय';

  @override
  String get teamModulesProjects => 'परियोजनाएँ';

  @override
  String get teamModulesCrm => 'सीआरएम';

  @override
  String get teamPermView => 'देखें';

  @override
  String get teamPermCreate => 'बनाएँ';

  @override
  String get teamPermEdit => 'बदलें';

  @override
  String get teamPermSubmit => 'जमा करें';

  @override
  String get teamPermCancel => 'रद्द करें';

  @override
  String get teamPermDelete => 'हटाएँ';

  @override
  String get teamPermExport => 'निर्यात';

  @override
  String get teamPermApprove => 'स्वीकृत करें';

  @override
  String get teamPermPrint => 'Print';

  @override
  String get teamPermReprint => 'Reprint';

  @override
  String get teamErrorsCannotChangeSelf =>
      'आप अपनी खुद की पहुँच नहीं बदल सकते।';

  @override
  String get teamErrorsLastOwner =>
      'व्यवसाय में कम से कम एक सक्रिय मालिक होना चाहिए।';

  @override
  String get teamErrorsOwnerOnly => 'यह केवल मालिक कर सकता है।';

  @override
  String get teamErrorsAlreadyMember => 'यह व्यक्ति पहले से सदस्य है।';

  @override
  String get teamErrorsPermissionEscalation =>
      'आप वह अनुमति नहीं दे सकते जो आपके पास नहीं है।';

  @override
  String get teamErrorsSystemRole => 'बिल्ट-इन भूमिकाएँ बदली नहीं जा सकतीं।';

  @override
  String get teamErrorsRoleInUse =>
      'हटाने से पहले सदस्यों को दूसरी भूमिका में डालें।';

  @override
  String get teamErrorsUnknownRole => 'यह भूमिका अब मौजूद नहीं है।';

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
  String get teamSpecialTitle => 'विशेष अधिकार';

  @override
  String get teamSpecialHelp =>
      'ऊपर की तालिका से अलग एक-एक अधिकार। कोई बिल बना सकता है पर पिछली तारीख डालना या लागत से कम पर बेचना उसके हाथ में नहीं।';

  @override
  String get teamSpecialChangeDate => 'दस्तावेज़ों पर पिछली तारीख डालना';

  @override
  String get teamSpecialFutureDate => 'दस्तावेज़ों पर आगे की तारीख डालना';

  @override
  String get teamSpecialSellBelowCost => 'लागत से कम पर बेचना';

  @override
  String get teamSpecialSeeAgentCommission => 'एजेंट कमीशन देखना';

  @override
  String get teamSpecialImportData => 'डेटा आयात करना';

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
    return '$business से जुड़ें';
  }

  @override
  String inviteSubtitle(String email, String role) {
    return '$email को $role के रूप में आमंत्रित किया गया है।';
  }

  @override
  String get inviteCreateAccount => 'स्वीकार करने के लिए अपना खाता बनाएँ।';

  @override
  String get inviteSignInToAccept =>
      'स्वीकार करने के लिए अपना वर्चस्व पासवर्ड डालें।';

  @override
  String get inviteAccept => 'आमंत्रण स्वीकार करें';

  @override
  String get inviteInvalid =>
      'यह आमंत्रण लिंक अमान्य है, पहले इस्तेमाल हो चुका है या समाप्त हो गया है। नया लिंक माँगें।';

  @override
  String get accountsTitle => 'खातों की सूची';

  @override
  String get accountsSubtitle =>
      'खाते उसी तरह समूहों में जैसे आपके अकाउंटेंट उम्मीद करते हैं। ग्राहक विविध देनदार में, आपूर्तिकर्ता विविध लेनदार में।';

  @override
  String get accountsNewAccount => 'नया खाता';

  @override
  String get accountsName => 'खाते का नाम';

  @override
  String get accountsNameHi => 'हिंदी में नाम';

  @override
  String get accountsGroup => 'समूह';

  @override
  String get accountsBalance => 'शेष';

  @override
  String get accountsOpeningBalance => 'प्रारंभिक शेष';

  @override
  String get accountsOpeningHint =>
      'नामे के लिए धनात्मक (नकद, बैंक, देनदार); जमा के लिए ऋणात्मक (पूँजी, ऋण, लेनदार)।';

  @override
  String get accountsCode => 'कोड';

  @override
  String get accountsParty => 'पार्टी का विवरण';

  @override
  String get accountsPhone => 'फ़ोन';

  @override
  String get accountsIfsc => 'आईएफ़एससी';

  @override
  String get accountsAccountNumber => 'खाता संख्या';

  @override
  String get accountsAllGroups => 'सभी समूह';

  @override
  String get accountsEmpty => 'कोई खाता नहीं मिला।';

  @override
  String get accountsErrorsAccountNameTaken =>
      'इस नाम का खाता पहले से मौजूद है।';

  @override
  String get accountsErrorsUnknownGroup => 'समूह चुनें।';

  @override
  String get accountsErrorsInvalidIfsc => 'आईएफ़एससी HDFC0001234 जैसा होता है।';

  @override
  String get accountsErrorsInvalidPan => 'पैन ABCDE1234F जैसा होता है।';

  @override
  String get accountsErrorsSystemAccountGroup =>
      'बिल्ट-इन खाते अपने समूह में ही रहते हैं।';

  @override
  String get accountsErrorsNotAnAgent => 'दलाल या एजेंट चिह्नित खाता चुनें।';

  @override
  String get accountsErrorsUnknownSalesman =>
      'अपने कर्मचारियों में से सेल्समैन चुनें।';

  @override
  String get accountsErrorsInvalidUdyam =>
      'Enter the Udyam number like UDYAM-MH-00-0000000.';

  @override
  String get accountsCreditLimit => 'क्रेडिट सीमा (₹)';

  @override
  String get accountsCreditDays => 'क्रेडिट दिन';

  @override
  String get accountsCreditControl => 'सीमा से अधिक या बकाया होने पर';

  @override
  String get accountsCreditControlHint =>
      'ब्लॉक करने पर नई बिक्री तब तक रुकती है जब तक मालिक या एडमिन अनुमति न दे।';

  @override
  String get accountsCreditWarn => 'चेतावनी देकर अनुमति';

  @override
  String get accountsCreditBlock => 'ब्लॉक';

  @override
  String get accountsBlockOverdueDays => 'अनुमत बकाया दिन';

  @override
  String get accountsInterestRate => 'बकाया पर ब्याज (% वार्षिक)';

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
  String get vouchersTitle => 'वाउचर';

  @override
  String get vouchersSubtitle =>
      'आपके खातों की हर प्रविष्टि। पोस्ट किए गए वाउचर बदले नहीं जाते: रद्द करके दोबारा दर्ज करें।';

  @override
  String get vouchersNew => 'नया वाउचर';

  @override
  String get vouchersTypesJournal => 'जर्नल';

  @override
  String get vouchersTypesPayment => 'भुगतान';

  @override
  String get vouchersTypesReceipt => 'रसीद';

  @override
  String get vouchersTypesContra => 'कॉन्ट्रा';

  @override
  String get vouchersTypesPurchase => 'खरीद';

  @override
  String get vouchersTypesDebitNote => 'डेबिट नोट';

  @override
  String get vouchersTypesSales => 'बिक्री';

  @override
  String get vouchersTypesCreditNote => 'क्रेडिट नोट';

  @override
  String get vouchersTypesGatewaySettlement => 'गेटवे सेटलमेंट';

  @override
  String get vouchersTypesAssetPurchase => 'संपत्ति ख़रीद';

  @override
  String get vouchersTypesDepreciation => 'मूल्यह्रास';

  @override
  String get vouchersTypesAssetDisposal => 'संपत्ति बिक्री';

  @override
  String get vouchersTypesExpenseClaim => 'व्यय दावा';

  @override
  String get vouchersTypesBrokerage => 'दलाली बिल';

  @override
  String get vouchersTypeHintsJournal =>
      'समायोजन, उधार बिक्री और खरीद, प्रावधान।';

  @override
  String get vouchersTypeHintsPayment => 'नकद या बैंक से जाने वाला पैसा।';

  @override
  String get vouchersTypeHintsReceipt => 'नकद या बैंक में आने वाला पैसा।';

  @override
  String get vouchersTypeHintsContra => 'केवल नकद और बैंक खातों के बीच।';

  @override
  String get vouchersNumber => 'नंबर';

  @override
  String get vouchersReference => 'संदर्भ';

  @override
  String get vouchersAccount => 'खाता';

  @override
  String get vouchersAccounts => 'खाते';

  @override
  String get vouchersAmount => 'राशि';

  @override
  String get vouchersAddLine => 'पंक्ति जोड़ें';

  @override
  String get vouchersDifference => 'अंतर';

  @override
  String get vouchersPost => 'वाउचर पोस्ट करें';

  @override
  String get vouchersCancel => 'वाउचर रद्द करें';

  @override
  String get vouchersCancelReason => 'रद्द करने का कारण';

  @override
  String get vouchersCancelled => 'रद्द';

  @override
  String get vouchersPosted => 'पोस्ट किया गया';

  @override
  String get vouchersStatus => 'स्थिति';

  @override
  String get vouchersEmpty => 'इस अवधि में कोई वाउचर नहीं।';

  @override
  String get vouchersChooseAccount => 'खाता चुनें…';

  @override
  String get vouchersErrorsUnbalanced => 'नामे और जमा बराबर होने चाहिए।';

  @override
  String get vouchersErrorsTooFewLines =>
      'वाउचर में कम से कम दो पंक्तियाँ चाहिए।';

  @override
  String get vouchersErrorsZeroLine => 'हर पंक्ति में राशि होनी चाहिए।';

  @override
  String get vouchersErrorsBothSides =>
      'एक पंक्ति नामे या जमा हो सकती है, दोनों नहीं।';

  @override
  String get vouchersErrorsNegativeAmount => 'राशि ऋणात्मक नहीं हो सकती।';

  @override
  String get vouchersErrorsPaymentNeedsCashBankCredit =>
      'भुगतान में किसी नकद या बैंक खाते को जमा करना ज़रूरी है।';

  @override
  String get vouchersErrorsReceiptNeedsCashBankDebit =>
      'रसीद में किसी नकद या बैंक खाते को नामे करना ज़रूरी है।';

  @override
  String get vouchersErrorsContraOnlyCashBank =>
      'कॉन्ट्रा वाउचर में केवल नकद और बैंक खाते हो सकते हैं।';

  @override
  String get vouchersErrorsPeriodLocked => 'यह तारीख लॉक की गई अवधि में है।';

  @override
  String get vouchersErrorsPeriodClosed => 'यह वित्त वर्ष बंद हो चुका है।';

  @override
  String get vouchersErrorsBeforeBooksBegin =>
      'यह तारीख आपके खाते शुरू होने से पहले की है।';

  @override
  String get vouchersErrorsAlreadyCancelled => 'यह वाउचर पहले ही रद्द है।';

  @override
  String get vouchersErrorsUnknownAccount => 'एक खाता अब मौजूद नहीं है।';

  @override
  String get vouchersErrorsAccountArchived => 'एक खाता संग्रहीत है।';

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
    return '$account शून्य से नीचे चला जाएगा: $amount। आप फिर भी पोस्ट कर सकते हैं।';
  }

  @override
  String get vouchersPrintAll => 'Print all as PDF';

  @override
  String get promosTitle => 'वाउचर और कूपन';

  @override
  String get promosSubtitle =>
      'काउंटर के लिए गिफ्ट वाउचर, कूपन कोड, डिस्काउंट कार्ड और लकी ड्रॉ।';

  @override
  String get promosStatusesActive => 'चालू';

  @override
  String get promosStatusesUsed => 'पूरा इस्तेमाल';

  @override
  String get promosStatusesExpired => 'समाप्त';

  @override
  String get promosGiftTitle => 'गिफ्ट वाउचर';

  @override
  String promosGiftHint(String amount) {
    return 'चालू वाउचर पर अभी $amount देय है। GST वाउचर बेचते समय नहीं, उससे सामान खरीदते समय लगता है।';
  }

  @override
  String get promosGiftCode => 'कोड';

  @override
  String get promosGiftFor => 'किसके लिए';

  @override
  String get promosGiftValue => 'मूल्य (₹)';

  @override
  String get promosGiftBalance => 'बाकी';

  @override
  String get promosGiftExpires => 'समाप्ति तिथि';

  @override
  String get promosGiftEmpty => 'अभी कोई गिफ्ट वाउचर नहीं बेचा।';

  @override
  String get promosGiftCount => 'कितने';

  @override
  String get promosGiftPaidBy => 'भुगतान का तरीका';

  @override
  String get promosGiftSell => 'वाउचर बेचें';

  @override
  String get promosGiftIssued => 'बिक गए। कोड:';

  @override
  String get promosGiftExpire => 'समाप्त वाउचर की रकम वापस लिखें';

  @override
  String get promosGiftExpireHint =>
      'तारीख निकल चुके वाउचर की बची रकम आय बन जाती है।';

  @override
  String promosGiftExpiredDone(String n, String amount) {
    return '$n वाउचर समाप्त, $amount वापस लिखा गया।';
  }

  @override
  String get promosCouponsTitle => 'कूपन कोड';

  @override
  String get promosCouponsNew => 'नया कूपन';

  @override
  String get promosCouponsCode => 'कोड';

  @override
  String get promosCouponsOff => 'छूट';

  @override
  String get promosCouponsValid => 'मान्य';

  @override
  String get promosCouponsUsed => 'उपयोग';

  @override
  String get promosCouponsEmpty => 'अभी कोई कूपन नहीं।';

  @override
  String promosCouponsUpTo(String amount) {
    return '$amount तक';
  }

  @override
  String get promosCouponsMaxDiscount => 'अधिकतम छूट (₹)';

  @override
  String get promosCouponsMinBill => 'न्यूनतम बिल (₹)';

  @override
  String get promosCouponsMaxUses => 'कितनी बार';

  @override
  String get promosCouponsMaxUsesHint => 'खाली = कोई सीमा नहीं';

  @override
  String get promosCardsTitle => 'डिस्काउंट कार्ड';

  @override
  String get promosCardsNew => 'नया कार्ड';

  @override
  String get promosCardsNumber => 'कार्ड नंबर';

  @override
  String get promosCardsHolder => 'धारक';

  @override
  String get promosCardsValidUntil => 'कब तक मान्य';

  @override
  String get promosCardsEmpty => 'अभी कोई डिस्काउंट कार्ड नहीं।';

  @override
  String get promosDrawTitle => 'लकी ड्रॉ';

  @override
  String promosDrawSummary(String from, String to, String entries) {
    return '$from से $to · $entries प्रविष्टियाँ';
  }

  @override
  String get promosDrawEmpty => 'अभी कोई ड्रॉ नहीं।';

  @override
  String get promosDrawWinners => 'विजेता';

  @override
  String get promosDrawHint =>
      'इस अवधि में ग्राहक मोबाइल वाला हर बिल एक प्रविष्टि है; हर मोबाइल एक बार ही जीत सकता है।';

  @override
  String get promosDrawRun => 'विजेता चुनें';

  @override
  String get promosStatus => 'स्थिति';

  @override
  String get promosErrorsInvalidAmount => 'रुपये में रकम डालें।';

  @override
  String get promosErrorsInvalidPercent => '0 से 100 के बीच प्रतिशत डालें।';

  @override
  String get promosErrorsCodeTaken => 'यह कोड पहले से इस्तेमाल में है।';

  @override
  String get promosErrorsExpiryBeforeIssue =>
      'समाप्ति तिथि आज के बाद की होनी चाहिए।';

  @override
  String get promosErrorsEndsBeforeStart =>
      'अंतिम तारीख शुरुआती तारीख से पहले है।';

  @override
  String get promosErrorsNoEntries =>
      'उस अवधि में ग्राहक मोबाइल वाला कोई बिल नहीं।';

  @override
  String get promosErrorsInvalidCode => 'केवल अक्षर, अंक और हाइफ़न।';

  @override
  String get promosErrorsInvalidPhone => '10 अंकों का मोबाइल नंबर डालें।';

  @override
  String get posReturnsTitle => 'वापसी और बदलाव';

  @override
  String get posReturnsSubtitle =>
      'बिल के सामने सामान वापस लें। साइज़ या रंग बदलने के लिए स्टोर क्रेडिट दें और उससे नया पीस बिल करें।';

  @override
  String get posReturnsReturn => 'वापसी';

  @override
  String posReturnsSaved(String number) {
    return 'वापसी $number सहेजी गई';
  }

  @override
  String get posReturnsCreditCode => 'स्टोर क्रेडिट कोड:';

  @override
  String get posReturnsExchangeNow => 'अभी बदलाव का बिल बनाएँ';

  @override
  String posReturnsRefunded(String mode) {
    return '$mode से लौटाया गया।';
  }

  @override
  String posReturnsAgainst(String number) {
    return '$number के सामने वापसी';
  }

  @override
  String get posReturnsCanReturn => 'वापस हो सकता';

  @override
  String get posReturnsQty => 'वापस मात्रा';

  @override
  String get posReturnsReason => 'कारण';

  @override
  String get posReturnsCondition => 'हालत';

  @override
  String get posReturnsCounter => 'काउंटर';

  @override
  String get posReturnsNoShift => 'पहले किसी काउंटर पर शिफ्ट खोलें।';

  @override
  String get posReturnsGive => 'किस रूप में लौटाएँ';

  @override
  String get posReturnsVoucherHint =>
      'अभी या बाद में बदलाव के भुगतान के लिए वाउचर कोड';

  @override
  String get posReturnsStoreCredit => 'स्टोर क्रेडिट (बदलाव)';

  @override
  String posReturnsAbout(String amount) {
    return 'लगभग $amount';
  }

  @override
  String get posReturnsTake => 'वापस लें';

  @override
  String get posReturnsNumber => 'वापसी';

  @override
  String get posReturnsBill => 'बिल';

  @override
  String get posReturnsWhat => 'क्या वापस आया';

  @override
  String get posReturnsNone => 'इस दिन कोई वापसी नहीं।';

  @override
  String get posReturnsByReason => 'कारण के अनुसार';

  @override
  String get posReturnsByCondition => 'हालत के अनुसार';

  @override
  String get posReturnsBillNumber => 'बिल नंबर';

  @override
  String get posReturnsFind => 'बिल खोजें';

  @override
  String get posReturnsNotFound => 'उस नंबर का कोई बिल नहीं।';

  @override
  String get posReturnsDate => 'तारीख';

  @override
  String get posReturnsShow => 'दिखाएँ';

  @override
  String get posReturnsReasonsSize => 'साइज़';

  @override
  String get posReturnsReasonsColour => 'रंग';

  @override
  String get posReturnsReasonsDefect => 'निर्माण दोष';

  @override
  String get posReturnsReasonsDamaged => 'क्षतिग्रस्त';

  @override
  String get posReturnsReasonsNotLiked => 'पसंद नहीं आया';

  @override
  String get posReturnsReasonsOther => 'अन्य';

  @override
  String get posReturnsGradesA => 'A: नया जैसा, शेल्फ़ पर वापस';

  @override
  String get posReturnsGradesB => 'B: छोटी खामी, सेकंड में बेचें';

  @override
  String get posReturnsGradesC => 'C: बेचा नहीं जा सकता';

  @override
  String get posReturnsErrorsBillVoid =>
      'यह बिल रद्द हो चुका है; इस पर वापसी नहीं हो सकती।';

  @override
  String get posReturnsErrorsOverReturn =>
      'यह उस पंक्ति पर बची मात्रा से ज़्यादा है।';

  @override
  String get posReturnsErrorsSessionNotOpen => 'पहले इस काउंटर पर शिफ्ट खोलें।';

  @override
  String get posReturnsErrorsDuplicateLine => 'एक पंक्ति दो बार है।';

  @override
  String get posReturnsErrorsOfferNoReturn =>
      'Goods bought on an offer that does not allow returns cannot be returned.';

  @override
  String get alterationsTitle => 'ऑल्टरेशन और मरम्मत';

  @override
  String get alterationsSubtitle =>
      'फिटिंग के लिए कपड़े लें, कारीगर को दें और वादे के दिन लौटाएँ।';

  @override
  String get alterationsNewSlip => 'नई ऑल्टरेशन पर्ची';

  @override
  String get alterationsSetUpFirst =>
      'पर्ची लेने के लिए पहले नीचे ऑल्टरेशन के प्रकार जोड़ें।';

  @override
  String get alterationsStatusReceived => 'प्राप्त';

  @override
  String get alterationsStatusWithKarigar => 'कारीगर के पास';

  @override
  String get alterationsStatusReady => 'ग्राहक के लिए तैयार';

  @override
  String get alterationsNone => 'यहाँ कुछ नहीं।';

  @override
  String alterationsLabour(String from, String to) {
    return 'कारीगर मज़दूरी, $from से $to';
  }

  @override
  String get alterationsKarigar => 'कारीगर';

  @override
  String get alterationsKarigars => 'कारीगर';

  @override
  String get alterationsKarigarHint =>
      'बाहरी कारीगरों का अपना खाता बनता है; काम लौटने पर उनकी मज़दूरी जमा होती है। अंदर के कारीगरों को वेतन मिलता है।';

  @override
  String get alterationsNoKarigars => 'अभी कोई कारीगर नहीं।';

  @override
  String get alterationsOutside => 'बाहरी कारीगर';

  @override
  String get alterationsInHouse => 'अंदर के';

  @override
  String get alterationsPhone => 'मोबाइल';

  @override
  String get alterationsSlips => 'पर्चियाँ';

  @override
  String get alterationsPieces => 'पीस';

  @override
  String get alterationsLabourCol => 'मज़दूरी';

  @override
  String get alterationsNoLabour => 'इस महीने कारीगरों से कुछ नहीं लौटा।';

  @override
  String get alterationsOverdue => 'देर हो गई';

  @override
  String alterationsDue(String date) {
    return '$date तक';
  }

  @override
  String alterationsTrial(String date) {
    return 'ट्रायल $date';
  }

  @override
  String alterationsWith(String name) {
    return '$name के पास';
  }

  @override
  String get alterationsFree => 'मुफ़्त';

  @override
  String get alterationsGive => 'दें';

  @override
  String get alterationsBack => 'कारीगर से लौटा';

  @override
  String get alterationsDeliver => 'सौंपें';

  @override
  String alterationsDeliverCollect(String amount) {
    return 'सौंपें और $amount लें';
  }

  @override
  String get alterationsCancelSlip => 'पर्ची रद्द करें';

  @override
  String get alterationsAgainstBill => 'बिल के सामने';

  @override
  String get alterationsTrialOn => 'ट्रायल की तारीख';

  @override
  String get alterationsDeliveryOn => 'डिलीवरी की तारीख';

  @override
  String get alterationsComplimentary => 'खरीद के साथ मुफ़्त';

  @override
  String get alterationsGarment => 'कपड़ा';

  @override
  String get alterationsWork => 'काम';

  @override
  String get alterationsNotes => 'नाप और नोट';

  @override
  String get alterationsAddWork => 'काम जोड़ें';

  @override
  String get alterationsTakeIn => 'पर्ची बनाएँ';

  @override
  String alterationsCharge(String amount) {
    return 'शुल्क $amount';
  }

  @override
  String get alterationsTypes => 'दिए जाने वाले ऑल्टरेशन और मरम्मत';

  @override
  String get alterationsCustomerCharge => 'ग्राहक देगा';

  @override
  String get alterationsKindsAlteration => 'ऑल्टरेशन';

  @override
  String get alterationsKindsRepair => 'मरम्मत';

  @override
  String get alterationsErrorsNameTaken => 'यह नाम पहले से इस्तेमाल में है।';

  @override
  String get alterationsErrorsNotReceived =>
      'यह पर्ची पहले ही कारीगर को जा चुकी है।';

  @override
  String get alterationsErrorsNotWithKarigar =>
      'यह पर्ची किसी कारीगर के पास नहीं है।';

  @override
  String get alterationsErrorsNotReady => 'यह पर्ची अभी तैयार नहीं है।';

  @override
  String get alterationsErrorsTerminalRequired =>
      'शुल्क लेने के लिए काउंटर चुनें।';

  @override
  String get alterationsErrorsDeliveryBeforeDate =>
      'डिलीवरी की तारीख पर्ची की तारीख से पहले है।';

  @override
  String get alterationsErrorsTrialOutOfRange =>
      'ट्रायल पर्ची और डिलीवरी की तारीख के बीच होनी चाहिए।';

  @override
  String get alterationsErrorsCannotCancel =>
      'दी जा चुकी या रद्द पर्ची रद्द नहीं हो सकती।';

  @override
  String get alterationsErrorsServiceItemNameConflict =>
      'The charge name belongs to a goods item. Choose a distinct service item before billing labour.';

  @override
  String get alterationsErrorsServiceItemArchived =>
      'The service item used for these charges is archived. Review it before billing.';

  @override
  String get tailoringTitle => 'ऑर्डर पर सिलाई';

  @override
  String get tailoringSubtitle =>
      'नाप, एडवांस, हर काम कारीगर से, और डिलीवरी पर सिलाई का बिल।';

  @override
  String get tailoringNewOrder => 'नया सिलाई ऑर्डर';

  @override
  String get tailoringTakeMeasurements => 'नाप लें';

  @override
  String get tailoringStatusBooked => 'बुक';

  @override
  String get tailoringStatusInWork => 'काम चल रहा है';

  @override
  String get tailoringStatusReady => 'डिलीवरी के लिए तैयार';

  @override
  String get tailoringTrialDue => 'ट्रायल बाकी';

  @override
  String get tailoringToday => 'आज देना है';

  @override
  String get tailoringMarkDone => 'हो गया';

  @override
  String get tailoringMarkReady => 'तैयार करें';

  @override
  String tailoringTotalAdvance(String total, String advance) {
    return 'कुल $total, एडवांस $advance';
  }

  @override
  String tailoringDeliver(String amount) {
    return 'डिलीवर करें और $amount लें';
  }

  @override
  String get tailoringCancelOrder => 'ऑर्डर रद्द करें';

  @override
  String tailoringCardsFound(String n) {
    return '$n नाप कार्ड मौजूद';
  }

  @override
  String get tailoringStitchingPrice => 'सिलाई की कीमत';

  @override
  String get tailoringMeasurements => 'नाप कार्ड';

  @override
  String get tailoringNoCard => 'कोई कार्ड नहीं';

  @override
  String get tailoringFabric => 'कपड़ा';

  @override
  String get tailoringOwnFabric => 'ग्राहक का अपना कपड़ा';

  @override
  String get tailoringMetres => 'मीटर';

  @override
  String get tailoringStyleNotes => 'स्टाइल नोट (कॉलर, जेब, फिटिंग, अस्तर...)';

  @override
  String get tailoringAddGarment => 'कपड़ा जोड़ें';

  @override
  String get tailoringAdvance => 'एडवांस (₹)';

  @override
  String get tailoringAdvanceHint =>
      'इस ऑर्डर के लिए जमा रहता है; डिलीवरी पर बिल से घटता है';

  @override
  String get tailoringBook => 'ऑर्डर बुक करें';

  @override
  String tailoringEstimate(String amount) {
    return 'अनुमान $amount';
  }

  @override
  String get tailoringInches => 'नाप इंच में। जो न चाहिए उसे खाली छोड़ें।';

  @override
  String get tailoringOtherMeasure => 'अन्य नाप';

  @override
  String get tailoringValue => 'मान';

  @override
  String get tailoringPhoto => 'फोटो जोड़ें';

  @override
  String get tailoringRates => 'काम के हिसाब से कारीगर दरें';

  @override
  String get tailoringRatesHint =>
      'हर कपड़े के हर काम की प्रति पीस मज़दूरी, जिस क्रम में होता है। नए ऑर्डर ये काम लेते हैं।';

  @override
  String get tailoringProcess => 'काम';

  @override
  String get tailoringNoRates =>
      'अभी कोई दर नहीं: दरें जोड़ने तक ऑर्डर में काम नहीं होंगे।';

  @override
  String get tailoringAddRate => 'काम जोड़ें';

  @override
  String get tailoringKeysChest => 'छाती';

  @override
  String get tailoringKeysWaist => 'कमर';

  @override
  String get tailoringKeysHip => 'हिप';

  @override
  String get tailoringKeysShoulder => 'कंधा';

  @override
  String get tailoringKeysLength => 'लंबाई';

  @override
  String get tailoringKeysSleeve => 'आस्तीन';

  @override
  String get tailoringKeysNeck => 'गला';

  @override
  String get tailoringKeysInseam => 'अंदरूनी लंबाई';

  @override
  String get tailoringErrorsPhotoTooBig => 'फोटो बहुत बड़ी है (अधिकतम 6 MB)।';

  @override
  String get tailoringErrorsAdvanceMoreThanTotal =>
      'एडवांस ऑर्डर की कुल राशि से ज़्यादा है।';

  @override
  String get tailoringErrorsAssignFirst => 'पहले काम किसी कारीगर को दें।';

  @override
  String get tailoringErrorsProcessDone => 'वह काम पहले ही हो चुका है।';

  @override
  String get tailoringErrorsProcessesPending => 'कुछ काम अभी बाकी हैं।';

  @override
  String get tailoringErrorsNotReady => 'यह ऑर्डर अभी तैयार नहीं है।';

  @override
  String get tailoringErrorsOrderClosed =>
      'यह ऑर्डर पहले ही दिया या रद्द हो चुका है।';

  @override
  String get tailoringErrorsFabricQtyRequired => 'कितने मीटर कपड़ा, डालें।';

  @override
  String get tailoringErrorsNoMeasurements => 'कम से कम एक नाप डालें।';

  @override
  String get tailoringErrorsDuplicateRate => 'एक ही कपड़ा और काम दो बार है।';

  @override
  String get consignmentTitle => 'कंसाइनमेंट और शॉप-इन-शॉप';

  @override
  String get consignmentSubtitle =>
      'दूसरी दुकानों पर रखा माल बिकने तक आपका रहता है। माल भेजें, वापस लें, और उनकी बिक्री रिपोर्ट के अनुसार बिल बनाएँ।';

  @override
  String get consignmentSend => 'माल भेजें';

  @override
  String get consignmentBillSales => 'उनकी बिक्री का बिल';

  @override
  String get consignmentTakeBack => 'माल वापस लें';

  @override
  String get consignmentConsignee => 'कंसाइनी';

  @override
  String get consignmentHeld => 'उनके पास';

  @override
  String get consignmentValueAtCost => 'लागत पर मूल्य';

  @override
  String get consignmentSold => 'बिका';

  @override
  String get consignmentAgeing => 'पुराना माल';

  @override
  String consignmentItemsAgeing(String n) {
    return '150 दिन से पुराने आइटम: $n';
  }

  @override
  String get consignmentFine => 'सब नया';

  @override
  String get consignmentNone => 'अभी कोई माल कंसाइनमेंट पर नहीं है।';

  @override
  String consignmentReconcileTitle(String name) {
    return 'मिलान: $name';
  }

  @override
  String get consignmentReconcileHint =>
      'उनकी दुकान पर गिनी संख्या भरें। कम निकले पीस उन्हें बिके मानकर बिल होंगे। माल भेजने के छह महीने के भीतर बिल बनाना ज़रूरी है।';

  @override
  String get consignmentSent => 'भेजा';

  @override
  String get consignmentReturned => 'वापस आया';

  @override
  String get consignmentCounted => 'गिनती';

  @override
  String get consignmentInvoiceBy => 'बिल की अंतिम तिथि';

  @override
  String consignmentMismatch(String n) {
    return '$n का अंतर';
  }

  @override
  String consignmentShortage(String n) {
    return 'गिनती में कम पीस: $n';
  }

  @override
  String get consignmentShortageNarration => 'स्टॉक गिनती में बिका पाया गया';

  @override
  String get consignmentBillShortage => 'कमी को बिका मानकर बिल करें';

  @override
  String get consignmentRegister => 'आवाजाही';

  @override
  String get consignmentKindsSend => 'भेजा';

  @override
  String get consignmentKindsReturn => 'वापस आया';

  @override
  String get consignmentKindsSale => 'बिका और बिल हुआ';

  @override
  String get consignmentFormsSend => 'कंसाइनमेंट पर माल भेजें';

  @override
  String get consignmentFormsReturn => 'माल वापस लें';

  @override
  String get consignmentFormsSales => 'उनकी बिक्री रिपोर्ट';

  @override
  String get consignmentFormHintsSend =>
      'माल उनकी दुकान में जाता है और आपकी किताबों में रहता है। दर खाली छोड़ें तो उनकी मूल्य सूची या आइटम की बिक्री दर लगेगी।';

  @override
  String get consignmentFormHintsReturn =>
      'न बिके पीस आपके मुख्य गोदाम में लौटते हैं।';

  @override
  String get consignmentFormHintsSales =>
      'हर बिक्री रिपोर्ट उनकी दुकान के माल से उनके नाम टैक्स इनवॉइस बनती है। क्रेडिट सीमा पार होने पर भी चेतावनी के साथ बनती है।';

  @override
  String get consignmentAgreedRate => 'तय दर';

  @override
  String get consignmentAddLine => 'आइटम जोड़ें';

  @override
  String get consignmentSaveSend => 'भेजें';

  @override
  String get consignmentSaveReturn => 'वापस लें';

  @override
  String get consignmentSaveSales => 'इनवॉइस बनाएँ';

  @override
  String get consignmentErrorsMoreThanHeld =>
      'यह उनके पास मौजूद माल से ज़्यादा है।';

  @override
  String get consignmentErrorsNotACustomer => 'ग्राहक खाता चुनें।';

  @override
  String get consignmentErrorsDuplicateItem => 'एक ही आइटम दो बार है।';

  @override
  String get consignmentErrorsUnknownItem => 'एक आइटम अब मौजूद नहीं है।';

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
  String get reportsParticulars => 'विवरण';

  @override
  String get reportsTradingIncome => 'बिक्री और प्रत्यक्ष आय';

  @override
  String get reportsTradingExpense => 'खरीद और प्रत्यक्ष व्यय';

  @override
  String get reportsGrossProfit => 'सकल लाभ';

  @override
  String get reportsOtherIncome => 'अप्रत्यक्ष आय';

  @override
  String get reportsOtherExpense => 'अप्रत्यक्ष व्यय';

  @override
  String get reportsNetProfit => 'शुद्ध लाभ';

  @override
  String get reportsNetLoss => 'शुद्ध हानि';

  @override
  String get reportsAssets => 'संपत्तियाँ';

  @override
  String get reportsLiabilities => 'देयताएँ और पूँजी';

  @override
  String get reportsProfitAndLoss => 'लाभ-हानि खाता';

  @override
  String get reportsDifference => 'अंतर';

  @override
  String get reportsOpeningDifference => 'प्रारंभिक शेष में अंतर';

  @override
  String get reportsOpening => 'प्रारंभिक शेष';

  @override
  String get reportsClosing => 'अंतिम शेष';

  @override
  String get reportsNoData => 'इस अवधि के लिए दिखाने को कुछ नहीं।';

  @override
  String reportsLedgerTitle(String account) {
    return 'खाता बही: $account';
  }

  @override
  String get reportsStockNote =>
      'अंतिम स्टॉक चरण 3 में स्टॉक मॉड्यूल आने पर जुड़ेगा।';

  @override
  String get reportsOpeningStock => 'प्रारंभिक स्टॉक';

  @override
  String get reportsClosingStock => 'अंतिम स्टॉक';

  @override
  String get reportsBuilderTitle => 'रिपोर्ट बनाएँ';

  @override
  String get reportsBuilderSubtitle =>
      'बिक्री, ख़रीद, व्यय, लेजर प्रविष्टियाँ या समय को जैसे चाहें समूहित करें और जोड़ें; सहेजें, या ईमेल से मँगाएँ।';

  @override
  String get reportsBuilderDataset => 'डेटा';

  @override
  String get reportsBuilderDatasetsSales => 'बिक्री';

  @override
  String get reportsBuilderDatasetsPurchases => 'ख़रीद';

  @override
  String get reportsBuilderDatasetsExpenses => 'व्यय';

  @override
  String get reportsBuilderDatasetsLedger => 'लेजर प्रविष्टियाँ';

  @override
  String get reportsBuilderDatasetsTime => 'टाइमशीट';

  @override
  String get reportsBuilderGroupBy => 'समूह (अधिकतम 3)';

  @override
  String get reportsBuilderMeasures => 'दिखाएँ';

  @override
  String get reportsBuilderDimsMonth => 'महीना';

  @override
  String get reportsBuilderDimsDay => 'दिन';

  @override
  String get reportsBuilderDimsCustomer => 'ग्राहक';

  @override
  String get reportsBuilderDimsItem => 'आइटम';

  @override
  String get reportsBuilderDimsHsn => 'एचएसएन';

  @override
  String get reportsBuilderDimsState => 'राज्य';

  @override
  String get reportsBuilderDimsSupplier => 'आपूर्तिकर्ता';

  @override
  String get reportsBuilderDimsCategory => 'श्रेणी';

  @override
  String get reportsBuilderDimsEmployee => 'कर्मचारी';

  @override
  String get reportsBuilderDimsProject => 'परियोजना';

  @override
  String get reportsBuilderDimsAccount => 'लेजर';

  @override
  String get reportsBuilderDimsGroup => 'समूह';

  @override
  String get reportsBuilderDimsType => 'वाउचर प्रकार';

  @override
  String get reportsBuilderMeasureNamesQty => 'मात्रा';

  @override
  String get reportsBuilderMeasureNamesTaxable => 'कर योग्य मूल्य';

  @override
  String get reportsBuilderMeasureNamesTax => 'जीएसटी';

  @override
  String get reportsBuilderMeasureNamesTotal => 'कुल';

  @override
  String get reportsBuilderMeasureNamesDocuments => 'दस्तावेज़';

  @override
  String get reportsBuilderMeasureNamesAmount => 'राशि';

  @override
  String get reportsBuilderMeasureNamesItc => 'जीएसटी क्रेडिट';

  @override
  String get reportsBuilderMeasureNamesDebit => 'नामे';

  @override
  String get reportsBuilderMeasureNamesCredit => 'जमा';

  @override
  String get reportsBuilderMeasureNamesNet => 'शुद्ध';

  @override
  String get reportsBuilderMeasureNamesHours => 'घंटे';

  @override
  String get reportsBuilderMeasureNamesCost => 'लागत';

  @override
  String get reportsBuilderMeasureNamesBillableValue => 'बिल योग्य मूल्य';

  @override
  String get reportsBuilderPeriod => 'अवधि';

  @override
  String get reportsBuilderPresetsToday => 'आज';

  @override
  String get reportsBuilderPresetsYesterday => 'कल';

  @override
  String get reportsBuilderPresetsThisMonth => 'इस महीने';

  @override
  String get reportsBuilderPresetsLastMonth => 'पिछले महीने';

  @override
  String get reportsBuilderPresetsThisQuarter => 'इस तिमाही';

  @override
  String get reportsBuilderPresetsLastQuarter => 'पिछली तिमाही';

  @override
  String get reportsBuilderPresetsThisFy => 'इस वित्त वर्ष';

  @override
  String get reportsBuilderPresetsLastFy => 'पिछले वित्त वर्ष';

  @override
  String get reportsBuilderPresetsCustom => 'तारीख़ें चुनें';

  @override
  String get reportsBuilderRun => 'चलाएँ';

  @override
  String get reportsBuilderCsv => 'CSV डाउनलोड करें';

  @override
  String get reportsBuilderSave => 'रिपोर्ट सहेजें';

  @override
  String get reportsBuilderName => 'रिपोर्ट का नाम';

  @override
  String get reportsBuilderSchedule => 'ईमेल करें';

  @override
  String get reportsBuilderFrequenciesNone => 'ईमेल न करें';

  @override
  String get reportsBuilderFrequenciesDaily => 'हर दिन (कल के आँकड़े)';

  @override
  String get reportsBuilderFrequenciesWeekly =>
      'हर सप्ताह (पिछला सोमवार से रविवार)';

  @override
  String get reportsBuilderFrequenciesMonthly => 'हर महीने (पिछला महीना)';

  @override
  String get reportsBuilderHour => 'समय';

  @override
  String get reportsBuilderWeekday => 'दिन';

  @override
  String get reportsBuilderWeekdays0 => 'रविवार';

  @override
  String get reportsBuilderWeekdays1 => 'सोमवार';

  @override
  String get reportsBuilderWeekdays2 => 'मंगलवार';

  @override
  String get reportsBuilderWeekdays3 => 'बुधवार';

  @override
  String get reportsBuilderWeekdays4 => 'गुरुवार';

  @override
  String get reportsBuilderWeekdays5 => 'शुक्रवार';

  @override
  String get reportsBuilderWeekdays6 => 'शनिवार';

  @override
  String get reportsBuilderDay => 'तारीख़ (1–28)';

  @override
  String get reportsBuilderRecipients => 'किसे ईमेल करें (अल्पविराम से अलग)';

  @override
  String get reportsBuilderSaved => 'सहेजा गया।';

  @override
  String get reportsBuilderTotal => 'कुल';

  @override
  String get reportsBuilderNoRows => 'इस अवधि में कोई डेटा नहीं।';

  @override
  String get reportsBuilderSavedTitle => 'सहेजी रिपोर्ट';

  @override
  String reportsBuilderNextRun(String date) {
    return 'अगला ईमेल: $date';
  }

  @override
  String reportsBuilderLastError(String error) {
    return 'पिछली बार विफल: $error';
  }

  @override
  String get reportsBuilderDelete => 'हटाएँ';

  @override
  String get reportsBuilderNone => 'अभी कोई सहेजी रिपोर्ट नहीं।';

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
  String get reportsErrorsUnknownDataset => 'किस पर रिपोर्ट चाहिए चुनें।';

  @override
  String get reportsErrorsUnknownMeasure =>
      'दिखाने के लिए कम से कम एक आँकड़ा चुनें।';

  @override
  String get reportsErrorsUnknownDimension => 'यह समूह यहाँ उपलब्ध नहीं है।';

  @override
  String get reportsErrorsInvalidPeriod => 'तारीख़ें जाँचें।';

  @override
  String get reportsErrorsRecipientsRequired => 'कम से कम एक ईमेल पता जोड़ें।';

  @override
  String get reportsErrorsInvalidHour => 'समय चुनें।';

  @override
  String get reportsErrorsInvalidWeekday => 'सप्ताह का दिन चुनें।';

  @override
  String get reportsErrorsInvalidDay => '1 से 28 के बीच तारीख़ चुनें।';

  @override
  String get reportsErrorsUnknownFilter => 'यह फ़िल्टर यहाँ उपलब्ध नहीं है।';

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
  String get ownerReportsColourSizeTitle => 'रंग और साइज़ रिपोर्ट';

  @override
  String get ownerReportsColourSizeSubtitle =>
      'हर डिज़ाइन रंग और साइज़ की ग्रिड में, स्टॉक या बिके पीस के साथ।';

  @override
  String get ownerReportsAgeingTitle => 'स्टॉक की उम्र और डेड स्टॉक';

  @override
  String get ownerReportsAgeingSubtitle =>
      'आज का स्टॉक कितने समय से है (पहले आया पहले बिकता है), और क्या बिकना बंद हो गया।';

  @override
  String get ownerReportsRegisterTitle => 'बिक्री रजिस्टर';

  @override
  String get ownerReportsRegisterSubtitle =>
      'अवधि का हर इनवॉइस, काउंटर बिल और वापसी, भुगतान के तरीके के साथ।';

  @override
  String get ownerReportsDesign => 'डिज़ाइन';

  @override
  String get ownerReportsName => 'नाम';

  @override
  String get ownerReportsBrand => 'ब्रांड';

  @override
  String get ownerReportsColour => 'रंग';

  @override
  String get ownerReportsSize => 'साइज़';

  @override
  String get ownerReportsSold => 'बिके';

  @override
  String get ownerReportsStock => 'स्टॉक';

  @override
  String get ownerReportsSales => 'बिक्री';

  @override
  String get ownerReportsReportType => 'दिखाएँ';

  @override
  String get ownerReportsFrom => 'से';

  @override
  String get ownerReportsTo => 'तक';

  @override
  String get ownerReportsAsOf => 'तक की स्थिति';

  @override
  String get ownerReportsStore => 'गोदाम';

  @override
  String get ownerReportsAllStores => 'हमारे सभी गोदाम';

  @override
  String get ownerReportsAllBrands => 'सभी ब्रांड';

  @override
  String get ownerReportsCategory => 'श्रेणी';

  @override
  String get ownerReportsAllCategories => 'सभी श्रेणियाँ';

  @override
  String get ownerReportsSearchDesign => 'डिज़ाइन नं. या नाम';

  @override
  String ownerReportsTotalSold(String n) {
    return 'बिके पीस: $n';
  }

  @override
  String ownerReportsTotalStock(String n) {
    return 'स्टॉक में पीस: $n';
  }

  @override
  String get ownerReportsExcel => 'Excel';

  @override
  String ownerReportsMrp(String v) {
    return 'एमआरपी $v';
  }

  @override
  String get ownerReportsTotal => 'कुल';

  @override
  String get ownerReportsNoPhoto => 'फ़ोटो नहीं';

  @override
  String get ownerReportsNothing => 'इन विकल्पों के लिए कुछ नहीं।';

  @override
  String get ownerReportsItem => 'आइटम';

  @override
  String get ownerReportsValue => 'मूल्य';

  @override
  String get ownerReportsDeadAfter => 'डेड कब';

  @override
  String ownerReportsDeadAfterDays(String n) {
    return 'डेड: $n दिन से बिक्री नहीं';
  }

  @override
  String get ownerReportsOnlyDead => 'सिर्फ़ डेड स्टॉक';

  @override
  String ownerReportsByAge(String v, String n) {
    return 'उम्र के हिसाब से स्टॉक: $v, $n पीस';
  }

  @override
  String ownerReportsDeadTitle(String n) {
    return 'डेड स्टॉक ($n दिन से बिक्री नहीं)';
  }

  @override
  String ownerReportsDeadDetail(String items, String qty) {
    return 'आइटम: $items, पीस: $qty';
  }

  @override
  String get ownerReportsDeadHint =>
      'छूट, सप्लायर को वापसी या दूसरे गोदाम भेजने लायक।';

  @override
  String get ownerReportsDead => 'डेड';

  @override
  String get ownerReportsLastSold => 'आख़िरी बिक्री';

  @override
  String get ownerReportsIdleDays => 'बिना बिक्री के दिन';

  @override
  String ownerReportsIdle(String date, String n) {
    return '$date ($n दिन पहले)';
  }

  @override
  String get ownerReportsNeverSold => 'कभी नहीं बिका';

  @override
  String get ownerReportsDate => 'तारीख़';

  @override
  String get ownerReportsNumber => 'नं.';

  @override
  String get ownerReportsKind => 'दस्तावेज़';

  @override
  String get ownerReportsParty => 'ग्राहक';

  @override
  String get ownerReportsColsPieces => 'पीस';

  @override
  String get ownerReportsColsGross => 'कुल राशि';

  @override
  String get ownerReportsColsDiscount => 'छूट';

  @override
  String get ownerReportsColsTaxable => 'कर योग्य';

  @override
  String get ownerReportsColsTax => 'GST';

  @override
  String get ownerReportsColsTotal => 'बिल राशि';

  @override
  String get ownerReportsColsCash => 'नकद';

  @override
  String get ownerReportsColsUpi => 'UPI';

  @override
  String get ownerReportsColsCard => 'कार्ड';

  @override
  String get ownerReportsColsCredit => 'उधार';

  @override
  String get ownerReportsKindsInvoice => 'इनवॉइस';

  @override
  String get ownerReportsKindsBill => 'काउंटर बिल';

  @override
  String get ownerReportsKindsCreditNote => 'क्रेडिट नोट';

  @override
  String get ownerReportsKindsCounterReturn => 'काउंटर वापसी';

  @override
  String get ownerReportsSearchRegister => 'नंबर या ग्राहक';

  @override
  String get ownerReportsAllKinds => 'सभी दस्तावेज़';

  @override
  String ownerReportsDocuments(String n) {
    return 'दस्तावेज़: $n';
  }

  @override
  String get ownerReportsRegisterHint =>
      'वापसी माइनस पंक्तियों में है। रंगी पंक्तियों में छूट थी; कटी पंक्तियाँ रद्द हैं और कुल में नहीं जुड़ीं।';

  @override
  String get ownerReportsCompareLastYear => 'पिछले साल से तुलना';

  @override
  String get ownerReportsThisPeriod => 'यह अवधि';

  @override
  String get ownerReportsSameLastYear => 'पिछले साल यही अवधि';

  @override
  String get ownerReportsChange => 'बदलाव';

  @override
  String get ownerReportsErrorsInvalidPeriod =>
      'शुरुआत की तारीख़ अंत के बाद है।';

  @override
  String get ownerReportsWithMaterials => 'कपड़ा और ट्रिम भी';

  @override
  String get ownerReportsAvgBill => 'औसत बिल';

  @override
  String get ownerReportsPercentOfSales => '% of sales';

  @override
  String get fyTitle => 'वित्त वर्ष';

  @override
  String get fySubtitle =>
      'जब किसी अवधि के खाते अंतिम हो जाएँ, उसे लॉक करें: जैसे जीएसटी रिटर्न भरने के बाद। लॉक की तारीख तक कोई प्रविष्टि पोस्ट या रद्द नहीं कर सकता।';

  @override
  String get fyYear => 'वर्ष';

  @override
  String get fyPeriod => 'अवधि';

  @override
  String get fyLockedUpTo => 'लॉक की तारीख';

  @override
  String get fyOpen => 'खुला';

  @override
  String get fyLock => 'लॉक करें';

  @override
  String get fyUnlock => 'लॉक हटाएँ';

  @override
  String get fyErrorsLockOutsideYear =>
      'लॉक की तारीख इसी वित्त वर्ष में होनी चाहिए।';

  @override
  String get appConnectTitle => 'इस डिवाइस को जोड़ें';

  @override
  String get appConnectSubtitle =>
      'अपने वर्चस्व खाते से एक बार साइन इन करें। उसके बाद ऐप बिना इंटरनेट के चलता है और ऑनलाइन होने पर सिंक हो जाता है।';

  @override
  String get appServer => 'सर्वर का पता';

  @override
  String get appConnect => 'जोड़ें';

  @override
  String get appConnecting => 'जोड़ा जा रहा है…';

  @override
  String get appNoBusiness =>
      'यह खाता अभी किसी व्यवसाय से नहीं जुड़ा है। पहले वेबसाइट पर व्यवसाय बनाएँ।';

  @override
  String get appCantReach =>
      'सर्वर तक नहीं पहुँच पा रहे। पता और इंटरनेट कनेक्शन जाँचें।';

  @override
  String get appSyncTitle => 'सिंक';

  @override
  String get appSyncNow => 'अभी सिंक करें';

  @override
  String appLastSync(String time) {
    return 'पिछला सिंक $time';
  }

  @override
  String get appNeverSynced => 'अभी तक सिंक नहीं हुआ';

  @override
  String appPending(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count बदलाव अपलोड होना बाकी',
      one: '$count बदलाव अपलोड होना बाकी',
      zero: 'सब कुछ अपलोड हो गया',
    );
    return '$_temp0';
  }

  @override
  String appRefused(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count बदलाव सर्वर ने अस्वीकार किए',
      one: '$count बदलाव सर्वर ने अस्वीकार किया',
    );
    return '$_temp0';
  }

  @override
  String get appRetry => 'अस्वीकृत बदलाव फिर से भेजें';

  @override
  String get appOffline =>
      'ऑफ़लाइन: आपका काम इस डिवाइस पर सुरक्षित है और बाद में अपलोड होगा।';

  @override
  String get appSyncing => 'सिंक हो रहा है…';

  @override
  String get appDevice => 'यह डिवाइस';

  @override
  String appDeviceCode(String code) {
    return 'डिवाइस कोड $code';
  }

  @override
  String get appBusiness => 'व्यवसाय';

  @override
  String get appSignOut => 'इस डिवाइस से साइन आउट करें';

  @override
  String appSignOutWarning(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count बदलाव अभी अपलोड नहीं हुए हैं और खो जाएँगे।',
      one: '$count बदलाव अभी अपलोड नहीं हुआ है और खो जाएगा।',
      zero: 'इससे इस डिवाइस से आपके खातों की लोकल कॉपी हट जाएगी।',
    );
    return '$_temp0';
  }

  @override
  String get appBadgePending => 'अपलोड बाकी';

  @override
  String get appBadgeFailed => 'अस्वीकृत';

  @override
  String get appBadgeSynced => 'अपलोड हो गया';

  @override
  String get appNoVouchers => 'अभी कोई वाउचर नहीं। जोड़ने के लिए + दबाएँ।';

  @override
  String get appAddAccount => 'खाता जोड़ें';

  @override
  String get appNoPermission => 'आपको यह करने की अनुमति नहीं है।';

  @override
  String get appToday => 'आज';

  @override
  String get appPreviousDay => 'पिछला दिन';

  @override
  String get appNextDay => 'अगला दिन';

  @override
  String get appNotSyncedYet => 'सिंक होना बाकी';

  @override
  String get appFieldTitle => 'फ़ील्ड कार्य';

  @override
  String get appFieldNewOrder => 'नया ऑर्डर';

  @override
  String get appFieldNewClaim => 'नया व्यय दावा';

  @override
  String get appFieldOrders => 'इस डिवाइस से ऑर्डर';

  @override
  String get appFieldClaims => 'इस डिवाइस से दावे';

  @override
  String appFieldSentAs(String number) {
    return '$number के रूप में अपलोड हुआ';
  }

  @override
  String appFieldApprox(String amount) {
    return 'जीएसटी सहित लगभग ₹$amount; अंतिम राशि अपलोड पर तय होगी';
  }

  @override
  String get appFieldAddItem => 'आइटम जोड़ें';

  @override
  String get appFieldQty => 'मात्रा';

  @override
  String get appFieldRate => 'दर';

  @override
  String get appFieldSave => 'सहेजें';

  @override
  String get appFieldSaved =>
      'इस डिवाइस पर सहेजा गया; ऑनलाइन होने पर अपलोड होगा।';

  @override
  String get appFieldNone => 'अभी कुछ नहीं।';

  @override
  String get appOverviewTitle => 'सारांश';

  @override
  String appOverviewAsOf(String time) {
    return '$time के आँकड़े';
  }

  @override
  String appOverviewOffline(String time) {
    return '$time के आँकड़े दिखा रहे हैं। ताज़ा करने के लिए इंटरनेट से जुड़ें।';
  }

  @override
  String get appOverviewNever => 'आज के आँकड़े देखने के लिए इंटरनेट से जुड़ें।';

  @override
  String get appOverviewRefresh => 'ताज़ा करें';

  @override
  String get appApprovalsTitle => 'स्वीकृतियाँ';

  @override
  String get appApprovalsNone => 'आपकी प्रतीक्षा में कुछ नहीं।';

  @override
  String appApprovalsHours(String project, String hours) {
    return '$project · $hours घंटे';
  }

  @override
  String get appApprovalsNeedOnline => 'स्वीकृति के लिए इंटरनेट चाहिए।';

  @override
  String get itemsTitle => 'आइटम';

  @override
  String get itemsSubtitle =>
      'आपके स्टॉक का माल और खरीदी-बेची जाने वाली सेवाएँ, एचएसएन/एसएसी और जीएसटी दर के साथ।';

  @override
  String get itemsNew => 'नया आइटम';

  @override
  String get itemsName => 'आइटम का नाम';

  @override
  String get itemsKind => 'प्रकार';

  @override
  String get itemsGoods => 'माल';

  @override
  String get itemsService => 'सेवा';

  @override
  String get itemsSku => 'एसकेयू / कोड';

  @override
  String get itemsBarcode => 'बारकोड';

  @override
  String get itemsHsn => 'एचएसएन / एसएसी';

  @override
  String get itemsGstRate => 'जीएसटी दर';

  @override
  String get itemsUom => 'इकाई';

  @override
  String get itemsPurchaseRate => 'खरीद दर';

  @override
  String get itemsSaleRate => 'बिक्री दर';

  @override
  String get itemsMrp => 'एमआरपी';

  @override
  String get itemsReorderLevel => 'पुनः ऑर्डर स्तर';

  @override
  String get itemsReorderQty => 'पुनः ऑर्डर मात्रा';

  @override
  String get itemsTrackBatches => 'बैच नंबर और एक्सपायरी ट्रैक करें';

  @override
  String get itemsInStock => 'स्टॉक में';

  @override
  String get itemsEmpty => 'अभी कोई आइटम नहीं।';

  @override
  String get itemsErrorsInvalidHsn => 'एचएसएन कोड में 4, 6 या 8 अंक होते हैं।';

  @override
  String get itemsErrorsInvalidSac =>
      'एसएसी कोड 99 से शुरू होने वाले 6 अंकों का होता है।';

  @override
  String get itemsErrorsItemNameTaken => 'इस नाम का आइटम पहले से मौजूद है।';

  @override
  String get itemsErrorsSkuTaken =>
      'यह कोड किसी दूसरे आइटम में इस्तेमाल हो रहा है।';

  @override
  String get itemsErrorsUnknownUom => 'इकाई चुनें।';

  @override
  String get itemsErrorsSameAsBaseUnit => 'यह पहले से आइटम की अपनी इकाई है।';

  @override
  String get itemsErrorsDuplicateUnit => 'हर इकाई एक बार ही जोड़ी जा सकती है।';

  @override
  String get itemsErrorsInvalidFactor =>
      'इसमें मूल इकाई की कितनी मात्रा है, 0 से अधिक लिखें।';

  @override
  String get itemsErrorsShortCodeTaken =>
      'Another item already has this short code.';

  @override
  String get itemsErrorsInvalidShortCode =>
      'A short code is letters and numbers only, up to 12.';

  @override
  String get itemsLeadTimeDays => 'आपूर्ति समय (दिन)';

  @override
  String get itemsWeightG => 'Weight of one piece (grams)';

  @override
  String get itemsVolumeCc => 'Volume of one piece (cubic cm)';

  @override
  String get itemsWeightVolumeHint =>
      'Used to share freight over a delivery by weight or volume.';

  @override
  String get itemsGstSlab => 'जीएसटी दर';

  @override
  String get itemsSlabNone => 'तय दर';

  @override
  String get itemsSlabApparelKey48e2b717 => 'कपड़े: प्रति पीस कीमत से';

  @override
  String get itemsSlabFootwearKey38729277 => 'जूते-चप्पल: प्रति जोड़ी कीमत से';

  @override
  String get itemsSlabPieces => 'एक इकाई में पीस';

  @override
  String get itemsSlabPiecesHint =>
      'एक इकाई के रूप में बिकने वाले सेट की कीमत जीएसटी जाँच के लिए इतने पीस में बाँटी जाती है। सेट को एक पीस मानने के लिए 1 लिखें।';

  @override
  String get itemsByPrice => 'कीमत से';

  @override
  String get itemsSlabApparel =>
      'छूट के बाद ₹2,500 प्रति पीस तक 5%, उससे ऊपर 18% (22 सितंबर 2025 से)';

  @override
  String get itemsSlabFootwear =>
      'छूट के बाद ₹2,500 प्रति जोड़ी तक 5%, उससे ऊपर 18% (22 सितंबर 2025 से)';

  @override
  String get itemsOtherUnits => 'अन्य इकाइयाँ';

  @override
  String get itemsUnitFactor => 'मूल इकाई में कितने';

  @override
  String get itemsOfBaseUnit => 'मूल इकाई';

  @override
  String get itemsAddUnit => 'इकाई जोड़ें';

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
  String get stylesTitle => 'स्टाइल';

  @override
  String get stylesSubtitle =>
      'रंगों और साइज़ में बिकने वाले डिज़ाइन। हर रंग और साइज़ एक अलग आइटम है, जिसका अपना बारकोड और स्टॉक है।';

  @override
  String get stylesSizesAndColors => 'साइज़ और रंग';

  @override
  String get stylesSizesAndColorsSubtitle =>
      'स्टाइल जोड़ते समय चुने जाने वाले साइज़ स्केल और रंग।';

  @override
  String get stylesNew => 'नई स्टाइल';

  @override
  String get stylesCreate => 'स्टाइल बनाएँ';

  @override
  String get stylesCode => 'डिज़ाइन नं.';

  @override
  String get stylesCodeHint => 'हर SKU में लगता है, जैसे KT-101-NVY-M।';

  @override
  String get stylesName => 'नाम';

  @override
  String get stylesBrand => 'ब्रांड';

  @override
  String get stylesCategory => 'श्रेणी';

  @override
  String get stylesSeason => 'सीज़न';

  @override
  String get stylesSeasonExample => 'त्योहार 2026';

  @override
  String get stylesCollection => 'कलेक्शन';

  @override
  String get stylesSizeScale => 'साइज़ स्केल';

  @override
  String get stylesSizes => 'साइज़';

  @override
  String get stylesSizesExample => 'S, M, L, XL';

  @override
  String get stylesColors => 'रंग';

  @override
  String get stylesColor => 'रंग';

  @override
  String get stylesFits => 'फ़िट';

  @override
  String get stylesFitsHint =>
      'रंग और साइज़ के अलावा तीसरा विकल्प, अल्पविराम से अलग।';

  @override
  String get stylesFitsExample => 'स्लिम, रेगुलर';

  @override
  String get stylesVariants => 'वैरिएंट';

  @override
  String get stylesSaleRate => 'बिक्री दर';

  @override
  String stylesWillCreate(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'इससे $count आइटम बनेंगे, हर रंग और साइज़ का एक।',
      one: 'इससे $count आइटम बनेगा।',
      zero: 'साइज़ और रंग चुनें।',
    );
    return '$_temp0';
  }

  @override
  String get stylesEmpty =>
      'अभी कोई स्टाइल नहीं। एक जोड़ें और उसके सभी रंग-साइज़ एक साथ बन जाएँगे।';

  @override
  String get stylesNoMatch => 'आपकी खोज से कोई स्टाइल नहीं मिली।';

  @override
  String get stylesSearchStyles => 'डिज़ाइन नं., नाम या ब्रांड से खोजें';

  @override
  String get stylesNoStyles => 'कोई स्टाइल नहीं मिली।';

  @override
  String get stylesChooseStyle => 'स्टाइल चुनें';

  @override
  String get stylesOtherStyle => 'दूसरी स्टाइल';

  @override
  String get stylesAddBySize => 'साइज़ से जोड़ें';

  @override
  String stylesAddPieces(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count पीस जोड़ें',
      one: '$count पीस जोड़ें',
    );
    return '$_temp0';
  }

  @override
  String get stylesStockUnder =>
      'हर खाने के नीचे छोटी संख्या हाथ में स्टॉक है।';

  @override
  String get stylesFreeUnder =>
      'Under each box: pieces free to promise, then pieces on order from suppliers (+).';

  @override
  String get stylesStockGrid => 'रंग और साइज़ के अनुसार स्टॉक';

  @override
  String get stylesAllWarehouses => 'सभी गोदाम';

  @override
  String get stylesDetails => 'स्टाइल का विवरण';

  @override
  String get stylesApplyPrices => 'ये दरें हर साइज़ पर लागू करें';

  @override
  String get stylesAddVariants => 'रंग या साइज़ जोड़ें';

  @override
  String get stylesAddVariantsHint =>
      'नए रंग, साइज़ या दोनों चुनें। स्टाइल में पहले से मौजूद वैरिएंट वैसे ही रहेंगे।';

  @override
  String get stylesSets => 'सेट';

  @override
  String get stylesNoSets => 'अभी कोई सेट नहीं।';

  @override
  String get stylesNewSet => 'नया सेट';

  @override
  String get stylesNewSetHint =>
      'एक रंग का साइज़ अनुपात वाला सेट, जो एक इकाई के रूप में बिकता है। स्टॉक उसके पीस के रूप में घटता-बढ़ता है।';

  @override
  String get stylesRatio => 'साइज़ के पीस';

  @override
  String get stylesSetAsOnePiece => 'जीएसटी के लिए पूरे सेट को एक पीस मानें';

  @override
  String stylesCreateSet(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count पीस का सेट बनाएँ',
      one: '$count पीस का सेट बनाएँ',
    );
    return '$_temp0';
  }

  @override
  String get stylesSizeScales => 'साइज़ स्केल';

  @override
  String get stylesScaleName => 'स्केल का नाम';

  @override
  String get stylesColorName => 'रंग का नाम';

  @override
  String get stylesColorCode => 'कोड';

  @override
  String get stylesSwatch => 'रंग नमूना';

  @override
  String get stylesArchive => 'संग्रहित करें';

  @override
  String get stylesRestore => 'वापस लाएँ';

  @override
  String get stylesErrorsStyleCodeTaken =>
      'यह डिज़ाइन नं. किसी दूसरी स्टाइल में पहले से है।';

  @override
  String get stylesErrorsColorsAndSizesRequired =>
      'कम से कम एक रंग और एक साइज़ चुनें।';

  @override
  String get stylesErrorsUnknownColor => 'यह रंग आपकी सूची में नहीं है।';

  @override
  String get stylesErrorsVariantMissing =>
      'इस स्टाइल में उस रंग का कोई साइज़ आइटम नहीं है। पहले उसे जोड़ें।';

  @override
  String get stylesErrorsRatioRequired =>
      'सेट में कम से कम एक साइज़ के पीस लिखें।';

  @override
  String get stylesErrorsPackExists => 'यह सेट पहले से मौजूद है।';

  @override
  String get stylesErrorsScaleNameTaken => 'इस नाम का साइज़ स्केल पहले से है।';

  @override
  String get stylesErrorsColorTaken => 'इस नाम या कोड का रंग पहले से है।';

  @override
  String get stylesErrorsSizesRequired => 'कम से कम एक साइज़ लिखें।';

  @override
  String get stylesErrorsColorCodeRequired => 'रंग का कोड लिखें।';

  @override
  String get stylesSummaryTaxonomy => 'डिज़ाइन';

  @override
  String get stylesSummaryCode => 'डिज़ाइन नं.';

  @override
  String get stylesSummaryName => 'नाम';

  @override
  String get stylesSummaryBrand => 'ब्रांड';

  @override
  String get stylesSummaryCategory => 'श्रेणी';

  @override
  String get stylesSummarySeason => 'सीज़न';

  @override
  String get stylesSummaryCollection => 'कलेक्शन';

  @override
  String get stylesSummarySizes => 'साइज़';

  @override
  String get stylesSummaryColours => 'रंग';

  @override
  String get stylesSummaryPricing => 'दाम और लागत';

  @override
  String stylesSummaryMarkup(String pct) {
    return 'मार्क-अप $pct%';
  }

  @override
  String get stylesSummaryCost => 'खरीद दर';

  @override
  String get stylesSummarySaleRate => 'बिक्री दर';

  @override
  String stylesSummaryRange(String from, String to) {
    return '$from से $to';
  }

  @override
  String get stylesSummaryPieces => 'स्टॉक में पीस';

  @override
  String get stylesSummarySkus => 'रंग और साइज़ के आइटम';

  @override
  String get stylesSummaryValueAtCost => 'लागत पर स्टॉक';

  @override
  String get stylesSummaryMedia => 'फ़ोटो';

  @override
  String stylesSummaryPhotos(String n) {
    return '$n रखी हैं';
  }

  @override
  String get stylesSummaryNoPhotos => 'अभी कोई फ़ोटो नहीं।';

  @override
  String get stylesSummaryManagePhotos => 'फ़ोटो जोड़ें या बदलें';

  @override
  String get stylesAttributes => 'स्टाइल का वर्णन (आपकी सूचियों से)';

  @override
  String get catalogueTitle => 'इमेज कैटलॉग';

  @override
  String get catalogueSubtitle =>
      'हर डिज़ाइन और रंग फ़ोटो, दर, स्टॉक और बिक्री के साथ। किसी पार्टी के लिए डिज़ाइन चुनें, फिर प्रिंट, एक्सपोर्ट या शेयर करें।';

  @override
  String get catalogueAllColours => 'सभी रंग';

  @override
  String get cataloguePhotos => 'फ़ोटो';

  @override
  String get catalogueView => 'दृश्य';

  @override
  String get catalogueViewsFront => 'सामने';

  @override
  String get catalogueViewsBack => 'पीछे';

  @override
  String get catalogueViewsDetail => 'बारीकी';

  @override
  String get catalogueViewsModel => 'मॉडल पर';

  @override
  String get catalogueViewsOther => 'अन्य';

  @override
  String get catalogueUploading => 'अपलोड हो रहा है…';

  @override
  String get catalogueAddPhotos => 'फ़ोटो जोड़ें';

  @override
  String get cataloguePhotoHint =>
      'अपलोड से पहले फ़ोटो इसी डिवाइस पर छोटी की जाती हैं। फ़ोन पर कैमरे से भी ले सकते हैं।';

  @override
  String get catalogueShownFirst => 'पहले दिखती है';

  @override
  String get catalogueShowFirst => 'पहले दिखाएँ';

  @override
  String get catalogueNoPhotos => 'अभी कोई फ़ोटो नहीं।';

  @override
  String catalogueRecords(String n) {
    return 'दिख रहे डिज़ाइन: $n';
  }

  @override
  String get catalogueTileSize => 'टाइल आकार';

  @override
  String get catalogueSort => 'क्रम';

  @override
  String get catalogueSortsCode => 'डिज़ाइन नं. से';

  @override
  String get catalogueSortsNewest => 'नए पहले';

  @override
  String get catalogueSortsBest => 'सबसे ज़्यादा बिके';

  @override
  String get catalogueSortsPriceLow => 'दाम: कम से ज़्यादा';

  @override
  String get catalogueSortsPriceHigh => 'दाम: ज़्यादा से कम';

  @override
  String get catalogueSortsStock => 'सबसे ज़्यादा स्टॉक';

  @override
  String catalogueCart(String n) {
    return 'कार्ट ($n)';
  }

  @override
  String get catalogueNoPhoto => 'फ़ोटो नहीं';

  @override
  String catalogueStock(String n) {
    return 'स्टॉक: $n';
  }

  @override
  String catalogueSold(String n) {
    return '90 दिन में बिके: $n';
  }

  @override
  String get catalogueAdded => 'कार्ट में';

  @override
  String get catalogueAdd => 'जोड़ें';

  @override
  String get catalogueNone => 'इन फ़िल्टर से कोई डिज़ाइन नहीं मिला।';

  @override
  String get cataloguePrevious => 'पिछला';

  @override
  String get catalogueNext => 'अगला';

  @override
  String catalogueShowing(String from, String to, String total) {
    return '$total में से $from से $to';
  }

  @override
  String get catalogueSelections => 'सहेजे गए चयन';

  @override
  String catalogueDesigns(String n) {
    return 'डिज़ाइन: $n';
  }

  @override
  String get catalogueSharedBadge => 'लिंक चालू';

  @override
  String get catalogueNoSelections =>
      'अभी कोई चयन नहीं। डिज़ाइन कार्ट में डालकर सहेजें।';

  @override
  String get catalogueSearch => 'बारकोड, डिज़ाइन या नाम';

  @override
  String get cataloguePriceFor => 'दाम किसके लिए';

  @override
  String get catalogueSaleRate => 'बिक्री दर';

  @override
  String get catalogueInStockOnly => 'सिर्फ़ स्टॉक वाले';

  @override
  String get catalogueWithPhotoOnly => 'सिर्फ़ फ़ोटो वाले';

  @override
  String get catalogueRate => 'दर';

  @override
  String get catalogueRateFrom => 'दर से';

  @override
  String get catalogueRateTo => 'दर तक';

  @override
  String get catalogueReceived => 'इनके बीच आया';

  @override
  String get catalogueReceivedFrom => 'से आया';

  @override
  String get catalogueReceivedTo => 'तक आया';

  @override
  String get catalogueApply => 'लागू करें';

  @override
  String get catalogueBrand => 'ब्रांड';

  @override
  String get catalogueCategory => 'श्रेणी';

  @override
  String get catalogueSeason => 'सीज़न';

  @override
  String get catalogueClear => 'फ़िल्टर हटाएँ';

  @override
  String catalogueDefaultName(String party) {
    return '$party के लिए';
  }

  @override
  String get catalogueUntitled => 'नया चयन';

  @override
  String get catalogueCartTitle => 'कार्ट';

  @override
  String get catalogueCartEmpty =>
      'कार्ट खाली है। किसी डिज़ाइन पर जोड़ें दबाएँ।';

  @override
  String get catalogueSelectionName => 'चयन का नाम';

  @override
  String get catalogueForParty => 'पार्टी के लिए';

  @override
  String get catalogueAnyone => 'कोई भी';

  @override
  String get catalogueSaveSelection => 'चयन सहेजें';

  @override
  String get catalogueEmptyCart => 'कार्ट खाली करें';

  @override
  String get catalogueColsCode => 'डिज़ाइन नं.';

  @override
  String get catalogueColsName => 'नाम';

  @override
  String get catalogueColsSize => 'साइज़';

  @override
  String get catalogueColsRate => 'दर';

  @override
  String get catalogueColsMrp => 'एमआरपी';

  @override
  String get catalogueColsStock => 'स्टॉक';

  @override
  String get cataloguePrintPdf => 'प्रिंट या PDF';

  @override
  String get catalogueExportExcel => 'Excel में निकालें';

  @override
  String get catalogueShowPrices => 'दाम दिखाएँ';

  @override
  String get catalogueShowStock => 'स्टॉक वाले साइज़ दिखाएँ';

  @override
  String get catalogueDeleteConfirm =>
      'यह चयन हटाएँ? शेयर किया लिंक बंद हो जाएगा।';

  @override
  String get catalogueDelete => 'चयन हटाएँ';

  @override
  String get catalogueShareTitle => 'शेयर करें';

  @override
  String catalogueSharedUntil(String date) {
    return 'एक लिंक $date तक चालू है। नया बनाने पर पुराना बंद होगा।';
  }

  @override
  String get catalogueShareHint =>
      'ऐसा लिंक बनाएँ जो बिना लॉगिन यह कैटलॉग खोले, फिर कॉपी करें या WhatsApp पर भेजें।';

  @override
  String get catalogueLinkWorksFor => 'लिंक चलेगा';

  @override
  String catalogueDays(String n) {
    return '$n दिन';
  }

  @override
  String get catalogueNewLink => 'नया लिंक बनाएँ';

  @override
  String get catalogueMakeLink => 'लिंक बनाएँ';

  @override
  String get catalogueStopSharing => 'शेयर बंद करें';

  @override
  String get catalogueLink => 'लिंक';

  @override
  String get catalogueCopied => 'लिंक कॉपी हुआ।';

  @override
  String get catalogueCopy => 'कॉपी';

  @override
  String get catalogueWhatsappTo => 'WhatsApp नंबर';

  @override
  String catalogueSentDemo(String to) {
    return '$to को भेजा दर्ज हुआ (डेमो: अभी WhatsApp प्रदाता सेट नहीं है)।';
  }

  @override
  String catalogueSent(String to) {
    return '$to को WhatsApp पर भेजा।';
  }

  @override
  String get catalogueSendWhatsapp => 'WhatsApp पर भेजें';

  @override
  String catalogueOrderHint(String party) {
    return '$party के लिए सेल्स ऑर्डर बनाने को साइज़वार मात्रा भरें।';
  }

  @override
  String catalogueMrp(String v) {
    return 'एमआरपी $v';
  }

  @override
  String catalogueOrderTotal(String pieces, String value) {
    return 'नग: $pieces, कर से पहले $value';
  }

  @override
  String catalogueOrderNarration(String name) {
    return 'कैटलॉग चयन $name से';
  }

  @override
  String get catalogueMakeOrder => 'सेल्स ऑर्डर बनाएँ';

  @override
  String catalogueForPartyLine(String party) {
    return '$party के लिए';
  }

  @override
  String get catalogueSelectionSubtitle => 'एक कैटलॉग चयन';

  @override
  String get catalogueLinkExpiredTitle => 'यह कैटलॉग अब शेयर नहीं है';

  @override
  String get catalogueLinkExpired =>
      'लिंक की अवधि ख़त्म हो गई या बदल दिया गया। भेजने वाले से नया लिंक माँगें।';

  @override
  String get catalogueErrorsUnknownStyle => 'वह डिज़ाइन अब मौजूद नहीं है।';

  @override
  String get catalogueErrorsUnknownColor => 'इस डिज़ाइन में यह रंग नहीं है।';

  @override
  String get catalogueErrorsUnknownFile =>
      'फ़ोटो अपलोड नहीं हुई। फिर कोशिश करें।';

  @override
  String get catalogueErrorsFileType => 'JPEG, PNG या WebP फ़ोटो लें।';

  @override
  String get catalogueErrorsFileTooLarge => 'फ़ोटो बहुत बड़ी है।';

  @override
  String get catalogueErrorsFileEmpty => 'फ़ोटो खाली है।';

  @override
  String get catalogueErrorsDuplicateImage =>
      'यह फ़ोटो इस डिज़ाइन और रंग पर पहले से है।';

  @override
  String get catalogueErrorsNoLines => 'कम से कम एक डिज़ाइन जोड़ें।';

  @override
  String get catalogueErrorsDuplicateLine =>
      'एक डिज़ाइन और रंग सूची में दो बार है।';

  @override
  String get catalogueErrorsUnknownAccount => 'सूची से पार्टी चुनें।';

  @override
  String get catalogueErrorsInvalidDays => 'लिंक 1 से 90 दिन तक चल सकता है।';

  @override
  String get catalogueErrorsShareLinkStale =>
      'वह लिंक अब चालू नहीं है। पहले नया लिंक बनाएँ।';

  @override
  String get catalogueErrorsInvalidPhone =>
      '10 अंकों का भारतीय मोबाइल नंबर भरें।';

  @override
  String get catalogueErrorsSendFailed =>
      'WhatsApp ने संदेश नहीं लिया। बाद में कोशिश करें।';

  @override
  String get labelsTitle => 'बारकोड और दाम के लेबल';

  @override
  String get labelsSubtitle =>
      'लेबल रोल, A4 शीट या हैंग टैग पर बारकोड, MRP और साइज़ वाले टैग छापें।';

  @override
  String get labelsSearch => 'बारकोड स्कैन करें या नाम लिखें';

  @override
  String get labelsWholeDesign => 'पूरा डिज़ाइन';

  @override
  String get labelsAddOneEach => 'हर साइज़ का एक';

  @override
  String get labelsAddStock => 'स्टॉक के हर पीस का एक';

  @override
  String get labelsItem => 'आइटम';

  @override
  String get labelsBarcode => 'बारकोड';

  @override
  String get labelsMrp => 'एमआरपी';

  @override
  String get labelsPrice => 'दाम';

  @override
  String get labelsLabels => 'लेबल';

  @override
  String get labelsNoBarcode => 'नहीं';

  @override
  String get labelsRemove => 'हटाएँ';

  @override
  String get labelsEmpty =>
      'लेबल जोड़ने को आइटम स्कैन या खोजें, या डिज़ाइन चुनें।';

  @override
  String get labelsStock => 'लेबल का प्रकार';

  @override
  String get labelsTemplatesRoll50x25 => 'रोल, 50 x 25 mm, एक कतार';

  @override
  String get labelsTemplatesRoll38x25x2 => 'रोल, 38 x 25 mm, दो कतार';

  @override
  String get labelsTemplatesA4x65 => 'A4 शीट, 65 लेबल (38.1 x 21.2 mm)';

  @override
  String get labelsTemplatesTag50x75 => 'हैंग टैग, 50 x 75 mm';

  @override
  String get labelsTemplatesA4x48 => 'A4 sheet, 48 labels (45.7 x 21.2 mm)';

  @override
  String get labelsTemplatesA4x40 => 'A4 sheet, 40 labels (45.7 x 25.4 mm)';

  @override
  String get labelsTemplatesA4x24 => 'A4 sheet, 24 labels (63.5 x 33.9 mm)';

  @override
  String get labelsFieldsBusiness => 'व्यवसाय का नाम';

  @override
  String get labelsFieldsName => 'आइटम का नाम';

  @override
  String get labelsFieldsDesign => 'डिज़ाइन नं.';

  @override
  String get labelsFieldsColourSize => 'रंग और साइज़';

  @override
  String get labelsFieldsMrp => 'एमआरपी';

  @override
  String get labelsFieldsPrice => 'बिक्री दाम';

  @override
  String get labelsFieldsExtra => 'अतिरिक्त पंक्ति';

  @override
  String get labelsFieldsPhoto => 'Item photo';

  @override
  String get labelsExtraText => 'अतिरिक्त पंक्ति का पाठ';

  @override
  String get labelsExtraHint => 'जैसे बनाने का महीना या निर्माता का पता।';

  @override
  String get labelsPreview => 'असली आकार में झलक';

  @override
  String get labelsPreviewEmpty => 'लेबल देखने को आइटम जोड़ें।';

  @override
  String labelsPrint(String n) {
    return '$n लेबल छापें';
  }

  @override
  String get labelsPrintHint =>
      'प्रिंट विंडो लेबल के आकार में खुलती है; लेबल प्रिंटर चुनें और मार्जिन शून्य रखें।';

  @override
  String get labelsNothingToPrint =>
      'छापने को कुछ नहीं। इन्वेंटरी में लेबल चुनें, फिर प्रिंट दबाएँ।';

  @override
  String get labelsForBill => 'इस माल के लेबल छापें';

  @override
  String get labelsPrintLabels => 'लेबल छापें';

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
  String get shareSendWhatsApp => 'व्हाट्सऐप पर भेजें';

  @override
  String get shareSend => 'भेजें';

  @override
  String get shareMobile => 'मोबाइल नंबर';

  @override
  String shareSentTo(String to) {
    return '$to पर व्हाट्सऐप भेजा गया';
  }

  @override
  String get shareAgain => 'फिर भेजें';

  @override
  String get shareFailed => 'नहीं भेजा गया। नंबर जाँचकर फिर कोशिश करें।';

  @override
  String get shareAutoFailed =>
      'बिल अपने आप व्हाट्सऐप पर नहीं जा सका। फिर भेजें।';

  @override
  String get shareRemind => 'याद दिलाएँ';

  @override
  String get shareRemindAll => 'सभी बकायादारों को याद दिलाएँ';

  @override
  String get shareRemindAllConfirm =>
      'बकाया बिल वाले हर ग्राहक को व्हाट्सऐप पर भुगतान की याद भेजें?';

  @override
  String get shareReminded => 'याद भेजी गई';

  @override
  String shareRemindedAll(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n याद भेजी गईं',
      zero: 'कोई याद नहीं भेजी गई',
    );
    return '$_temp0';
  }

  @override
  String shareNoPhone(String names) {
    return 'मोबाइल नंबर नहीं है, फ़ोन करें: $names';
  }

  @override
  String get shareLogTitle => 'व्हाट्सऐप लॉग';

  @override
  String get shareLogSubtitle =>
      'ग्राहकों को भेजे गए सभी बिल, इनवॉइस, याद और संदेश, नए पहले।';

  @override
  String get shareFilterAll => 'सभी';

  @override
  String get shareFilterSent => 'भेजे गए';

  @override
  String get shareFilterFailed => 'नहीं गए';

  @override
  String get shareThisMonth => 'गिनती इस महीने की है';

  @override
  String get shareWhen => 'कब';

  @override
  String get shareToCol => 'किसे';

  @override
  String get shareKind => 'प्रकार';

  @override
  String get shareMessage => 'संदेश';

  @override
  String get shareStatus => 'स्थिति';

  @override
  String shareBy(String name) {
    return '$name ने भेजा';
  }

  @override
  String get shareNone =>
      'अभी कोई संदेश नहीं। व्हाट्सऐप पर भेजे बिल, इनवॉइस और याद यहाँ दिखेंगे।';

  @override
  String get shareKindsBillShare => 'काउंटर बिल';

  @override
  String get shareKindsInvoiceShare => 'इनवॉइस';

  @override
  String get shareKindsPaymentReminderLink => 'भुगतान की याद';

  @override
  String get shareKindsPaymentReminder => 'भुगतान की याद';

  @override
  String get shareKindsOrderConfirmation => 'ऑर्डर की पुष्टि';

  @override
  String get shareKindsFollowUp => 'फ़ॉलो-अप';

  @override
  String get shareExpiredTitle => 'यह लिंक अब चालू नहीं है';

  @override
  String get shareExpired =>
      'लिंक की अवधि खत्म हो गई है। दुकान से फिर भेजने को कहें।';

  @override
  String get shareStatement => 'खाता विवरण';

  @override
  String shareStatementFor(String name) {
    return '$name का खाता विवरण';
  }

  @override
  String shareAsOf(String date) {
    return '$date तक';
  }

  @override
  String get shareBalance => 'बकाया रकम';

  @override
  String shareOverdue(String amount) {
    return '₹$amount की देय तारीख निकल गई';
  }

  @override
  String get shareBill => 'बिल';

  @override
  String get shareDate => 'तारीख';

  @override
  String get shareDue => 'देय तारीख';

  @override
  String get shareLate => 'देरी';

  @override
  String get shareAmount => 'रकम';

  @override
  String shareDays(num n) {
    return '$n दिन';
  }

  @override
  String get shareNotDue => 'अभी देय नहीं';

  @override
  String get shareNothingOpen => 'कुछ भी बकाया नहीं है। धन्यवाद।';

  @override
  String shareAdvance(String amount) {
    return 'घटाएँ, अग्रिम दिया: ₹$amount';
  }

  @override
  String get sharePayTo => 'भुगतान यहाँ करें';

  @override
  String get shareStatementNote =>
      'अगर आप भुगतान कर चुके हैं तो इस विवरण को अनदेखा करें या भुगतान का ब्योरा हमें भेजें।';

  @override
  String get shareErrorsInvalidPhone => '10 अंकों का मोबाइल नंबर डालें।';

  @override
  String get shareErrorsNothingOutstanding => 'कुछ भी बकाया नहीं है।';

  @override
  String get shareErrorsSendFailed =>
      'व्हाट्सऐप ने संदेश नहीं लिया। फिर कोशिश करें।';

  @override
  String get shareErrorsOutside24hWindow =>
      'इस ग्राहक ने 24 घंटे में संदेश नहीं किया, इसलिए व्हाट्सऐप को मंज़ूर टेम्पलेट चाहिए। संदेश टेम्पलेट में उसका मंज़ूर नाम डालें।';

  @override
  String get shareErrorsBillVoid => 'यह बिल रद्द हो चुका है।';

  @override
  String get shareErrorsInvoiceCancelled => 'यह इनवॉइस रद्द हो चुका है।';

  @override
  String get shareErrorsUnknownTemplate =>
      'संदेश टेम्पलेट संग्रह में चला गया है। संदेश टेम्पलेट में उसे वापस लाएँ।';

  @override
  String get launcherTitle => 'सभी काम';

  @override
  String get launcherSubtitle =>
      'हर एंट्री, स्क्रीन और रिपोर्ट एक जगह। स्टार दबाकर टाइल मेरे मेनू में जोड़ें।';

  @override
  String get launcherFilter => 'काम खोजने के लिए लिखें';

  @override
  String get launcherPin => 'मेरे मेनू में जोड़ें';

  @override
  String get launcherUnpin => 'मेरे मेनू से हटाएँ';

  @override
  String get launcherSaveFailed =>
      'मेरा मेनू सहेजा नहीं जा सका। फिर कोशिश करें।';

  @override
  String get launcherNoMatch => 'इससे कुछ मेल नहीं खाता।';

  @override
  String get launcherDone => 'हो गया';

  @override
  String get launcherEdit => 'टाइल बदलें';

  @override
  String get launcherAddTiles => 'टाइल जोड़ें';

  @override
  String get launcherReset => 'पहले वाली टाइल पर लौटें';

  @override
  String get launcherMoveLeft => 'पहले ले जाएँ';

  @override
  String get launcherMoveRight => 'बाद में ले जाएँ';

  @override
  String get launcherEmpty => 'अभी कोई टाइल नहीं। सभी काम से जोड़ें।';

  @override
  String get launcherMyMenu => 'मेरा मेनू';

  @override
  String launcherMyMenuSubtitle(String name) {
    return 'नमस्ते $name। आपकी अपनी टाइल; टाइल बदलें से बदलें।';
  }

  @override
  String get launcherWaiting => 'आपका इंतज़ार';

  @override
  String get launcherSalesToday => 'आज की बिक्री';

  @override
  String get launcherToCollect => 'वसूल करना है';

  @override
  String get launcherToPay => 'चुकाना है';

  @override
  String launcherOverdue(String amount) {
    return '$amount देय तिथि पार';
  }

  @override
  String get launcherFullDashboard => 'पूरा डैशबोर्ड';

  @override
  String get launcherGroupsEntries => 'नई एंट्री';

  @override
  String get launcherGroupsPos => 'शोरूम काउंटर';

  @override
  String get launcherGroupsSales => 'बिक्री';

  @override
  String get launcherGroupsPurchase => 'खरीद';

  @override
  String get launcherGroupsInventory => 'स्टॉक';

  @override
  String get launcherGroupsManufacturing => 'उत्पादन और जॉब वर्क';

  @override
  String get launcherGroupsAccounts => 'खाते और GST';

  @override
  String get launcherGroupsBanking => 'बैंकिंग';

  @override
  String get launcherGroupsReports => 'रिपोर्ट';

  @override
  String get launcherGroupsCrm => 'ग्राहक और व्हाट्सऐप';

  @override
  String get launcherGroupsHr => 'कर्मचारी और वेतन';

  @override
  String get launcherGroupsExpenses => 'खर्च';

  @override
  String get launcherGroupsAssets => 'स्थायी संपत्ति';

  @override
  String get launcherGroupsProjects => 'प्रोजेक्ट';

  @override
  String get launcherGroupsHome => 'होम';

  @override
  String get launcherGroupsSettings => 'सेटिंग';

  @override
  String get launcherLaunchpad => 'लॉन्चपैड';

  @override
  String launcherPinned(String n) {
    return '$n पिन किए';
  }

  @override
  String get launcherRecent => 'हाल में खोले गए';

  @override
  String get launcherMoney => 'आज का पैसा';

  @override
  String launcherVsYesterday(String pct) {
    return 'कल से $pct%';
  }

  @override
  String launcherCounterBills(num n) {
    return '$n काउंटर बिल';
  }

  @override
  String get launcherCashToday => 'काउंटर पर नकद';

  @override
  String get launcherUpiToday => 'काउंटर पर UPI';

  @override
  String get launcherCardToday => 'काउंटर पर कार्ड';

  @override
  String get launcherOverdueToCollect => 'देय तिथि पार वसूली';

  @override
  String get launcherAllTab => 'सब कुछ';

  @override
  String get launcherGridView => 'टाइल';

  @override
  String get launcherListView => 'सूची';

  @override
  String get launcherOpen => 'खोलें';

  @override
  String launcherCount(String n) {
    return '$n स्क्रीन और एंट्री जो आप खोल सकते हैं';
  }

  @override
  String get menuHMasters => 'मास्टर';

  @override
  String get menuHTransaction => 'लेन-देन';

  @override
  String get menuHReports => 'रिपोर्ट';

  @override
  String get menuHAccountReports => 'खाता रिपोर्ट';

  @override
  String get menuHPayroll => 'वेतन';

  @override
  String get menuHUtility => 'यूटिलिटी';

  @override
  String get menuHChat => 'चैट';

  @override
  String get menuHExit => 'बाहर';

  @override
  String get menuSoon => 'जल्द';

  @override
  String get menuNotBuilt => 'अभी नहीं बना; बनने की सूची में है।';

  @override
  String get menuFilter => 'फ़िल्टर';

  @override
  String get menuHome => 'होम';

  @override
  String get menuOpenScreens => 'खुली स्क्रीन';

  @override
  String get menuGAccount => 'खाता';

  @override
  String get menuGStock => 'स्टॉक';

  @override
  String get menuGParameters => 'पैरामीटर';

  @override
  String get menuGPromotion => 'प्रमोशन मास्टर';

  @override
  String get menuGSales => 'बिक्री लेन-देन';

  @override
  String get menuGAccounting => 'लेखा लेन-देन';

  @override
  String get menuGPurchase => 'खरीद लेन-देन';

  @override
  String get menuGJobwork => 'जॉबवर्क लेन-देन';

  @override
  String get menuGOther => 'अन्य लेन-देन';

  @override
  String get menuGSalesReports => 'बिक्री रिपोर्ट';

  @override
  String get menuGStockReports => 'स्टॉक रिपोर्ट';

  @override
  String get menuGCustomReports => 'अपनी रिपोर्ट और जाँच';

  @override
  String get menuGAccountReportsGroup => 'खाता रिपोर्ट समूह';

  @override
  String get menuGFinalReportGroup => 'अंतिम रिपोर्ट समूह';

  @override
  String get menuGMasterGroup => 'मास्टर समूह';

  @override
  String get menuGPayrollTransactionGroup => 'वेतन लेन-देन समूह';

  @override
  String get menuGReportGroup => 'रिपोर्ट समूह';

  @override
  String get menuGUtilityGroup => 'यूटिलिटी समूह';

  @override
  String get menuGBarcodeGroup => 'बारकोड समूह';

  @override
  String get menuGExtraUtility => 'अतिरिक्त यूटिलिटी';

  @override
  String get menuGUserManagement => 'यूज़र प्रबंधन';

  @override
  String get menuGSoftwareUtility => 'सॉफ़्टवेयर यूटिलिटी';

  @override
  String get menuGChatGroup => 'चैट और ग्राहक';

  @override
  String get menuIAccountMaster => 'खाता मास्टर';

  @override
  String get menuIBankMaster => 'बैंक मास्टर';

  @override
  String get menuIOpeningBalance => 'प्रारंभिक शेष';

  @override
  String get menuIBalanceSheetGroup => 'बैलेंस शीट समूह';

  @override
  String get menuIAccountGroup => 'खाता समूह';

  @override
  String get menuIAccountCategory => 'खाता श्रेणी';

  @override
  String get menuIRegionMaster => 'क्षेत्र मास्टर';

  @override
  String get menuICustomerSubCategory => 'ग्राहक उप-श्रेणी';

  @override
  String get menuIRemarksMaster => 'टिप्पणी मास्टर';

  @override
  String get menuICompanyMaster => 'कंपनी मास्टर';

  @override
  String get menuICountryMaster => 'देश मास्टर';

  @override
  String get menuIDepartmentMaster => 'विभाग मास्टर';

  @override
  String get menuIManufactureCompany => 'निर्माता कंपनी';

  @override
  String get menuIBrandMaster => 'ब्रांड मास्टर';

  @override
  String get menuIProductMaster => 'उत्पाद मास्टर';

  @override
  String get menuIStyleMaster => 'स्टाइल मास्टर';

  @override
  String get menuIItemGroup => 'आइटम समूह';

  @override
  String get menuIItemMaster => 'आइटम मास्टर';

  @override
  String get menuIDesignMaster => 'डिज़ाइन मास्टर';

  @override
  String get menuIColorMaster => 'रंग मास्टर';

  @override
  String get menuISizeGroupMaster => 'साइज़ समूह मास्टर';

  @override
  String get menuISizeMaster => 'साइज़ मास्टर';

  @override
  String get menuIFabric => 'कपड़ा';

  @override
  String get menuISleeves => 'आस्तीन';

  @override
  String get menuINeck => 'गला';

  @override
  String get menuIFit => 'फ़िट';

  @override
  String get menuISeason => 'सीज़न';

  @override
  String get menuIStyleAttr => 'स्टाइल';

  @override
  String get menuIGender => 'लिंग';

  @override
  String get menuITypeMaster => 'प्रकार मास्टर';

  @override
  String get menuISubCategory9 => 'उप-श्रेणी 9';

  @override
  String get menuISubCategory10 => 'उप-श्रेणी 10';

  @override
  String get menuIMaterialMaster => 'मटीरियल मास्टर';

  @override
  String get menuIFixedBarcode => 'स्थिर बारकोड';

  @override
  String get menuIMinMaxStock => 'न्यूनतम अधिकतम स्टॉक';

  @override
  String get menuIOpeningStock => 'प्रारंभिक स्टॉक';

  @override
  String get menuISeasonMaster => 'सीज़न मास्टर';

  @override
  String get menuIProcessMaster => 'प्रक्रिया मास्टर';

  @override
  String get menuIOrderType => 'ऑर्डर प्रकार';

  @override
  String get menuIWarehouses => 'गोदाम और स्टोर';

  @override
  String get menuIDayBookMaster => 'डेबुक मास्टर';

  @override
  String get menuILedgerParameter => 'खाता पैरामीटर';

  @override
  String get menuISalesmanMaster => 'सेल्समैन मास्टर';

  @override
  String get menuITaxMaster => 'टैक्स मास्टर';

  @override
  String get menuITdsMaster => 'TDS मास्टर';

  @override
  String get menuITcsTaxMaster => 'TCS टैक्स मास्टर';

  @override
  String get menuIFinanceYearMaster => 'वित्त वर्ष मास्टर';

  @override
  String get menuIHsnCodeMaster => 'HSN कोड मास्टर';

  @override
  String get menuISalesReturnReason => 'बिक्री वापसी कारण';

  @override
  String get menuISalesmanCommTarget => 'सेल्समैन कमीशन लक्ष्य';

  @override
  String get menuIItemDiscountSetup => 'आइटम छूट सेटअप';

  @override
  String get menuIPromoMaster => 'प्रोमो मास्टर';

  @override
  String get menuISisSetup => 'SIS सेटअप';

  @override
  String get menuIItemCommissionSetup => 'आइटम कमीशन सेटअप';

  @override
  String get menuISourceMaster => 'स्रोत मास्टर';

  @override
  String get menuISalesOrderWh => 'बिक्री ऑर्डर (थोक)';

  @override
  String get menuIWhSalesOrderCancel => 'थोक ऑर्डर रद्द';

  @override
  String get menuIDeliveryOrder => 'डिलीवरी ऑर्डर (D.O)';

  @override
  String get menuIDeliveryChallan => 'डिलीवरी चालान';

  @override
  String get menuISalesBillWh => 'बिक्री बिल (थोक)';

  @override
  String get menuIDeliveryChallanReturnWh => 'डिलीवरी चालान वापसी (थोक)';

  @override
  String get menuICreditNoteWh => 'क्रेडिट नोट (थोक)';

  @override
  String get menuIAdvanceReceipt => 'अग्रिम रसीद';

  @override
  String get menuICashPayRec => 'नकद भुगतान/प्राप्ति';

  @override
  String get menuIBankPayRec => 'बैंक भुगतान/प्राप्ति';

  @override
  String get menuIBillWiseReceipt => 'बिल-वार रसीद';

  @override
  String get menuICardReceipt => 'कार्ड रसीद';

  @override
  String get menuIJournalVoucher => 'जर्नल वाउचर';

  @override
  String get menuIContraVoucher => 'कॉन्ट्रा वाउचर';

  @override
  String get menuIPurchaseOrder => 'खरीद ऑर्डर';

  @override
  String get menuIInwardChallan => 'इनवर्ड चालान';

  @override
  String get menuIPurchase => 'खरीद';

  @override
  String get menuIGoodsReturn => 'माल वापसी';

  @override
  String get menuIDebitNote => 'डेबिट नोट';

  @override
  String get menuIGstJv => 'GST JV';

  @override
  String get menuIJobIssue => 'जॉब इश्यू';

  @override
  String get menuIJobReceipt => 'जॉब रसीद';

  @override
  String get menuIJobWorkIssue => 'जॉबवर्क इश्यू';

  @override
  String get menuIJobWorkReceipt => 'जॉबवर्क रसीद';

  @override
  String get menuIStockAdjustment => 'स्टॉक समायोजन';

  @override
  String get menuISampleIssue => 'सैंपल इश्यू';

  @override
  String get menuISampleReceive => 'सैंपल प्राप्ति';

  @override
  String get menuIQuotation => 'कोटेशन';

  @override
  String get menuILrTransportEntry => 'LR/ढुलाई एंट्री';

  @override
  String get menuIEWayBill => 'ई-वे बिल';

  @override
  String get menuIRePackingBox => 'रीपैकिंग बॉक्स';

  @override
  String get menuIReOpenBox => 'बॉक्स फिर खोलें';

  @override
  String get menuILedgerReport => 'खाता रिपोर्ट';

  @override
  String get menuICashBookReport => 'रोकड़ बही रिपोर्ट';

  @override
  String get menuIBankReport => 'बैंक रिपोर्ट';

  @override
  String get menuIBankReconciliation => 'बैंक मिलान';

  @override
  String get menuIGroupMonthSummary => 'समूह/माह सारांश';

  @override
  String get menuICashBankExpense => 'नकद बैंक खर्च';

  @override
  String get menuICashFlowReportGroup => 'नकदी प्रवाह रिपोर्ट';

  @override
  String get menuIBillToBillAdjustment => 'बिल से बिल समायोजन';

  @override
  String get menuIMsmeReport => 'MSME रिपोर्ट';

  @override
  String get menuIOutstandingPayable => 'बकाया देय';

  @override
  String get menuIOutstandingReceivable => 'बकाया प्राप्य';

  @override
  String get menuIDebtorsList => 'देनदार सूची';

  @override
  String get menuICreditorList => 'लेनदार सूची';

  @override
  String get menuIInterestReport => 'ब्याज रिपोर्ट';

  @override
  String get menuIDepreciationAssetReport => 'मूल्यह्रास संपत्ति रिपोर्ट';

  @override
  String get menuIJournalVoucherReport => 'जर्नल वाउचर रिपोर्ट';

  @override
  String get menuIGstReport => 'GST रिपोर्ट';

  @override
  String get menuITdsReport => 'TDS रिपोर्ट';

  @override
  String get menuITdsForm26q => 'TDS फॉर्म 26Q';

  @override
  String get menuIFinalReport => 'अंतिम रिपोर्ट';

  @override
  String get menuIRcmRegister => 'RCM रजिस्टर';

  @override
  String get menuITcsReport => 'TCS रिपोर्ट';

  @override
  String get menuIEmployee => 'कर्मचारी';

  @override
  String get menuIEmployeeKyc => 'कर्मचारी KYC अपडेट';

  @override
  String get menuISalaryDeduction => 'वेतन कटौती';

  @override
  String get menuIWeekOff => 'साप्ताहिक छुट्टी';

  @override
  String get menuIWeekOffCancel => 'साप्ताहिक छुट्टी रद्द';

  @override
  String get menuIHolidays => 'छुट्टियाँ';

  @override
  String get menuIDesignation => 'पद';

  @override
  String get menuIDepartment => 'विभाग';

  @override
  String get menuIShiftMaster => 'शिफ्ट मास्टर';

  @override
  String get menuIDailyAttendance => 'दैनिक हाज़िरी';

  @override
  String get menuILeaveApplication => 'छुट्टी आवेदन';

  @override
  String get menuIAdvanceSalary => 'अग्रिम वेतन (उपाड़)';

  @override
  String get menuILoanIssue => 'ऋण जारी';

  @override
  String get menuILoanReceipt => 'ऋण वसूली';

  @override
  String get menuIMonthlySalary => 'मासिक वेतन';

  @override
  String get menuIStipend => 'वजीफ़ा';

  @override
  String get menuISalaryPayment => 'वेतन भुगतान';

  @override
  String get menuIStipendPayment => 'वजीफ़ा भुगतान';

  @override
  String get menuIIncentive => 'प्रोत्साहन';

  @override
  String get menuIOtherDeduction => 'अन्य कटौती';

  @override
  String get menuIAdvanceLoanRequest => 'अग्रिम और ऋण अनुरोध';

  @override
  String get menuIMonthlyAttendanceRegister => 'मासिक हाज़िरी रजिस्टर';

  @override
  String get menuIDayWiseAttendanceRegister => 'दिनवार हाज़िरी रजिस्टर';

  @override
  String get menuISalarySlipRegister => 'वेतन पर्ची रजिस्टर';

  @override
  String get menuIPtReport => 'PT रिपोर्ट';

  @override
  String get menuILeaveReport => 'छुट्टी रिपोर्ट';

  @override
  String get menuIMenuLogSessionReport => 'मेनू लॉग सत्र रिपोर्ट';

  @override
  String get menuIPayrollParameter => 'वेतन पैरामीटर';

  @override
  String get menuIDeviceSettings => 'डिवाइस सेटिंग';

  @override
  String get menuIBarcodePrint => 'बारकोड प्रिंट';

  @override
  String get menuIBarcodeSearch => 'बारकोड खोज';

  @override
  String get menuIBarcodeDesignImage => 'बारकोड/डिज़ाइन फ़ोटो';

  @override
  String get menuIRateUpdation => 'दर अपडेट';

  @override
  String get menuIImageCatalogue => 'फ़ोटो कैटलॉग';

  @override
  String get menuISalesDiscountMaster => 'बिक्री छूट मास्टर';

  @override
  String get menuISalesDiscountDesignWise => 'डिज़ाइन-वार बिक्री छूट';

  @override
  String get menuISalesmanCommission => 'सेल्समैन कमीशन';

  @override
  String get menuIDayClose => 'दिन बंद';

  @override
  String get menuISms => 'SMS';

  @override
  String get menuIEmail => 'ईमेल';

  @override
  String get menuIBulkMessenger => 'बल्क मैसेंजर';

  @override
  String get menuILogHistoryReport => 'लॉग इतिहास रिपोर्ट';

  @override
  String get menuIOutstandingAdj => 'बकाया समायोजन';

  @override
  String get menuIResetPhysicalStock => 'भौतिक स्टॉक रीसेट';

  @override
  String get menuIPhysicalStockVerification => 'भौतिक स्टॉक सत्यापन';

  @override
  String get menuIMerge => 'मर्ज';

  @override
  String get menuISalesStockLedgerDiff => 'बिक्री स्टॉक खाता अंतर';

  @override
  String get menuINoteReport => 'नोट रिपोर्ट';

  @override
  String get menuIEInvoiceUpload => 'ई-इनवॉइस अपलोड';

  @override
  String get menuIEWayBillUpload => 'ई-वे बिल अपलोड';

  @override
  String get menuIAutoOutstandingReminder => 'स्वतः बकाया याद';

  @override
  String get menuIUsers => 'यूज़र';

  @override
  String get menuIUserGroup => 'यूज़र समूह';

  @override
  String get menuICurrentDateSetting => 'वर्तमान तिथि सेटिंग';

  @override
  String get menuIDataLockTillDate => 'तिथि तक डेटा लॉक';

  @override
  String get menuIMyDevices => 'मेरे डिवाइस';

  @override
  String get menuILedgerStockPosting => 'खाता और स्टॉक पोस्टिंग';

  @override
  String get menuIReportType => 'रिपोर्ट प्रकार';

  @override
  String get menuIUserParameter => 'यूज़र पैरामीटर';

  @override
  String get menuIBalanceTransfer => 'शेष अंतरण';

  @override
  String get menuIDatabaseBackup => 'डेटाबेस बैकअप';

  @override
  String get menuISoftwareUpdate => 'सॉफ़्टवेयर अपडेट';

  @override
  String get menuIDbUpdates => 'DB अपडेट';

  @override
  String get menuIScheduleBackup => 'बैकअप समय तय करें';

  @override
  String get menuIExportVouchersPdf => 'वाउचर PDF में निकालें';

  @override
  String get menuIEmployeeDepartment => 'विभाग';

  @override
  String get menuISensitiveChanges => 'संवेदनशील बदलाव';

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
  String get menuITransporterMaster => 'ट्रांसपोर्टर मास्टर';

  @override
  String get menuIStockTransfer => 'स्टॉक ट्रांसफर';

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
      'इस व्यवसाय की अपनी सूची। प्रविष्टि हटाने के बजाय संग्रहित करें, ताकि पुराने दस्तावेज़ों में उसका मान बना रहे।';

  @override
  String get listsName => 'नाम';

  @override
  String get listsCode => 'कोड';

  @override
  String get listsNote => 'टिप्पणी';

  @override
  String get listsNewEntry => 'नई प्रविष्टि';

  @override
  String listsShowArchived(String n) {
    return 'संग्रहित दिखाएँ ($n)';
  }

  @override
  String listsEntries(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n प्रविष्टियाँ',
      one: '$n प्रविष्टि',
    );
    return '$_temp0';
  }

  @override
  String get listsArchive => 'संग्रहित करें';

  @override
  String get listsRestore => 'वापस लाएँ';

  @override
  String get listsNoMatch => 'खोज से कोई प्रविष्टि मेल नहीं खाती।';

  @override
  String get listsEmpty =>
      'इस सूची में अभी कुछ नहीं है। पहली प्रविष्टि ऊपर की पंक्ति में लिखें।';

  @override
  String get listsEmptyReadOnly => 'इस सूची में अभी कुछ नहीं है।';

  @override
  String get listsOtherLists => 'सूचियाँ';

  @override
  String get listsErrorsLookupTaken =>
      'इस सूची में इस नाम की प्रविष्टि पहले से है।';

  @override
  String get listsErrorsEndBeforeStart => 'समाप्ति तिथि आरंभ तिथि से पहले है।';

  @override
  String get limitsTitle => 'न्यूनतम और अधिकतम स्टॉक';

  @override
  String get limitsSubtitle =>
      'तय करें कि हर माल का स्टॉक गोदाम में कम से कम और ज़्यादा से ज़्यादा कितना रहे। न्यूनतम से नीचे वाले माल पर निशान लगता है, ताकि पता चले क्या मँगाना है।';

  @override
  String get limitsWarehouse => 'गोदाम';

  @override
  String limitsOnlyBelow(String n) {
    return 'केवल न्यूनतम से नीचे ($n)';
  }

  @override
  String limitsSaved(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n पंक्तियाँ सहेजी गईं',
      one: '$n पंक्ति सहेजी गई',
    );
    return '$_temp0';
  }

  @override
  String limitsSaveN(String n) {
    return '$n बदली पंक्तियाँ सहेजें';
  }

  @override
  String get limitsItem => 'माल';

  @override
  String get limitsInStock => 'स्टॉक में';

  @override
  String get limitsMin => 'न्यूनतम';

  @override
  String get limitsMax => 'अधिकतम';

  @override
  String get limitsToOrder => 'मँगाना है';

  @override
  String get limitsBelow => 'न्यूनतम से नीचे';

  @override
  String get limitsNoMatch => 'कोई माल मेल नहीं खाता।';

  @override
  String get limitsEmpty =>
      'अभी कोई माल नहीं है। पहले माल या स्टाइल जोड़ें, फिर यहाँ सीमा तय करें।';

  @override
  String get limitsErrorsMaxBelowMin => 'अधिकतम, न्यूनतम से कम नहीं हो सकता।';

  @override
  String get billReceiptTitleReceivable => 'बिल अनुसार रसीद';

  @override
  String get billReceiptTitlePayable => 'बिल अनुसार भुगतान';

  @override
  String get billReceiptSubtitleReceivable =>
      'प्राप्त रकम दर्ज करें और चुनें कि वह किन बिलों का भुगतान है। बची रकम खाते में रहती है और सबसे पुराने बिल चुकाती है।';

  @override
  String get billReceiptSubtitlePayable =>
      'आपूर्तिकर्ता को दिया भुगतान दर्ज करें और चुनें कि वह किन बिलों का है। बची रकम खाते में रहती है और सबसे पुराने बिल चुकाती है।';

  @override
  String get billReceiptTabReceipt => 'रसीद';

  @override
  String get billReceiptTabPayment => 'भुगतान';

  @override
  String get billReceiptCustomer => 'ग्राहक';

  @override
  String get billReceiptSupplier => 'आपूर्तिकर्ता';

  @override
  String get billReceiptChoose => 'पक्ष चुनें';

  @override
  String get billReceiptAccount => 'नकद या बैंक खाता';

  @override
  String get billReceiptAmountReceived => 'प्राप्त रकम';

  @override
  String get billReceiptAmountPaid => 'दी गई रकम';

  @override
  String get billReceiptReference => 'संदर्भ (चेक, UPI आईडी)';

  @override
  String get billReceiptOpenBills => 'बकाया बिल';

  @override
  String billReceiptAdvance(String amount) {
    return 'पहले से खाते में: $amount';
  }

  @override
  String get billReceiptFillOldest => 'सबसे पुराने से भरें';

  @override
  String get billReceiptClear => 'साफ़ करें';

  @override
  String get billReceiptBill => 'बिल';

  @override
  String get billReceiptDueOn => 'देय तिथि';

  @override
  String get billReceiptPending => 'बकाया';

  @override
  String get billReceiptPayNow => 'अभी चुकाएँ';

  @override
  String billReceiptLate(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n दिन देर',
      one: '$n दिन देर',
    );
    return '$_temp0';
  }

  @override
  String get billReceiptNoBills => 'इस पक्ष का कोई बकाया बिल नहीं है।';

  @override
  String get billReceiptOnBills => 'बिलों पर';

  @override
  String get billReceiptOnAccount => 'खाते में';

  @override
  String get billReceiptSaveReceipt => 'रसीद सहेजें';

  @override
  String get billReceiptSavePayment => 'भुगतान सहेजें';

  @override
  String billReceiptSaved(String number) {
    return '$number के रूप में सहेजा गया';
  }

  @override
  String get billReceiptErrorsOverAllocated =>
      'बिलों की कुल रकम दी गई रकम से ज़्यादा है।';

  @override
  String get billReceiptErrorsBillNotOpen =>
      'इनमें से एक बिल अब बकाया नहीं है। पेज दोबारा खोलकर फिर कोशिश करें।';

  @override
  String get billReceiptErrorsOverBill => 'एक रकम बिल के बकाया से ज़्यादा है।';

  @override
  String get billReceiptErrorsAmountRequired => 'रकम दर्ज करें।';

  @override
  String get billReceiptErrorsBillTwice => 'एक ही बिल दो बार दिया गया है।';

  @override
  String get gstjvTitle => 'जीएसटी जर्नल वाउचर';

  @override
  String get gstjvSubtitle =>
      'जीएसटी को अलग से समायोजित करें: क्रेडिट से कर चुकाएँ, क्रेडिट उलटें या लें, या देय कर बढ़ाएँ या घटाएँ। इसमें माल या पार्टी का बिल नहीं होता।';

  @override
  String get gstjvTax => 'कर';

  @override
  String get gstjvCreditAvailable => 'उपलब्ध क्रेडिट';

  @override
  String get gstjvLiabilityOwed => 'देय कर';

  @override
  String get gstjvHeadCgst => 'सीजीएसटी';

  @override
  String get gstjvHeadSgst => 'एसजीएसटी';

  @override
  String get gstjvHeadIgst => 'आईजीएसटी';

  @override
  String get gstjvHeadCess => 'उपकर';

  @override
  String get gstjvKind => 'क्या समायोजित कर रहे हैं';

  @override
  String get gstjvKindsSetoff => 'क्रेडिट से कर चुकाएँ';

  @override
  String get gstjvKindsItcReverse => 'इनपुट क्रेडिट उलटें';

  @override
  String get gstjvKindsItcClaim => 'इनपुट क्रेडिट लें';

  @override
  String get gstjvKindsLiabilityAdd => 'देय कर बढ़ाएँ';

  @override
  String get gstjvKindsLiabilityCut => 'देय कर घटाएँ';

  @override
  String get gstjvHelpSetoff =>
      'इनपुट क्रेडिट से आउटपुट कर चुकाता है। आईजीएसटी क्रेडिट आईजीएसटी, सीजीएसटी और एसजीएसटी चुकाता है; सीजीएसटी और एसजीएसटी क्रेडिट अपना कर और आईजीएसटी चुकाते हैं।';

  @override
  String get gstjvHelpItcReverse =>
      'इनपुट कर खातों से क्रेडिट वापस निकालता है, जैसे अवरुद्ध क्रेडिट या खोए माल का क्रेडिट। दूसरा पक्ष आपके चुने खाते में जाता है।';

  @override
  String get gstjvHelpItcClaim =>
      'इनपुट कर खातों में क्रेडिट जोड़ता है, जैसे पिछले महीने छूटा क्रेडिट। दूसरा पक्ष आपके चुने खाते से आता है।';

  @override
  String get gstjvHelpLiabilityAdd =>
      'देय कर बढ़ाता है, जैसे रिवर्स चार्ज या माँग पर कर। दूसरा पक्ष आपके चुने खाते में डाला जाता है।';

  @override
  String get gstjvHelpLiabilityCut =>
      'देय कर घटाता है, जैसे केवल-कर क्रेडिट नोट। दूसरा पक्ष आपके चुने खाते में जाता है।';

  @override
  String get gstjvPay => 'चुकाने वाला कर';

  @override
  String get gstjvUsing => 'उपयोग का क्रेडिट';

  @override
  String get gstjvAmount => 'राशि';

  @override
  String get gstjvAddRow => 'पंक्ति जोड़ें';

  @override
  String get gstjvRemoveRow => 'यह पंक्ति हटाएँ';

  @override
  String get gstjvCounter => 'प्रविष्टि का दूसरा पक्ष';

  @override
  String get gstjvChooseCounter => 'खाता चुनें';

  @override
  String get gstjvPost => 'वाउचर दर्ज करें';

  @override
  String gstjvPosted(String number) {
    return 'दर्ज किया गया $number';
  }

  @override
  String get gstjvErrorsSetoffNotAllowed =>
      'वह क्रेडिट उस कर को नहीं चुका सकता।';

  @override
  String get gstjvErrorsAmountRequired => 'राशि लिखें।';

  @override
  String get gstjvErrorsCounterAccountRequired =>
      'प्रविष्टि के दूसरे पक्ष का खाता चुनें।';

  @override
  String get gstjvErrorsInvalidAmount => 'सही राशि लिखें।';

  @override
  String get deliveryOrdersTitle => 'डिलीवरी ऑर्डर';

  @override
  String get deliveryOrdersSubtitle =>
      'गोदाम को बताएँ कि क्या भेजना है। चालान बनने तक कोई स्टॉक नहीं हिलता।';

  @override
  String get deliveryOrdersNew => 'नया डिलीवरी ऑर्डर';

  @override
  String get deliveryOrdersDate => 'तारीख';

  @override
  String get deliveryOrdersNumber => 'क्रमांक';

  @override
  String get deliveryOrdersCustomer => 'ग्राहक';

  @override
  String get deliveryOrdersStatusLabel => 'स्थिति';

  @override
  String get deliveryOrdersPieces => 'नग';

  @override
  String get deliveryOrdersSent => 'भेजा';

  @override
  String get deliveryOrdersBilled => 'बिल बना';

  @override
  String get deliveryOrdersEmpty => 'अभी कोई डिलीवरी ऑर्डर नहीं।';

  @override
  String get deliveryOrdersStatusOpen => 'खुला';

  @override
  String get deliveryOrdersStatusClosed => 'बंद';

  @override
  String get deliveryOrdersStatusCancelled => 'रद्द';

  @override
  String get deliveryOrdersDeliverBy => 'तक पहुँचाएँ';

  @override
  String get deliveryOrdersTransporter => 'ट्रांसपोर्टर';

  @override
  String get deliveryOrdersItem => 'वस्तु';

  @override
  String get deliveryOrdersQty => 'मात्रा';

  @override
  String get deliveryOrdersChooseItem => 'वस्तु चुनें';

  @override
  String get deliveryOrdersRemoveLine => 'यह पंक्ति हटाएँ';

  @override
  String get deliveryOrdersSave => 'डिलीवरी ऑर्डर सहेजें';

  @override
  String deliveryOrdersFromOrder(String number) {
    return 'बिक्री ऑर्डर $number के विरुद्ध';
  }

  @override
  String deliveryOrdersFromDeliveryOrder(String number) {
    return 'डिलीवरी ऑर्डर $number के विरुद्ध';
  }

  @override
  String get deliveryOrdersFromOrderButton => 'डिलीवरी ऑर्डर';

  @override
  String get deliveryOrdersOrdered => 'ऑर्डर';

  @override
  String get deliveryOrdersToSend => 'अभी भेजना बाकी';

  @override
  String get deliveryOrdersNotBilled => 'अभी बिल नहीं बना';

  @override
  String get deliveryOrdersChallans => 'बने चालान';

  @override
  String get deliveryOrdersNoChallans => 'अभी कोई चालान नहीं बना।';

  @override
  String get deliveryOrdersMakeChallan => 'चालान बनाएँ';

  @override
  String get deliveryOrdersClose => 'ऑर्डर बंद करें';

  @override
  String get deliveryOrdersCancel => 'ऑर्डर रद्द करें';

  @override
  String deliveryOrdersDeliverByOn(String date) {
    return '$date तक पहुँचाना है';
  }

  @override
  String get deliveryOrdersErrorsOverDelivery =>
      'यह बिक्री ऑर्डर में पहुँचाने को बचे माल से अधिक है।';

  @override
  String get deliveryOrdersErrorsOverDispatch =>
      'यह इस डिलीवरी ऑर्डर में भेजने को बचे माल से अधिक है।';

  @override
  String get deliveryOrdersErrorsDeliveryOrderNotOpen =>
      'यह डिलीवरी ऑर्डर बंद या रद्द है।';

  @override
  String get deliveryOrdersErrorsDeliveryOrderHasDispatch =>
      'इस ऑर्डर के विरुद्ध माल जा चुका है, इसलिए इसे रद्द नहीं किया जा सकता। इसके बजाय बंद करें।';

  @override
  String get deliveryOrdersErrorsDeliveryOrderCustomerMismatch =>
      'यह डिलीवरी ऑर्डर किसी दूसरे ग्राहक का है।';

  @override
  String get deliveryOrdersErrorsDeliveryOrderItemMismatch =>
      'वह वस्तु डिलीवरी ऑर्डर में नहीं है।';

  @override
  String get deliveryOrdersErrorsUnknownDeliveryOrderLine =>
      'डिलीवरी ऑर्डर की वह पंक्ति नहीं मिली।';

  @override
  String get loanRequestsTitle => 'अग्रिम और ऋण अनुरोध';

  @override
  String get loanRequestsSubtitle =>
      'कर्मचारी की ओर से अग्रिम या ऋण माँगें। मंज़ूरी का अधिकार रखने वाले के मंज़ूर करने तक कुछ नहीं चुकाया जाता।';

  @override
  String get loanRequestsEmployee => 'कर्मचारी';

  @override
  String get loanRequestsChooseEmployee => 'कर्मचारी चुनें';

  @override
  String get loanRequestsKind => 'प्रकार';

  @override
  String get loanRequestsKindsAdvance => 'वेतन अग्रिम';

  @override
  String get loanRequestsKindsLoan => 'ऋण';

  @override
  String get loanRequestsAmount => 'राशि';

  @override
  String get loanRequestsInstalment => 'प्रति माह वसूली';

  @override
  String get loanRequestsReason => 'कारण';

  @override
  String get loanRequestsSend => 'अनुरोध भेजें';

  @override
  String get loanRequestsWaiting => 'निर्णय की प्रतीक्षा में';

  @override
  String get loanRequestsNonePending => 'कोई अनुरोध प्रतीक्षा में नहीं।';

  @override
  String get loanRequestsHistory => 'निर्णय हो चुके';

  @override
  String loanRequestsPerMonth(String amount) {
    return '$amount प्रति माह';
  }

  @override
  String get loanRequestsDecide => 'निर्णय लें';

  @override
  String get loanRequestsPaidFrom => 'यहाँ से चुकाएँ';

  @override
  String get loanRequestsNote => 'टिप्पणी';

  @override
  String get loanRequestsApprove => 'मंज़ूर करें और चुकाएँ';

  @override
  String get loanRequestsReject => 'अस्वीकार करें';

  @override
  String get loanRequestsStatusApproved => 'मंज़ूर';

  @override
  String get loanRequestsStatusRejected => 'अस्वीकृत';

  @override
  String get loanRequestsErrorsRequestAlreadyDecided =>
      'इस अनुरोध पर निर्णय हो चुका है।';

  @override
  String get loanRequestsErrorsPaymentDetailsRequired =>
      'चुकाने का खाता और तारीख चुनें।';

  @override
  String get stipendsTitle => 'वृत्तिका';

  @override
  String get stipendsSubtitle =>
      'प्रशिक्षु या अप्रेंटिस को मासिक वृत्तिका दें। प्रति व्यक्ति प्रति माह एक भुगतान, पीएफ या ईएसआई के बिना।';

  @override
  String get stipendsMonth => 'महीना';

  @override
  String get stipendsShow => 'दिखाएँ';

  @override
  String get stipendsEmployee => 'कर्मचारी';

  @override
  String get stipendsChooseEmployee => 'कर्मचारी चुनें';

  @override
  String get stipendsAmount => 'राशि';

  @override
  String get stipendsPaidFrom => 'यहाँ से चुकाएँ';

  @override
  String get stipendsRemarks => 'टिप्पणी';

  @override
  String get stipendsPay => 'वृत्तिका दें';

  @override
  String get stipendsCancel => 'रद्द करें';

  @override
  String get stipendsCancelled => 'रद्द';

  @override
  String get stipendsTotal => 'इस महीने चुकाया';

  @override
  String get stipendsEmpty => 'इस महीने कोई वृत्तिका नहीं चुकाई गई।';

  @override
  String get stipendsErrorsStipendAlreadyPaid =>
      'इस व्यक्ति को उस महीने की वृत्तिका पहले ही दी जा चुकी है। दोबारा देने के लिए पहले उसे रद्द करें।';

  @override
  String get rateUpdateTitle => 'दर अद्यतन';

  @override
  String get rateUpdateSubtitle =>
      'वस्तुओं के समूह की बिक्री दर, एमआरपी या खरीद दर एक साथ बदलें। पहले पूर्वावलोकन देखें; लागू करने तक कुछ नहीं बदलता।';

  @override
  String get rateUpdateWho => 'कौन सी वस्तुएँ';

  @override
  String get rateUpdateHow => 'क्या बदलना है';

  @override
  String get rateUpdateAny => 'कोई भी';

  @override
  String get rateUpdateBrand => 'ब्रांड';

  @override
  String get rateUpdateCategory => 'श्रेणी';

  @override
  String get rateUpdateSeason => 'सीज़न';

  @override
  String get rateUpdateStyle => 'स्टाइल';

  @override
  String get rateUpdateEverything =>
      'हर वस्तु (ब्रांड, श्रेणी, सीज़न या स्टाइल नहीं चुना)';

  @override
  String get rateUpdateField => 'दर';

  @override
  String get rateUpdateFieldsSaleRate => 'बिक्री दर';

  @override
  String get rateUpdateFieldsMrp => 'एमआरपी';

  @override
  String get rateUpdateFieldsPurchaseRate => 'खरीद दर';

  @override
  String get rateUpdateMode => 'बदलाव का तरीका';

  @override
  String get rateUpdateModesPercent => 'प्रतिशत';

  @override
  String get rateUpdateModesAmount => 'रुपये';

  @override
  String get rateUpdateModesSet => 'दर तय करें';

  @override
  String get rateUpdateValuePercent => 'प्रतिशत (छूट के लिए ऋण चिह्न)';

  @override
  String get rateUpdateValueAmount => 'रुपये (घटाने के लिए ऋण चिह्न)';

  @override
  String get rateUpdateValueSet => 'नई दर';

  @override
  String get rateUpdateRound => 'पूर्णांक';

  @override
  String get rateUpdateRounds1 => 'नज़दीकी रुपया';

  @override
  String get rateUpdateRounds5 => 'नज़दीकी 5';

  @override
  String get rateUpdateRounds10 => 'नज़दीकी 10';

  @override
  String get rateUpdateRoundsNone => 'कोई नहीं';

  @override
  String get rateUpdateRoundsEnds9 => 'अगली 9 पर खत्म होने वाली कीमत';

  @override
  String get rateUpdatePreview => 'पूर्वावलोकन';

  @override
  String get rateUpdateApply => 'बदलाव लागू करें';

  @override
  String rateUpdateSummary(String matched, String changed) {
    return '$matched वस्तुएँ मेल खाती हैं, $changed बदलेंगी।';
  }

  @override
  String rateUpdateApplied(String n) {
    return 'हो गया: $n वस्तुएँ बदलीं।';
  }

  @override
  String rateUpdateAboveMrp(String n) {
    return '$n एमआरपी से ऊपर चली जाएँगी, इसलिए लागू नहीं हो सकता।';
  }

  @override
  String get rateUpdateItem => 'वस्तु';

  @override
  String get rateUpdateWas => 'पहले';

  @override
  String get rateUpdateNow => 'अब';

  @override
  String get rateUpdateErrorsScopeRequired =>
      'ब्रांड, श्रेणी, सीज़न या स्टाइल चुनें, या हर वस्तु पर निशान लगाएँ।';

  @override
  String get rateUpdateErrorsInvalidValue => 'सही मान लिखें।';

  @override
  String get rateUpdateErrorsAboveMrp =>
      'कुछ बिक्री दरें एमआरपी से ऊपर चली जाएँगी। पहले एमआरपी बढ़ाएँ या छोटा बदलाव करें।';

  @override
  String get rateUpdateErrorsTooManyItems =>
      'यह 5,000 से अधिक वस्तुएँ हैं। दायरा घटाएँ।';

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
  String get barcodeSearchTitle => 'बारकोड खोज';

  @override
  String get barcodeSearchSubtitle =>
      'वस्तु, उसकी दरें और स्टॉक देखने के लिए बारकोड, एसकेयू या नाम का हिस्सा स्कैन या टाइप करें।';

  @override
  String get barcodeSearchScan => 'बारकोड, एसकेयू या नाम';

  @override
  String get barcodeSearchFind => 'खोजें';

  @override
  String get barcodeSearchItem => 'वस्तु';

  @override
  String get barcodeSearchBarcode => 'बारकोड';

  @override
  String get barcodeSearchSaleRate => 'बिक्री दर';

  @override
  String get barcodeSearchMrp => 'एमआरपी';

  @override
  String get barcodeSearchStock => 'स्टॉक में';

  @override
  String get barcodeSearchNone => 'कोई वस्तु नहीं मिली।';

  @override
  String get transfersTitle => 'स्टॉक ट्रांसफर';

  @override
  String get transfersSubtitle =>
      'गोदामों के बीच भेजा गया स्टॉक। यह अभी स्रोत से निकलता है और दूसरी ओर गिनती होने तक रास्ते में दिखता है।';

  @override
  String get transfersNew => 'नया ट्रांसफर';

  @override
  String get transfersDate => 'तारीख';

  @override
  String get transfersNumber => 'क्रमांक';

  @override
  String get transfersFrom => 'से';

  @override
  String get transfersTo => 'को';

  @override
  String get transfersStatusLabel => 'स्थिति';

  @override
  String get transfersSent => 'भेजा';

  @override
  String get transfersReceived => 'प्राप्त';

  @override
  String get transfersShort => 'कम';

  @override
  String get transfersEmpty => 'अभी कोई ट्रांसफर नहीं।';

  @override
  String get transfersStatusInTransit => 'रास्ते में';

  @override
  String get transfersStatusReceived => 'प्राप्त';

  @override
  String get transfersStatusCancelled => 'वापस बुलाया';

  @override
  String get transfersChooseWarehouse => 'गोदाम चुनें';

  @override
  String get transfersTransporter => 'ट्रांसपोर्टर';

  @override
  String get transfersVehicle => 'गाड़ी नंबर';

  @override
  String get transfersItem => 'वस्तु';

  @override
  String get transfersQty => 'मात्रा';

  @override
  String get transfersChooseItem => 'वस्तु चुनें';

  @override
  String get transfersRemoveLine => 'यह पंक्ति हटाएँ';

  @override
  String get transfersSend => 'स्टॉक भेजें';

  @override
  String get transfersReceive => 'स्टॉक प्राप्त करें';

  @override
  String get transfersCallBack => 'वापस बुलाएँ';

  @override
  String get transfersReceivedOnLabel => 'प्राप्ति की तारीख';

  @override
  String transfersReceivedOn(String date) {
    return '$date को प्राप्त';
  }

  @override
  String transfersShortNote(String n) {
    return '$n नग कम हैं। कमी दर्ज होती है और स्टॉक से निकल जाती है।';
  }

  @override
  String get transfersErrorsTransferNotInTransit =>
      'यह ट्रांसफर प्राप्त हो चुका है या वापस बुलाया जा चुका है।';

  @override
  String get transfersErrorsTransferAlreadyReceived =>
      'यह प्राप्त हो चुका है, इसलिए वापस नहीं बुलाया जा सकता।';

  @override
  String get transfersErrorsReceivedMoreThanSent =>
      'भेजे गए से ज़्यादा प्राप्त दर्ज है।';

  @override
  String get transfersErrorsReceivedBeforeSent =>
      'प्राप्ति की तारीख भेजने की तारीख से पहले है।';

  @override
  String get transfersErrorsReceiptLineMissing =>
      'हर पंक्ति की प्राप्त मात्रा लिखें।';

  @override
  String get transfersErrorsItemTwice => 'एक वस्तु सूची में दो बार है।';

  @override
  String get transfersErrorsUnknownWarehouse => 'दो सामान्य गोदाम चुनें।';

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
  String get booksTitle => 'खाता बही';

  @override
  String get booksSubtitle =>
      'नकद और बैंक का लेन-देन, किसी समूह का महीनेवार हाल, नकद और बैंक से हुआ खर्च, और पैसा कहाँ से आया और कहाँ गया।';

  @override
  String get booksCash => 'रोकड़ बही';

  @override
  String get booksBank => 'बैंक बही';

  @override
  String get booksGroup => 'समूह महीनेवार';

  @override
  String get booksExpense => 'नकद और बैंक खर्च';

  @override
  String get booksFlow => 'नकदी प्रवाह';

  @override
  String get booksShow => 'दिखाएँ';

  @override
  String get booksPickGroup => 'खाता समूह';

  @override
  String get booksOpening => 'प्रारंभिक शेष';

  @override
  String get booksReceipts => 'प्राप्तियाँ';

  @override
  String get booksPayments => 'भुगतान';

  @override
  String get booksClosing => 'अंतिम शेष';

  @override
  String get booksAccounts => 'खाते';

  @override
  String get booksByDay => 'दिनवार';

  @override
  String get booksMonth => 'महीना';

  @override
  String get booksDebit => 'नामे';

  @override
  String get booksCredit => 'जमा';

  @override
  String get booksExpenseAccount => 'व्यय खाता';

  @override
  String get booksVouchers => 'वाउचर';

  @override
  String get booksOtherSide => 'प्रविष्टि का दूसरा पक्ष';

  @override
  String get booksMoneyIn => 'आया पैसा';

  @override
  String get booksMoneyOut => 'गया पैसा';

  @override
  String get booksNet => 'शुद्ध';

  @override
  String get booksTotal => 'कुल';

  @override
  String get booksEmpty => 'इस अवधि में कुछ नहीं है।';

  @override
  String get booksNoAccounts => 'इस समूह में अभी कोई खाता नहीं है।';

  @override
  String get booksRcm => 'आरसीएम रजिस्टर';

  @override
  String get booksAdjust => 'बिल से बिल समायोजन';

  @override
  String get booksVoucher => 'वाउचर';

  @override
  String get booksBill => 'निपटाया गया बिल';

  @override
  String get booksParty => 'पक्ष';

  @override
  String get booksAmount => 'रकम';

  @override
  String get booksSupplier => 'आपूर्तिकर्ता';

  @override
  String get booksInvoice => 'आपूर्तिकर्ता का बिल';

  @override
  String get booksTaxable => 'कर योग्य';

  @override
  String get booksCgst => 'सीजीएसटी';

  @override
  String get booksSgst => 'एसजीएसटी / यूटीजीएसटी';

  @override
  String get booksIgst => 'आईजीएसटी';

  @override
  String get booksCess => 'उपकर';

  @override
  String get booksStatementLink =>
      'See the cash flow statement: operating, investing and financing';

  @override
  String get hubReportsTitle => 'रिपोर्ट';

  @override
  String get hubReportsSubtitle =>
      'हर रिपोर्ट एक जगह, उस सवाल के हिसाब से जिसका वह जवाब देती है।';

  @override
  String get hubMastersTitle => 'मास्टर';

  @override
  String get hubMastersSubtitle =>
      'वे रिकॉर्ड जिन पर हर बिल और वाउचर टिका है: आप क्या बेचते हैं, किससे लेन-देन करते हैं, दाम और नियम, स्टोर और काउंटर।';

  @override
  String get hubGroupsMerchandise => 'माल';

  @override
  String get hubGroupsParties => 'पार्टी और लोग';

  @override
  String get hubGroupsCommercial => 'दाम, ऑफ़र और टैक्स';

  @override
  String get hubGroupsOperational => 'स्टोर, काउंटर और नियम';

  @override
  String get hubGroupsSales => 'बिक्री';

  @override
  String get hubGroupsStock => 'स्टॉक';

  @override
  String get hubGroupsAccounts => 'खाता रिपोर्ट';

  @override
  String get hubGroupsTax => 'टैक्स और वैधानिक';

  @override
  String get hubGroupsAudit => 'जाँच और ऑडिट';

  @override
  String get hubGroupsCustom => 'आपकी अपनी रिपोर्ट';

  @override
  String get hubAboutMerchandise => 'डिज़ाइन, साइज़, रंग और फ़ोटो';

  @override
  String get hubAboutParties => 'ग्राहक, सप्लायर और हर खाता; कर्मचारी';

  @override
  String get hubAboutCommercial =>
      'चीज़ें किस दाम पर बिकती हैं और कौन सा GST लगता है';

  @override
  String get hubAboutOperational =>
      'स्टॉक कहाँ रहता है और काउंटर व नंबर कैसे चलते हैं';

  @override
  String get hubAboutSales => 'क्या बिका, कहाँ और किसे';

  @override
  String get hubAboutStock => 'शेल्फ़ पर क्या है और कितने दिन से पड़ा है';

  @override
  String get hubAboutAccounts => 'किसका कितना बकाया, मुनाफ़ा और खाते';

  @override
  String get hubAboutTax => 'GST रिटर्न, वेतन वैधानिक और टैक्स मूल्यह्रास';

  @override
  String get hubAboutAudit => 'देखने लायक गड़बड़ियाँ और किसने क्या बदला';

  @override
  String get hubAboutCustom => 'अपनी रिपोर्ट बनाएँ, सहेजें और समय तय करें';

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
  String get exchangeOpen => 'वापसी या बदली';

  @override
  String get exchangeTitle => 'इस बिल पर वापस आया माल';

  @override
  String exchangeTaking(num pieces, String number) {
    return '$number से $pieces पीस वापस';
  }

  @override
  String get exchangeCredit => 'क्रेडिट';

  @override
  String get exchangeAdd => 'इस बिल पर वापस लें';

  @override
  String exchangeCreditUsed(String number) {
    return '$number के बदले वापसी';
  }

  @override
  String exchangeCreditLeft(String amount) {
    return '$amount क्रेडिट बचा है; यह स्टोर क्रेडिट रहेगा।';
  }

  @override
  String exchangeDone(String number, String amount) {
    return 'वापसी $number ने इस बिल से $amount घटाए।';
  }

  @override
  String exchangeLeftCode(String amount) {
    return '$amount का स्टोर क्रेडिट बचा, कोड:';
  }

  @override
  String exchangeReceiptReturned(String number) {
    return 'वापस (बिल $number)';
  }

  @override
  String exchangeReceiptCredit(String amount, String code) {
    return 'स्टोर क्रेडिट $amount, कोड $code';
  }

  @override
  String get inwardTransporter => 'ट्रांसपोर्टर';

  @override
  String get inwardLrNumber => 'LR नंबर';

  @override
  String get inwardLrDate => 'LR तारीख';

  @override
  String get inwardMarkup => 'मार्क-अप %';

  @override
  String get inwardMarkupHint => 'लागत से MRP भरता है';

  @override
  String get inwardRounding => 'MRP को गोल करें';

  @override
  String get inwardRound1 => 'निकटतम रुपया';

  @override
  String get inwardRound9 => '9 पर खत्म (1,299)';

  @override
  String get inwardRound10 => 'अगले 10';

  @override
  String get inwardRound50 => 'अगले 50';

  @override
  String get inwardCost => 'लागत';

  @override
  String get inwardMrp => 'MRP';

  @override
  String get inwardMarkupCol => 'मार्क-अप';

  @override
  String get inwardMarkupTitle => 'लागत पर MRP, लागत का %';

  @override
  String get inwardMarginCol => 'मार्जिन';

  @override
  String get inwardMarginTitle => 'MRP से लागत तक कमी, MRP का %';

  @override
  String inwardTotals(String pieces, String value) {
    return '$pieces पीस, लागत $value';
  }

  @override
  String get inwardLastPurchases => 'पिछली खरीद';

  @override
  String get inwardPickLine => 'पहले की लागत देखने के लिए कोई लाइन चुनें।';

  @override
  String get inwardCurrentMrp => 'अभी का MRP';

  @override
  String get inwardInStock => 'स्टॉक में';

  @override
  String get inwardDate => 'तारीख';

  @override
  String get inwardNeverBought => 'पहले नहीं खरीदा।';

  @override
  String get inwardPrintLabels => 'इन पीस के लेबल छापें';

  @override
  String get inwardDocument => 'चालान';

  @override
  String get inwardState => 'राज्य';

  @override
  String get inwardTransport => 'ढुलाई';

  @override
  String get inwardSizeCurve => 'साइज़ के हिसाब से पीस';

  @override
  String get inwardTotalQty => 'पीस';

  @override
  String get inwardAtCost => 'लागत पर';

  @override
  String get inwardAvgMarkup => 'मार्क-अप';

  @override
  String get inwardSerials => 'Serial numbers, one for each piece';

  @override
  String get countsTitle => 'स्टॉक गिनती';

  @override
  String get countsSubtitle =>
      'बारकोड स्कैन करके स्टोर गिनें। अनुमोदक अंतर और उसका मूल्य देखता है, और मंज़ूरी से खाते ठीक होते हैं।';

  @override
  String get countsWholeStore => 'पूरा स्टोर';

  @override
  String get countsWhat => 'क्या गिनना है';

  @override
  String get countsByAll => 'स्टोर का सारा माल';

  @override
  String get countsByBrand => 'एक ब्रांड';

  @override
  String get countsByCategory => 'एक श्रेणी';

  @override
  String get countsByStyleId => 'एक डिज़ाइन';

  @override
  String get countsName => 'नाम';

  @override
  String get countsNamePlaceholder => 'जैसे कुर्ता दीवार';

  @override
  String get countsBlind =>
      'बिना देखे गिनती (गिनने वाले खाते के आँकड़े नहीं देखते)';

  @override
  String get countsBlindShort => 'बिना देखे गिनती';

  @override
  String get countsStart => 'गिनती शुरू करें';

  @override
  String get countsScanHere => 'बारकोड स्कैन करें';

  @override
  String get countsAdd => 'जोड़ें';

  @override
  String get countsScanHint =>
      'हर स्कैन एक पीस जोड़ता है। पाँच के लिए 5*बारकोड लिखें, या नीचे तालिका में गिनती लिखें।';

  @override
  String get countsOutOfScope => 'इस गिनती में नहीं था, जोड़ा';

  @override
  String get countsStatusCounting => 'गिनती चल रही है';

  @override
  String get countsStatusSubmitted => 'मंज़ूरी का इंतज़ार';

  @override
  String get countsStatusApproved => 'मंज़ूर, खाते ठीक किए';

  @override
  String get countsStatusCancelled => 'रद्द';

  @override
  String get countsJournal => 'स्टॉक समायोजन देखें';

  @override
  String get countsPiecesCounted => 'गिने गए पीस';

  @override
  String get countsItemsCounted => 'गिने गए आइटम';

  @override
  String get countsInBooks => 'खाते में';

  @override
  String get countsShort => 'कम (मूल्य)';

  @override
  String get countsExcess => 'अधिक (मूल्य)';

  @override
  String get countsNet => 'कुल अंतर';

  @override
  String get countsBlindNote =>
      'बिना देखे गिनती: जमा करने के बाद खाते के आँकड़े दिखेंगे।';

  @override
  String get countsSubmit => 'गिनती पूरी करें';

  @override
  String get countsReason => 'अंतर का कारण';

  @override
  String countsApproveAdjust(num n) {
    return 'मंज़ूर करें और $n आइटम ठीक करें';
  }

  @override
  String get countsApproveNone => 'मंज़ूर करें (कोई अंतर नहीं)';

  @override
  String get countsRecount => 'फिर से गिनने भेजें';

  @override
  String get countsWaitingApproval => 'मालिक या एडमिन अंतर मंज़ूर करते हैं।';

  @override
  String get countsCancelConfirm =>
      'यह गिनती रद्द करें? खातों में कुछ नहीं बदलेगा।';

  @override
  String get countsCancel => 'गिनती रद्द करें';

  @override
  String get countsOnlyDiff => 'केवल अंतर वाले आइटम दिखाएँ';

  @override
  String get countsItem => 'आइटम';

  @override
  String get countsCounted => 'गिना';

  @override
  String get countsDiff => 'अंतर';

  @override
  String get countsValue => 'मूल्य';

  @override
  String get countsNoDiff => 'खातों से कुछ अलग नहीं।';

  @override
  String get countsNumber => 'गिनती';

  @override
  String get countsStarted => 'शुरू';

  @override
  String get countsState => 'स्थिति';

  @override
  String get countsNone => 'अभी कोई गिनती नहीं।';

  @override
  String get countsErrorsCountClosed => 'यह गिनती अब खुली नहीं है।';

  @override
  String get countsErrorsCountNotSubmitted => 'पहले गिनती पूरी करें।';

  @override
  String get countsErrorsReasonRequired => 'अंतर का कारण लिखें।';

  @override
  String get countsErrorsUnknownBarcode => 'इस बारकोड का कोई आइटम नहीं।';

  @override
  String get countsErrorsNothingToCount => 'उस चुनाव से कोई माल मेल नहीं खाता।';

  @override
  String get countsErrorsUnknownWarehouse => 'स्टोर चुनें।';

  @override
  String get countsErrorsTooManyCodes =>
      'फ़ाइल में 5,000 से ज़्यादा अलग बारकोड हैं। उसे बाँटकर हिस्सों में आयात करें।';

  @override
  String get countsImportTitle => 'स्कैनर फ़ाइल आयात करें';

  @override
  String get countsImportHelp =>
      'हैंडहेल्ड स्कैनर की टेक्स्ट फ़ाइल: हर पंक्ति में एक बारकोड, या बारकोड और मात्रा (\"8901234567890,3\")। दोहराए बारकोड जुड़ जाते हैं।';

  @override
  String get countsImportMode => 'संख्याओं का क्या करें';

  @override
  String get countsImportAdd => 'जो गिना जा चुका है उसमें जोड़ें';

  @override
  String get countsImportReplace => 'इन बारकोड की गिनती बदलें';

  @override
  String get countsImportChoose => 'फ़ाइल चुनें';

  @override
  String get countsImportReading => 'पढ़ रहा है...';

  @override
  String get countsImportTooBig => 'यह फ़ाइल बहुत बड़ी है (2 एमबी से ज़्यादा)।';

  @override
  String countsImportDone(num matched, String pieces) {
    String _temp0 = intl.Intl.pluralLogic(
      matched,
      locale: localeName,
      other: '$matched माल गिने गए',
      one: '$matched माल गिना गया',
    );
    return '$_temp0, $pieces नग';
  }

  @override
  String countsImportExtra(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n माल इस गिनती की सूची में नहीं थे, जोड़े गए।',
      one: '$n माल इस गिनती की सूची में नहीं था, जोड़ा गया।',
    );
    return '$_temp0';
  }

  @override
  String countsImportUnknown(num n, String list) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n कोड कोई माल नहीं हैं: $list',
      one: '$n कोड कोई माल नहीं है: $list',
    );
    return '$_temp0';
  }

  @override
  String countsImportSkipped(num n, String list) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n पंक्तियाँ पढ़ी न जा सकीं (पंक्तियाँ $list)',
      one: '$n पंक्ति पढ़ी न जा सकी (पंक्ति $list)',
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
  String get stockTitle => 'स्टॉक सारांश';

  @override
  String stockSubtitle(String method) {
    return 'हर आइटम की मात्रा और मूल्य। मूल्यांकन: $method।';
  }

  @override
  String get stockMethodAverage => 'चल औसत';

  @override
  String get stockMethodFifo => 'फीफो (पहले आया, पहले गया)';

  @override
  String get stockWarehouse => 'गोदाम';

  @override
  String get stockAllWarehouses => 'सभी गोदाम';

  @override
  String get stockQty => 'मात्रा';

  @override
  String get stockRate => 'दर';

  @override
  String get stockValue => 'मूल्य';

  @override
  String get stockTotalValue => 'कुल स्टॉक मूल्य';

  @override
  String get stockBelowReorder => 'पुनः ऑर्डर स्तर से नीचे';

  @override
  String get stockReorderTitle => 'पुनः ऑर्डर करने वाले आइटम';

  @override
  String get stockReorderEmpty =>
      'कोई भी आइटम पुनः ऑर्डर स्तर से नीचे नहीं है।';

  @override
  String get stockSuggested => 'सुझाया गया ऑर्डर';

  @override
  String stockLedgerTitle(String item) {
    return 'स्टॉक खाता: $item';
  }

  @override
  String get stockIn => 'आवक';

  @override
  String get stockOut => 'जावक';

  @override
  String get stockSourceStockJournal => 'स्टॉक जर्नल';

  @override
  String get stockSourceGrn => 'माल प्राप्ति';

  @override
  String get stockSourcePurchaseBill => 'खरीद बिल';

  @override
  String get stockSourcePurchaseReturn => 'खरीद वापसी';

  @override
  String get stockNegativeWarning =>
      'किसी आइटम का स्टॉक शून्य से नीचे चला गया। कोई खरीद प्रविष्टि छूटी तो नहीं, जाँचें।';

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
  String get sjTitle => 'स्टॉक जर्नल';

  @override
  String get sjSubtitle =>
      'प्रारंभिक स्टॉक, गिनती के बाद समायोजन, गोदामों के बीच स्थानांतरण और खपत।';

  @override
  String get sjNew => 'नया स्टॉक जर्नल';

  @override
  String get sjKindsOpening => 'प्रारंभिक स्टॉक';

  @override
  String get sjKindsAdjustment => 'समायोजन';

  @override
  String get sjKindsTransfer => 'स्थानांतरण';

  @override
  String get sjKindsIssue => 'निर्गम / खपत';

  @override
  String get sjKindHintsOpening =>
      'खाते शुरू होने के समय का स्टॉक। मात्रा और लागत डालें।';

  @override
  String get sjKindHintsAdjustment =>
      'भौतिक गिनती के बाद स्टॉक ठीक करें: मात्रा जोड़ें या घटाएँ।';

  @override
  String get sjKindHintsTransfer =>
      'माल को उसकी मौजूदा लागत पर एक गोदाम से दूसरे में भेजें।';

  @override
  String get sjKindHintsIssue =>
      'व्यवसाय में खपत हुआ माल (नमूने, निजी उपयोग, उत्पादन)।';

  @override
  String get sjDirection => 'जोड़ें / घटाएँ';

  @override
  String get sjAdd => 'जोड़ें';

  @override
  String get sjRemove => 'घटाएँ';

  @override
  String get sjToWarehouse => 'किस गोदाम में';

  @override
  String get sjBatch => 'बैच';

  @override
  String get sjExpiry => 'एक्सपायरी';

  @override
  String get sjPost => 'स्टॉक जर्नल पोस्ट करें';

  @override
  String get sjErrorsRateRequired => 'प्रारंभिक स्टॉक की लागत दर डालें।';

  @override
  String get sjErrorsServiceHasNoStock => 'सेवाओं का स्टॉक नहीं होता।';

  @override
  String get sjErrorsTransferNeedsTwoWarehouses => 'दो अलग-अलग गोदाम चुनें।';

  @override
  String get sjErrorsBatchRequired =>
      'यह आइटम बैच ट्रैक करता है: बैच नंबर डालें।';

  @override
  String get sjErrorsQtyMustBePositive => 'मात्रा शून्य से अधिक होनी चाहिए।';

  @override
  String get purchaseSupplier => 'आपूर्तिकर्ता';

  @override
  String get purchaseChooseSupplier => 'आपूर्तिकर्ता चुनें…';

  @override
  String get purchaseItem => 'आइटम';

  @override
  String get purchaseChooseItem => 'आइटम चुनें…';

  @override
  String get purchaseQty => 'मात्रा';

  @override
  String get purchaseRate => 'दर';

  @override
  String get purchaseDiscount => 'छूट';

  @override
  String get purchaseGst => 'जीएसटी %';

  @override
  String get purchaseAmount => 'राशि';

  @override
  String get purchaseTaxable => 'कर योग्य मूल्य';

  @override
  String get purchaseTotal => 'कुल';

  @override
  String get purchaseStatus => 'स्थिति';

  @override
  String get purchaseStatusesOpen => 'खुला';

  @override
  String get purchaseStatusesPartial => 'आंशिक प्राप्त';

  @override
  String get purchaseStatusesReceived => 'प्राप्त';

  @override
  String get purchaseStatusesClosed => 'बंद';

  @override
  String get purchaseStatusesCancelled => 'रद्द';

  @override
  String get purchaseStatusesPosted => 'पोस्ट किया गया';

  @override
  String get purchaseStatusesBilled => 'बिल हो गया';

  @override
  String get purchaseOrdersTitle => 'खरीद ऑर्डर';

  @override
  String get purchaseOrdersSubtitle =>
      'आपूर्तिकर्ताओं से क्या मँगाया और कितना आया।';

  @override
  String get purchaseOrdersNew => 'नया खरीद ऑर्डर';

  @override
  String get purchaseOrdersExpectedOn => 'कब तक अपेक्षित';

  @override
  String get purchaseOrdersOrdered => 'ऑर्डर किया';

  @override
  String get purchaseOrdersReceived => 'प्राप्त';

  @override
  String get purchaseOrdersBilled => 'बिल किया';

  @override
  String get purchaseOrdersReceive => 'माल प्राप्त करें';

  @override
  String get purchaseOrdersBill => 'बिल दर्ज करें';

  @override
  String get purchaseOrdersClose => 'ऑर्डर बंद करें';

  @override
  String get purchaseReceiptsTitle => 'इनवर्ड चालान';

  @override
  String get purchaseReceiptsSubtitle =>
      'आया हुआ माल (जीआरएन)। प्राप्ति पर स्टॉक बढ़ता है; बिल बाद में आता है।';

  @override
  String get purchaseReceiptsNew => 'नया इनवर्ड चालान';

  @override
  String get purchaseReceiptsChallan => 'आपूर्तिकर्ता चालान नं.';

  @override
  String get purchaseReceiptsBill => 'बिल दर्ज करें';

  @override
  String purchaseReceiptsFromOrder(String number) {
    return 'ऑर्डर $number के विरुद्ध';
  }

  @override
  String get purchaseBillsTitle => 'खरीद बिल';

  @override
  String get purchaseBillsSubtitle =>
      'आपूर्तिकर्ताओं के इनवॉइस। हर बिल खरीद, इनपुट जीएसटी और आपूर्तिकर्ता के खाते में पोस्ट होता है।';

  @override
  String get purchaseBillsNew => 'नया खरीद बिल';

  @override
  String get purchaseBillsInvoiceNo => 'आपूर्तिकर्ता इनवॉइस नं.';

  @override
  String get purchaseBillsInvoiceDate => 'आपूर्तिकर्ता इनवॉइस तारीख';

  @override
  String get purchaseBillsPostingDate => 'पोस्टिंग तारीख';

  @override
  String get purchaseBillsDueOn => 'देय तारीख';

  @override
  String get purchaseBillsReverseCharge => 'रिवर्स चार्ज (कर हम भरेंगे)';

  @override
  String get purchaseBillsReturn => 'माल वापस करें';

  @override
  String get purchaseBillsReturned => 'वापस किया';

  @override
  String get purchaseBillsPost => 'बिल पोस्ट करें';

  @override
  String purchaseBillsRateWarning(String line) {
    return 'पंक्ति $line पर बिल की दर माल प्राप्ति से अलग है। स्टॉक प्राप्ति की दर पर ही रहेगा।';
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
  String get purchaseReturnsTitle => 'खरीद वापसी';

  @override
  String get purchaseReturnsSubtitle =>
      'आपूर्तिकर्ताओं को लौटाया गया माल (डेबिट नोट)।';

  @override
  String get purchaseReturnsNew => 'माल वापस करें';

  @override
  String get purchaseReturnsReason => 'कारण';

  @override
  String get purchaseReturnsPost => 'डेबिट नोट पोस्ट करें';

  @override
  String purchaseReturnsBillNo(String number) {
    return 'बिल $number के विरुद्ध';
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
      'विविध लेनदार के अंतर्गत कोई खाता चुनें।';

  @override
  String get purchaseErrorsUnknownSupplier => 'आपूर्तिकर्ता चुनें।';

  @override
  String get purchaseErrorsOverReceipt =>
      'यह ऑर्डर में बाकी मात्रा से ज़्यादा है।';

  @override
  String get purchaseErrorsOverBilling =>
      'यह प्राप्त और अभी तक बिल न हुई मात्रा से ज़्यादा है।';

  @override
  String get purchaseErrorsOverReturn =>
      'यह बिल की गई और अभी तक वापस न हुई मात्रा से ज़्यादा है।';

  @override
  String get purchaseErrorsDuplicateSupplierInvoice =>
      'यह आपूर्तिकर्ता इनवॉइस पहले ही दर्ज हो चुका है।';

  @override
  String get purchaseErrorsBillHasReturns =>
      'पहले इस बिल की वापसियाँ रद्द करें।';

  @override
  String get purchaseErrorsReceiptIsBilled =>
      'इस प्राप्ति का बिल बन चुका है; पहले बिल रद्द करें।';

  @override
  String get purchaseErrorsOrderHasReceipts =>
      'इस ऑर्डर पर माल आ चुका है; इसे बंद करें।';

  @override
  String get purchaseErrorsOrderNotOpen => 'यह ऑर्डर बंद है।';

  @override
  String get purchaseErrorsInvoiceAfterPostingDate =>
      'आपूर्तिकर्ता के इनवॉइस की तारीख पोस्टिंग तारीख के बाद नहीं हो सकती।';

  @override
  String get purchaseErrorsNoLines => 'कम से कम एक पंक्ति जोड़ें।';

  @override
  String get purchaseErrorsItemArchived => 'एक आइटम संग्रहीत है।';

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
  String get purchaseReadButton => 'बिल पढ़ें';

  @override
  String get purchaseReadHint =>
      'आपूर्तिकर्ता के बिल की फ़ोटो या PDF: फ़ॉर्म भर दिया जाएगा, आप जाँच लें।';

  @override
  String get purchaseReadReading => 'बिल पढ़ रहे हैं…';

  @override
  String get purchaseReadDone =>
      'बिल से भरा गया। सहेजने से पहले हर पंक्ति जाँच लें।';

  @override
  String purchaseReadUnmatched(String items) {
    return 'इनका आइटम चुनें: $items।';
  }

  @override
  String get purchaseReadDemo => 'अपने आप पढ़ना चालू नहीं है; कृपया बिल भरें।';

  @override
  String get purchaseReadNone => 'यह बिल पढ़ा नहीं जा सका; कृपया भरें।';

  @override
  String get inventorySettingsTitle => 'स्टॉक सेटिंग्स';

  @override
  String get inventorySettingsValuation => 'स्टॉक मूल्यांकन विधि';

  @override
  String get inventorySettingsValuationHint =>
      'निकले और बचे स्टॉक का मूल्य कैसे निकले। बदलने पर शुरुआत से पूरे स्टॉक का फिर से मूल्यांकन होगा।';

  @override
  String get inventorySettingsWarehouses => 'गोदाम';

  @override
  String get inventorySettingsAddWarehouse => 'गोदाम जोड़ें';

  @override
  String get inventorySettingsWarehouseName => 'गोदाम का नाम';

  @override
  String get inventorySettingsDefault => 'डिफ़ॉल्ट';

  @override
  String get inventorySettingsNameTaken => 'इस नाम का गोदाम पहले से मौजूद है।';

  @override
  String get salesCustomer => 'ग्राहक';

  @override
  String get salesChooseCustomer => 'ग्राहक चुनें…';

  @override
  String get salesPlaceOfSupply => 'आपूर्ति का स्थान';

  @override
  String get salesExport => 'निर्यात';

  @override
  String get salesSez => 'एसईज़ेड ग्राहक';

  @override
  String get salesLut => 'एलयूटी के तहत (बिना कर)';

  @override
  String get salesStatusesDelivered => 'डिलीवर हो गया';

  @override
  String get salesStatusesInvoiced => 'इनवॉइस हो गया';

  @override
  String get salesStatusesAccepted => 'स्वीकृत';

  @override
  String get salesStatusesDeclined => 'अस्वीकृत';

  @override
  String get salesStatusesConverted => 'बदला गया';

  @override
  String get salesStatusesExpired => 'समाप्त';

  @override
  String get salesOrdersTitle => 'बिक्री ऑर्डर';

  @override
  String get salesOrdersSubtitle =>
      'ग्राहकों ने क्या ऑर्डर किया और कितना भेजा गया।';

  @override
  String get salesOrdersNew => 'नया बिक्री ऑर्डर';

  @override
  String get salesOrdersDeliverBy => 'कब तक डिलीवरी';

  @override
  String get salesOrdersCustomerRef => 'ग्राहक का पीओ नं.';

  @override
  String get salesOrdersOrdered => 'ऑर्डर';

  @override
  String get salesOrdersDelivered => 'डिलीवर';

  @override
  String get salesOrdersInvoiced => 'इनवॉइस';

  @override
  String get salesOrdersDeliver => 'माल भेजें';

  @override
  String get salesOrdersInvoice => 'इनवॉइस बनाएँ';

  @override
  String get salesOrdersClose => 'ऑर्डर बंद करें';

  @override
  String get salesDeliveriesPackOverride => 'Send before packing';

  @override
  String get salesDeliveriesPackOverrideReason =>
      'Why is it going out before it is packed?';

  @override
  String get salesDeliveriesTitle => 'डिलीवरी चालान';

  @override
  String get salesDeliveriesSubtitle =>
      'इनवॉइस से पहले (या बिना) भेजा गया माल। डिलीवरी पर स्टॉक घटता है।';

  @override
  String get salesDeliveriesNew => 'नया डिलीवरी चालान';

  @override
  String get salesDeliveriesInvoice => 'इनवॉइस बनाएँ';

  @override
  String salesDeliveriesFromOrder(String number) {
    return 'ऑर्डर $number के विरुद्ध';
  }

  @override
  String get salesDeliveriesReason => 'कारण';

  @override
  String get salesDeliveriesValue => 'मूल्य';

  @override
  String get salesDeliveriesTransporter => 'ट्रांसपोर्टर';

  @override
  String get salesDeliveriesVehicleNo => 'वाहन सं.';

  @override
  String get salesDeliveriesPrint => 'चालान छापें (3 प्रतियाँ)';

  @override
  String salesDeliveriesInvoiceBy(String date) {
    return '$date तक इनवॉइस';
  }

  @override
  String salesDeliveriesReturnsMade(num count, String dates) {
    return 'माल $count बार वापस आया: $dates';
  }

  @override
  String get salesDeliveriesTakeBack => 'माल वापस लें';

  @override
  String get salesDeliveriesStillOut => 'अभी बाहर';

  @override
  String get salesDeliveriesCameBack => 'वापस आया';

  @override
  String get salesDeliveriesSaveReturn => 'वापसी सहेजें';

  @override
  String get salesDeliveriesNewApproval => 'नया अप्रूवल मेमो';

  @override
  String get salesDeliveriesReasonsSupply => 'आपूर्ति, इनवॉइस बाद में';

  @override
  String get salesDeliveriesReasonsApproval => 'अप्रूवल पर बिक्री';

  @override
  String get salesDeliveriesReasonsJobWork => 'जॉब वर्क';

  @override
  String get salesDeliveriesReasonsNotSupply =>
      'आपूर्ति नहीं (स्वयं उपयोग, मरम्मत)';

  @override
  String get salesDeliveriesReasonsLots => 'किस्तों में आपूर्ति';

  @override
  String get salesDeliveriesReasonsExhibition => 'प्रदर्शनी या मेला';

  @override
  String get salesDeliveriesReasonsOther => 'अन्य';

  @override
  String get salesDeliveriesReasonsSample => 'सैंपल';

  @override
  String get salesDeliveriesReasonHintsSupply =>
      'माल बिका; टैक्स इनवॉइस बाद में।';

  @override
  String get salesDeliveriesReasonHintsApproval =>
      'ग्राहक जो बिके वह रखता है। छह महीने में इनवॉइस बनाएँ या माल वापस लें।';

  @override
  String get salesDeliveriesReasonHintsJobWork =>
      'प्रोसेसिंग के लिए भेजा; माल वापस आएगा।';

  @override
  String get salesDeliveriesReasonHintsNotSupply =>
      'बिना बिक्री के माल जाता है, इसलिए टैक्स नहीं दिखता।';

  @override
  String get salesDeliveriesReasonHintsLots => 'एक आपूर्ति कई किस्तों में।';

  @override
  String get salesDeliveriesReasonHintsExhibition =>
      'प्रदर्शनी में दिखाया; न बिका माल वापस आएगा।';

  @override
  String get salesDeliveriesReasonHintsOther => 'माल का कोई अन्य आवागमन।';

  @override
  String get salesDeliveriesReasonHintsSample =>
      'दिखाने या आज़माने के लिए भेजा; बिक्री नहीं, इसलिए कर नहीं दिखता। जो न रखा जाए वह वापसी पर लौटता है।';

  @override
  String get salesInvoicesTitle => 'बिक्री इनवॉइस';

  @override
  String get salesInvoicesSubtitle =>
      'टैक्स इनवॉइस। हर इनवॉइस बिक्री, आउटपुट जीएसटी और ग्राहक के खाते में पोस्ट होता है।';

  @override
  String get salesInvoicesNew => 'नया इनवॉइस';

  @override
  String get salesInvoicesDueOn => 'देय तारीख';

  @override
  String get salesInvoicesPost => 'इनवॉइस सहेजें';

  @override
  String get salesInvoicesPrint => 'प्रिंट';

  @override
  String get salesInvoicesCreditNote => 'क्रेडिट नोट / वापसी';

  @override
  String get salesInvoicesReturned => 'वापस';

  @override
  String salesInvoicesWarningsCreditLimitExceeded(String detail) {
    return 'इससे ग्राहक अपनी क्रेडिट सीमा से ऊपर चला जाता है ($detail बकाया)।';
  }

  @override
  String salesInvoicesWarningsEwayBillRequired(String detail) {
    return '$detail का माल: भेजने से पहले ई-वे बिल ज़रूरी है।';
  }

  @override
  String salesInvoicesWarningsMissingHsn(String lineNo) {
    return 'पंक्ति $lineNo में एचएसएन कोड नहीं है; टैक्स इनवॉइस पर यह ज़रूरी है।';
  }

  @override
  String get salesInvoicesWarningsNegativeStock =>
      'कुछ स्टॉक शून्य से नीचे चला गया। कोई खरीद प्रविष्टि छूटी तो नहीं, जाँचें।';

  @override
  String salesInvoicesWarningsOverdueBills(String days) {
    return 'इस ग्राहक का एक बिल $days दिन से बकाया है।';
  }

  @override
  String get salesInvoicesPackingSlip => 'Packing slip';

  @override
  String get salesCreditNotesTitle => 'क्रेडिट नोट';

  @override
  String get salesCreditNotesSubtitle =>
      'बिक्री वापसी और बिक्री के बाद दाम में कमी।';

  @override
  String get salesCreditNotesNew => 'क्रेडिट नोट';

  @override
  String get salesCreditNotesReason => 'कारण';

  @override
  String get salesCreditNotesGoodsReturned => 'माल स्टॉक में वापस';

  @override
  String get salesCreditNotesPriceReduction =>
      'केवल दाम में कमी (माल वापस नहीं)';

  @override
  String get salesCreditNotesCreditRate => 'प्रति इकाई क्रेडिट';

  @override
  String get salesCreditNotesPost => 'क्रेडिट नोट पोस्ट करें';

  @override
  String salesCreditNotesAgainstInvoice(String number) {
    return 'इनवॉइस $number के विरुद्ध';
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
      'विविध देनदार के अंतर्गत कोई खाता चुनें।';

  @override
  String get salesErrorsUnknownCustomer => 'ग्राहक चुनें।';

  @override
  String get salesErrorsOverDelivery =>
      'यह ऑर्डर में बाकी मात्रा से ज़्यादा है।';

  @override
  String get salesErrorsOverInvoicing =>
      'यह डिलीवर और अभी तक इनवॉइस न हुई मात्रा से ज़्यादा है।';

  @override
  String get salesErrorsOverReturn => 'जितना बाहर है उससे अधिक वापस आ रहा है।';

  @override
  String get salesErrorsInvoiceHasCreditNotes =>
      'पहले इस इनवॉइस के क्रेडिट नोट रद्द करें।';

  @override
  String get salesErrorsDeliveryIsInvoiced =>
      'इस चालान का इनवॉइस बन चुका है; पहले इनवॉइस रद्द करें।';

  @override
  String get salesErrorsOrderHasDeliveries =>
      'इस ऑर्डर पर माल जा चुका है; इसे बंद करें।';

  @override
  String get salesErrorsCancelIrnFirst => 'पहले ई-इनवॉइस (आईआरएन) रद्द करें।';

  @override
  String get salesErrorsCreditAboveInvoiceRate =>
      'क्रेडिट इनवॉइस की दर से ज़्यादा नहीं हो सकता।';

  @override
  String get salesErrorsRateRequired => 'प्रति इकाई क्रेडिट डालें।';

  @override
  String get salesErrorsQuotationNotOpen =>
      'यह कोटेशन पहले ही बदला या बंद किया जा चुका है।';

  @override
  String get salesErrorsQuotationConverted =>
      'यह कोटेशन बदला जा चुका है; पहले उससे बना ऑर्डर या इनवॉइस रद्द करें।';

  @override
  String get salesErrorsQuotationCustomerMismatch =>
      'यह कोटेशन किसी दूसरे ग्राहक का है।';

  @override
  String get salesErrorsValidUntilBeforeDate =>
      '“कब तक मान्य” कोटेशन की तारीख से पहले नहीं हो सकता।';

  @override
  String get salesErrorsCancelEwbFirst => 'पहले ई-वे बिल रद्द करें।';

  @override
  String get salesErrorsGstr1FiledForPeriod =>
      'इस महीने का GSTR-1 दाखिल हो चुका है। चालू महीने की तारीख डालें, या GST पोर्टल पर संशोधन करें।';

  @override
  String get salesErrorsAdvanceMoreThanTotal =>
      'अग्रिम कुल राशि से अधिक नहीं हो सकता।';

  @override
  String get salesErrorsDeliveryHasReturns =>
      'इस चालान पर माल वापस आया है, इसलिए रद्द नहीं हो सकता।';

  @override
  String get salesErrorsReturnBeforeChallan =>
      'वापसी की तिथि चालान की तिथि से पहले है।';

  @override
  String get salesErrorsDeliveryCancelled => 'यह चालान रद्द है।';

  @override
  String get salesErrorsUnknownDeliveryLine => 'यह लाइन इस चालान पर नहीं है।';

  @override
  String get salesErrorsCreditBlocked =>
      'यह बिक्री ग्राहक को क्रेडिट सीमा से ऊपर ले जाती है, और उनका खाता ब्लॉक पर है।';

  @override
  String get salesErrorsOverdueBlocked =>
      'इस ग्राहक का एक बिल अनुमत अवधि से अधिक बकाया है, और उनका खाता ब्लॉक पर है।';

  @override
  String get salesErrorsOverrideNotAllowed =>
      'केवल मालिक या एडमिन क्रेडिट ब्लॉक हटा सकते हैं।';

  @override
  String get salesErrorsNotAnAgent => 'दलाल या एजेंट चिह्नित खाता चुनें।';

  @override
  String get salesErrorsUnknownSalesman =>
      'अपने कर्मचारियों में से सेल्समैन चुनें।';

  @override
  String get salesErrorsUnknownOrder => 'वह ऑर्डर नहीं मिला।';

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
  String get salesQuotationsTitle => 'कोटेशन';

  @override
  String get salesQuotationsSubtitle =>
      'ग्राहकों के लिए भाव। बदलने तक स्टॉक या खातों पर कोई असर नहीं।';

  @override
  String get salesQuotationsNew => 'नया कोटेशन';

  @override
  String get salesQuotationsSave => 'कोटेशन सहेजें';

  @override
  String get salesQuotationsValidUntil => 'कब तक मान्य';

  @override
  String get salesQuotationsToOrder => 'ऑर्डर बनाएँ';

  @override
  String get salesQuotationsToInvoice => 'इनवॉइस बनाएँ';

  @override
  String get salesQuotationsAccept => 'स्वीकृत करें';

  @override
  String get salesQuotationsDecline => 'अस्वीकृत करें';

  @override
  String get salesQuotationsPrint => 'प्रिंट / PDF';

  @override
  String salesQuotationsConvertedTo(String kind) {
    String _temp0 = intl.Intl.selectLogic(kind, {
      'order': 'ऑर्डर',
      'other': 'इनवॉइस',
    });
    return '$_temp0 में बदला गया';
  }

  @override
  String salesQuotationsFromQuotation(String number) {
    return 'कोटेशन $number से';
  }

  @override
  String get salesQuotationsTerms => 'शर्तें';

  @override
  String get salesProformasTitle => 'प्रोफ़ॉर्मा इनवॉइस';

  @override
  String get salesProformasSubtitle =>
      'माल भेजने से पहले भुगतान या अग्रिम माँगें। इनवॉइस तक टैक्स या स्टॉक पर असर नहीं।';

  @override
  String get salesProformasNew => 'नया प्रोफ़ॉर्मा इनवॉइस';

  @override
  String get salesProformasSave => 'प्रोफ़ॉर्मा सहेजें';

  @override
  String get salesProformasAdvanceDue => 'माँगा गया अग्रिम';

  @override
  String get salesProformasAdvanceHint => 'पूरी राशि माँगने के लिए खाली छोड़ें';

  @override
  String get salesApprovalsTitle => 'अप्रूवल पर माल';

  @override
  String get salesApprovalsSubtitle =>
      'जिन अप्रूवल मेमो का माल अभी ग्राहक के पास है। न बिका माल वापस लें; बाकी का छह महीने में इनवॉइस बनाएँ।';

  @override
  String salesApprovalsSummary(num count, String value) {
    return '$count मेमो खुले, मूल्य $value';
  }

  @override
  String get salesApprovalsDaysOut => 'बाहर दिन';

  @override
  String salesApprovalsDaysLeft(num days) {
    return '$days दिन बाकी';
  }

  @override
  String get salesApprovalsEmpty => 'अप्रूवल पर कोई माल बाहर नहीं।';

  @override
  String get salesOverrideCredit => 'अनुमति देकर सहेजें';

  @override
  String get salesSamplesTitle => 'बाहर गए सैंपल';

  @override
  String get salesSamplesSubtitle =>
      'पार्टियों को भेजे गए सैंपल जो अभी वापस नहीं आए। ये बिक्री नहीं हैं और इन पर कर नहीं लगता। जो न रखा जाए उसे वापस लें।';

  @override
  String salesSamplesSummary(num count, String pieces) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count चालान',
      one: '$count चालान',
    );
    return '$_temp0 में $pieces नग अभी बाहर';
  }

  @override
  String get salesSamplesNew => 'नया सैंपल चालान';

  @override
  String get salesSamplesEmpty => 'कोई सैंपल बाहर नहीं है।';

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
  String get einvoiceTitle => 'ई-इनवॉइस';

  @override
  String get einvoiceStatusNotRequired => 'ज़रूरी नहीं';

  @override
  String get einvoiceStatusPending => 'आईआरएन बाकी';

  @override
  String get einvoiceStatusGenerated => 'आईआरएन बन गया';

  @override
  String get einvoiceStatusCancelled => 'आईआरएन रद्द';

  @override
  String get einvoiceStatusFailed => 'आईआरएन विफल';

  @override
  String get einvoiceGenerate => 'आईआरएन बनाएँ';

  @override
  String get einvoiceCancel => 'आईआरएन रद्द करें';

  @override
  String get einvoiceCancelHint =>
      'आईआरएन बनने के 24 घंटे के भीतर ही रद्द किया जा सकता है।';

  @override
  String get einvoiceReasons1 => 'डुप्लीकेट';

  @override
  String get einvoiceReasons2 => 'डेटा प्रविष्टि की गलती';

  @override
  String get einvoiceReasons3 => 'ऑर्डर रद्द';

  @override
  String get einvoiceReasons4 => 'अन्य';

  @override
  String get einvoiceRemark => 'टिप्पणी';

  @override
  String get einvoiceIrn => 'आईआरएन';

  @override
  String get einvoiceAckNo => 'पावती नं.';

  @override
  String get einvoiceAckDate => 'पावती तारीख';

  @override
  String get einvoiceSimulator =>
      'परीक्षण मोड: जीएसटी प्रदाता जुड़ने तक आईआरएन अंतर्निहित सिम्युलेटर से आते हैं।';

  @override
  String get einvoiceErrorsEinvoiceBuyerGstinRequired =>
      'ग्राहक का जीएसटीआईएन नहीं है; ई-इनवॉइस केवल पंजीकृत खरीदारों और निर्यात के लिए है।';

  @override
  String get einvoiceErrorsEinvoiceInvalidDocNumber =>
      'इनवॉइस नंबर आईआरपी के लिए मान्य नहीं है।';

  @override
  String get einvoiceErrorsEinvoiceInvalidPincode =>
      'ग्राहक और अपनी शाखा का मान्य पिन कोड जोड़ें।';

  @override
  String get einvoiceErrorsEinvoiceAddressRequired =>
      'ग्राहक और अपनी शाखा का पता जोड़ें।';

  @override
  String get einvoiceErrorsEinvoiceInvalidHsn =>
      'हर आइटम का एचएसएन कोड ज़रूरी है।';

  @override
  String get einvoiceErrorsEinvoiceTotalsMismatch => 'योग मेल नहीं खाते।';

  @override
  String get einvoiceErrorsBranchGstinRequired =>
      'पहले अपनी शाखा का जीएसटीआईएन जोड़ें।';

  @override
  String get einvoiceErrorsDuplicateIrn => 'आईआरपी में यह इनवॉइस पहले से है।';

  @override
  String get einvoiceErrorsIrnCancelWindowPassed =>
      'इस आईआरएन को रद्द करने के 24 घंटे बीत चुके हैं। इसके बजाय क्रेडिट नोट जारी करें।';

  @override
  String get einvoiceErrorsIrnAlreadyGenerated => 'आईआरएन पहले ही बन चुका है।';

  @override
  String get einvoiceErrorsCancelEwbFirst => 'पहले ई-वे बिल रद्द करें।';

  @override
  String get einvoiceErrorsProviderOutcomeUncertain =>
      'The provider may have accepted this request. Sending again is blocked. Check the submission review list and verify the provider status.';

  @override
  String get einvoiceErrorsProviderResourceAlreadyAccepted =>
      'The provider already accepted a different version of this operation. Reconcile its reference before trying another submission.';

  @override
  String get ewbTitle => 'ई-वे बिल';

  @override
  String get ewbGenerate => 'ई-वे बिल बनाएँ';

  @override
  String get ewbVehicleNo => 'वाहन नं.';

  @override
  String get ewbDistance => 'दूरी (किमी)';

  @override
  String get ewbNumber => 'ईडब्ल्यूबी नं.';

  @override
  String get ewbValidUpto => 'कब तक मान्य';

  @override
  String get ewbErrorsInvalidVehicleNo =>
      'यह वाहन नंबर जैसा नहीं लगता (जैसे MH12AB1234)।';

  @override
  String get ewbErrorsInvalidDistance => 'दूरी किमी में डालें।';

  @override
  String get ewbErrorsEwbExtensionWindow =>
      'ई-वे बिल समाप्त होने से 8 घंटे पहले से 8 घंटे बाद तक ही बढ़ाया जा सकता है।';

  @override
  String get ewbErrorsEwbCancelWindowPassed =>
      'इस ई-वे बिल को रद्द करने के 24 घंटे बीत चुके हैं।';

  @override
  String get ewbErrorsEwbExpired =>
      'यह ई-वे बिल समाप्त हो गया है; इसकी वैधता बढ़ाएँ।';

  @override
  String get ewbErrorsNoActiveEwb => 'इस इनवॉइस पर कोई चालू ई-वे बिल नहीं है।';

  @override
  String get ewbErrorsEwbAlreadyGenerated =>
      'इस इनवॉइस पर एक ई-वे बिल पहले से चालू है।';

  @override
  String get ewbErrorsInvalidPincode => '6 अंकों का पिन कोड डालें।';

  @override
  String get ewbErrorsProviderOutcomeUncertain =>
      'The provider may have accepted this request. Sending again is blocked. Check the submission review list and verify the provider status.';

  @override
  String get ewbErrorsProviderResourceAlreadyAccepted =>
      'The provider already accepted a different version of this operation. Reconcile its reference before trying another submission.';

  @override
  String get ewbStatusActive => 'चालू';

  @override
  String get ewbStatusCancelled => 'रद्द';

  @override
  String get ewbChangeVehicle => 'वाहन बदलें';

  @override
  String get ewbExtend => 'वैधता बढ़ाएँ';

  @override
  String get ewbCancel => 'ई-वे बिल रद्द करें';

  @override
  String get ewbNewVehicle => 'नया वाहन नं.';

  @override
  String get ewbCurrentPlace => 'अभी का स्थान';

  @override
  String get ewbCurrentPincode => 'अभी का पिन कोड';

  @override
  String get ewbRemainingKm => 'बची दूरी (कि.मी.)';

  @override
  String get ewbReason => 'कारण';

  @override
  String get ewbRemark => 'टिप्पणी';

  @override
  String get ewbSave => 'सहेजें';

  @override
  String get ewbExtendHint =>
      'ई-वे बिल समाप्त होने से 8 घंटे पहले से 8 घंटे बाद तक ही बढ़ाया जा सकता है।';

  @override
  String get ewbCancelHint =>
      'बनने के 24 घंटे के भीतर, अगर माल चला न हो, तभी रद्द हो सकता है।';

  @override
  String ewbCancelledNote(String number) {
    return 'ई-वे बिल $number रद्द किया गया। आप नया बना सकते हैं।';
  }

  @override
  String get ewbVehicleReasons1 => 'वाहन खराब';

  @override
  String get ewbVehicleReasons2 => 'माल दूसरे वाहन में';

  @override
  String get ewbVehicleReasons3 => 'अन्य';

  @override
  String get ewbVehicleReasons4 => 'पहली बार';

  @override
  String get ewbExtendReasons1 => 'प्राकृतिक आपदा';

  @override
  String get ewbExtendReasons2 => 'कानून-व्यवस्था';

  @override
  String get ewbExtendReasons4 => 'माल दूसरे वाहन में';

  @override
  String get ewbExtendReasons5 => 'दुर्घटना';

  @override
  String get ewbExtendReasons99 => 'अन्य';

  @override
  String get ewbCancelReasons1 => 'दोहराव';

  @override
  String get ewbCancelReasons2 => 'ऑर्डर रद्द';

  @override
  String get ewbCancelReasons3 => 'एंट्री में गलती';

  @override
  String get ewbCancelReasons4 => 'अन्य';

  @override
  String get ewbPrint => 'Print e-way bill';

  @override
  String get printTaxInvoice => 'कर बीजक (टैक्स इनवॉइस)';

  @override
  String get printCreditNote => 'क्रेडिट नोट';

  @override
  String get printOriginal => 'प्राप्तकर्ता के लिए मूल प्रति';

  @override
  String get printBillTo => 'बिल प्राप्तकर्ता';

  @override
  String get printShipTo => 'माल प्राप्तकर्ता';

  @override
  String get printInvoiceNo => 'इनवॉइस नं.';

  @override
  String get printInvoiceDate => 'इनवॉइस तारीख';

  @override
  String get printSno => 'क्र.';

  @override
  String get printHsn => 'एचएसएन/एसएसी';

  @override
  String get printTaxSummary => 'कर सारांश';

  @override
  String get printRate => 'दर';

  @override
  String get printAmountInWords => 'राशि शब्दों में';

  @override
  String get printBank => 'बैंक विवरण';

  @override
  String get printTerms => 'नियम और शर्तें';

  @override
  String printForCompany(String company) {
    return '$company के लिए';
  }

  @override
  String get printSignatory => 'अधिकृत हस्ताक्षरकर्ता';

  @override
  String get printComputerGenerated =>
      'यह कंप्यूटर द्वारा बनाया गया इनवॉइस है।';

  @override
  String get printReverseCharge => 'रिवर्स चार्ज पर देय कर';

  @override
  String get printExportLut =>
      'एलयूटी के तहत बिना आईजीएसटी भुगतान के निर्यात हेतु आपूर्ति';

  @override
  String get printQuotation => 'कोटेशन';

  @override
  String get printQuotationNo => 'कोटेशन नं.';

  @override
  String get printQuotationDate => 'कोटेशन तारीख';

  @override
  String get printQuotedTo => 'किसके लिए';

  @override
  String get printComputerGeneratedQuote =>
      'यह कंप्यूटर से बना कोटेशन है। भाव दिखाई गई तारीख तक मान्य हैं।';

  @override
  String get printProforma => 'प्रोफ़ॉर्मा इनवॉइस';

  @override
  String get printProformaNo => 'प्रोफ़ॉर्मा सं.';

  @override
  String get printProformaDate => 'प्रोफ़ॉर्मा तिथि';

  @override
  String get printComputerGeneratedProforma =>
      'यह प्रोफ़ॉर्मा इनवॉइस है, टैक्स इनवॉइस नहीं। आपूर्ति पर टैक्स इनवॉइस जारी होगा।';

  @override
  String get printDeliveryChallan => 'डिलीवरी चालान';

  @override
  String get printApprovalMemo => 'अप्रूवल मेमो';

  @override
  String get printCopyConsignee => 'मूल प्रति प्राप्तकर्ता के लिए';

  @override
  String get printCopyTransporter => 'दूसरी प्रति ट्रांसपोर्टर के लिए';

  @override
  String get printCopyConsignor => 'तीसरी प्रति प्रेषक के लिए';

  @override
  String get printConsignee => 'प्राप्तकर्ता';

  @override
  String get printChallanNo => 'चालान सं.';

  @override
  String get printChallanDate => 'चालान तिथि';

  @override
  String get printInvoiceBy => 'इनवॉइस की अंतिम तिथि';

  @override
  String get printValue => 'मूल्य';

  @override
  String get printNotASupply =>
      'माल आपूर्ति के अलावा किसी कारण से भेजा गया। इस चालान पर कोई टैक्स नहीं।';

  @override
  String get printReceivedBy => 'प्राप्तकर्ता';

  @override
  String get printSignatureAndDate => 'हस्ताक्षर और तिथि';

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
  String get outstandingReceivablesTitle => 'लेनदारी (प्राप्य)';

  @override
  String get outstandingReceivablesSubtitle =>
      'ग्राहकों पर आपका बकाया, अवधि के अनुसार। प्राप्तियाँ सबसे पुराने बिल पहले चुकाती हैं।';

  @override
  String get outstandingPayablesTitle => 'देनदारी (देय)';

  @override
  String get outstandingPayablesSubtitle =>
      'आपूर्तिकर्ताओं को आपका देय, अवधि के अनुसार। भुगतान सबसे पुराने बिल पहले चुकाते हैं।';

  @override
  String get outstandingParty => 'पार्टी';

  @override
  String get outstandingBalance => 'शेष';

  @override
  String get outstandingNotDue => 'अभी देय नहीं';

  @override
  String get outstandingD030 => '1-30 दिन';

  @override
  String get outstandingD3160 => '31-60 दिन';

  @override
  String get outstandingD6190 => '61-90 दिन';

  @override
  String get outstandingAdvance => 'अग्रिम';

  @override
  String get outstandingOpenItems => 'बकाया बिल';

  @override
  String outstandingOverdue(num days) {
    String _temp0 = intl.Intl.pluralLogic(
      days,
      locale: localeName,
      other: '$days दिन देर',
      one: '$days दिन देर',
      zero: 'देय',
    );
    return '$_temp0';
  }

  @override
  String get outstandingNone => 'कुछ भी बकाया नहीं।';

  @override
  String get outstandingD91180 => '91 से 180 दिन';

  @override
  String get outstandingD180plus => '180 दिन से अधिक';

  @override
  String get returnsTitle => 'जीएसटी रिटर्न';

  @override
  String get returnsSubtitle =>
      'आपके इनवॉइस और बिलों से तैयार GSTR-1 और GSTR-3B।';

  @override
  String get returnsPeriod => 'कर अवधि';

  @override
  String get returnsGstr1 => 'जीएसटीआर-1';

  @override
  String get returnsGstr3b => 'जीएसटीआर-3बी';

  @override
  String get returnsDownload => 'JSON डाउनलोड करें';

  @override
  String get returnsSection => 'खंड';

  @override
  String get returnsCount => 'इनवॉइस';

  @override
  String get returnsTaxable => 'कर योग्य मूल्य';

  @override
  String get returnsTax => 'कर';

  @override
  String get returnsB2b => 'बी2बी: पंजीकृत ग्राहक';

  @override
  String get returnsB2cl => 'बी2सी बड़े: दूसरे राज्य, ₹1 लाख से अधिक';

  @override
  String get returnsB2cs => 'बी2सी छोटे';

  @override
  String get returnsExp => 'निर्यात';

  @override
  String get returnsCdn => 'क्रेडिट नोट';

  @override
  String get returnsCancelled => 'रद्द इनवॉइस (दस्तावेज़ सारांश में)';

  @override
  String get returnsOutward => '3.1(क) कर योग्य बाहरी आपूर्ति';

  @override
  String get returnsZeroRated => '3.1(ख) शून्य दर (निर्यात, एसईज़ेड)';

  @override
  String get returnsNil => '3.1(ग) शून्य / छूट प्राप्त';

  @override
  String get returnsRcm => '3.1(घ) रिवर्स चार्ज पर आवक आपूर्ति';

  @override
  String get returnsItc => '4. इनपुट टैक्स क्रेडिट';

  @override
  String get returnsSetOff => '6.1 कर का भुगतान';

  @override
  String get returnsHead => 'कर मद';

  @override
  String get returnsLiability => 'देय कर';

  @override
  String get returnsPaidByCredit => 'क्रेडिट से भुगतान';

  @override
  String get returnsCash => 'नकद भुगतान';

  @override
  String get returnsCarryForward => 'आगे ले जाया गया क्रेडिट';

  @override
  String get returnsFilingNote =>
      'दाखिला आपके GST प्रदाता के ज़रिए होता है। प्रदाता जुड़ने तक टेस्ट मोड में बिल्ट-इन सिम्युलेटर चलता है।';

  @override
  String get returnsDownloadExcel => 'Download workings (Excel)';

  @override
  String get gstSettingsTitle => 'जीएसटी और इनवॉइस';

  @override
  String get gstSettingsFilingMethod => 'GST फाइलिंग का तरीका';

  @override
  String get gstSettingsManualFiling => 'मैन्युअल फाइलिंग (लेखाकार)';

  @override
  String get gstSettingsSimulatorProvider => 'GSP सिम्युलेटर (केवल डेमो)';

  @override
  String get gstSettingsManualHint =>
      'आपका लेखाकार GST पोर्टल पर रिटर्न दाखिल करता है। यह पृष्ठ वर्कपेपर तैयार और दर्ज करता है; रिटर्न दाखिल नहीं करता।';

  @override
  String get gstSettingsProviderHint =>
      'केवल डेमो: यह कनेक्शन सिम्युलेटर है और GSTN को कुछ नहीं भेजता।';

  @override
  String get gstSettingsEinvoice => 'ई-इनवॉइस (आईआरएन) बनाएँ';

  @override
  String get gstSettingsEinvoiceHint =>
      '2017-18 से किसी भी वर्ष में टर्नओवर ₹5 करोड़ से अधिक होने पर अनिवार्य।';

  @override
  String get gstSettingsEwbThreshold => 'इससे अधिक पर ई-वे बिल ज़रूरी (₹)';

  @override
  String get gstSettingsBilingual =>
      'बीजक, वेतन पर्ची और फ़ॉर्म 16 दो भाषाओं में छापें';

  @override
  String get gstSettingsPrintLanguage => 'छपाई की दूसरी भाषा';

  @override
  String get gstSettingsTerms => 'इनवॉइस के नियम और शर्तें';

  @override
  String get gstSettingsBank => 'इनवॉइस पर बैंक विवरण';

  @override
  String get importTitle => 'डेटा आयात';

  @override
  String get importSubtitle =>
      'ग्राहक, आपूर्तिकर्ता और आइटम स्प्रेडशीट या टैली से लाएँ।';

  @override
  String get importParties => 'ग्राहक और आपूर्तिकर्ता (CSV)';

  @override
  String get importItems => 'आइटम (CSV)';

  @override
  String get importTally => 'टैली XML';

  @override
  String get importTemplate => 'नमूना CSV डाउनलोड करें';

  @override
  String get importTallyHint =>
      'टैली में: Display → List of Accounts → Alt+E (Export), फ़ॉर्मेट XML। स्टॉक आइटम भी शामिल करें।';

  @override
  String get importChoose => 'फ़ाइल चुनें';

  @override
  String get importPreview => 'फ़ाइल जाँचें';

  @override
  String importCommit(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count पंक्तियाँ',
      one: '$count पंक्ति',
    );
    return '$_temp0 आयात करें';
  }

  @override
  String get importRow => 'पंक्ति';

  @override
  String get importStatus => 'परिणाम';

  @override
  String get importCreate => 'बनाई जाएगी';

  @override
  String get importExists => 'पहले से है: छोड़ी गई';

  @override
  String get importDone => 'आयात हो गया।';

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
  String get filingTitle => 'GST पोर्टल पर दाखिल करें';

  @override
  String get filingPortal => 'GST पोर्टल कनेक्शन';

  @override
  String get filingPortalHint =>
      'पहले अपनी GST पोर्टल प्रोफ़ाइल में “API access” चालू करें। सत्र लगभग 6 घंटे चलता है।';

  @override
  String get filingUsername => 'GST पोर्टल यूज़रनेम';

  @override
  String get filingSendOtp => 'OTP भेजें';

  @override
  String get filingOtp => 'OTP';

  @override
  String get filingConnect => 'जोड़ें';

  @override
  String filingConnected(String username, String time) {
    return '$username के रूप में $time तक जुड़ा';
  }

  @override
  String get filingDisconnect => 'कनेक्शन हटाएँ';

  @override
  String filingSimulatorOtp(String otp) {
    return 'टेस्ट मोड: OTP $otp है।';
  }

  @override
  String get filingUpload => 'अपलोड करें';

  @override
  String get filingUploadAgain => 'फिर से अपलोड करें';

  @override
  String filingUploaded(String time) {
    return '$time को अपलोड हुआ';
  }

  @override
  String get filingGetOtp => 'EVC OTP भेजें';

  @override
  String get filingEvcHint =>
      'OTP आपके अधिकृत हस्ताक्षरकर्ता के मोबाइल पर जाएगा।';

  @override
  String get filingFile => 'EVC से दाखिल करें';

  @override
  String filingFiled(String time) {
    return '$time को दाखिल हुआ';
  }

  @override
  String get filingArn => 'ARN';

  @override
  String get filingNotUploaded => 'अपलोड नहीं हुआ';

  @override
  String get filingLocked =>
      'किसी महीने का GSTR-1 दाखिल होने के बाद उसके इनवॉइस और क्रेडिट नोट लॉक हो जाते हैं।';

  @override
  String filingCashNote(String amount) {
    return 'दाखिल करने से पहले अपने इलेक्ट्रॉनिक कैश लेजर में $amount रखें (GST पोर्टल पर चालान से)।';
  }

  @override
  String get filingErrorsGstSessionRequired => 'पहले GST पोर्टल से जुड़ें।';

  @override
  String get filingErrorsGstSessionExpired =>
      'GST पोर्टल सत्र समाप्त हो गया। फिर से जुड़ें।';

  @override
  String get filingErrorsInvalidOtp => 'यह OTP सही नहीं है।';

  @override
  String get filingErrorsInvalidPortalUsername =>
      'अपना GST पोर्टल यूज़रनेम डालें।';

  @override
  String get filingErrorsUploadFirst => 'पहले रिटर्न अपलोड करें।';

  @override
  String get filingErrorsBooksChangedSinceUpload =>
      'अपलोड के बाद आपके खाते बदल गए। फिर से अपलोड करें, फिर दाखिल करें।';

  @override
  String get filingErrorsReturnAlreadyFiled =>
      'यह रिटर्न पहले ही दाखिल हो चुका है।';

  @override
  String get filingErrorsCompanyPanRequired =>
      'कंपनी और शाखाएँ में अपने व्यवसाय का PAN जोड़ें।';

  @override
  String get filingErrorsInvalidPan => 'व्यवसाय का PAN सही नहीं है।';

  @override
  String get filingErrorsBranchGstinRequired =>
      'पहले अपने मुख्य कार्यालय का GSTIN जोड़ें।';

  @override
  String get filingErrorsProviderOutcomeUncertain =>
      'The provider may have accepted this request. Sending again is blocked. Check the submission review list and verify the provider status.';

  @override
  String get filingErrorsProviderResourceAlreadyAccepted =>
      'The provider already accepted a different version of this operation. Reconcile its reference before trying another submission.';

  @override
  String get hrEmployeesTitle => 'कर्मचारी';

  @override
  String get hrEmployeesSubtitle => 'आपकी टीम, उनका वेतन और वैधानिक विवरण।';

  @override
  String get hrEmployeesNew => 'कर्मचारी जोड़ें';

  @override
  String get hrEmployeesNone => 'अभी कोई कर्मचारी नहीं।';

  @override
  String get hrSectionsPersonal => 'निजी';

  @override
  String get hrSectionsJob => 'नौकरी';

  @override
  String get hrSectionsStatutory => 'पीएफ, ईएसआई और कर';

  @override
  String get hrSectionsBank => 'वेतन भुगतान';

  @override
  String get hrSectionsSalary => 'वेतन संरचना';

  @override
  String get hrCode => 'कर्मचारी कोड';

  @override
  String get hrCodeHint => 'अपने आप नंबर के लिए खाली छोड़ें';

  @override
  String get hrName => 'पूरा नाम';

  @override
  String get hrNameHi => 'हिंदी में नाम (वैकल्पिक)';

  @override
  String get hrGender => 'लिंग';

  @override
  String get hrGendersMale => 'पुरुष';

  @override
  String get hrGendersFemale => 'महिला';

  @override
  String get hrGendersOther => 'अन्य';

  @override
  String get hrDob => 'जन्म तिथि';

  @override
  String get hrJoinedOn => 'कार्यभार की तारीख';

  @override
  String get hrLeftOn => 'छोड़ने की तारीख';

  @override
  String get hrFixedTerm => 'निश्चित अवधि कर्मचारी';

  @override
  String get hrDepartment => 'विभाग';

  @override
  String get hrDesignation => 'पद';

  @override
  String get hrWorkState => 'कार्य राज्य';

  @override
  String get hrWorkStateHint => 'व्यवसाय कर इसी से तय होता है';

  @override
  String get hrPhone => 'मोबाइल';

  @override
  String get hrEmail => 'ईमेल';

  @override
  String get hrAddress => 'पता';

  @override
  String get hrCity => 'शहर';

  @override
  String get hrPincode => 'पिन कोड';

  @override
  String get hrPan => 'पैन';

  @override
  String get hrAadhaarLast4 => 'आधार (केवल अंतिम 4 अंक)';

  @override
  String get hrUan => 'यूएएन';

  @override
  String get hrEsiNumber => 'ईएसआई आईपी नंबर';

  @override
  String get hrPfMember => 'पीएफ सदस्य';

  @override
  String get hrEpsEligible => 'पेंशन योजना (ईपीएस) में';

  @override
  String get hrPfOnActual => 'पूरे वेतन पर पीएफ (₹15,000 से ऊपर)';

  @override
  String get hrDisabled => 'दिव्यांग (ईएसआई ₹25,000 तक)';

  @override
  String get hrTaxRegime => 'कर व्यवस्था';

  @override
  String get hrRegimesNew => 'नई व्यवस्था';

  @override
  String get hrRegimesOld => 'पुरानी व्यवस्था';

  @override
  String get hrMetro => 'महानगर में रहते हैं (एचआरए के लिए)';

  @override
  String get hrPaymentMode => 'भुगतान का तरीका';

  @override
  String get hrPaymentModesBank => 'बैंक ट्रांसफ़र';

  @override
  String get hrPaymentModesCash => 'नकद';

  @override
  String get hrPaymentModesCheque => 'चेक';

  @override
  String get hrBankName => 'बैंक';

  @override
  String get hrBankIfsc => 'आईएफ़एससी';

  @override
  String get hrBankAccount => 'खाता नंबर';

  @override
  String hrBankAccountHint(String last4) {
    return 'एन्क्रिप्ट करके रखा गया। दर्ज खाता: अंत में $last4';
  }

  @override
  String get hrMonthlyGross => 'मासिक सकल';

  @override
  String get hrStatus => 'स्थिति';

  @override
  String get hrStatusesActive => 'सक्रिय';

  @override
  String get hrStatusesLeft => 'छोड़ चुके';

  @override
  String get hrSave => 'सहेजें';

  @override
  String get hrSaved => 'सहेजा गया';

  @override
  String get hrCreate => 'कर्मचारी जोड़ें';

  @override
  String get hrSalaryTitle => 'वेतन संरचना';

  @override
  String get hrSalaryEffectiveFrom => 'कब से लागू';

  @override
  String get hrSalaryComponent => 'घटक';

  @override
  String get hrSalaryMonthly => 'मासिक (₹)';

  @override
  String get hrSalaryPfWage => 'मूल/डीए (पीएफ वेतन)';

  @override
  String get hrSalaryHra => 'एचआरए';

  @override
  String get hrSalaryEsiExcluded => 'ईएसआई वेतन नहीं';

  @override
  String get hrSalaryAdd => 'घटक जोड़ें';

  @override
  String get hrSalaryRevise => 'संशोधन सहेजें';

  @override
  String get hrSalaryHistory => 'पुरानी संरचनाएँ';

  @override
  String get hrSalaryGross => 'मासिक सकल';

  @override
  String get hrSalaryAnnual => 'वार्षिक';

  @override
  String get hrSalaryDefaultsBasic => 'मूल वेतन';

  @override
  String get hrSalaryDefaultsHra => 'एचआरए';

  @override
  String get hrSalaryDefaultsSpecial => 'विशेष भत्ता';

  @override
  String get hrDeclarationTitle => 'कर घोषणा';

  @override
  String get hrDeclarationHint =>
      'टीडीएस के लिए। मानक कटौती के अलावा अन्य कटौतियाँ केवल पुरानी व्यवस्था में लागू होती हैं।';

  @override
  String get hrDeclarationFy => 'वित्त वर्ष';

  @override
  String get hrDeclarationRentPaid => 'साल में दिया किराया';

  @override
  String get hrDeclarationC80 => '80C निवेश (पीएफ अपने आप जुड़ता है)';

  @override
  String get hrDeclarationCcd1b => '80CCD(1B) एनपीएस';

  @override
  String get hrDeclarationD80 => '80D स्वास्थ्य बीमा';

  @override
  String get hrDeclarationHomeLoanInterest => 'गृह ऋण ब्याज';

  @override
  String get hrDeclarationOtherDeductions => 'अन्य कटौतियाँ (80E, 80G…)';

  @override
  String get hrDeclarationOtherIncome => 'अन्य आय';

  @override
  String get hrDeclarationPreviousEmployerSalary =>
      'इस साल पिछले नियोक्ता से वेतन';

  @override
  String get hrDeclarationPreviousEmployerTds =>
      'इस साल पहले कटा टीडीएस (पिछला नियोक्ता, या Varchasv से पहले)';

  @override
  String get hrDeclarationSave => 'घोषणा सहेजें';

  @override
  String get hrAttendanceTitle => 'हाज़िरी';

  @override
  String get hrAttendanceSubtitle =>
      'बिना निशान वाले कार्य दिवस उपस्थित गिने जाते हैं। किसी दिन पर क्लिक करें: अनुपस्थित, फिर आधा दिन, फिर उपस्थित।';

  @override
  String get hrAttendanceLegendPresent => 'उपस्थित';

  @override
  String get hrAttendanceLegendAbsent => 'अनुपस्थित';

  @override
  String get hrAttendanceLegendHalfDay => 'आधा दिन';

  @override
  String get hrAttendanceLegendLeave => 'छुट्टी पर';

  @override
  String get hrAttendanceLegendWeekOff => 'साप्ताहिक अवकाश';

  @override
  String get hrAttendanceLegendHoliday => 'छुट्टी का दिन';

  @override
  String get hrAttendanceLegendLate => 'देर से';

  @override
  String get hrAttendanceLop => 'वेतन कटौती';

  @override
  String get hrAttendanceLocked =>
      'इस महीने का वेतन अंतिम हो चुका है, इसलिए हाज़िरी नहीं बदल सकती।';

  @override
  String get hrAttendanceHolidays => 'छुट्टियाँ';

  @override
  String get hrAttendanceAddHoliday => 'छुट्टी जोड़ें';

  @override
  String get hrAttendanceHolidayName => 'छुट्टी';

  @override
  String get hrAttendanceNoEmployees => 'इस महीने कोई कर्मचारी नहीं था।';

  @override
  String get hrAttendanceSaving => 'सहेज रहे हैं…';

  @override
  String get hrLeaveTitle => 'छुट्टी';

  @override
  String get hrLeaveSubtitle => 'आवेदन, मंज़ूरी और शेष छुट्टी।';

  @override
  String get hrLeaveNew => 'छुट्टी का आवेदन';

  @override
  String get hrLeaveEmployee => 'कर्मचारी';

  @override
  String get hrLeaveType => 'छुट्टी का प्रकार';

  @override
  String get hrLeaveFrom => 'से';

  @override
  String get hrLeaveTo => 'तक';

  @override
  String get hrLeaveHalfDay => 'आधा दिन';

  @override
  String get hrLeaveReason => 'कारण';

  @override
  String get hrLeaveDays => 'दिन';

  @override
  String get hrLeaveSubmit => 'आवेदन भेजें';

  @override
  String get hrLeaveApprove => 'मंज़ूर करें';

  @override
  String get hrLeaveReject => 'अस्वीकार करें';

  @override
  String get hrLeaveCancel => 'रद्द करें';

  @override
  String get hrLeavePending => 'मंज़ूरी बाकी';

  @override
  String get hrLeaveAll => 'सभी आवेदन';

  @override
  String get hrLeaveBalances => 'शेष छुट्टी';

  @override
  String get hrLeaveOpening => 'पिछले साल से';

  @override
  String get hrLeaveQuota => 'इस साल';

  @override
  String get hrLeaveTaken => 'ली गई';

  @override
  String get hrLeaveBalance => 'शेष';

  @override
  String get hrLeaveNone => 'कोई छुट्टी आवेदन नहीं।';

  @override
  String get hrLeaveStatusesPending => 'लंबित';

  @override
  String get hrLeaveStatusesApproved => 'मंज़ूर';

  @override
  String get hrLeaveStatusesRejected => 'अस्वीकृत';

  @override
  String get hrLeaveStatusesCancelled => 'रद्द';

  @override
  String get hrSettleTitle => 'पूर्ण और अंतिम निपटान';

  @override
  String get hrSettleHint =>
      'कर्मचारी को छोड़ चुका दर्ज करता है और ग्रेच्युटी व अवकाश नकदीकरण देता है। अंतिम महीने का वेतन पेरोल से आता है।';

  @override
  String get hrSettleLeftOn => 'अंतिम कार्य दिवस';

  @override
  String get hrSettleServiceYears => 'सेवा (वर्ष)';

  @override
  String get hrSettleGratuity => 'ग्रेच्युटी';

  @override
  String get hrSettleNotEligible => 'देय नहीं (5 वर्ष से कम)';

  @override
  String get hrSettleLeaveDays => 'नकदीकरण हेतु छुट्टी (दिन)';

  @override
  String get hrSettleEncashment => 'अवकाश नकदीकरण';

  @override
  String get hrSettleOtherEarnings => 'अन्य देय (बोनस, नोटिस वेतन)';

  @override
  String get hrSettleRecoveries => 'वसूली (अग्रिम)';

  @override
  String get hrSettleRemarks => 'टिप्पणी';

  @override
  String get hrSettleTotal => 'कुल देय';

  @override
  String get hrSettleConfirm => 'निपटान करें और छोड़ चुका दर्ज करें';

  @override
  String hrSettleDone(String date, String amount) {
    return '$date को निपटान: $amount';
  }

  @override
  String get hrPayslips => 'वेतन पर्चियाँ';

  @override
  String get hrErrorsInvalidPan => 'यह पैन सही नहीं है (जैसे ABCDE1234F)।';

  @override
  String get hrErrorsInvalidIfsc =>
      'यह आईएफ़एससी सही नहीं है (जैसे HDFC0001234)।';

  @override
  String get hrErrorsInvalidBankAccount => '6 से 18 अंक डालें।';

  @override
  String get hrErrorsBasicRequired =>
      'कम से कम एक घटक को मूल/डीए चिह्नित करें।';

  @override
  String get hrErrorsNoComponents => 'कम से कम एक वेतन घटक जोड़ें।';

  @override
  String get hrErrorsDuplicateComponent => 'दो घटकों का कोड एक जैसा है।';

  @override
  String get hrErrorsEmployeeCodeTaken => 'यह कोड किसी और कर्मचारी का है।';

  @override
  String get hrErrorsDobAfterJoining =>
      'जन्म तिथि कार्यभार से पहले होनी चाहिए।';

  @override
  String get hrErrorsBeforeJoining => 'यह कार्यभार की तारीख से पहले है।';

  @override
  String get hrErrorsLeaveOverlap => 'यह किसी दूसरे छुट्टी आवेदन से टकराता है।';

  @override
  String get hrErrorsInsufficientLeaveBalance => 'पर्याप्त छुट्टी शेष नहीं है।';

  @override
  String get hrErrorsNoWorkingDays =>
      'ये सभी तारीखें छुट्टी या साप्ताहिक अवकाश हैं।';

  @override
  String get hrErrorsHalfDaySingleDate =>
      'आधा दिन केवल एक तारीख का हो सकता है।';

  @override
  String get hrErrorsLeaveCrossesYear =>
      '31 मार्च के पार जाने वाली छुट्टी को दो भागों में बाँटें।';

  @override
  String get hrErrorsNotEmployedOnDate => 'उस तारीख को नौकरी में नहीं थे।';

  @override
  String get hrErrorsDayOnLeave =>
      'उस दिन मंज़ूर छुट्टी है; पहले छुट्टी रद्द करें।';

  @override
  String get hrErrorsPayrollFinalized =>
      'उस महीने का वेतन पहले ही अंतिम हो चुका है।';

  @override
  String get hrErrorsLeaveNotPending => 'इस आवेदन पर निर्णय हो चुका है।';

  @override
  String get hrErrorsLeaveNotOpen => 'यह आवेदन पहले ही बंद है।';

  @override
  String get hrErrorsLeftBeforeJoining => 'यह कार्यभार की तारीख से पहले है।';

  @override
  String get hrErrorsNoSalaryStructure => 'पहले वेतन संरचना जोड़ें।';

  @override
  String get hrErrorsAlreadyLeft => 'इस कर्मचारी का निपटान हो चुका है।';

  @override
  String get hrErrorsRecoveriesExceedDues => 'वसूली देय से अधिक नहीं हो सकती।';

  @override
  String get hrErrorsInvalidUan => 'यूएएन 12 अंकों का होता है।';

  @override
  String get hrErrorsInvalidEsiNumber =>
      'ईएसआई आईपी नंबर 10 से 17 अंकों का होता है।';

  @override
  String get hrErrorsInvalidAadhaarLast4 => 'केवल अंतिम 4 अंक डालें।';

  @override
  String get hrErrorsInvalidPhone => '10 अंकों का मोबाइल नंबर डालें।';

  @override
  String get hrErrorsToBeforeFrom => '“तक” “से” से पहले नहीं हो सकता।';

  @override
  String get hrErrorsUnknownLeaveType => 'छुट्टी का प्रकार चुनें।';

  @override
  String get hrErrorsUnknownEmployee => 'कर्मचारी चुनें।';

  @override
  String get hrErrorsLoanNotActive =>
      'यह ऋण पूरा चुकाया जा चुका है या रद्द है।';

  @override
  String get hrErrorsOverRecovery => 'यह रकम ऋण पर बाकी रकम से ज़्यादा है।';

  @override
  String get hrErrorsReceiptBeforeLoan =>
      'चुकौती की तारीख ऋण देने की तारीख से पहले है।';

  @override
  String get hrErrorsExpiryBeforeIssue => 'समाप्ति तिथि जारी तिथि से पहले है।';

  @override
  String get hrErrorsNotAWeekOff =>
      'That date is not a week off for this person, so there is nothing to cancel.';

  @override
  String get hrErrorsAlreadyAWeekOff =>
      'That date is already a week off for this person.';

  @override
  String get hrLoansTitle => 'अग्रिम और ऋण';

  @override
  String get hrLoansNew => 'अग्रिम या ऋण दें';

  @override
  String get hrLoansKind => 'प्रकार';

  @override
  String get hrLoansKindsAdvance => 'वेतन अग्रिम';

  @override
  String get hrLoansKindsLoan => 'ऋण';

  @override
  String get hrLoansDate => 'भुगतान तारीख';

  @override
  String get hrLoansAmount => 'राशि';

  @override
  String get hrLoansInstalment => 'मासिक किस्त';

  @override
  String get hrLoansStartPeriod => 'वसूली कब से';

  @override
  String get hrLoansPaidFrom => 'किस खाते से';

  @override
  String get hrLoansRemarks => 'टिप्पणी';

  @override
  String get hrLoansRecovered => 'वसूला';

  @override
  String get hrLoansBalance => 'शेष';

  @override
  String get hrLoansStatusesActive => 'वसूली जारी';

  @override
  String get hrLoansStatusesClosed => 'वसूल हो गया';

  @override
  String get hrLoansStatusesCancelled => 'रद्द';

  @override
  String get hrLoansNone => 'कोई अग्रिम या ऋण नहीं।';

  @override
  String get hrLoansCreate => 'भुगतान करें';

  @override
  String get hrLoansCancel => 'रद्द करें';

  @override
  String get hrLoansReceive => 'चुकौती लें';

  @override
  String get hrLoansReceiveAmount => 'प्राप्त रकम';

  @override
  String get hrLoansReceivedInto => 'किस खाते में मिला';

  @override
  String get hrLoansReceiveSave => 'चुकौती सहेजें';

  @override
  String get hrShiftsTitle => 'शिफ़्ट';

  @override
  String get hrShiftsName => 'शिफ़्ट';

  @override
  String get hrShiftsStart => 'शुरू';

  @override
  String get hrShiftsEnd => 'समाप्त';

  @override
  String get hrShiftsGrace => 'छूट (मिनट)';

  @override
  String get hrShiftsFullDay => 'पूरा दिन (मिनट)';

  @override
  String get hrShiftsHalfDay => 'आधा दिन (मिनट)';

  @override
  String get hrShiftsIsDefault => 'डिफ़ॉल्ट';

  @override
  String get hrShiftsAdd => 'शिफ़्ट जोड़ें';

  @override
  String get hrShiftsSave => 'सहेजें';

  @override
  String get hrShiftsNone =>
      'अभी कोई शिफ़्ट नहीं। पंच 09:30–18:30 के हिसाब से पढ़े जाते हैं।';

  @override
  String get hrShiftsShift => 'शिफ़्ट';

  @override
  String get hrShiftsNoShift => 'कंपनी डिफ़ॉल्ट';

  @override
  String get hrPunchesTitle => 'पंच आयात करें';

  @override
  String get hrPunchesHint =>
      'बायोमेट्रिक मशीन की CSV, कॉलम: code, date (YYYY-MM-DD), in, out (24 घंटे HH:MM)। हर दिन कर्मचारी की शिफ़्ट के हिसाब से पढ़ा जाता है।';

  @override
  String get hrPunchesTemplate => 'नमूना CSV डाउनलोड करें';

  @override
  String get hrPunchesChoose => 'CSV फ़ाइल चुनें';

  @override
  String hrPunchesImport(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count दिन',
      one: '$count दिन',
    );
    return '$_temp0 आयात करें';
  }

  @override
  String hrPunchesDone(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count दिन',
      one: '$count दिन',
    );
    return '$_temp0 आयात हुए।';
  }

  @override
  String get hrPunchesRow => 'पंक्ति';

  @override
  String get hrPunchesCode => 'कोड';

  @override
  String get hrPunchesDate => 'तारीख';

  @override
  String get hrPunchesWorked => 'काम किया';

  @override
  String get hrPunchesStatus => 'परिणाम';

  @override
  String get hrPunchesLate => 'देर से';

  @override
  String get hrDocumentsTitle => 'दस्तावेज़ और केवाईसी';

  @override
  String get hrDocumentsHelp =>
      'पहचान और अनुपालन के दस्तावेज़। नंबर के केवल अंतिम चार अक्षर दिखते हैं। समाप्ति तिथि जोड़ें ताकि खत्म होने से पहले याद दिलाया जाए।';

  @override
  String get hrDocumentsNone => 'अभी कोई दस्तावेज़ दर्ज नहीं।';

  @override
  String hrDocumentsExpires(String date) {
    return '$date को समाप्त';
  }

  @override
  String get hrDocumentsNoExpiry => 'कोई समाप्ति नहीं';

  @override
  String get hrDocumentsExpired => 'समाप्त';

  @override
  String hrDocumentsDaysLeft(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n दिन शेष',
      one: '$n दिन शेष',
    );
    return '$_temp0';
  }

  @override
  String get hrDocumentsRemove => 'हटाएँ';

  @override
  String get hrDocumentsKind => 'दस्तावेज़';

  @override
  String get hrDocumentsNumber => 'नंबर';

  @override
  String get hrDocumentsIssuedOn => 'जारी तिथि';

  @override
  String get hrDocumentsExpiresOnLabel => 'समाप्ति तिथि';

  @override
  String get hrDocumentsAdd => 'दस्तावेज़ जोड़ें';

  @override
  String get hrDocumentsKindsAadhaar => 'आधार';

  @override
  String get hrDocumentsKindsPan => 'पैन';

  @override
  String get hrDocumentsKindsPassport => 'पासपोर्ट';

  @override
  String get hrDocumentsKindsDrivingLicence => 'ड्राइविंग लाइसेंस';

  @override
  String get hrDocumentsKindsVoterId => 'मतदाता पहचान पत्र';

  @override
  String get hrDocumentsKindsBankProof => 'बैंक प्रमाण';

  @override
  String get hrDocumentsKindsPoliceVerification => 'पुलिस सत्यापन';

  @override
  String get hrDocumentsKindsMedicalFitness => 'चिकित्सा फिटनेस';

  @override
  String get hrDocumentsKindsContract => 'अनुबंध';

  @override
  String get hrDocumentsKindsOther => 'अन्य';

  @override
  String get hrDocumentsExpiringTitle => 'समाप्त हो रहे दस्तावेज़';

  @override
  String get hrDocumentsExpiringSubtitle =>
      'कार्यरत कर्मचारियों के दस्तावेज़ जो खत्म हो चुके हैं या जल्द खत्म होंगे, सबसे पहले वाले ऊपर।';

  @override
  String get hrDocumentsWithin => 'इतने समय में समाप्त';

  @override
  String hrDocumentsWindowDays(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n दिन',
      one: '$n दिन',
    );
    return '$_temp0';
  }

  @override
  String get hrDocumentsShow => 'दिखाएँ';

  @override
  String get hrDocumentsEmployee => 'कर्मचारी';

  @override
  String get hrDocumentsNoneExpiring => 'इस अवधि में कुछ समाप्त नहीं हो रहा।';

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
  String get payrollTitle => 'वेतन';

  @override
  String get payrollSubtitle =>
      'पीएफ, ईएसआई, व्यवसाय कर और टीडीएस सहित मासिक वेतन, आपकी बहियों में दर्ज।';

  @override
  String get payrollRun => 'वेतन बनाएँ';

  @override
  String get payrollMonth => 'महीना';

  @override
  String get payrollNone => 'अभी कोई वेतन रन नहीं।';

  @override
  String payrollEmployees(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count कर्मचारी',
      one: '$count कर्मचारी',
    );
    return '$_temp0';
  }

  @override
  String get payrollStatusesDraft => 'ड्राफ़्ट';

  @override
  String get payrollStatusesFinalized => 'अंतिम';

  @override
  String get payrollStatusesPaid => 'भुगतान हुआ';

  @override
  String get payrollStatusesCancelled => 'रद्द';

  @override
  String get payrollColsEmployee => 'कर्मचारी';

  @override
  String get payrollColsPaidDays => 'वेतन दिवस';

  @override
  String get payrollColsLop => 'कटौती दिवस';

  @override
  String get payrollColsGross => 'सकल';

  @override
  String get payrollColsPf => 'पीएफ';

  @override
  String get payrollColsEsi => 'ईएसआई';

  @override
  String get payrollColsPt => 'व्य. कर';

  @override
  String get payrollColsLwf => 'एलडब्ल्यूएफ';

  @override
  String get payrollColsTds => 'टीडीएस';

  @override
  String get payrollColsOther => 'अन्य';

  @override
  String get payrollColsNet => 'शुद्ध वेतन';

  @override
  String get payrollRefresh => 'हाज़िरी से फिर गणना करें';

  @override
  String get payrollFinalize => 'अंतिम करें और दर्ज करें';

  @override
  String get payrollFinalizeHint =>
      'वेतन, देय पीएफ, ईएसआई, व्यवसाय कर और टीडीएस आपकी बहियों में दर्ज होते हैं। फिर उस महीने की हाज़िरी लॉक हो जाती है।';

  @override
  String get payrollPay => 'भुगतान दर्ज करें';

  @override
  String get payrollPayFrom => 'किस खाते से';

  @override
  String get payrollPayDate => 'भुगतान तारीख';

  @override
  String get payrollCancel => 'रन रद्द करें';

  @override
  String get payrollFilesTitle => 'दाखिले और भुगतान की फ़ाइलें';

  @override
  String get payrollFilesEcr => 'ईपीएफ ईसीआर';

  @override
  String get payrollFilesEsi => 'ईएसआई अंशदान';

  @override
  String get payrollFilesBank => 'बैंक ट्रांसफ़र';

  @override
  String payrollFilesMissing(String codes) {
    return 'छूटे (विवरण नहीं): $codes';
  }

  @override
  String get payrollTotalsGross => 'सकल वेतन';

  @override
  String get payrollTotalsDeductions => 'कटौतियाँ';

  @override
  String get payrollTotalsNet => 'शुद्ध वेतन';

  @override
  String get payrollTotalsEmployer => 'नियोक्ता पीएफ/ईएसआई/एलडब्ल्यूएफ';

  @override
  String get payrollLopEdited => 'हाथ से भरा';

  @override
  String get payrollLopReset => 'हाज़िरी से लें';

  @override
  String get payrollAddDeduction => 'कटौती जोड़ें';

  @override
  String get payrollDeductionName => 'कटौती';

  @override
  String get payrollDeductionAmount => 'राशि';

  @override
  String get payrollEdit => 'बदलें';

  @override
  String get payrollView => 'वेतन पर्ची';

  @override
  String get payrollErrorsRunExists => 'उस महीने का वेतन पहले से बना है।';

  @override
  String get payrollErrorsEarlierRunOpen =>
      'पहले पिछले महीने का ड्राफ़्ट अंतिम या रद्द करें।';

  @override
  String get payrollErrorsRunNotDraft => 'केवल ड्राफ़्ट बदला जा सकता है।';

  @override
  String get payrollErrorsRunEmpty => 'अंतिम करने के लिए कोई वेतन पर्ची नहीं।';

  @override
  String get payrollErrorsRunNotFinalized => 'पहले रन अंतिम करें।';

  @override
  String get payrollErrorsRunPaid => 'भुगतान हुआ रन रद्द नहीं हो सकता।';

  @override
  String get payrollErrorsLaterRunFinal =>
      'बाद का महीना अंतिम हो चुका है; पहले उसे रद्द करें।';

  @override
  String get payrollErrorsLopExceedsDays =>
      'कटौती दिवस महीने के दिनों से अधिक हैं।';

  @override
  String get payrollErrorsDeductionsExceedPay => 'कटौतियाँ वेतन से अधिक हैं।';

  @override
  String get payrollErrorsInvalidPeriod => 'महीना चुनें।';

  @override
  String get payrollErrorsInvalidSettings => 'सेटिंग जाँचें।';

  @override
  String get payrollErrorsReservedCode =>
      'यह कोड अपने आप गणना होने वाले बकाया के लिए है।';

  @override
  String get payrollErrorsInvalidInstalment =>
      'किस्त 0 से अधिक और राशि से कम या बराबर होनी चाहिए।';

  @override
  String get payrollErrorsRecoveryBeforeLoan =>
      'वसूली ऋण देने से पहले शुरू नहीं हो सकती।';

  @override
  String get payrollErrorsEmployeeNotActive => 'यह कर्मचारी छोड़ चुका है।';

  @override
  String get payrollErrorsLoanPartlyRecovered =>
      'इसका कुछ भाग वसूल हो चुका है; इसे रद्द नहीं किया जा सकता।';

  @override
  String get payrollErrorsChallanDetailsRequired =>
      'बीएसआर कोड और चालान क्रमांक डालें।';

  @override
  String get payrollErrorsInvalidBsrCode => 'बीएसआर कोड 7 अंकों का होता है।';

  @override
  String get payrollErrorsInvalidChallanSerial =>
      'चालान क्रमांक अधिकतम 5 अंकों का होता है।';

  @override
  String get payrollErrorsInvalidTan => 'यह टैन सही नहीं है (जैसे MUMA12345B)।';

  @override
  String get payrollErrorsNoFinalPayslips =>
      'उस साल की कोई अंतिम वेतन पर्ची नहीं।';

  @override
  String get payrollErrorsInvalidTime => '24 घंटे का समय लिखें, जैसे 09:30।';

  @override
  String get payrollErrorsHalfDayLongerThanFull =>
      'आधा दिन पूरे दिन से लंबा नहीं हो सकता।';

  @override
  String get payrollErrorsInvalidAmount => 'राशि डालें।';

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
  String get payrollSettingsTitle => 'वेतन सेटिंग';

  @override
  String get payrollSettingsSubtitle =>
      'पंजीकरण कोड, साप्ताहिक अवकाश और राज्य शुल्क।';

  @override
  String get payrollSettingsPfCode => 'ईपीएफ प्रतिष्ठान कोड';

  @override
  String get payrollSettingsEsiCode => 'ईएसआई नियोक्ता कोड';

  @override
  String get payrollSettingsLabourCode =>
      'श्रम संहिता का 50% वेतन नियम लागू करें';

  @override
  String get payrollSettingsLabourCodeHint =>
      'सामाजिक सुरक्षा संहिता (21 नवंबर 2025 से) के अनुसार, भत्ते वेतन के आधे से अधिक हों तो अतिरिक्त भाग पीएफ वेतन गिना जाता है।';

  @override
  String get payrollSettingsWeeklyOffs => 'साप्ताहिक अवकाश';

  @override
  String get payrollSettingsLwf => 'श्रम कल्याण निधि';

  @override
  String get payrollSettingsLwfEmployee => 'कर्मचारी अंश (₹)';

  @override
  String get payrollSettingsLwfEmployer => 'नियोक्ता अंश (₹)';

  @override
  String get payrollSettingsLwfMonths => 'किन महीनों में';

  @override
  String get payrollSettingsEncashment => 'प्रति दिन अवकाश नकदीकरण';

  @override
  String payrollSettingsDivisor(String n) {
    return 'मासिक वेतन ÷ $n';
  }

  @override
  String get payrollSettingsSave => 'सहेजें';

  @override
  String get payrollSettingsTan => 'टैन (कर कटौती खाता संख्या)';

  @override
  String get payrollSlipTitle => 'वेतन पर्ची';

  @override
  String payrollSlipFor(String month) {
    return '$month की वेतन पर्ची';
  }

  @override
  String get payrollSlipEarnings => 'आय';

  @override
  String get payrollSlipDeductions => 'कटौतियाँ';

  @override
  String get payrollSlipNetPay => 'शुद्ध वेतन';

  @override
  String get payrollSlipInWords => 'शब्दों में';

  @override
  String get payrollSlipEmployer => 'नियोक्ता अंशदान (कटौती नहीं)';

  @override
  String get payrollSlipTax => 'आयकर गणना';

  @override
  String get payrollSlipAnnualSalary => 'वर्ष का अनुमानित वेतन';

  @override
  String get payrollSlipTaxableIncome => 'कर योग्य आय';

  @override
  String get payrollSlipAnnualTax => 'वर्ष का कर';

  @override
  String get payrollSlipDeductedSoFar => 'अब तक कटा';

  @override
  String get payrollSlipPfEmployee => 'भविष्य निधि';

  @override
  String get payrollSlipEsiEmployee => 'ईएसआई';

  @override
  String get payrollSlipPt => 'व्यवसाय कर';

  @override
  String get payrollSlipLwf => 'श्रम कल्याण निधि';

  @override
  String get payrollSlipTds => 'आयकर (टीडीएस)';

  @override
  String get payrollSlipEps => 'पेंशन (ईपीएस)';

  @override
  String get payrollSlipEpf => 'पीएफ (नियोक्ता)';

  @override
  String get payrollSlipEdli => 'ईडीएलआई';

  @override
  String get payrollSlipAdmin => 'पीएफ प्रशासन';

  @override
  String get payrollSlipEsiEmployer => 'ईएसआई (नियोक्ता)';

  @override
  String get payrollSlipComputerGenerated =>
      'यह कंप्यूटर से बनी वेतन पर्ची है, हस्ताक्षर की आवश्यकता नहीं।';

  @override
  String payrollSlipEstimated(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count पिछले महीने',
      one: '$count पिछला महीना',
    );
    return 'इसमें वेतन संरचना से अनुमानित $_temp0 शामिल (Varchasv से पहले भुगतान)।';
  }

  @override
  String get payrollExtraTitle => 'अतिरिक्त आय (केवल इस महीने)';

  @override
  String get payrollExtraName => 'आय';

  @override
  String get payrollExtraAmount => 'राशि';

  @override
  String get payrollExtraAdd => 'आय जोड़ें';

  @override
  String get payrollExtraEsiExcluded => 'ईएसआई वेतन नहीं (जैसे बोनस)';

  @override
  String get payrollLoanRecoveryTitle => 'ऋण और अग्रिम की किस्तें';

  @override
  String get payrollLoanRecoveryHint =>
      'इस महीने छोड़ने के लिए 0 लिखें; किस्त के लिए खाली छोड़ें।';

  @override
  String get payrollRegister => 'वेतन रजिस्टर';

  @override
  String get payrollEmail => 'वेतन पर्चियाँ ईमेल करें';

  @override
  String payrollEmailed(String sent) {
    return '$sent भेजी गईं।';
  }

  @override
  String payrollNoEmail(String codes) {
    return 'ईमेल पता नहीं: $codes';
  }

  @override
  String get statutoryTitle => 'वैधानिक देय और टीडीएस';

  @override
  String get statutorySubtitle =>
      'अंतिम वेतन से पीएफ, ईएसआई, व्यवसाय कर, एलडब्ल्यूएफ और टीडीएस, क्या भुगतान हुआ, तिमाही टीडीएस रिटर्न और फ़ॉर्म 16।';

  @override
  String get statutoryFy => 'वित्त वर्ष';

  @override
  String get statutoryDues => 'देय और भुगतान';

  @override
  String get statutoryKind => 'प्रकार';

  @override
  String get statutoryKindsPf => 'पीएफ';

  @override
  String get statutoryKindsEsi => 'ईएसआई';

  @override
  String get statutoryKindsPt => 'व्यवसाय कर';

  @override
  String get statutoryKindsLwf => 'एलडब्ल्यूएफ';

  @override
  String get statutoryKindsTds => 'टीडीएस';

  @override
  String get statutoryPeriod => 'वेतन माह';

  @override
  String get statutoryDue => 'देय';

  @override
  String get statutoryPaid => 'भुगतान';

  @override
  String get statutoryBalance => 'शेष';

  @override
  String get statutoryDueDate => 'अंतिम तिथि';

  @override
  String get statutoryPay => 'भुगतान दर्ज करें';

  @override
  String get statutoryPaidOn => 'भुगतान तारीख';

  @override
  String get statutoryAccount => 'किस खाते से';

  @override
  String get statutoryReference => 'चालान / टीआरआरएन नं.';

  @override
  String get statutoryBsrCode => 'बीएसआर कोड';

  @override
  String get statutoryChallanSerial => 'चालान क्रमांक';

  @override
  String get statutoryRecord => 'भुगतान सहेजें';

  @override
  String get statutoryNone => 'इस साल अभी कोई अंतिम वेतन नहीं।';

  @override
  String get statutoryOverdue => 'देरी';

  @override
  String get statutoryQ24Title => 'तिमाही टीडीएस रिटर्न (फ़ॉर्म 24Q)';

  @override
  String get statutoryQ24Quarter => 'तिमाही';

  @override
  String get statutoryQ24Quarters1 => 'Q1 · अप्रैल–जून';

  @override
  String get statutoryQ24Quarters2 => 'Q2 · जुलाई–सितंबर';

  @override
  String get statutoryQ24Quarters3 => 'Q3 · अक्टूबर–दिसंबर';

  @override
  String get statutoryQ24Quarters4 => 'Q4 · जनवरी–मार्च';

  @override
  String get statutoryQ24Deductees => 'कटौती पंक्तियाँ';

  @override
  String get statutoryQ24Challans => 'चालान';

  @override
  String get statutoryQ24TotalTds => 'टीडीएस';

  @override
  String get statutoryQ24Download => 'कटौती पंक्तियाँ (CSV)';

  @override
  String get statutoryQ24DownloadAnnex2 => 'अनुलग्नक II (CSV)';

  @override
  String get statutoryQ24RpuHint =>
      'इन्हें एनएसडीएल रिटर्न प्रिपरेशन यूटिलिटी (RPU) में आयात करें, FVU से जाँचें, फिर TIN-NSDL पर अपलोड करें।';

  @override
  String get statutoryQ24WarningsTanMissing => 'वेतन सेटिंग में टैन जोड़ें।';

  @override
  String statutoryQ24WarningsPanMissing(String detail) {
    return '$detail का पैन नहीं: इसके बिना 20% पर कर कटना चाहिए।';
  }

  @override
  String statutoryQ24WarningsDepositMismatch(String detail) {
    return '$detail के लिए कटा और जमा बराबर नहीं।';
  }

  @override
  String get statutoryForm16Title => 'फ़ॉर्म 16';

  @override
  String get statutoryForm16Hint =>
      'भाग B वेतन से। भाग A ट्रेसेस से डाउनलोड करके साथ लगाएँ; दोनों पर नियोक्ता हस्ताक्षर करते हैं।';

  @override
  String get statutoryForm16View => 'भाग B';

  @override
  String get form16Title => 'फ़ॉर्म 16 · भाग B';

  @override
  String get form16Subtitle =>
      'वेतन पर स्रोत पर कटे कर हेतु धारा 203 के अंतर्गत प्रमाणपत्र';

  @override
  String get form16Employer => 'नियोक्ता';

  @override
  String get form16Employee => 'कर्मचारी';

  @override
  String get form16Tan => 'टैन';

  @override
  String get form16Pan => 'पैन';

  @override
  String get form16Ay => 'कर निर्धारण वर्ष';

  @override
  String get form16Period => 'नौकरी की अवधि';

  @override
  String get form16Salary => 'भुगतान किया वेतन';

  @override
  String get form16Gross => 'सकल वेतन';

  @override
  String get form16Previous => 'पिछले नियोक्ता से वेतन';

  @override
  String get form16Exemptions => 'घटाएँ: धारा 16 के अंतर्गत छूट और कटौतियाँ';

  @override
  String get form16HraExempt => 'मकान किराया भत्ता छूट';

  @override
  String get form16StandardDeduction => 'मानक कटौती';

  @override
  String get form16Pt => 'व्यवसाय कर';

  @override
  String get form16HouseProperty => 'गृह संपत्ति से आय (गृह ऋण ब्याज)';

  @override
  String get form16ChapterVIA => 'अध्याय VI-A के अंतर्गत कटौतियाँ';

  @override
  String get form16TaxableIncome => 'कुल कर योग्य आय';

  @override
  String get form16Tax => 'कुल आय पर कर';

  @override
  String get form16Rebate => 'धारा 87A के अंतर्गत छूट';

  @override
  String get form16Surcharge => 'अधिभार';

  @override
  String get form16Cess => 'स्वास्थ्य और शिक्षा उपकर';

  @override
  String get form16Total => 'देय कर';

  @override
  String get form16Regime => 'कर व्यवस्था';

  @override
  String get form16TdsQuarterly => 'कटा और जमा कर';

  @override
  String get form16Quarter => 'तिमाही';

  @override
  String get form16Challans => 'चालान (बीएसआर कोड · तारीख · क्रमांक)';

  @override
  String get form16TdsDeducted => 'कुल कटा कर';

  @override
  String get form16Balance => 'देय (वापसी योग्य) कर';

  @override
  String get form16Verification =>
      'प्रमाणित किया जाता है कि उपरोक्त जानकारी उपलब्ध खातों, दस्तावेज़ों और अभिलेखों के आधार पर सत्य और सही है।';

  @override
  String get form16Signature =>
      'कर काटने के लिए ज़िम्मेदार व्यक्ति के हस्ताक्षर';

  @override
  String get form16PartA => 'भाग A (ट्रेसेस से) साथ लगाना है।';

  @override
  String form16Missing(String months) {
    return '$months की वेतन पर्चियाँ यहाँ नहीं हैं (Varchasv से पहले भुगतान)। हस्ताक्षर से पहले वह वेतन और कर जोड़ें।';
  }

  @override
  String get mfgBomsTitle => 'सामग्री सूची (BOM)';

  @override
  String get mfgBomsSubtitle =>
      'आप जो बनाते हैं उसमें क्या लगता है: बर्बादी, वर्क-सेंटर समय और ओवरहेड सहित।';

  @override
  String get mfgBomsNew => 'नया बीओएम';

  @override
  String get mfgBomsItem => 'बनने वाली वस्तु';

  @override
  String get mfgBomsVersion => 'संस्करण';

  @override
  String get mfgBomsOutputQty => 'बनता है (मात्रा)';

  @override
  String get mfgBomsOverhead => 'प्रति बैच स्थिर ओवरहेड (₹)';

  @override
  String get mfgBomsComponent => 'सामग्री';

  @override
  String get mfgBomsQty => 'मात्रा';

  @override
  String get mfgBomsWastage => 'बर्बादी %';

  @override
  String get mfgBomsOperations => 'प्रक्रियाएँ';

  @override
  String get mfgBomsOperation => 'प्रक्रिया';

  @override
  String get mfgBomsWorkCentre => 'वर्क सेंटर';

  @override
  String get mfgBomsMinutes => 'मिनट';

  @override
  String get mfgBomsAddLine => 'सामग्री जोड़ें';

  @override
  String get mfgBomsAddOperation => 'प्रक्रिया जोड़ें';

  @override
  String get mfgBomsSave => 'बीओएम सहेजें';

  @override
  String get mfgBomsMakeDefault => 'डिफ़ॉल्ट बनाएँ';

  @override
  String get mfgBomsDefault => 'डिफ़ॉल्ट';

  @override
  String get mfgBomsArchive => 'संग्रहित करें';

  @override
  String get mfgBomsArchived => 'संग्रहित';

  @override
  String get mfgBomsUnitCost => 'प्रति इकाई लागत';

  @override
  String get mfgBomsOverheadPerUnit => 'प्रति इकाई ओवरहेड';

  @override
  String get mfgBomsRate => 'दर';

  @override
  String get mfgBomsCost => 'लागत';

  @override
  String get mfgBomsNone => 'अभी कोई बीओएम नहीं।';

  @override
  String get mfgBomsNotes => 'टिप्पणी';

  @override
  String mfgBomsLines(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count सामग्रियाँ',
      one: '$count सामग्री',
    );
    return '$_temp0';
  }

  @override
  String get mfgWorkCentresTitle => 'वर्क सेंटर';

  @override
  String get mfgWorkCentresName => 'वर्क सेंटर';

  @override
  String get mfgWorkCentresCostPerHour => 'प्रति घंटा लागत (₹)';

  @override
  String get mfgWorkCentresAdd => 'वर्क सेंटर जोड़ें';

  @override
  String get mfgWorkCentresSave => 'सहेजें';

  @override
  String get mfgOrdersTitle => 'उत्पादन आदेश';

  @override
  String get mfgOrdersSubtitle =>
      'उत्पादन की योजना, रिलीज़ और पूरा करना। सामग्री स्टॉक से घटती है और उत्पाद लागत पर आता है।';

  @override
  String get mfgOrdersNew => 'नया उत्पादन आदेश';

  @override
  String get mfgOrdersItem => 'वस्तु';

  @override
  String get mfgOrdersQty => 'मात्रा';

  @override
  String get mfgOrdersDate => 'तारीख';

  @override
  String get mfgOrdersStatus => 'स्थिति';

  @override
  String get mfgOrdersStatusesPlanned => 'योजना';

  @override
  String get mfgOrdersStatusesReleased => 'रिलीज़';

  @override
  String get mfgOrdersStatusesCompleted => 'पूरा';

  @override
  String get mfgOrdersStatusesCancelled => 'रद्द';

  @override
  String get mfgOrdersProduced => 'बना';

  @override
  String get mfgOrdersRejected => 'अस्वीकृत';

  @override
  String get mfgOrdersRelease => 'रिलीज़ करें';

  @override
  String get mfgOrdersIssue => 'अतिरिक्त सामग्री दें';

  @override
  String get mfgOrdersComplete => 'उत्पादन दर्ज करें';

  @override
  String get mfgOrdersGoodQty => 'अच्छी मात्रा';

  @override
  String get mfgOrdersRejectedQty => 'अस्वीकृत';

  @override
  String get mfgOrdersClose => 'इसके बाद आदेश बंद करें';

  @override
  String get mfgOrdersRemaining => 'बनाना बाकी';

  @override
  String get mfgOrdersMaterials => 'बाकी के लिए सामग्री';

  @override
  String get mfgOrdersEntries => 'इतिहास';

  @override
  String get mfgOrdersUnitCost => 'इकाई लागत';

  @override
  String get mfgOrdersMaterialCost => 'सामग्री लागत';

  @override
  String get mfgOrdersOverheadCost => 'ओवरहेड';

  @override
  String get mfgOrdersKindsIssue => 'अतिरिक्त सामग्री';

  @override
  String get mfgOrdersKindsComplete => 'उत्पादन';

  @override
  String get mfgOrdersReleaseNow => 'तुरंत रिलीज़ करें';

  @override
  String get mfgOrdersNone => 'अभी कोई उत्पादन आदेश नहीं।';

  @override
  String get mfgOrdersSave => 'आदेश बनाएँ';

  @override
  String get mfgOrdersCancel => 'आदेश रद्द करें';

  @override
  String get mfgMrpTitle => 'सामग्री योजना (एमआरपी)';

  @override
  String get mfgMrpSubtitle =>
      'खुले बिक्री आदेशों और रीऑर्डर स्तर के लिए क्या बनाना और खरीदना है, स्टॉक और पहले से ऑर्डर घटाकर।';

  @override
  String get mfgMrpAsOf => 'योजना तारीख';

  @override
  String get mfgMrpAction => 'क्रिया';

  @override
  String get mfgMrpActionsMake => 'बनाएँ';

  @override
  String get mfgMrpActionsBuy => 'खरीदें';

  @override
  String get mfgMrpQty => 'मात्रा';

  @override
  String get mfgMrpNeedBy => 'कब तक चाहिए';

  @override
  String get mfgMrpReleaseBy => 'कब शुरू / ऑर्डर करें';

  @override
  String get mfgMrpOnHand => 'स्टॉक में';

  @override
  String get mfgMrpOnOrder => 'ऑर्डर पर';

  @override
  String get mfgMrpSupplier => 'आपूर्तिकर्ता';

  @override
  String get mfgMrpConvert => 'चुने हुए के आदेश बनाएँ';

  @override
  String mfgMrpCreated(String orders) {
    return '$orders बने।';
  }

  @override
  String get mfgMrpNone =>
      'योजना की ज़रूरत नहीं: स्टॉक और ऑर्डर माँग पूरी करते हैं।';

  @override
  String get mfgJobWorkTitle => 'जॉब वर्क';

  @override
  String get mfgJobWorkSubtitle =>
      'चालान पर जॉब वर्कर को भेजा और प्रोसेस होकर लौटा माल। इनपुट एक साल में (पूँजीगत माल तीन साल में) लौटना चाहिए।';

  @override
  String get mfgJobWorkSend => 'जॉब वर्क के लिए भेजें';

  @override
  String get mfgJobWorkReceive => 'वापस प्राप्त करें';

  @override
  String get mfgJobWorkJobWorker => 'जॉब वर्कर';

  @override
  String get mfgJobWorkProcess => 'प्रक्रिया';

  @override
  String get mfgJobWorkSent => 'भेजा';

  @override
  String get mfgJobWorkPending => 'जॉब वर्कर के पास';

  @override
  String get mfgJobWorkReturnBy => 'कब तक लौटाना';

  @override
  String get mfgJobWorkOverdue => 'देरी';

  @override
  String get mfgJobWorkReceived => 'प्राप्त वस्तु';

  @override
  String get mfgJobWorkConsumed => 'लगे इनपुट';

  @override
  String get mfgJobWorkCharges => 'जॉब शुल्क (₹)';

  @override
  String get mfgJobWorkFrom => 'किस चालान से';

  @override
  String get mfgJobWorkItc04 => 'आईटीसी-04 (अर्धवार्षिक)';

  @override
  String get mfgJobWorkHalf => 'छमाही';

  @override
  String get mfgJobWorkHalvesH1 => 'अप्रैल–सितंबर';

  @override
  String get mfgJobWorkHalvesH2 => 'अक्टूबर–मार्च';

  @override
  String get mfgJobWorkSentTable => 'भेजा गया माल';

  @override
  String get mfgJobWorkReceivedTable => 'वापस मिला माल';

  @override
  String get mfgJobWorkPendingTable => 'जॉब वर्करों के पास बाकी';

  @override
  String get mfgJobWorkNone => 'अभी कोई जॉब वर्क नहीं।';

  @override
  String get mfgJobWorkCapitalGoods => 'पूँजीगत माल';

  @override
  String get mfgErrorsBomCycle =>
      'इससे चक्र बनता है: कोई वस्तु खुद पर निर्भर होगी।';

  @override
  String get mfgErrorsBomEmpty => 'कम से कम एक सामग्री जोड़ें।';

  @override
  String get mfgErrorsInvalidOutputQty => 'एक बैच में कितना बनता है, डालें।';

  @override
  String get mfgErrorsDuplicateComponent => 'एक सामग्री दो बार है।';

  @override
  String get mfgErrorsUnknownWorkCentre => 'वर्क सेंटर चुनें।';

  @override
  String get mfgErrorsNoBom => 'इस वस्तु का कोई सक्रिय बीओएम नहीं।';

  @override
  String get mfgErrorsBomArchived => 'यह बीओएम संग्रहित है।';

  @override
  String get mfgErrorsOrderNotPlanned =>
      'केवल योजना वाला आदेश रिलीज़ हो सकता है।';

  @override
  String get mfgErrorsOrderNotReleased => 'पहले आदेश रिलीज़ करें।';

  @override
  String get mfgErrorsSupplierRequired =>
      'खरीदने वाली वस्तुओं के लिए आपूर्तिकर्ता चुनें।';

  @override
  String get mfgErrorsUnknownJobWorker =>
      'जॉब वर्कर के रूप में आपूर्तिकर्ता या ग्राहक चुनें।';

  @override
  String get mfgErrorsUnknownChallan => 'भेजा गया चालान चुनें।';

  @override
  String get mfgErrorsChallanCancelled => 'यह चालान रद्द है।';

  @override
  String get mfgErrorsItemNotSent => 'यह वस्तु इस चालान पर नहीं भेजी गई।';

  @override
  String get mfgErrorsMoreThanSent => 'जॉब वर्कर के पास बची मात्रा से अधिक।';

  @override
  String get mfgErrorsChallanHasReceipts =>
      'इस चालान पर माल लौट चुका है; पहले वह रद्द करें।';

  @override
  String get posBillingTitle => 'बिलिंग';

  @override
  String get posBillingTerminal => 'काउंटर';

  @override
  String get posBillingChooseTerminal => 'काउंटर चुनें';

  @override
  String get posBillingOpenShift => 'शिफ़्ट शुरू करें';

  @override
  String get posBillingOpeningCash => 'शुरुआती नकद (₹)';

  @override
  String get posBillingCloseShift => 'शिफ़्ट बंद करें';

  @override
  String get posBillingCountedCash => 'गिना गया नकद (₹)';

  @override
  String get posBillingExpected => 'अपेक्षित';

  @override
  String get posBillingDifference => 'अंतर';

  @override
  String get posBillingSearch => 'बारकोड स्कैन करें या वस्तु खोजें';

  @override
  String get posBillingCart => 'बिल';

  @override
  String get posBillingEmpty => 'बिल शुरू करने के लिए वस्तुएँ जोड़ें।';

  @override
  String get posBillingQty => 'मात्रा';

  @override
  String get posBillingPrice => 'मूल्य';

  @override
  String get posBillingAmount => 'राशि';

  @override
  String get posBillingDiscount => 'बिल छूट (₹)';

  @override
  String get posBillingCustomer => 'ग्राहक मोबाइल (पॉइंट के लिए)';

  @override
  String get posBillingCustomerName => 'नाम';

  @override
  String posBillingPoints(String points) {
    return '$points पॉइंट';
  }

  @override
  String get posBillingRedeem => 'पॉइंट भुनाएँ';

  @override
  String posBillingRedeemable(String points, String value) {
    return 'अधिकतम $points पॉइंट (₹$value)';
  }

  @override
  String get posBillingPayments => 'भुगतान';

  @override
  String get posBillingModesCash => 'नकद';

  @override
  String get posBillingModesUpi => 'यूपीआई';

  @override
  String get posBillingModesCard => 'कार्ड';

  @override
  String get posBillingModesCredit => 'उधार';

  @override
  String get posBillingReference => 'संदर्भ';

  @override
  String get posBillingAddPayment => 'भुगतान बाँटें';

  @override
  String get posBillingPay => 'बिल पूरा करें';

  @override
  String get posBillingTotal => 'कुल';

  @override
  String get posBillingChange => 'लौटाने हैं';

  @override
  String get posBillingDue => 'बाकी';

  @override
  String get posBillingTaxable => 'कर योग्य';

  @override
  String get posBillingTax => 'जीएसटी';

  @override
  String get posBillingRoundOff => 'राउंड ऑफ़';

  @override
  String posBillingDone(String number) {
    return 'बिल $number सहेजा गया';
  }

  @override
  String get posBillingPrint => 'रसीद प्रिंट करें';

  @override
  String get posBillingNewBill => 'नया बिल';

  @override
  String get posBillingShiftTotals => 'इस शिफ़्ट में';

  @override
  String get posBillingBills => 'बिल';

  @override
  String get posBillingDeviceTerminal =>
      'यह काउंटर अपने डिवाइस (ऑफ़लाइन ऐप) से बिल करता है।';

  @override
  String posBillingApplyOffer(String name) {
    return 'Apply $name';
  }

  @override
  String get posBillsTitle => 'पीओएस बिल';

  @override
  String get posBillsSubtitle => 'किसी दिन के सभी काउंटरों के बिल।';

  @override
  String get posBillsDate => 'तारीख';

  @override
  String get posBillsNumber => 'बिल नं.';

  @override
  String get posBillsTime => 'समय';

  @override
  String get posBillsMode => 'भुगतान';

  @override
  String get posBillsVoid => 'रद्द करें';

  @override
  String get posBillsVoided => 'रद्द';

  @override
  String get posBillsReason => 'कारण';

  @override
  String get posBillsSummary => 'दिन का सारांश';

  @override
  String get posBillsTopItems => 'सबसे ज़्यादा बिकी';

  @override
  String get posBillsMismatch => 'डिवाइस का कुल अलग था';

  @override
  String get posBillsNone => 'इस दिन कोई बिल नहीं।';

  @override
  String get posSettingsTitle => 'काउंटर सेटिंग';

  @override
  String get posSettingsSubtitle =>
      'दाम, लॉयल्टी पॉइंट, छूट की सीमा और काउंटर।';

  @override
  String get posSettingsPricesIncludeTax => 'मूल्य में जीएसटी शामिल';

  @override
  String get posSettingsLoyalty => 'लॉयल्टी पॉइंट';

  @override
  String get posSettingsLoyaltyEnabled => 'लॉयल्टी पॉइंट दें';

  @override
  String get posSettingsPointsPer100 => 'प्रति ₹100 पॉइंट';

  @override
  String get posSettingsPointValue => 'एक पॉइंट का मूल्य (₹)';

  @override
  String get posSettingsMaxRedeem => 'बिल का अधिकतम भाग पॉइंट से (%)';

  @override
  String get posSettingsFooter => 'रसीद के नीचे';

  @override
  String get posSettingsTerminals => 'काउंटर';

  @override
  String get posSettingsTerminalName => 'काउंटर का नाम';

  @override
  String get posSettingsWarehouse => 'कहाँ से बिकता है';

  @override
  String get posSettingsDevice => 'ऑफ़लाइन डिवाइस';

  @override
  String get posSettingsNoDevice => 'कोई नहीं (वेब बिलिंग)';

  @override
  String get posSettingsAddTerminal => 'काउंटर जोड़ें';

  @override
  String get posSettingsSave => 'सहेजें';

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
  String get posReceiptTaxInvoice => 'कर बीजक';

  @override
  String get posReceiptBillOfSupply => 'कैश मेमो';

  @override
  String get posReceiptThanks => 'धन्यवाद! फिर पधारें।';

  @override
  String posReceiptPointsEarned(String points, String balance) {
    return 'मिले पॉइंट: $points · शेष $balance';
  }

  @override
  String get posErrorsSessionNotOpen => 'पहले इस काउंटर पर शिफ़्ट शुरू करें।';

  @override
  String get posErrorsSessionAlreadyOpen =>
      'इस काउंटर पर शिफ़्ट पहले से चालू है।';

  @override
  String get posErrorsSessionClosed => 'वह शिफ़्ट बंद है।';

  @override
  String get posErrorsDeviceTerminal => 'यह काउंटर अपने डिवाइस से बिल करता है।';

  @override
  String get posErrorsTerminalOnOtherDevice =>
      'यह काउंटर किसी दूसरे डिवाइस का है।';

  @override
  String get posErrorsTooManyPoints => 'इस बिल पर इतने पॉइंट नहीं लग सकते।';

  @override
  String get posErrorsLoyaltyNotAvailable =>
      'पहले ग्राहक का मोबाइल नंबर डालें।';

  @override
  String get posErrorsOverpaidNonCash =>
      'यूपीआई और कार्ड बाकी राशि से अधिक नहीं हो सकते।';

  @override
  String get posErrorsUnderpaid => 'बिल का पूरा भुगतान नहीं हुआ।';

  @override
  String get posErrorsInvalidPayment => 'भुगतान राशि डालें।';

  @override
  String get posErrorsCustomerRequiredForCredit =>
      'उधार बिक्री के लिए ग्राहक चुनें।';

  @override
  String get posErrorsDiscountExceedsAmount => 'छूट बिल से अधिक है।';

  @override
  String get posErrorsVoidSameDayOnly => 'केवल आज के बिल रद्द हो सकते हैं।';

  @override
  String get posErrorsOrderNotOpen => 'यह आदेश बंद है।';

  @override
  String get posErrorsBillNumberTaken => 'यह बिल नंबर पहले से उपयोग में है।';

  @override
  String get posErrorsInvalidPhone => '10 अंकों का मोबाइल नंबर डालें।';

  @override
  String get posErrorsNoLines => 'कम से कम एक वस्तु जोड़ें।';

  @override
  String get posErrorsHelperIsSalesman =>
      'The helper cannot be the salesman on the same bill.';

  @override
  String get posErrorsOfferNoReturn =>
      'Goods bought on an offer that does not allow returns cannot be returned.';

  @override
  String get posDeviceNoTerminal =>
      'इस डिवाइस पर कोई बिलिंग काउंटर नहीं है। वेब पर POS सेटिंग्स खोलकर किसी काउंटर को इस डिवाइस से जोड़ें, फिर सिंक करें।';

  @override
  String get posDeviceTodayBills => 'इस डिवाइस के आज के बिल';

  @override
  String get posDeviceWaiting => 'अपलोड होना बाकी';

  @override
  String get posDeviceUploaded => 'अपलोड हो गया';

  @override
  String posDeviceFailed(String error) {
    return 'स्वीकार नहीं हुआ: $error';
  }

  @override
  String posDeviceMismatch(String total) {
    return 'सर्वर का कुल $total';
  }

  @override
  String get posDeviceOfflineNote =>
      'बिल इसी डिवाइस पर क्रमांकित होते हैं और ऑनलाइन होने पर अपलोड हो जाते हैं।';

  @override
  String get posDeviceNoFiscalYear =>
      'आज की तारीख किसी वित्त वर्ष में नहीं है। पहले क्लाउड से सिंक करें।';

  @override
  String get posPromoReferredBy => 'किसने भेजा (मोबाइल)';

  @override
  String posPromoReferredHint(String points) {
    return 'उन्हें $points पॉइंट मिलेंगे';
  }

  @override
  String get posPromoCoupon => 'कूपन कोड';

  @override
  String posPromoCouponOk(String off) {
    return '$off छूट';
  }

  @override
  String get posPromoCard => 'डिस्काउंट कार्ड';

  @override
  String get posPromoCardOff => 'डिस्काउंट कार्ड';

  @override
  String posPromoCouponOff(String code) {
    return 'कूपन $code';
  }

  @override
  String posPromoVoucher(String code) {
    return 'गिफ्ट वाउचर $code';
  }

  @override
  String get posPromoToPay => 'भुगतान करना है';

  @override
  String get posPromoVoucherCode => 'गिफ्ट वाउचर कोड';

  @override
  String get posPromoUseVoucher => 'वाउचर लगाएँ';

  @override
  String get posPromoReferralPoints => 'रेफ़रल पॉइंट';

  @override
  String get posPromoReferralPointsHint =>
      'उस सदस्य को जिसका भेजा ग्राहक जुड़कर खरीदे (0 = बंद)';

  @override
  String get posPromoErrorsCouponNotFound => 'ऐसा कोई कूपन नहीं, या बंद है।';

  @override
  String get posPromoErrorsCouponNotValidToday => 'यह कूपन आज मान्य नहीं है।';

  @override
  String get posPromoErrorsCouponUsedUp => 'यह कूपन पूरा इस्तेमाल हो चुका है।';

  @override
  String get posPromoErrorsCouponMinBill =>
      'बिल इस कूपन की न्यूनतम राशि से कम है।';

  @override
  String get posPromoErrorsCardNotFound =>
      'ऐसा कोई डिस्काउंट कार्ड नहीं, या बंद है।';

  @override
  String get posPromoErrorsCardExpired =>
      'यह डिस्काउंट कार्ड समाप्त हो चुका है।';

  @override
  String get posPromoErrorsVoucherNotFound => 'उस कोड का कोई गिफ्ट वाउचर नहीं।';

  @override
  String get posPromoErrorsVoucherNotUsable =>
      'यह गिफ्ट वाउचर पूरा इस्तेमाल हो चुका या समाप्त है।';

  @override
  String get posPromoErrorsVoucherBalanceLow => 'वाउचर पर इतनी रकम नहीं बची।';

  @override
  String get posPromoErrorsVoucherMoreThanBill =>
      'वाउचर की रकम बिल से ज़्यादा है।';

  @override
  String get posPromoErrorsVoucherTwice => 'एक ही वाउचर दो बार डाला गया।';

  @override
  String get posPromoErrorsOnlineOnly =>
      'कूपन, कार्ड और गिफ्ट वाउचर के लिए ऑनलाइन काउंटर चाहिए।';

  @override
  String get posCounterControls => 'काउंटर नियंत्रण';

  @override
  String get posCounterAllowRateChange => 'कैशियर दर बदल सकते हैं';

  @override
  String get posCounterRequireSalesman => 'हर लाइन पर सेल्समैन ज़रूरी';

  @override
  String get posCounterMaxLineDiscount => 'सबसे बड़ी लाइन छूट, %';

  @override
  String get posCounterMaxBillDiscount => 'सबसे बड़ी बिल छूट, %';

  @override
  String get posCounterLimitHint =>
      'खाली: कोई सीमा नहीं। ज़्यादा पर अनुमोदक का कारण चाहिए।';

  @override
  String get posCounterSalesman => 'सेल्समैन';

  @override
  String get posCounterNoSalesman => 'कोई सेल्समैन नहीं';

  @override
  String get posCounterBillSalesman => 'बिल का सेल्समैन';

  @override
  String get posCounterRate => 'दर';

  @override
  String get posCounterRateLocked => 'दर लॉक है';

  @override
  String get posCounterDisc => 'छूट ₹';

  @override
  String get posCounterLineDiscount => 'लाइन छूट रुपये में';

  @override
  String posCounterVisits(String n) {
    return 'आना: $n बार';
  }

  @override
  String posCounterSpent(String v) {
    return 'ख़र्च $v';
  }

  @override
  String posCounterReturned(String v) {
    return 'वापस $v';
  }

  @override
  String posCounterLastVisit(String date) {
    return 'आख़िरी बार $date';
  }

  @override
  String get posCounterBuys => 'आमतौर पर लेते हैं';

  @override
  String get posCounterNewCustomer => 'नया ग्राहक: इस बिल से जुड़ेंगे।';

  @override
  String get posCounterApprovalReason => 'अनुमति का कारण';

  @override
  String get posCounterBrokenRate => 'दर बदली';

  @override
  String get posCounterBrokenLineDiscount => 'लाइन छूट सीमा से ज़्यादा';

  @override
  String get posCounterBrokenBillDiscount => 'बिल छूट सीमा से ज़्यादा';

  @override
  String get posCounterNeedsApprover => 'मैनेजर की अनुमति चाहिए';

  @override
  String get posCounterHold => 'बिल रोकें';

  @override
  String posCounterHeldBills(String n) {
    return 'रुके बिल ($n)';
  }

  @override
  String get posCounterHoldLabel => 'किसके लिए? (वैकल्पिक)';

  @override
  String get posCounterHoldNow => 'रोकें';

  @override
  String get posCounterUnnamed => 'ग्राहक';

  @override
  String posCounterPieces(String n) {
    return 'पीस: $n';
  }

  @override
  String get posCounterResume => 'इसका बिल बनाएँ';

  @override
  String get posCounterNoneHeld => 'कोई रुका बिल नहीं।';

  @override
  String get posCounterHoldFirst =>
      'दूसरा उठाने से पहले मौजूदा बिल रोकें या पूरा करें।';

  @override
  String get posCounterSizeStock => 'यहाँ साइज़वार स्टॉक';

  @override
  String get posCounterAddSize => 'यह रंग और साइज़ जोड़ें';

  @override
  String get posCounterKeysSearch => 'स्कैन या खोज';

  @override
  String get posCounterKeysHold => 'बिल रोकें';

  @override
  String get posCounterKeysHeld => 'रुके बिल';

  @override
  String get posCounterKeysCustomer => 'ग्राहक';

  @override
  String get posCounterKeysDiscount => 'छूट';

  @override
  String get posCounterKeysCash => 'पूरा नकद';

  @override
  String get posCounterKeysUpi => 'पूरा UPI';

  @override
  String get posCounterKeysCard => 'पूरा कार्ड';

  @override
  String get posCounterKeysPay => 'बिल पूरा करें';

  @override
  String get posCounterKeysExchange => 'वापसी या बदली';

  @override
  String get posCounterErrorsRateLocked =>
      'दर लॉक है। मैनेजर कारण के साथ अनुमति दे सकते हैं।';

  @override
  String get posCounterErrorsDiscountOverLimit =>
      'लाइन छूट सीमा से ज़्यादा है। मैनेजर कारण के साथ अनुमति दे सकते हैं।';

  @override
  String get posCounterErrorsBillDiscountOverLimit =>
      'बिल छूट सीमा से ज़्यादा है। मैनेजर कारण के साथ अनुमति दे सकते हैं।';

  @override
  String get posCounterErrorsSalesmanRequired => 'हर लाइन का सेल्समैन चुनें।';

  @override
  String get posCounterErrorsUnknownSalesman =>
      'वह सेल्समैन स्टाफ़ सूची में नहीं है।';

  @override
  String get posCounterErrorsHeldBillGone =>
      'वह रुका बिल पहले ही उठा लिया गया।';

  @override
  String get posCounterAutoSendBill =>
      'ग्राहक मोबाइल दे तो बिल अपने आप व्हाट्सऐप पर भेजें';

  @override
  String get posCounterBrowse => 'आइटम देखें';

  @override
  String get posCounterItem => 'आइटम';

  @override
  String posCounterPiecesInBill(String n) {
    return 'बिल में $n पीस';
  }

  @override
  String posCounterGrossAtRate(String v) {
    return 'दर पर कुल $v';
  }

  @override
  String get posCounterOffers => 'छूट और ऑफ़र';

  @override
  String get posCounterBreakdown => 'बिल का ब्योरा';

  @override
  String get posCounterInclGst => 'GST सहित';

  @override
  String get posCounterBillItems => 'बिल के आइटम';

  @override
  String get posCounterScanToStart =>
      'बिल शुरू करने के लिए बारकोड स्कैन करें या खोजें। होल्ड बिल उठाने के लिए F4 दबाएँ।';

  @override
  String get posCounterBillHelper => 'Helper';

  @override
  String get posCounterSerials => 'Serial numbers, one for each piece';

  @override
  String get bankingAccountsTitle => 'बैंक';

  @override
  String get bankingAccountsSubtitle => 'बैंक स्टेटमेंट को खातों से मिलाएँ।';

  @override
  String get bankingAccountsBookBalance => 'खातों के अनुसार';

  @override
  String get bankingAccountsStatementBalance => 'बैंक के अनुसार';

  @override
  String bankingAccountsAsOf(String date) {
    return '$date को';
  }

  @override
  String bankingAccountsUnmatched(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count पंक्तियाँ मिलानी हैं',
      one: '$count पंक्ति मिलानी है',
    );
    return '$_temp0';
  }

  @override
  String get bankingAccountsAllMatched => 'सब मिल गए';

  @override
  String get bankingAccountsNone =>
      'अभी कोई बैंक खाता नहीं है। खातों की सूची में बैंक खाते के अंतर्गत एक लेजर जोड़ें।';

  @override
  String get bankingAccountsReconcile => 'मिलान करें';

  @override
  String get bankingAccountsNoStatement => 'अभी कोई स्टेटमेंट नहीं';

  @override
  String get bankingProfileTitle => 'बैंक विवरण';

  @override
  String get bankingProfileBankName => 'बैंक';

  @override
  String get bankingProfileLast4 => 'खाता (अंतिम 4 अंक)';

  @override
  String get bankingProfileIfsc => 'आईएफ़एससी';

  @override
  String get bankingProfileSave => 'सहेजें';

  @override
  String get bankingImportTitle => 'स्टेटमेंट आयात करें';

  @override
  String get bankingImportHint =>
      'नेट बैंकिंग से स्टेटमेंट CSV में डाउनलोड करें (Excel से: Save As → CSV)। कॉलम उनके शीर्षक से पहचाने जाते हैं, इसलिए ज़्यादातर भारतीय बैंकों के स्टेटमेंट चलते हैं।';

  @override
  String get bankingImportFile => 'स्टेटमेंट फ़ाइल (CSV)';

  @override
  String get bankingImportButton => 'आयात करें';

  @override
  String bankingImportDone(String added, String duplicates, String matched) {
    return '$added पंक्तियाँ जोड़ी गईं, $duplicates पहले से थीं, $matched अपने आप मिलाई गईं।';
  }

  @override
  String get bankingFeedTitle => 'बैंक फ़ीड';

  @override
  String get bankingFeedHint =>
      'सहमति देने के बाद लेन-देन RBI के अकाउंट एग्रीगेटर ढाँचे से आते हैं। प्रदाता से अनुबंध होने तक एक सिम्युलेटर काम करता है।';

  @override
  String get bankingFeedConnect => 'जोड़ें';

  @override
  String get bankingFeedFetch => 'अभी लाएँ';

  @override
  String get bankingFeedDisconnect => 'हटाएँ';

  @override
  String get bankingFeedStatusesActive => 'जुड़ा है';

  @override
  String get bankingFeedStatusesPending => 'सहमति की प्रतीक्षा';

  @override
  String get bankingFeedStatusesRevoked => 'हटाया गया';

  @override
  String bankingFeedFetched(String date) {
    return '$date तक लाया गया';
  }

  @override
  String bankingFeedDone(String added, String matched) {
    return '$added नए लेन-देन, $matched मिलाए गए।';
  }

  @override
  String get bankingTabsOpen => 'मिलाने हैं';

  @override
  String get bankingTabsMatched => 'मिल गए';

  @override
  String get bankingTabsIgnored => 'छोड़े गए';

  @override
  String get bankingTabsBrs => 'मिलान विवरण';

  @override
  String get bankingLinesDate => 'तारीख़';

  @override
  String get bankingLinesDescription => 'विवरण';

  @override
  String get bankingLinesWithdrawal => 'निकासी';

  @override
  String get bankingLinesDeposit => 'जमा';

  @override
  String get bankingLinesBalance => 'शेष';

  @override
  String get bankingLinesSuggestion => 'संभवतः';

  @override
  String get bankingLinesAccept => 'मिलाएँ';

  @override
  String get bankingLinesCreate => 'प्रविष्टि दर्ज करें';

  @override
  String get bankingLinesIgnore => 'छोड़ें';

  @override
  String get bankingLinesByHand => 'प्रविष्टि खोजें';

  @override
  String get bankingLinesUnmatch => 'मिलान हटाएँ';

  @override
  String get bankingLinesRestore => 'वापस लाएँ';

  @override
  String get bankingLinesAccount => 'किस लेजर में';

  @override
  String get bankingLinesNarration => 'विवरण';

  @override
  String bankingLinesRule(String account) {
    return 'नियम: $account';
  }

  @override
  String get bankingLinesApplyRules => 'नियम वाली सभी पंक्तियाँ दर्ज करें';

  @override
  String bankingLinesRulesDone(String count) {
    return '$count प्रविष्टियाँ दर्ज हुईं।';
  }

  @override
  String get bankingLinesNone => 'यहाँ कुछ नहीं है।';

  @override
  String bankingLinesEntries(String from, String to) {
    return '$from से $to तक की बिना मिलान वाली प्रविष्टियाँ';
  }

  @override
  String get bankingLinesMatchSelected => 'चुनी हुई मिलाएँ';

  @override
  String bankingLinesSelectedTotal(String total, String amount) {
    return '$amount में से $total चुना';
  }

  @override
  String get bankingLinesReasonsAmount => 'समान राशि';

  @override
  String get bankingLinesReasonsSameDay => 'उसी दिन';

  @override
  String get bankingLinesReasonsReference => 'समान संदर्भ';

  @override
  String get bankingLinesReasonsParty => 'पक्ष का नाम';

  @override
  String get bankingLinesIgnoreReason => 'Why is this line being set aside?';

  @override
  String get bankingLinesIgnoreHint =>
      'The reason and your name are kept. The line stays a difference in the reconciliation until an entry is made for it.';

  @override
  String get bankingLinesIgnoreSubmit => 'Set aside';

  @override
  String get bankingBrsAsOf => 'तारीख़';

  @override
  String get bankingBrsPerBooks => 'खातों के अनुसार शेष';

  @override
  String get bankingBrsNotPresented =>
      'जोड़ें: जारी किए गए पर अभी प्रस्तुत न हुए चेक';

  @override
  String get bankingBrsNotCredited => 'घटाएँ: जमा जो बैंक ने अभी नहीं दिखाई';

  @override
  String get bankingBrsBankDebits =>
      'घटाएँ: बैंक के डेबिट जो खातों में नहीं हैं';

  @override
  String get bankingBrsBankCredits =>
      'जोड़ें: बैंक के क्रेडिट जो खातों में नहीं हैं';

  @override
  String get bankingBrsPerBank => 'बैंक के अनुसार शेष';

  @override
  String bankingBrsStatement(String date) {
    return '$date को स्टेटमेंट शेष';
  }

  @override
  String get bankingBrsDifference => 'अंतर';

  @override
  String get bankingBrsBalanced => 'मिलान पूरा';

  @override
  String get bankingRulesTitle => 'बैंक नियम';

  @override
  String get bankingRulesSubtitle =>
      'इन शब्दों वाली स्टेटमेंट पंक्तियाँ एक क्लिक में किसी लेजर में दर्ज होती हैं (बैंक शुल्क, ब्याज, स्थायी निर्देश)।';

  @override
  String get bankingRulesContains => 'विवरण में हो';

  @override
  String get bankingRulesDirection => 'पैसा';

  @override
  String get bankingRulesDirectionsIn => 'आया';

  @override
  String get bankingRulesDirectionsOut => 'गया';

  @override
  String get bankingRulesDirectionsAny => 'आया या गया';

  @override
  String get bankingRulesAccount => 'किस लेजर में';

  @override
  String get bankingRulesNarration => 'विवरण';

  @override
  String get bankingRulesPriority => 'प्राथमिकता';

  @override
  String get bankingRulesAdd => 'नियम जोड़ें';

  @override
  String get bankingRulesSave => 'सहेजें';

  @override
  String get bankingSettlementsTitle => 'गेटवे सेटलमेंट';

  @override
  String get bankingSettlementsSubtitle =>
      'Razorpay, PhonePe, Paytm आदि से भुगतान: वसूली में से रिफ़ंड, शुल्क और शुल्क पर जीएसटी घटाकर बैंक में एक क्रेडिट।';

  @override
  String get bankingSettlementsProvider => 'गेटवे';

  @override
  String get bankingSettlementsBank => 'किस बैंक में आया';

  @override
  String get bankingSettlementsClearing => 'वसूली किस खाते में दर्ज थी';

  @override
  String get bankingSettlementsFile => 'सेटलमेंट रिपोर्ट (CSV)';

  @override
  String get bankingSettlementsImport => 'आयात करें';

  @override
  String bankingSettlementsDone(String posted, String skipped, String matched) {
    return '$posted भुगतान दर्ज हुए, $skipped पहले से थे, $matched बैंक से मिले।';
  }

  @override
  String get bankingSettlementsSettlementId => 'सेटलमेंट';

  @override
  String get bankingSettlementsSettledOn => 'तारीख़';

  @override
  String get bankingSettlementsPayments => 'भुगतान';

  @override
  String get bankingSettlementsGross => 'वसूली';

  @override
  String get bankingSettlementsRefunds => 'रिफ़ंड';

  @override
  String get bankingSettlementsFees => 'शुल्क';

  @override
  String get bankingSettlementsTax => 'शुल्क पर जीएसटी';

  @override
  String get bankingSettlementsNet => 'प्राप्त राशि';

  @override
  String get bankingSettlementsMatched => 'बैंक में';

  @override
  String get bankingSettlementsNone => 'अभी कोई सेटलमेंट नहीं।';

  @override
  String get bankingErrorsNoHeader =>
      'शीर्षक वाली पंक्ति नहीं मिली। स्टेटमेंट को कॉलम शीर्षकों के साथ CSV में सहेजें।';

  @override
  String get bankingErrorsNoRows => 'फ़ाइल में कोई लेन-देन नहीं मिला।';

  @override
  String get bankingErrorsBadAmount => 'फ़ाइल की कोई राशि पढ़ी नहीं जा सकी।';

  @override
  String get bankingErrorsUnknownFormat =>
      'यह सेटलमेंट रिपोर्ट नहीं लगती (इसमें सेटलमेंट आईडी, राशि और शुल्क के कॉलम चाहिए)।';

  @override
  String get bankingErrorsInvalidFile => 'फ़ाइल पढ़ी नहीं जा सकी।';

  @override
  String get bankingErrorsNotABankAccount =>
      'बैंक खाते के अंतर्गत कोई लेजर चुनें।';

  @override
  String get bankingErrorsFeedNotConnected => 'पहले बैंक फ़ीड जोड़ें।';

  @override
  String get bankingErrorsLineAlreadyMatched =>
      'यह पंक्ति पहले से मिलाई जा चुकी है।';

  @override
  String get bankingErrorsVoucherNotOpen =>
      'यह प्रविष्टि पहले से मिलाई गई है या रद्द है।';

  @override
  String get bankingErrorsWrongDirection =>
      'आया पैसा केवल प्राप्तियों से और गया पैसा केवल भुगतानों से मिलता है।';

  @override
  String get bankingErrorsAmountsDiffer =>
      'प्रविष्टियों का जोड़ पंक्ति की राशि के बराबर नहीं है।';

  @override
  String get bankingErrorsSameAccount => 'कोई दूसरा लेजर चुनें।';

  @override
  String get bankingErrorsInvalidIfsc => 'सही आईएफ़एससी दर्ज करें।';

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
  String get assetsRegisterTitle => 'स्थायी संपत्ति';

  @override
  String get assetsRegisterSubtitle =>
      'रजिस्टर, कंपनी अधिनियम के अनुसार मूल्यह्रास, और आयकर ब्लॉक सूची।';

  @override
  String get assetsRegisterNew => 'संपत्ति जोड़ें';

  @override
  String get assetsRegisterCode => 'कोड';

  @override
  String get assetsRegisterName => 'संपत्ति';

  @override
  String get assetsRegisterClass => 'वर्ग';

  @override
  String get assetsRegisterPurchased => 'ख़रीदी';

  @override
  String get assetsRegisterPutToUse => 'उपयोग आरंभ';

  @override
  String get assetsRegisterCost => 'लागत';

  @override
  String get assetsRegisterAccumulated => 'अब तक मूल्यह्रास';

  @override
  String get assetsRegisterBookValue => 'बही मूल्य';

  @override
  String get assetsRegisterStatus => 'स्थिति';

  @override
  String get assetsRegisterStatusesActive => 'उपयोग में';

  @override
  String get assetsRegisterStatusesDisposed => 'बेची / हटाई गई';

  @override
  String get assetsRegisterLocation => 'स्थान';

  @override
  String get assetsRegisterSerialNo => 'सीरियल नं.';

  @override
  String get assetsRegisterCustodian => 'किसके पास';

  @override
  String get assetsRegisterNone => 'अभी कोई संपत्ति नहीं।';

  @override
  String get assetsClassesTitle => 'संपत्ति वर्ग';

  @override
  String get assetsClassesPresets => 'मानक वर्ग जोड़ें';

  @override
  String get assetsClassesPreset => 'वर्ग';

  @override
  String get assetsClassesAdd => 'जोड़ें';

  @override
  String get assetsClassesCustom => 'या अपना वर्ग बनाएँ';

  @override
  String get assetsClassesName => 'नाम';

  @override
  String get assetsClassesMethod => 'पद्धति';

  @override
  String get assetsClassesMethodsSlm => 'सीधी रेखा';

  @override
  String get assetsClassesMethodsWdv => 'घटते मूल्य';

  @override
  String get assetsClassesLife => 'उपयोगी जीवन (वर्ष)';

  @override
  String get assetsClassesResidual => 'अवशिष्ट मूल्य %';

  @override
  String get assetsClassesItBlock => 'आयकर ब्लॉक';

  @override
  String get assetsClassesItRate => 'कर दर %';

  @override
  String get assetsClassesBlocksBuilding => 'भवन';

  @override
  String get assetsClassesBlocksPlantMachinery => 'संयंत्र और मशीनरी';

  @override
  String get assetsClassesBlocksFurniture => 'फ़र्नीचर और फ़िटिंग';

  @override
  String get assetsClassesBlocksComputers => 'कंप्यूटर और सॉफ़्टवेयर';

  @override
  String get assetsClassesBlocksIntangibles => 'अमूर्त संपत्ति';

  @override
  String get assetsFormAcquisition => 'कैसे आई';

  @override
  String get assetsFormAcquisitionsSupplier => 'उधार पर ख़रीदी';

  @override
  String get assetsFormAcquisitionsPaid => 'नकद या बैंक से भुगतान';

  @override
  String get assetsFormAcquisitionsOpening => 'पहले से खातों में (आगे लाई गई)';

  @override
  String get assetsFormSupplier => 'आपूर्तिकर्ता';

  @override
  String get assetsFormPaidFrom => 'किससे भुगतान';

  @override
  String get assetsFormGstRate => 'जीएसटी दर % (इनपुट क्रेडिट लिया)';

  @override
  String get assetsFormSupplierGstin => 'आपूर्तिकर्ता का जीएसटीआईएन';

  @override
  String get assetsFormInvoiceRef => 'बिल नं.';

  @override
  String get assetsFormOpeningAccumulated => 'पहले लगाया गया मूल्यह्रास';

  @override
  String get assetsFormNotes => 'टिप्पणी';

  @override
  String get assetsFormSave => 'संपत्ति जोड़ें';

  @override
  String get assetsDetailHistory => 'लगाया गया मूल्यह्रास';

  @override
  String get assetsDetailPeriod => 'अवधि';

  @override
  String get assetsDetailDays => 'दिन';

  @override
  String get assetsDetailVoucher => 'प्रविष्टि';

  @override
  String get assetsDetailDispose => 'बेचें या हटाएँ';

  @override
  String get assetsDetailDisposeDate => 'तारीख़';

  @override
  String get assetsDetailSaleValue => 'बिक्री मूल्य (₹, हटाने पर 0)';

  @override
  String get assetsDetailReceivedIn => 'किसमें प्राप्त';

  @override
  String get assetsDetailSaleGst => 'बिक्री पर जीएसटी %';

  @override
  String get assetsDetailBuyerState => 'ख़रीदार का राज्य (यदि दूसरा हो)';

  @override
  String get assetsDetailDisposeButton => 'बिक्री दर्ज करें';

  @override
  String assetsDetailDisposed(String date, String value) {
    return '$date को $value में बेची';
  }

  @override
  String get assetsDetailProfit => 'बिक्री पर लाभ';

  @override
  String get assetsDetailLoss => 'बिक्री पर हानि';

  @override
  String get assetsDetailPurchase => 'ख़रीद प्रविष्टि';

  @override
  String get assetsDepreciationTitle => 'मूल्यह्रास';

  @override
  String get assetsDepreciationSubtitle =>
      'किसी माह, तिमाही या वर्ष का मूल्यह्रास लगाएँ। हर संपत्ति पिछली बार जहाँ तक लगा था वहाँ से आगे चलती है।';

  @override
  String get assetsDepreciationFrom => 'से';

  @override
  String get assetsDepreciationTo => 'तक';

  @override
  String get assetsDepreciationPreview => 'गणना करें';

  @override
  String get assetsDepreciationPost => 'मूल्यह्रास दर्ज करें';

  @override
  String get assetsDepreciationTotal => 'कुल';

  @override
  String get assetsDepreciationRuns => 'दर्ज मूल्यह्रास';

  @override
  String get assetsDepreciationNone => 'इस अवधि में लगाने को कुछ नहीं।';

  @override
  String get assetsDepreciationCancel => 'रद्द करें';

  @override
  String assetsDepreciationAssets(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count संपत्तियाँ',
      one: '$count संपत्ति',
    );
    return '$_temp0';
  }

  @override
  String get assetsItTitle => 'आयकर मूल्यह्रास';

  @override
  String get assetsItSubtitle =>
      'ब्लॉक के अनुसार, कर लेखा-परीक्षा रिपोर्ट (फ़ॉर्म 3CD, खंड 18) की तरह। 180 दिन से कम उपयोग वाली नई संपत्ति पर आधी दर।';

  @override
  String get assetsItFy => 'वर्ष';

  @override
  String get assetsItBlock => 'ब्लॉक';

  @override
  String get assetsItRate => 'दर';

  @override
  String get assetsItOpening => 'आरंभिक WDV';

  @override
  String get assetsItAddFull => 'जोड़ (180 दिन या अधिक)';

  @override
  String get assetsItAddHalf => 'जोड़ (180 दिन से कम)';

  @override
  String get assetsItSales => 'बिक्री';

  @override
  String get assetsItDepreciation => 'मूल्यह्रास';

  @override
  String get assetsItClosing => 'अंतिम WDV';

  @override
  String get assetsItGain => 'अल्पकालिक लाभ';

  @override
  String get assetsItLoss => 'अल्पकालिक हानि';

  @override
  String get assetsItOpeningTitle => 'आरंभिक घटा हुआ मूल्य';

  @override
  String get assetsItOpeningHint =>
      'पहले वर्ष के आरंभ में हर ब्लॉक का WDV अपने पिछले आयकर रिटर्न से दर्ज करें; आगे के वर्ष अपने आप चलते हैं।';

  @override
  String get assetsItSave => 'सहेजें';

  @override
  String get assetsItTotal => 'कुल';

  @override
  String get assetsItNone => 'इस वर्ष कोई संपत्ति नहीं।';

  @override
  String get assetsErrorsClassExists => 'यह वर्ग पहले से है।';

  @override
  String get assetsErrorsClassIncomplete => 'नाम, जीवन और कर ब्लॉक भरें।';

  @override
  String get assetsErrorsUnknownPreset => 'वर्ग चुनें।';

  @override
  String get assetsErrorsInvalidLife => 'उपयोगी जीवन वर्षों में दर्ज करें।';

  @override
  String get assetsErrorsInvalidResidual =>
      'घटते मूल्य पद्धति में अवशिष्ट मूल्य 0% से अधिक चाहिए।';

  @override
  String get assetsErrorsUnknownClass => 'वर्ग चुनें।';

  @override
  String get assetsErrorsClassArchived => 'यह वर्ग संग्रहीत है।';

  @override
  String get assetsErrorsInvalidCost => 'लागत दर्ज करें।';

  @override
  String get assetsErrorsUsedBeforeBought =>
      'ख़रीद से पहले उपयोग नहीं हो सकता।';

  @override
  String get assetsErrorsAccountRequired => 'लेजर चुनें।';

  @override
  String get assetsErrorsNotASupplier => 'आपूर्तिकर्ता चुनें।';

  @override
  String get assetsErrorsNotCashOrBank => 'नकद या बैंक लेजर चुनें।';

  @override
  String get assetsErrorsSupplierGstinRequired =>
      'इनपुट क्रेडिट के लिए आपूर्तिकर्ता का जीएसटीआईएन दर्ज करें।';

  @override
  String get assetsErrorsPeriodCrossesYear =>
      'अवधि एक ही वित्त वर्ष में होनी चाहिए।';

  @override
  String get assetsErrorsNothingToDepreciate =>
      'इस अवधि में लगाने को कुछ नहीं।';

  @override
  String get assetsErrorsLaterRunExists =>
      'बाद का मूल्यह्रास इन संपत्तियों पर लगा है; पहले उसे रद्द करें।';

  @override
  String get assetsErrorsAssetDisposed => 'इसमें की एक संपत्ति बिक चुकी है।';

  @override
  String get assetsErrorsAlreadyDisposed => 'यह संपत्ति पहले ही बिक चुकी है।';

  @override
  String get assetsErrorsSoldBeforeUse =>
      'बिक्री की तारीख़ उपयोग आरंभ से पहले है।';

  @override
  String get assetsErrorsDepreciatedPastSale =>
      'बिक्री की तारीख़ के बाद तक मूल्यह्रास लगा है; पहले उसे रद्द करें।';

  @override
  String get assetsErrorsInvalidDepreciation =>
      'मूल्यह्रास की गणना नहीं हो सकी।';

  @override
  String get assetsErrorsInvalidFy => 'वर्ष चुनें।';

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
  String get expensesClaimsTitle => 'व्यय दावे';

  @override
  String get expensesClaimsSubtitle =>
      'कर्मचारी अपना ख़र्च दावा करते हैं; स्वीकृति पर यह खातों में दर्ज होता है (जहाँ अनुमति हो वहाँ जीएसटी क्रेडिट के साथ) और भुगतान से निपटता है।';

  @override
  String get expensesClaimsNew => 'नया दावा';

  @override
  String get expensesClaimsNumber => 'दावा';

  @override
  String get expensesClaimsEmployee => 'कर्मचारी';

  @override
  String get expensesClaimsDate => 'तारीख़';

  @override
  String get expensesClaimsClaimTitle => 'उद्देश्य';

  @override
  String get expensesClaimsTotal => 'राशि';

  @override
  String get expensesClaimsItc => 'जीएसटी क्रेडिट';

  @override
  String get expensesClaimsStatus => 'स्थिति';

  @override
  String get expensesClaimsStatusesDraft => 'मसौदा';

  @override
  String get expensesClaimsStatusesSubmitted => 'स्वीकृति की प्रतीक्षा';

  @override
  String get expensesClaimsStatusesApproved => 'स्वीकृत';

  @override
  String get expensesClaimsStatusesRejected => 'अस्वीकृत';

  @override
  String get expensesClaimsStatusesPaid => 'भुगतान हुआ';

  @override
  String get expensesClaimsStatusesCancelled => 'रद्द';

  @override
  String get expensesClaimsWaiting => 'स्वीकृति की प्रतीक्षा';

  @override
  String get expensesClaimsToPay => 'स्वीकृत, भुगतान बाकी';

  @override
  String get expensesClaimsNone => 'अभी कोई दावा नहीं।';

  @override
  String get expensesClaimsAll => 'सभी';

  @override
  String get expensesFormTitle => 'व्यय दावा';

  @override
  String get expensesFormProject => 'परियोजना';

  @override
  String get expensesFormLines => 'व्यय';

  @override
  String get expensesFormCategory => 'श्रेणी';

  @override
  String get expensesFormDescription => 'विवरण';

  @override
  String get expensesFormAmount => 'राशि (₹)';

  @override
  String get expensesFormGstRate => 'जीएसटी %';

  @override
  String get expensesFormVendor => 'विक्रेता';

  @override
  String get expensesFormVendorGstin => 'विक्रेता का जीएसटीआईएन';

  @override
  String get expensesFormInvoiceNo => 'बिल नं.';

  @override
  String get expensesFormReceipt => 'रसीद';

  @override
  String get expensesFormUpload => 'संलग्न करें';

  @override
  String get expensesFormRead => 'रसीद पढ़ें';

  @override
  String get expensesFormReading => 'पढ़ रहे हैं…';

  @override
  String get expensesFormReadDone => 'रसीद से भरा गया। कृपया जाँच लें।';

  @override
  String get expensesFormReadNone =>
      'यह रसीद पढ़ी नहीं जा सकी; कृपया विवरण भरें।';

  @override
  String get expensesFormReadDemo =>
      'अपने आप पढ़ना चालू नहीं है; कृपया विवरण भरें।';

  @override
  String get expensesFormAddLine => 'व्यय जोड़ें';

  @override
  String get expensesFormSaveDraft => 'मसौदा सहेजें';

  @override
  String get expensesFormSubmit => 'स्वीकृति के लिए भेजें';

  @override
  String get expensesFormItcHint =>
      'जीएसटी क्रेडिट तब लिया जाता है जब बिल कंपनी के नाम पर विक्रेता के जीएसटीआईएन वाला कर बीजक हो और श्रेणी इसकी अनुमति दे।';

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
  String get expensesDetailApprove => 'स्वीकृत करें';

  @override
  String get expensesDetailReject => 'अस्वीकार करें';

  @override
  String get expensesDetailReason => 'कारण';

  @override
  String get expensesDetailPay => 'भुगतान करें';

  @override
  String get expensesDetailPayFrom => 'किससे भुगतान';

  @override
  String get expensesDetailPaidOn => 'भुगतान की तारीख़';

  @override
  String get expensesDetailEdit => 'बदलें';

  @override
  String get expensesDetailSubmit => 'भेजें';

  @override
  String get expensesDetailCancel => 'दावा रद्द करें';

  @override
  String get expensesDetailVoucher => 'व्यय प्रविष्टि';

  @override
  String get expensesDetailPaymentVoucher => 'भुगतान';

  @override
  String expensesDetailRejected(String reason) {
    return 'अस्वीकृत: $reason';
  }

  @override
  String get expensesDetailReceipt => 'रसीद देखें';

  @override
  String get expensesCategoriesTitle => 'व्यय श्रेणियाँ';

  @override
  String get expensesCategoriesSubtitle =>
      'हर तरह का व्यय किस लेजर में जाता है, सीमाएँ, और जीएसटी क्रेडिट रुका है या नहीं (धारा 17(5))।';

  @override
  String get expensesCategoriesName => 'श्रेणी';

  @override
  String get expensesCategoriesAccount => 'लेजर';

  @override
  String get expensesCategoriesBlocked => 'जीएसटी क्रेडिट नहीं';

  @override
  String get expensesCategoriesLimit => 'प्रति दावा सीमा (₹)';

  @override
  String get expensesCategoriesReceiptAbove => 'इससे ऊपर रसीद ज़रूरी (₹)';

  @override
  String get expensesCategoriesAdd => 'श्रेणी जोड़ें';

  @override
  String get expensesCategoriesSave => 'सहेजें';

  @override
  String get expensesCategoriesPerKm => 'Rs per km';

  @override
  String get expensesCategoriesPerDay => 'Rs per day away';

  @override
  String get expensesErrorsNoLines => 'कम से कम एक व्यय जोड़ें।';

  @override
  String get expensesErrorsUnknownCategory => 'श्रेणी चुनें।';

  @override
  String get expensesErrorsCategoryArchived => 'यह श्रेणी संग्रहीत है।';

  @override
  String get expensesErrorsInvalidAmount => 'राशि दर्ज करें।';

  @override
  String get expensesErrorsReceiptRequired => 'इस व्यय की रसीद संलग्न करें।';

  @override
  String get expensesErrorsOverLimit =>
      'यह श्रेणी की प्रति दावा सीमा से अधिक है।';

  @override
  String get expensesErrorsInvalidGstin =>
      'विक्रेता का जीएसटीआईएन सही नहीं है।';

  @override
  String get expensesErrorsUnknownEmployee => 'कर्मचारी चुनें।';

  @override
  String get expensesErrorsUnknownProject => 'परियोजना चुनें।';

  @override
  String get expensesErrorsClaimLocked =>
      'केवल मसौदा या अस्वीकृत दावा बदला जा सकता है।';

  @override
  String get expensesErrorsClaimNotSubmitted =>
      'यह दावा स्वीकृति की प्रतीक्षा में नहीं है।';

  @override
  String get expensesErrorsClaimNotApproved => 'पहले दावा स्वीकृत करें।';

  @override
  String get expensesErrorsClaimPaid =>
      'भुगतान हो चुका दावा रद्द नहीं हो सकता; पहले भुगतान रद्द करें।';

  @override
  String get expensesErrorsPaidBeforeClaim =>
      'भुगतान की तारीख़ दावे से पहले है।';

  @override
  String get expensesErrorsCategoryExists => 'यह श्रेणी पहले से है।';

  @override
  String get expensesErrorsNotAnExpenseAccount => 'कोई व्यय लेजर चुनें।';

  @override
  String get expensesErrorsFileType =>
      'फ़ोटो (JPG, PNG, WebP) या PDF संलग्न करें।';

  @override
  String get expensesErrorsFileTooLarge => 'फ़ाइल 5 MB से बड़ी है।';

  @override
  String get expensesErrorsFileEmpty => 'फ़ाइल ख़ाली है।';

  @override
  String get expensesErrorsTravelAmountMismatch =>
      'A trip is paid by the travel policy, so the amount cannot be typed over it.';

  @override
  String get expensesErrorsKmRequired => 'Enter the kilometres travelled.';

  @override
  String get expensesErrorsTripNeedsPlaces => 'Say where the trip started.';

  @override
  String get projectsListTitle => 'परियोजनाएँ';

  @override
  String get projectsListSubtitle => 'हर काम के कार्य, समय, लागत और बिलिंग।';

  @override
  String get projectsListNew => 'नई परियोजना';

  @override
  String get projectsListCode => 'कोड';

  @override
  String get projectsListName => 'परियोजना';

  @override
  String get projectsListCustomer => 'ग्राहक';

  @override
  String get projectsListBilling => 'बिलिंग';

  @override
  String get projectsListBillingsFixed => 'निश्चित मूल्य';

  @override
  String get projectsListBillingsTimeMaterial => 'समय और सामग्री';

  @override
  String get projectsListBillingsNonBillable => 'आंतरिक';

  @override
  String get projectsListStatus => 'स्थिति';

  @override
  String get projectsListStatusesActive => 'सक्रिय';

  @override
  String get projectsListStatusesOnHold => 'रुकी हुई';

  @override
  String get projectsListStatusesCompleted => 'पूर्ण';

  @override
  String get projectsListStatusesCancelled => 'रद्द';

  @override
  String get projectsListRevenue => 'बिल किया';

  @override
  String get projectsListCost => 'लागत';

  @override
  String get projectsListMargin => 'मार्जिन';

  @override
  String get projectsListHours => 'घंटे';

  @override
  String get projectsListNone => 'अभी कोई परियोजना नहीं।';

  @override
  String get projectsFormContractValue => 'अनुबंध मूल्य (₹)';

  @override
  String get projectsFormBudgetCost => 'बजट लागत (₹)';

  @override
  String get projectsFormBudgetHours => 'बजट घंटे';

  @override
  String get projectsFormBillRate => 'प्रति घंटा बिल दर (₹)';

  @override
  String get projectsFormBillingItem => 'बीजक में (सेवा आइटम)';

  @override
  String get projectsFormStartOn => 'आरंभ';

  @override
  String get projectsFormEndOn => 'समाप्ति';

  @override
  String get projectsFormNotes => 'टिप्पणी';

  @override
  String get projectsFormSave => 'परियोजना सहेजें';

  @override
  String get projectsDetailLabour => 'श्रम';

  @override
  String get projectsDetailExpenses => 'व्यय';

  @override
  String get projectsDetailPurchases => 'ख़रीद';

  @override
  String get projectsDetailUnbilled => 'बिना बिल का समय';

  @override
  String projectsDetailBudgetUsed(String pct) {
    return 'बजट का $pct%';
  }

  @override
  String projectsDetailHoursUsed(String pct) {
    return 'घंटों का $pct%';
  }

  @override
  String projectsDetailMarginPct(String pct) {
    return '$pct% मार्जिन';
  }

  @override
  String get projectsDetailTasks => 'कार्य';

  @override
  String get projectsDetailTask => 'कार्य';

  @override
  String get projectsDetailAssignee => 'किसे सौंपा';

  @override
  String get projectsDetailEstimate => 'अनुमान (घं.)';

  @override
  String get projectsDetailLogged => 'दर्ज (घं.)';

  @override
  String get projectsDetailDue => 'नियत तारीख़';

  @override
  String get projectsDetailTaskStatusesTodo => 'करना है';

  @override
  String get projectsDetailTaskStatusesDoing => 'चल रहा है';

  @override
  String get projectsDetailTaskStatusesDone => 'पूर्ण';

  @override
  String get projectsDetailAddTask => 'कार्य जोड़ें';

  @override
  String get projectsDetailMembers => 'टीम और दरें';

  @override
  String get projectsDetailMember => 'व्यक्ति';

  @override
  String get projectsDetailMemberRate => 'बिल दर (₹/घं.)';

  @override
  String get projectsDetailAddMember => 'जोड़ें';

  @override
  String get projectsDetailMilestones => 'पड़ाव';

  @override
  String get projectsDetailMilestone => 'पड़ाव';

  @override
  String get projectsDetailAmount => 'राशि (₹)';

  @override
  String get projectsDetailAddMilestone => 'पड़ाव जोड़ें';

  @override
  String get projectsDetailBill => 'बीजक बनाएँ';

  @override
  String projectsDetailBilled(String number) {
    return 'बीजक $number';
  }

  @override
  String get projectsDetailTime => 'समय';

  @override
  String get projectsDetailBillTime => 'स्वीकृत घंटों का बीजक बनाएँ';

  @override
  String get projectsDetailBillUpTo => 'तक';

  @override
  String get projectsDetailInvoices => 'बीजक';

  @override
  String get projectsDetailEdit => 'परियोजना बदलें';

  @override
  String get projectsDetailRemove => 'हटाएँ';

  @override
  String projectsDetailInvoiced(String number) {
    return 'बीजक $number बना।';
  }

  @override
  String get projectsTimeTitle => 'टाइमशीट';

  @override
  String get projectsTimeSubtitle =>
      'परियोजनाओं पर घंटे दर्ज करें; स्वीकृत बिल योग्य घंटों का बीजक बन सकता है।';

  @override
  String get projectsTimeLog => 'समय दर्ज करें';

  @override
  String get projectsTimeEmployee => 'कर्मचारी';

  @override
  String get projectsTimeProject => 'परियोजना';

  @override
  String get projectsTimeTask => 'कार्य';

  @override
  String get projectsTimeDate => 'तारीख़';

  @override
  String get projectsTimeHours => 'घंटे';

  @override
  String get projectsTimeBillable => 'बिल योग्य';

  @override
  String get projectsTimeNote => 'टिप्पणी';

  @override
  String get projectsTimeSave => 'दर्ज करें';

  @override
  String get projectsTimeApprove => 'स्वीकृत करें';

  @override
  String get projectsTimeReject => 'अस्वीकार करें';

  @override
  String projectsTimeSelected(String count) {
    return '$count चुने';
  }

  @override
  String get projectsTimeStatusesSubmitted => 'भेजा गया';

  @override
  String get projectsTimeStatusesApproved => 'स्वीकृत';

  @override
  String get projectsTimeStatusesRejected => 'अस्वीकृत';

  @override
  String get projectsTimeStatusesBilled => 'बीजक बना';

  @override
  String get projectsTimeTotal => 'कुल';

  @override
  String get projectsTimeNone => 'कोई समय दर्ज नहीं।';

  @override
  String get projectsTimeCostRate => 'लागत/घं.';

  @override
  String get projectsTimeBillRate => 'बिल/घं.';

  @override
  String get projectsTimeDelete => 'हटाएँ';

  @override
  String get projectsErrorsNotACustomer => 'ग्राहक चुनें।';

  @override
  String get projectsErrorsUnknownItem => 'सेवा आइटम चुनें।';

  @override
  String get projectsErrorsEndsBeforeStart =>
      'समाप्ति की तारीख़ आरंभ से पहले है।';

  @override
  String get projectsErrorsProjectCustomerRequired =>
      'पहले परियोजना का ग्राहक चुनें।';

  @override
  String get projectsErrorsBillingItemRequired =>
      'परियोजना में बीजक का आइटम चुनें।';

  @override
  String get projectsErrorsMilestoneBilled => 'इस पड़ाव का बीजक बन चुका है।';

  @override
  String get projectsErrorsProjectNotActive => 'परियोजना सक्रिय नहीं है।';

  @override
  String get projectsErrorsInvalidHours => '0 से 24 के बीच घंटे दर्ज करें।';

  @override
  String get projectsErrorsTooManyHours => 'एक दिन में 24 घंटे से अधिक।';

  @override
  String get projectsErrorsUnknownTask => 'इस परियोजना का कोई कार्य चुनें।';

  @override
  String get projectsErrorsTimesheetLocked =>
      'स्वीकृत या बीजक वाला समय बदला नहीं जा सकता।';

  @override
  String get projectsErrorsNothingToBill =>
      'बीजक के लिए कोई स्वीकृत बिल योग्य घंटे नहीं।';

  @override
  String get projectsErrorsNotTimeAndMaterial =>
      'केवल समय और सामग्री वाली परियोजनाओं का बिल घंटों से बनता है।';

  @override
  String get projectsErrorsNotEmployedOnDate =>
      'उस तारीख़ को कर्मचारी कार्यरत नहीं था।';

  @override
  String get projectsErrorsUnknownEmployee => 'कर्मचारी चुनें।';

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
      other: '$count ग्राहक',
      one: '$count ग्राहक',
    );
    return '$_temp0 60 दिन से अधिक देर से भुगतान कर रहे हैं: $amount';
  }

  @override
  String alertsGstOverdue(String form, String period, String days) {
    return '$period का $form $days दिन देर से है';
  }

  @override
  String alertsGstDue(String form, String period, String days) {
    return '$period का $form $days दिन में देय है';
  }

  @override
  String alertsLowStock(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count आइटम',
      one: '$count आइटम',
    );
    return '$_temp0 पुनः ऑर्डर स्तर से नीचे हैं';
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
    return '$count बैंक स्टेटमेंट पंक्तियाँ एक सप्ताह से मिलान की प्रतीक्षा में हैं';
  }

  @override
  String alertsClaimsWaiting(String count) {
    return '$count व्यय दावे 3 दिन से अधिक से स्वीकृति की प्रतीक्षा में हैं';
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
      other: '$count फ़ॉलो-अप',
      one: '$count फ़ॉलो-अप',
    );
    return '$_temp0 देर से हैं';
  }

  @override
  String alertsNegativeCash(String name, String amount) {
    return '$name में ऋणात्मक शेष ($amount) है: कोई प्रविष्टि छूटी या ग़लत है';
  }

  @override
  String alertsApprovalInvoiceDue(num count) {
    return '$count अप्रूवल मेमो छह महीने की इनवॉइस सीमा के पास हैं';
  }

  @override
  String alertsApprovalsOut(num count) {
    return '$count अप्रूवल मेमो का माल 30 दिन से अधिक से बाहर है';
  }

  @override
  String alertsSensitiveChanges(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count संवेदनशील बदलाव',
      one: '$count संवेदनशील बदलाव',
    );
    return 'पिछले 7 दिनों में $_temp0 (बैंक विवरण, उधार शर्तें, कर सेटिंग या अधिकार)';
  }

  @override
  String alertsKycExpiring(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count कर्मचारी दस्तावेज़',
      one: '$count कर्मचारी दस्तावेज़',
    );
    return '$_temp0 समाप्त हो चुके हैं या 30 दिन में हो जाएँगे';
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
  String get checksTitle => 'जाँच';

  @override
  String get checksSubtitle =>
      'वे प्रविष्टियाँ जिन्हें सीए के देखने से पहले एक बार देख लें: आयकर अधिनियम की नकद सीमाएँ, संभावित दोहरे बिल, लागत से कम बिक्री, शून्य से कम स्टॉक।';

  @override
  String get checksNone => 'कुछ असामान्य नहीं मिला।';

  @override
  String checksKindsCash40A3(String party, String amount) {
    return '$party को एक दिन में $amount नकद दिया। एक व्यक्ति को एक दिन में ₹10,000 से अधिक का नकद व्यय मान्य नहीं (धारा 40A(3)); बैंक से भुगतान करें।';
  }

  @override
  String checksKindsCash269ST(String party, String amount) {
    return '$party से एक दिन में $amount नकद लिया। ₹2 लाख या अधिक नकद लेना मना है (धारा 269ST); जुर्माना उतनी ही राशि है।';
  }

  @override
  String checksKindsDuplicateBill(
    String supplier,
    String amount,
    String first,
    String second,
  ) {
    return '$supplier ने एक सप्ताह में दो बार $amount का बिल दिया ($first और $second)। क्या एक दोहरा है?';
  }

  @override
  String checksKindsBelowCost(
    String number,
    String item,
    String rate,
    String cost,
  ) {
    return '$number: $item $rate पर बेचा, जो ख़रीद दर $cost से कम है।';
  }

  @override
  String checksKindsNegativeStock(String item, String qty, String uom) {
    return '$item $qty $uom पर है: स्टॉक से ज़्यादा बेचा या जारी किया गया।';
  }

  @override
  String get assistantTitle => 'सहायक';

  @override
  String get assistantSubtitle =>
      'बिक्री, बकाया, लाभ, स्टॉक या जीएसटी के बारे में पूछें। यह आपके खाते पढ़ता है; कभी बदलता नहीं।';

  @override
  String get assistantPlaceholder => 'प्रश्न पूछें…';

  @override
  String get assistantSend => 'पूछें';

  @override
  String get assistantThinking => 'देख रहे हैं…';

  @override
  String get assistantClear => 'नई बातचीत';

  @override
  String get assistantDemo =>
      'अंतर्निहित सहायक: आम प्रश्नों के उत्तर देता है। कुछ भी पूछने के लिए एआई सेवा जोड़ें।';

  @override
  String get assistantClaude =>
      'Claude आपके खातों से, आपके अधिकारों के साथ उत्तर देता है।';

  @override
  String get assistantSuggestionsS1 => 'हमें सबसे ज़्यादा किससे लेना है?';

  @override
  String get assistantSuggestionsS2 => 'इस महीने की बिक्री कैसी है?';

  @override
  String get assistantSuggestionsS3 => 'इस महीने का लाभ कितना है?';

  @override
  String get assistantSuggestionsS4 =>
      'कौन से आइटम पुनः ऑर्डर स्तर से नीचे हैं?';

  @override
  String get assistantSuggestionsS5 => 'कोई प्रविष्टि जो जाँचनी चाहिए?';

  @override
  String assistantTools(String tools) {
    return 'देखा: $tools';
  }

  @override
  String get assistantErrorsAssistantBusy =>
      'सहायक व्यस्त है; एक मिनट में फिर कोशिश करें।';

  @override
  String get assistantErrorsAssistantFailed => 'सहायक अभी उत्तर नहीं दे सका।';

  @override
  String get assistantErrorsEmptyQuestion => 'प्रश्न लिखें।';

  @override
  String get crmLeadsTitle => 'लीड';

  @override
  String get crmLeadsSubtitle => 'पहली पूछताछ से ऑर्डर तक संभावित ग्राहक।';

  @override
  String get crmLeadsNew => 'नई लीड';

  @override
  String get crmLeadsName => 'संपर्क व्यक्ति';

  @override
  String get crmLeadsOrganisation => 'व्यवसाय';

  @override
  String get crmLeadsPhone => 'मोबाइल';

  @override
  String get crmLeadsEmail => 'ईमेल';

  @override
  String get crmLeadsGstin => 'जीएसटीआईएन';

  @override
  String get crmLeadsState => 'राज्य';

  @override
  String get crmLeadsCity => 'शहर';

  @override
  String get crmLeadsSource => 'स्रोत';

  @override
  String get crmLeadsSourcesWalkIn => 'सीधे आए';

  @override
  String get crmLeadsSourcesReferral => 'सिफ़ारिश';

  @override
  String get crmLeadsSourcesWebsite => 'वेबसाइट';

  @override
  String get crmLeadsSourcesIndiamart => 'IndiaMART';

  @override
  String get crmLeadsSourcesJustdial => 'Justdial';

  @override
  String get crmLeadsSourcesWhatsapp => 'WhatsApp';

  @override
  String get crmLeadsSourcesTradeFair => 'व्यापार मेला';

  @override
  String get crmLeadsSourcesOther => 'अन्य';

  @override
  String get crmLeadsStage => 'चरण';

  @override
  String get crmLeadsStagesNew => 'नई';

  @override
  String get crmLeadsStagesContacted => 'संपर्क हुआ';

  @override
  String get crmLeadsStagesQualified => 'योग्य';

  @override
  String get crmLeadsStagesProposal => 'प्रस्ताव भेजा';

  @override
  String get crmLeadsStagesWon => 'जीती';

  @override
  String get crmLeadsStagesLost => 'खोई';

  @override
  String get crmLeadsValue => 'अनुमानित मूल्य (₹)';

  @override
  String get crmLeadsExpectedClose => 'बंद होने की अनुमानित तारीख़';

  @override
  String get crmLeadsOwner => 'ज़िम्मेदार';

  @override
  String get crmLeadsNotes => 'टिप्पणी';

  @override
  String get crmLeadsNextFollowUp => 'अगला फ़ॉलो-अप';

  @override
  String get crmLeadsSave => 'सहेजें';

  @override
  String get crmLeadsNone => 'अभी कोई लीड नहीं।';

  @override
  String get crmLeadsSearch => 'नाम, व्यवसाय, मोबाइल या शहर खोजें';

  @override
  String crmLeadsWeighted(String amount) {
    return 'भारित $amount';
  }

  @override
  String get crmLeadsConvert => 'जीती: ग्राहक बनाएँ';

  @override
  String get crmLeadsLost => 'खोई चिह्नित करें';

  @override
  String get crmLeadsLostReason => 'क्यों खोई?';

  @override
  String get crmLeadsEdit => 'लीड बदलें';

  @override
  String get crmActivitiesTitle => 'फ़ॉलो-अप';

  @override
  String get crmActivitiesSubtitle =>
      'कॉल, बैठकें और कार्य, सबसे पहले देय पहले।';

  @override
  String get crmActivitiesAdd => 'जोड़ें';

  @override
  String get crmActivitiesKind => 'प्रकार';

  @override
  String get crmActivitiesKindsCall => 'कॉल';

  @override
  String get crmActivitiesKindsMeeting => 'बैठक';

  @override
  String get crmActivitiesKindsTask => 'कार्य';

  @override
  String get crmActivitiesKindsNote => 'नोट';

  @override
  String get crmActivitiesKindsWhatsapp => 'WhatsApp';

  @override
  String get crmActivitiesKindsEmail => 'ईमेल';

  @override
  String get crmActivitiesSubject => 'क्या करना है या क्या हुआ';

  @override
  String get crmActivitiesDue => 'कब';

  @override
  String get crmActivitiesDone => 'पूर्ण चिह्नित करें';

  @override
  String get crmActivitiesReopen => 'अपूर्ण चिह्नित करें';

  @override
  String get crmActivitiesNotes => 'टिप्पणी';

  @override
  String get crmActivitiesNone => 'यहाँ कुछ नहीं है।';

  @override
  String get crmActivitiesOpen => 'खुले';

  @override
  String get crmActivitiesAll => 'सभी';

  @override
  String get crmActivitiesLate => 'देर';

  @override
  String get crmMessagesSend => 'WhatsApp भेजें';

  @override
  String get crmMessagesTemplate => 'टेम्पलेट';

  @override
  String crmMessagesSent(String to) {
    return '$to को भेजा गया।';
  }

  @override
  String crmMessagesFailed(String error) {
    return 'नहीं भेजा गया: $error';
  }

  @override
  String get crmMessagesDemo =>
      'डेमो: WhatsApp Business जुड़ने तक संदेश दर्ज होते हैं पर पहुँचते नहीं।';

  @override
  String get crmMessagesRemind => 'भुगतान अनुस्मारक भेजें';

  @override
  String get crmTemplatesTitle => 'संदेश टेम्पलेट';

  @override
  String get crmTemplatesSubtitle =>
      'नाम, राशि और तारीख़ के क्रमांकित रिक्त स्थानों वाले WhatsApp संदेश। ग्राहक को पहले संदेश भेजने के लिए टेम्पलेट Meta से स्वीकृत होना चाहिए; उसका स्वीकृत नाम दें।';

  @override
  String get crmTemplatesName => 'नाम (a–z, 0–9, _)';

  @override
  String get crmTemplatesBody => 'पाठ';

  @override
  String get crmTemplatesCategory => 'श्रेणी';

  @override
  String get crmTemplatesCategoriesUtility => 'सूचना (बिल, अनुस्मारक)';

  @override
  String get crmTemplatesCategoriesMarketing => 'मार्केटिंग';

  @override
  String get crmTemplatesProviderName => 'Meta पर स्वीकृत नाम';

  @override
  String get crmTemplatesAdd => 'टेम्पलेट जोड़ें';

  @override
  String get crmTemplatesSave => 'सहेजें';

  @override
  String get crmCustomerTitle => 'ग्राहक';

  @override
  String get crmCustomerBalance => 'शेष';

  @override
  String get crmCustomerSalesThisYear => 'इस वर्ष की बिक्री';

  @override
  String get crmCustomerSalesLastYear => 'पिछला वर्ष';

  @override
  String get crmCustomerOpenItems => 'खुले बिल';

  @override
  String get crmCustomerInvoices => 'हाल के बीजक';

  @override
  String get crmCustomerReceipts => 'हाल में प्राप्त भुगतान';

  @override
  String get crmCustomerOrders => 'खुले कोटेशन और ऑर्डर';

  @override
  String get crmCustomerActivities => 'गतिविधि';

  @override
  String crmCustomerFromLead(String code, String source) {
    return 'लीड $code से ($source)';
  }

  @override
  String get crmCustomerLedger => 'लेजर विवरण';

  @override
  String get crmErrorsInvalidPhone =>
      '10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।';

  @override
  String get crmErrorsInvalidGstin => 'जीएसटीआईएन सही नहीं है।';

  @override
  String get crmErrorsConvertToWin =>
      'लीड जीतने के लिए “जीती: ग्राहक बनाएँ” का उपयोग करें।';

  @override
  String get crmErrorsLostReasonRequired => 'बताएँ कि क्यों खोई।';

  @override
  String get crmErrorsAlreadyConverted => 'यह लीड पहले से ग्राहक है।';

  @override
  String get crmErrorsLeadOrCustomerRequired => 'लीड या ग्राहक चुनें।';

  @override
  String get crmErrorsUnknownTemplate => 'टेम्पलेट चुनें।';

  @override
  String get crmErrorsMissingParam => 'टेम्पलेट के सभी रिक्त स्थान भरें।';

  @override
  String get crmErrorsTemplateTooLong => 'टेम्पलेट बहुत लंबा है।';

  @override
  String get crmErrorsTemplateExists => 'इस नाम का टेम्पलेट पहले से है।';

  @override
  String get crmErrorsNothingOutstanding => 'इस ग्राहक से कुछ बकाया नहीं है।';

  @override
  String get crmErrorsInvalidTemplateName =>
      'केवल छोटे अक्षर, अंक और _ का उपयोग करें।';

  @override
  String get crmErrorsUnknownAccount => 'ग्राहक चुनें।';

  @override
  String get crmErrorsInvalidStage => 'चरण चुनें।';

  @override
  String get priceListsTitle => 'मूल्य सूची';

  @override
  String get priceListsSubtitle =>
      'थोक, वितरक या खुदरा दरें। सूची वाले ग्राहक को नए ऑर्डर और इनवॉइस पर उसकी दरें मिलती हैं।';

  @override
  String get priceListsOne => 'मूल्य सूची';

  @override
  String get priceListsNone => 'कोई नहीं (बिक्री दर)';

  @override
  String get priceListsNew => 'नई मूल्य सूची';

  @override
  String get priceListsName => 'नाम';

  @override
  String get priceListsDiscountPct => 'बिक्री दर पर छूट (%)';

  @override
  String get priceListsDiscountHint => 'बिना तय दर वाले हर आइटम पर लागू';

  @override
  String get priceListsFixedRates => 'तय दरें';

  @override
  String get priceListsCustomers => 'ग्राहक';

  @override
  String get priceListsEmpty => 'अभी कोई मूल्य सूची नहीं।';

  @override
  String get priceListsAddRate => 'तय दर जोड़ें';

  @override
  String get priceListsErrorsPriceListNameTaken =>
      'इस नाम की मूल्य सूची पहले से है।';

  @override
  String get priceListsErrorsDuplicateItem => 'एक आइटम दो बार है।';

  @override
  String get agentsTitle => 'दलाल और एजेंट';

  @override
  String get agentsSubtitle =>
      'हर एजेंट के लाए ग्राहकों से मिले पैसे पर कमीशन। माल वापस आने पर कमीशन वापस होता है।';

  @override
  String get agentsIsAgent => 'दलाल या एजेंट (कमीशन पाता है)';

  @override
  String get agentsCommissionPct => 'कमीशन (%)';

  @override
  String get agentsCommissionHint =>
      'कर योग्य मूल्य पर, जैसे-जैसे ग्राहक भुगतान करे';

  @override
  String get agentsAgent => 'एजेंट';

  @override
  String get agentsNoAgent => 'कोई एजेंट नहीं';

  @override
  String get agentsSalesman => 'सेल्समैन';

  @override
  String get agentsNoSalesman => 'कोई सेल्समैन नहीं';

  @override
  String get agentsEarned => 'अर्जित';

  @override
  String get agentsBilled => 'बिल किया';

  @override
  String get agentsDue => 'देय';

  @override
  String get agentsInvoice => 'बिल';

  @override
  String get agentsBase => 'कर योग्य मूल्य';

  @override
  String get agentsReceived => 'प्राप्त';

  @override
  String get agentsNoInvoices => 'अभी कोई बिल नहीं।';

  @override
  String get agentsMakeBill => 'दलाली बिल बनाएँ';

  @override
  String get agentsEmpty =>
      'अभी कोई एजेंट नहीं। खातों की सूची में किसी खाते को दलाल या एजेंट चिह्नित करें।';

  @override
  String get agentsBills => 'दलाली बिल';

  @override
  String get agentsNumber => 'संख्या';

  @override
  String get agentsCommission => 'कमीशन';

  @override
  String get agentsTds => 'टीडीएस';

  @override
  String get agentsNet => 'शुद्ध देय';

  @override
  String get agentsNoBills => 'अभी कोई दलाली बिल नहीं।';

  @override
  String agentsBillFor(String name, String amount) {
    return '$name को देय $amount कमीशन का बिल बनाएँ।';
  }

  @override
  String get agentsTdsRate => 'टीडीएस दर (%)';

  @override
  String get agentsTdsHint =>
      'खाली छोड़ें: साल का कमीशन ₹20,000 से ऊपर होने पर 194H के तहत 2%';

  @override
  String get agentsPost => 'बिल पोस्ट करें';

  @override
  String get agentsCancelBill => 'बिल रद्द करें';

  @override
  String get agentsErrorsNothingToBill =>
      'उस तारीख तक इस एजेंट का कुछ देय नहीं है।';

  @override
  String get agentsErrorsNotAnAgent => 'दलाल या एजेंट चिह्नित खाता चुनें।';

  @override
  String get targetsTitle => 'सेल्समैन लक्ष्य';

  @override
  String get targetsSubtitle =>
      'कमीशन स्लैब के साथ मासिक लक्ष्य, हर सेल्समैन की बिक्री (वापसी घटाकर) के मुकाबले।';

  @override
  String get targetsPrevious => 'पिछला महीना';

  @override
  String get targetsNext => 'अगला महीना';

  @override
  String get targetsEdit => 'लक्ष्य तय करें';

  @override
  String get targetsChooseSalesman => 'सेल्समैन चुनें';

  @override
  String get targetsTarget => 'लक्ष्य';

  @override
  String get targetsSlabs => 'स्लैब';

  @override
  String get targetsSlabsHint =>
      'स्लैब = लक्ष्य का कितना प्रतिशत : कमीशन प्रतिशत। जैसे 0:1, 100:2 लक्ष्य से नीचे 1% और लक्ष्य पर या ऊपर 2% देता है।';

  @override
  String get targetsAdd => 'सेल्समैन जोड़ें';

  @override
  String get targetsCopyLast => 'पिछले महीने से कॉपी करें';

  @override
  String get targetsAchieved => 'हासिल';

  @override
  String get targetsProgress => 'लक्ष्य का';

  @override
  String get targetsRate => 'दर';

  @override
  String targetsInvoices(num n) {
    return '$n बिल';
  }

  @override
  String targetsReturns(String amount) {
    return 'वापसी $amount';
  }

  @override
  String get targetsNoTarget => 'कोई लक्ष्य नहीं';

  @override
  String get targetsEmpty => 'इस महीने कोई लक्ष्य या सेल्समैन की बिक्री नहीं।';

  @override
  String get targetsNote =>
      'बिक्री = सेल्समैन वाले बिलों का कर योग्य मूल्य, उस महीने उन बिलों पर जारी क्रेडिट नोट घटाकर।';

  @override
  String get targetsErrorsInvalid =>
      'हर पंक्ति में सेल्समैन, रुपये में लक्ष्य और 0:1, 100:2 जैसे स्लैब चाहिए।';

  @override
  String get targetsErrorsDuplicateSalesman => 'एक सेल्समैन दो बार है।';

  @override
  String get targetsErrorsDuplicateSlab =>
      'दो स्लैब एक ही प्रतिशत से शुरू होते हैं।';

  @override
  String get targetsErrorsUnknownEmployee =>
      'अपने कर्मचारियों में से सेल्समैन चुनें।';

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
  String get schemesTitle => 'स्कीम और ऑफ़र';

  @override
  String get schemesSubtitle =>
      'काउंटर पर अपने आप लगने वाले ऑफ़र: प्रतिशत छूट, रकम छूट, X खरीदें Y पाएँ, स्लैब और कॉम्बो।';

  @override
  String get schemesNew => 'नई स्कीम';

  @override
  String get schemesName => 'नाम';

  @override
  String get schemesOffer => 'ऑफ़र';

  @override
  String get schemesOn => 'किस पर';

  @override
  String get schemesDates => 'तारीखें';

  @override
  String get schemesOff => 'बंद';

  @override
  String get schemesEmpty => 'अभी कोई स्कीम नहीं।';

  @override
  String get schemesRules =>
      'हर पंक्ति पर ज़्यादा से ज़्यादा एक स्कीम लगती है, और बिल पर वह मेल लगता है जिससे ग्राहक की सबसे ज़्यादा बचत हो। अपनी छूट वाली पंक्ति पर स्कीम नहीं लगती।';

  @override
  String get schemesEverything => 'सब कुछ';

  @override
  String get schemesAlways => 'हमेशा';

  @override
  String get schemesNow => 'अभी से';

  @override
  String get schemesNoEnd => 'कोई अंतिम तारीख नहीं';

  @override
  String schemesRange(String from, String to) {
    return '$from से $to';
  }

  @override
  String get schemesKind => 'प्रकार';

  @override
  String get schemesStartsOn => 'से';

  @override
  String get schemesEndsOn => 'तक';

  @override
  String get schemesPct => 'छूट (%)';

  @override
  String get schemesOffPct => 'अतिरिक्त पीस पर छूट (%)';

  @override
  String get schemesOffPctHint => '100 से मुफ़्त';

  @override
  String get schemesAmount => 'छूट की रकम (₹)';

  @override
  String get schemesMinValue => 'इन वस्तुओं पर न्यूनतम (₹)';

  @override
  String get schemesBuy => 'खरीदें';

  @override
  String get schemesGet => 'पाएँ';

  @override
  String get schemesSlabs => 'स्लैब';

  @override
  String get schemesQtySlabsHint => 'पीस : प्रतिशत छूट, जैसे 3:10, 5:20';

  @override
  String get schemesValueSlabsHint =>
      'रुपये : प्रतिशत छूट, जैसे 2000:5, 5000:10';

  @override
  String get schemesComboPrice => 'कॉम्बो कीमत (₹)';

  @override
  String get schemesComboItems => 'कॉम्बो की वस्तुएँ';

  @override
  String get schemesItem => 'वस्तु';

  @override
  String get schemesQty => 'मात्रा';

  @override
  String get schemesAddItem => 'वस्तु जोड़ें';

  @override
  String get schemesAddStyle => 'स्टाइल जोड़ें';

  @override
  String get schemesScopeHint =>
      'सभी वस्तुओं के लिए इन्हें खाली छोड़ें; वरना इनमें से किसी से भी मेल खाने वाली वस्तु गिनी जाएगी।';

  @override
  String get schemesBrands => 'ब्रांड';

  @override
  String get schemesCategories => 'श्रेणियाँ';

  @override
  String get schemesStyles => 'स्टाइल';

  @override
  String get schemesItems => 'वस्तुएँ';

  @override
  String get schemesCommaHint => 'कॉमा से अलग करें';

  @override
  String get schemesActive => 'चालू';

  @override
  String get schemesKindsPercent => 'प्रतिशत छूट';

  @override
  String get schemesKindsAmountOff => 'रकम छूट';

  @override
  String get schemesKindsQtySlab => 'मात्रा स्लैब';

  @override
  String get schemesKindsValueSlab => 'मूल्य स्लैब';

  @override
  String get schemesKindsBuyGet => 'X खरीदें Y पाएँ';

  @override
  String get schemesKindsCombo => 'कॉम्बो या हैम्पर';

  @override
  String get schemesKindHintPercent => 'हर शामिल वस्तु पर एक-सा प्रतिशत';

  @override
  String get schemesKindHintAmountOff =>
      'एक तय रकम की छूट, मूल्य के हिसाब से बँटी';

  @override
  String get schemesKindHintQtySlab => 'ज़्यादा पीस, ज़्यादा प्रतिशत';

  @override
  String get schemesKindHintValueSlab => 'बड़ा बिल, ज़्यादा प्रतिशत';

  @override
  String get schemesKindHintBuyGet =>
      'हर समूह की सबसे सस्ती वस्तुएँ मुफ़्त या छूट पर';

  @override
  String get schemesKindHintCombo => 'वस्तुओं का सेट एक कीमत पर';

  @override
  String schemesSumPercent(String pct) {
    return '$pct% छूट';
  }

  @override
  String schemesSumMin(String amount) {
    return '$amount या ज़्यादा पर';
  }

  @override
  String schemesSumAmountOff(String amount) {
    return '$amount छूट';
  }

  @override
  String schemesSumQtySlab(String from, String pct) {
    return '$from+ पीस $pct%';
  }

  @override
  String schemesSumValueSlab(String from, String pct) {
    return '$from+ $pct%';
  }

  @override
  String schemesSumBuyGetFree(String buy, String get) {
    return '$buy खरीदें $get मुफ़्त';
  }

  @override
  String schemesSumBuyGetOff(String buy, String get, String pct) {
    return '$buy खरीदें $get पर $pct% छूट';
  }

  @override
  String schemesSumCombo(String n, String price) {
    return '$n वस्तुएँ $price में';
  }

  @override
  String get schemesErrorsSchemeIncomplete =>
      'इस प्रकार की स्कीम के लिए ज़रूरी चीज़ें भरें।';

  @override
  String get schemesErrorsSchemeNameTaken => 'इस नाम की स्कीम पहले से है।';

  @override
  String get schemesErrorsEndsBeforeStart =>
      'अंतिम तारीख शुरुआती तारीख से पहले है।';

  @override
  String get schemesErrorsDuplicateSlab =>
      'दो स्लैब एक ही जगह से शुरू होते हैं।';

  @override
  String get schemesErrorsUnknownItem => 'अपनी सूची से वस्तुएँ चुनें।';

  @override
  String get schemesErrorsUnknownStyle => 'अपनी सूची से स्टाइल चुनें।';

  @override
  String get schemesErrorsSlabs => 'स्लैब ऐसे लिखें: 3:10, 5:20।';

  @override
  String get schemesErrorsNumber => 'रकम और प्रतिशत संख्या होने चाहिए।';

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
  String get interestTitle => 'बकाया पर ब्याज';

  @override
  String get interestSubtitle =>
      'हर बिल पर देय तिथि के बाद के दिनों का साधारण ब्याज, ग्राहक की दर से।';

  @override
  String get interestPartyRates => 'जिन ग्राहकों की ब्याज दर तय है।';

  @override
  String interestUsingRate(String rate) {
    return 'जिन ग्राहकों की अपनी दर नहीं, उनका $rate% से हिसाब।';
  }

  @override
  String get interestPartyRatesOnly => 'केवल दर वाले ग्राहक';

  @override
  String interestTryRate(String rate) {
    return 'सबका $rate% से हिसाब करें';
  }

  @override
  String get interestRate => 'दर';

  @override
  String get interestOverdue => 'बकाया';

  @override
  String get interestInterest => 'ब्याज';

  @override
  String interestDueOn(String date) {
    return 'देय $date';
  }

  @override
  String get interestNone => 'ब्याज लगाने के लिए कोई बकाया बिल नहीं।';

  @override
  String get interestGstNote =>
      'देरी से भुगतान पर लिया गया ब्याज आपूर्ति मूल्य का हिस्सा है (CGST अधिनियम धारा 15(2)(d)); इसे माल की दर से GST सहित बिल करें।';

  @override
  String get integrityTitle => 'अखंडता जाँच';

  @override
  String get integritySubtitle =>
      'क्या आपकी बही आपस में मेल खाती है? हर जाँच दो चीज़ों की तुलना करती है जिन्हें मिलना चाहिए, और अंतर को उसके पीछे के रिकॉर्ड के साथ दिखाती है।';

  @override
  String get integrityAllGood =>
      'सभी जाँच सफल हैं। आपकी बही आपस में मेल खाती है।';

  @override
  String integrityProblems(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n जाँचों पर ध्यान चाहिए',
      one: '$n जाँच पर ध्यान चाहिए',
    );
    return '$_temp0';
  }

  @override
  String get integrityPass => 'सफल';

  @override
  String get integrityFail => 'अंतर';

  @override
  String get integrityWarn => 'इसे देखें';

  @override
  String get integrityRecords => 'रिकॉर्ड';

  @override
  String get integrityFirstTwenty => 'पहले 20 दिखाए गए हैं।';

  @override
  String get integrityVouchersBalanceTitle => 'हर वाउचर संतुलित है';

  @override
  String get integrityVouchersBalanceHelp =>
      'हर वाउचर में नामे और जमा बराबर हैं। जो नहीं हैं वे यहाँ दिखते हैं।';

  @override
  String get integrityTrialBalanceTitle => 'ट्रायल बैलेंस संतुलित है';

  @override
  String get integrityTrialBalanceHelp =>
      'आरंभिक शेष और हर दर्ज प्रविष्टि का जोड़ शून्य होना चाहिए। अंतर आमतौर पर इसलिए आता है कि आरंभिक शेष बिना दूसरे पक्ष, जैसे मालिक की पूँजी, के दर्ज हुआ।';

  @override
  String get integrityInvoicesMatchLedgerTitle =>
      'बिक्री बिल बही से मेल खाते हैं';

  @override
  String get integrityInvoicesMatchLedgerHelp =>
      'हर दर्ज बिल ने अपनी कुल रकम ग्राहक के खाते में डाली।';

  @override
  String get integrityBillsMatchLedgerTitle => 'खरीद बिल बही से मेल खाते हैं';

  @override
  String get integrityBillsMatchLedgerHelp =>
      'रिवर्स चार्ज वाले को छोड़कर हर दर्ज बिल ने अपनी कुल रकम आपूर्तिकर्ता के खाते में डाली।';

  @override
  String get integrityDocumentsPostedTitle =>
      'दर्ज दस्तावेज़ों की बही प्रविष्टियाँ हैं';

  @override
  String get integrityDocumentsPostedHelp =>
      'जिस दर्ज बिल के पीछे कोई वाउचर नहीं है वह यहाँ दिखता है।';

  @override
  String get integrityCancelledReversedTitle => 'रद्द वाउचर का कुल शून्य है';

  @override
  String get integrityCancelledReversedHelp =>
      'वाउचर रद्द करने पर उसके हर खाते का उलटा प्रविष्टि होना चाहिए।';

  @override
  String get integrityReceivablesMatchTitle =>
      'ग्राहकों से लेना बही से मेल खाता है';

  @override
  String get integrityReceivablesMatchHelp =>
      'बकाया सूची का जोड़ ग्राहकों के बही शेष के बराबर है।';

  @override
  String get integrityPayablesMatchTitle =>
      'आपूर्तिकर्ताओं को देना बही से मेल खाता है';

  @override
  String get integrityPayablesMatchHelp =>
      'बकाया सूची का जोड़ आपूर्तिकर्ताओं के बही शेष के बराबर है।';

  @override
  String get integrityGiftVoucherLiabilityTitle =>
      'गिफ्ट वाउचर देयता बिना खर्च वाउचर से मेल खाती है';

  @override
  String get integrityGiftVoucherLiabilityHelp =>
      'गिफ्ट वाउचर का बही खाता सक्रिय वाउचरों पर बचे शेष के बराबर है।';

  @override
  String get integrityNegativeStockTitle => 'कोई स्टॉक शून्य से नीचे नहीं';

  @override
  String get integrityNegativeStockHelp =>
      'बही में दिखे स्टॉक से ज़्यादा बेचा या दिया गया माल। यह असली समय का अंतर हो सकता है; छूटी हुई प्राप्ति दर्ज करें।';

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
  String get sensitiveTitle => 'संवेदनशील बदलाव';

  @override
  String get sensitiveSubtitle =>
      'ऐसे बदलाव जो पैसा हिला सकते हैं या दरवाज़ा खोल सकते हैं: बैंक विवरण, उधार की शर्तें, कर सेटिंग, किसे क्या अधिकार, अवधि ताले और वेतन सेटिंग। सबसे नया ऊपर।';

  @override
  String get sensitiveKindBank => 'बैंक विवरण';

  @override
  String get sensitiveKindCredit => 'उधार की शर्तें';

  @override
  String get sensitiveKindTax => 'कर और कंपनी सेटिंग';

  @override
  String get sensitiveKindPermissions => 'किसे क्या अधिकार';

  @override
  String get sensitiveKindPeriod => 'अवधि ताले और क्रमांक';

  @override
  String get sensitiveKindPayroll => 'वेतन सेटिंग';

  @override
  String get sensitiveKindOverride => 'उधार सीमा पार करना';

  @override
  String get sensitiveKindDevice => 'डिवाइस';

  @override
  String get sensitiveAll => 'सभी प्रकार';

  @override
  String get sensitiveNone => 'इस अवधि में कोई संवेदनशील बदलाव नहीं।';

  @override
  String get sensitiveShow => 'दिखाएँ';

  @override
  String get cfoTitle => 'मालिक का नज़रिया';

  @override
  String get cfoSubtitle =>
      'बिक्री से मुनाफ़े तक, इस अवधि का हाल, पिछले साल की उसी अवधि के साथ। मुनाफ़ा कर से पहले और बाद में तब तक एक ही है जब तक आपकी बही में आयकर दर्ज न हो।';

  @override
  String get cfoThisPeriod => 'यह अवधि';

  @override
  String get cfoLastYear => 'पिछले साल की उसी अवधि';

  @override
  String get cfoGrowth => 'वृद्धि';

  @override
  String get cfoRevenue => 'राजस्व';

  @override
  String get cfoCostOfGoods => 'बेचे गए माल की लागत';

  @override
  String get cfoGrossProfit => 'सकल लाभ';

  @override
  String get cfoGrossMargin => 'सकल मार्जिन';

  @override
  String get cfoOperatingExpenses => 'परिचालन खर्च';

  @override
  String get cfoOtherIncome => 'अन्य आय';

  @override
  String get cfoDepreciation => 'मूल्यह्रास';

  @override
  String get cfoEbitda => 'EBITDA (मूल्यह्रास से पहले का मुनाफ़ा)';

  @override
  String get cfoNetProfit => 'शुद्ध लाभ';

  @override
  String get cfoMonthly => 'महीनेवार सकल मार्जिन';

  @override
  String get lrTitle => 'एलआर और परिवहन प्रविष्टि';

  @override
  String get lrSubtitle =>
      'ट्रांसपोर्टर से भेजा गया माल: एलआर नंबर, बिल, भाड़ा, और ग्राहक तक पहुँचा या नहीं।';

  @override
  String get lrTransporter => 'ट्रांसपोर्टर';

  @override
  String get lrLrNumber => 'एलआर नंबर';

  @override
  String get lrInvoice => 'बिल';

  @override
  String get lrNoInvoice => 'कोई बिल नहीं';

  @override
  String get lrDestination => 'गंतव्य';

  @override
  String get lrPackages => 'पैकेट';

  @override
  String get lrWeight => 'वज़न (किग्रा)';

  @override
  String get lrFreight => 'भाड़ा';

  @override
  String get lrFreightBy => 'भाड़ा कौन देगा';

  @override
  String get lrPaid => 'हमने चुकाया';

  @override
  String get lrToPay => 'ग्राहक देगा';

  @override
  String get lrAdd => 'माल भेजना दर्ज करें';

  @override
  String get lrStatus => 'स्थिति';

  @override
  String get lrAllStatuses => 'सभी स्थितियाँ';

  @override
  String get lrStatusesBooked => 'बुक किया';

  @override
  String get lrStatusesInTransit => 'रास्ते में';

  @override
  String get lrStatusesDelivered => 'पहुँच गया';

  @override
  String lrDeliveredOn(String date) {
    return '$date को पहुँचा';
  }

  @override
  String lrDaysOut(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: 'भेजे हुए $n दिन',
      one: 'भेजे हुए $n दिन',
    );
    return '$_temp0';
  }

  @override
  String get lrEmpty => 'अभी कोई माल नहीं भेजा गया। ऊपर पहला दर्ज करें।';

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
      'इस ट्रांसपोर्टर के पास यह एलआर नंबर पहले से दर्ज है।';

  @override
  String get lrErrorsUnknownInvoice => 'वह बिल नहीं मिला।';

  @override
  String get lrErrorsDeliveredBeforeSent =>
      'पहुँचने की तारीख भेजने की तारीख से पहले है।';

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
  String get hsnTitle => 'एचएसएन और एसएसी कोड';

  @override
  String get hsnSubtitle =>
      'आपके कारोबार में काम आने वाले कोड, सरल विवरण के साथ। माल और स्टाइल के फ़ॉर्म इसी सूची से सुझाव देते हैं। यहाँ की दर सिर्फ़ सुविधा है: कपड़े और जूते कीमत के स्लैब से कर पाते हैं।';

  @override
  String get hsnCode => 'कोड';

  @override
  String get hsnDescription => 'विवरण';

  @override
  String get hsnKind => 'प्रकार';

  @override
  String get hsnGoods => 'माल (एचएसएन)';

  @override
  String get hsnService => 'सेवा (एसएसी)';

  @override
  String get hsnRate => 'दर';

  @override
  String get hsnAddStandard => 'मानक परिधान कोड जोड़ें';

  @override
  String hsnStandardAdded(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n कोड जोड़े गए। आपके पहले के कोड नहीं बदले।',
      one: '$n कोड जोड़ा गया। आपके पहले के कोड नहीं बदले।',
    );
    return '$_temp0';
  }

  @override
  String get hsnShowArchived => 'संग्रहित दिखाएँ';

  @override
  String get hsnEmpty =>
      'अभी कोई कोड नहीं। ऊपर जोड़ें, या मानक परिधान कोड जोड़ें।';

  @override
  String get hsnErrorsHsnTaken => 'यह कोड सूची में पहले से है।';

  @override
  String get hsnErrorsInvalidHsn =>
      'एचएसएन कोड में 4, 6 या 8 अंक होते हैं (एसएसी कोड में 6)।';

  @override
  String get notesTitle => 'मेरे नोट्स';

  @override
  String get notesPrivate => 'इन्हें केवल आप देख सकते हैं।';

  @override
  String get notesNone => 'कुछ दर्ज नहीं। नीचे याद दिलाने वाली बात लिखें।';

  @override
  String get notesPlaceholder => 'नोट या याद दिलाने वाली बात लिखें';

  @override
  String get notesRemindOn => 'मुझे इस दिन याद दिलाएँ';

  @override
  String get notesAdd => 'जोड़ें';

  @override
  String get notesToday => 'आज';

  @override
  String notesOverdue(String date) {
    return '$date को देय था';
  }

  @override
  String notesMarkDone(String note) {
    return 'पूरा हुआ: $note';
  }

  @override
  String get notesRemove => 'नोट हटाएँ';

  @override
  String get movementTitle => 'तेज़ और धीमे बिकने वाला माल';

  @override
  String movementSubtitle(String days, String fastMin) {
    return 'पिछले $days दिनों में क्या बिका। तेज़ यानी $fastMin या ज़्यादा नग; धीमा यानी कुछ बिका पर इससे कम; ठहरा हुआ यानी कुछ नहीं। ठहरा हुआ माल सबसे पहले।';
  }

  @override
  String get movementWindow => 'पीछे देखें';

  @override
  String movementWindowDays(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n दिन',
      one: '$n दिन',
    );
    return '$_temp0';
  }

  @override
  String get movementFastFrom => 'तेज़ की सीमा (नग)';

  @override
  String get movementIncludeFabric => 'कपड़ा और ट्रिम्स भी शामिल करें';

  @override
  String get movementClassFast => 'तेज़';

  @override
  String get movementClassSlow => 'धीमा';

  @override
  String get movementClassNone => 'ठहरा हुआ';

  @override
  String movementItems(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n माल',
      one: '$n माल',
    );
    return '$_temp0';
  }

  @override
  String movementPiecesInStock(String n) {
    return 'स्टॉक में $n नग';
  }

  @override
  String get movementItem => 'माल';

  @override
  String get movementStatus => 'गति';

  @override
  String movementSold(String days) {
    return '$days दिनों में बिका';
  }

  @override
  String get movementInStock => 'स्टॉक में';

  @override
  String get movementStockValue => 'स्टॉक मूल्य';

  @override
  String get movementLastSold => 'आखिरी बिक्री';

  @override
  String movementDaysAgo(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n दिन पहले',
      one: '$n दिन पहले',
    );
    return '$_temp0';
  }

  @override
  String get movementNever => 'कभी नहीं';

  @override
  String get movementEmpty => 'दिखाने के लिए कोई स्टॉक नहीं।';

  @override
  String get movementFirstRows => 'पहले 500 माल दिखाए गए हैं।';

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
      'विवरण की एक पंक्ति चुनी गई मिलान अवधि के बाहर है।';

  @override
  String get reconErrorsStatementTotalsMismatch =>
      'विवरण के प्रारंभिक शेष और पेस्ट किए गए लेनदेन का योग उसके अंतिम शेष के बराबर नहीं है। धन/ऋण चिह्न और छूटी पंक्तियाँ जाँचें।';

  @override
  String get reconErrorsReconBooksChanged =>
      'यह मिलान तैयार होने के बाद बही बदल गई है। मौजूदा बही से नया मिलान शुरू करें।';

  @override
  String get reconErrorsReconBalanceNotReady =>
      'समीक्षा से पहले अस्पष्ट शेष और प्रस्तावित सुधारों का निपटारा करें।';

  @override
  String get reconErrorsReconWriteoffsPending =>
      'बंद करने से पहले बट्टे खाते के हर लंबित अनुरोध को स्वीकृत या अस्वीकृत करें।';

  @override
  String get reconErrorsCannotReviewOwnReconciliation =>
      'इस शेष मिलान की समीक्षा किसी दूसरे अधिकृत लेखापाल या मालिक को करनी होगी। इसे आपने तैयार किया है।';

  @override
  String get reconErrorsInvalidOwner =>
      'अपवाद की ज़िम्मेदारी के लिए इस व्यवसाय का कोई सक्रिय सदस्य चुनें।';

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
  String get reconBalanceTitle => 'शेष का मिलान';

  @override
  String get reconBalanceStatementOpening => 'उनके विवरण का प्रारंभिक शेष';

  @override
  String get reconBalanceStatementClosing => 'उनके विवरण का अंतिम शेष';

  @override
  String get reconBalanceLedgerOpening => 'तैयार करते समय बही का प्रारंभिक शेष';

  @override
  String get reconBalanceLedgerClosing => 'तैयार करते समय बही का अंतिम शेष';

  @override
  String get reconBalanceOpeningDifference => 'प्रारंभिक शेष का अंतर';

  @override
  String get reconBalanceBalanceDifference =>
      'अंतिम शेष का अंतर (उनका घटा आपका)';

  @override
  String get reconBalanceTimingAdjustment =>
      'जोड़ें / घटाएँ: समय के अंतर वाली स्पष्ट की गई मदें';

  @override
  String get reconBalanceProposedAdjustment =>
      'जोड़ें / घटाएँ: बही में प्रस्तावित सुधार';

  @override
  String get reconBalanceApprovedAdjustment =>
      'जोड़ें / घटाएँ: स्वीकृत बट्टे खाते की रकम';

  @override
  String get reconBalanceMatchingDifference =>
      'मिलान किए गए समूहों के भीतर अंतर';

  @override
  String get reconBalanceUnexplained => 'शेष का अस्पष्ट अंतर';

  @override
  String get reconBalanceDateWindow => 'मिलान की तारीख सीमा (दिन)';

  @override
  String get reconBalanceTolerance => 'मिलान में स्वीकार्य राशि अंतर (INR)';

  @override
  String get reconBalanceInputHint =>
      'उनके विवरण पर छपे प्रारंभिक और अंतिम शेष दर्ज करें, जहाँ लागू हो वहाँ शून्य भी। ग्राहक से प्राप्य या आपूर्तिकर्ता को देय के लिए धनात्मक राशि और अग्रिम के लिए ऋणात्मक राशि दें। प्रारंभिक शेष और पेस्ट किए गए सभी लेनदेन का योग अंतिम शेष के बराबर होना चाहिए। तारीख सीमा और स्वीकार्य अंतर केवल मिलान सुझाते हैं; वे अंतरों को स्वीकृति नहीं देते।';

  @override
  String get reconBalanceReviewHint =>
      'कारण और ज़िम्मेदार व्यक्ति से जवाबदेही स्पष्ट होती है, शेष का मिलना नहीं। समय के अंतर वाली मदें बकाया रहती हैं। प्रस्तावित सुधार बही नहीं बदलते। स्वीकृत बट्टे खाते के लिए अलग जर्नल स्वीकृतियाँ होती हैं। तैयार करने के बाद बही बदले तो नया मिलान शुरू करें। शेष मिलान पर अलग समीक्षक स्वीकृति देता है।';

  @override
  String get reconBalanceNotProvided => 'दर्ज नहीं है';

  @override
  String get reconBalancePreparedBy => 'तैयार करने वाला';

  @override
  String get reconBalanceReviewedBy => 'समीक्षा करने वाला';

  @override
  String get reconBalanceNote =>
      'स्पष्टीकरण / बिल, वापसी, दावा या मालभाड़े का संदर्भ';

  @override
  String get reconBalanceStatusTransactionOnly =>
      'केवल लेनदेन का मिलान: शेष की पुष्टि नहीं हुई';

  @override
  String get reconBalanceStatusBooksChanged =>
      'बही बदल गई है: दोबारा तैयार करें';

  @override
  String get reconBalanceStatusNeedsReview => 'अंतरों की समीक्षा आवश्यक है';

  @override
  String get reconBalanceStatusTimingDifferences =>
      'समय के स्पष्ट किए गए अंतर बाकी हैं';

  @override
  String get reconBalanceStatusAgreed => 'शेष मेल खाते हैं';

  @override
  String get reconBalanceStatusAdjustmentsApproved =>
      'समायोजन स्वीकृत: प्रविष्टि की अवधि जाँचें';

  @override
  String get reconBalanceLedgerMovement => 'अवधि में बही के लेनदेन';

  @override
  String get reconBalanceStatementMovement => 'अवधि में विवरण के लेनदेन';

  @override
  String get reconBalanceMovementDifference => 'लेनदेन का अंतर (आपका घटा उनका)';

  @override
  String get reconBalanceExplainedClosing =>
      'प्रस्तावित मदों सहित स्पष्ट किया गया अंतिम शेष';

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
  String get fixedBarcodeTitle => 'फिक्स्ड बारकोड';

  @override
  String get fixedBarcodeSubtitle =>
      'जिन सक्रिय वस्तुओं पर बारकोड नहीं है, उन्हें चुनकर बारकोड दें।';

  @override
  String get fixedBarcodeSearch => 'नाम या SKU से वस्तु खोजें';

  @override
  String get fixedBarcodeSelectVisible => 'दिखाई गई सभी वस्तुएँ चुनें';

  @override
  String fixedBarcodeSelected(String count) {
    return '$count चुनी गईं';
  }

  @override
  String fixedBarcodeSelectItem(String name) {
    return '$name चुनें';
  }

  @override
  String get fixedBarcodeEmpty =>
      'बारकोड देने के लिए कोई सक्रिय वस्तु नहीं है।';

  @override
  String get fixedBarcodeNoResults => 'इस खोज से कोई वस्तु नहीं मिली।';

  @override
  String get fixedBarcodeAssign => 'बारकोड दें';

  @override
  String get fixedBarcodeAssigning => 'बारकोड दिए जा रहे हैं…';

  @override
  String fixedBarcodeAssigned(String count) {
    return '$count बारकोड दिए गए।';
  }

  @override
  String get fixedBarcodeFailed => 'बारकोड नहीं दे पाए। फिर कोशिश करें।';

  @override
  String get fixedBarcodePrint => 'लेबल प्रिंट करने के लिए आगे बढ़ें';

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
  String get ledgerViewTitle => 'खाता विवरण';

  @override
  String get ledgerViewSubtitle =>
      'प्रारंभिक शेष से बिलों, प्राप्तियों, वापसी और समायोजनों के ज़रिए अंतिम शेष तक का हिसाब देखें।';

  @override
  String get ledgerViewExportCsv => 'CSV निर्यात करें';

  @override
  String get ledgerViewSearchHint => 'वाउचर, विवरण या संबंधित पक्ष';

  @override
  String get ledgerViewVoucherType => 'वाउचर का प्रकार';

  @override
  String get ledgerViewAllTypes => 'सभी प्रकार के वाउचर';

  @override
  String get ledgerViewEntrySide => 'प्रविष्टि का पक्ष';

  @override
  String get ledgerViewBothSides => 'नामे और जमा';

  @override
  String get ledgerViewPeriodSummary => 'पूरी अवधि के शेष और लेनदेन';

  @override
  String ledgerViewPeriodEntries(String count) {
    return 'अवधि में $count प्रविष्टियाँ';
  }

  @override
  String get ledgerViewBalanceEquation =>
      'प्रारंभिक शेष + नामे - जमा = अंतिम शेष। Dr और Cr शेष का पक्ष बताते हैं।';

  @override
  String ledgerViewShowing(String shown, String total) {
    return '$total में से $shown प्रविष्टियाँ दिखाई जा रही हैं';
  }

  @override
  String get ledgerViewClearFilters => 'प्रविष्टि फ़िल्टर हटाएँ';

  @override
  String get ledgerViewFilteredNote =>
      'केवल मेल खाती प्रविष्टियाँ दिखाई गई हैं। उनके चलते शेष मूल बही के शेष ही हैं; ऊपर का सार हमेशा पूरी अवधि का है। CSV और प्रिंट में मौजूदा प्रविष्टि फ़िल्टर लागू होते हैं।';

  @override
  String ledgerViewTableCaption(String account) {
    return '$account की खाता प्रविष्टियाँ';
  }

  @override
  String get ledgerViewShownSubtotal => 'दिखाई गई प्रविष्टियों का उप-योग';

  @override
  String get ledgerViewFilteredTotal => 'फ़िल्टर किए गए लेनदेन';

  @override
  String get ledgerViewFullClosingAbove => 'पूरा अंतिम शेष ऊपर दिखाया गया है';

  @override
  String get ledgerViewNoMatches =>
      'इन फ़िल्टरों से कोई प्रविष्टि मेल नहीं खाती। पूरी अवधि देखने के लिए प्रविष्टि फ़िल्टर हटाएँ।';

  @override
  String get ledgerViewNoParticulars => 'संबंधित पक्ष दर्ज नहीं है';

  @override
  String get ledgerViewReversal => 'उलट प्रविष्टि';

  @override
  String get ledgerViewInvalidPeriod =>
      'मान्य तारीखें चुनें। आरंभ तारीख, अंत तारीख से पहले या उसी दिन होनी चाहिए।';

  @override
  String get ledgerViewBalanceMismatch =>
      'प्रारंभिक शेष और अवधि के लेनदेन का योग अंतिम शेष से मेल नहीं खाता। यह विवरण इस्तेमाल करने से पहले लेखापाल से खाता जँचवाएँ।';

  @override
  String get ledgerViewBackToLedgers => 'सभी खातों पर वापस जाएँ';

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
