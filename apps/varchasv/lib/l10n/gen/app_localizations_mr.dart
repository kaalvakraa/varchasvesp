// ignore: unused_import
import 'package:intl/intl.dart' as intl;

import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for Marathi (`mr`).
class AppLocalizationsMr extends AppLocalizations {
  AppLocalizationsMr([String locale = 'mr']) : super(locale);

  @override
  String get brandName => 'Varchasv';

  @override
  String get brandFull => 'Varchasv ERP Systems';

  @override
  String get brandTagline =>
      'हिशेब, जीएसटी, स्टॉक आणि पगार, ऑनलाइन आणि ऑफलाइन, तुमच्या भाषेत.';

  @override
  String get commonSave => 'जतन करा';

  @override
  String get commonSaving => 'जतन होत आहे…';

  @override
  String get commonSaved => 'जतन झाले';

  @override
  String get commonCancel => 'रद्द करा';

  @override
  String get commonEdit => 'बदला';

  @override
  String get commonAdd => 'जोडा';

  @override
  String get commonClose => 'बंद करा';

  @override
  String get commonLoading => 'लोड होत आहे…';

  @override
  String get commonOptional => 'ऐच्छिक';

  @override
  String get commonLanguage => 'भाषा';

  @override
  String get commonTheme => 'थीम';

  @override
  String get commonLight => 'फिकट';

  @override
  String get commonDark => 'गडद';

  @override
  String get commonSystem => 'सिस्टम';

  @override
  String commonComingSoon(String phase) {
    return 'टप्पा $phase मध्ये येत आहे';
  }

  @override
  String get commonNone => 'काहीही नाही';

  @override
  String get commonYes => 'होय';

  @override
  String get commonNo => 'नाही';

  @override
  String get commonSearch => 'शोधा';

  @override
  String get commonAll => 'सर्व';

  @override
  String get commonFrom => 'पासून';

  @override
  String get commonTo => 'पर्यंत';

  @override
  String get commonAsOf => 'या तारखेला';

  @override
  String get commonTotal => 'एकूण';

  @override
  String get commonDebit => 'नावे';

  @override
  String get commonCredit => 'जमा';

  @override
  String get commonBalance => 'शिल्लक';

  @override
  String get commonDate => 'तारीख';

  @override
  String get commonNarration => 'तपशील';

  @override
  String get commonActions => 'क्रिया';

  @override
  String get commonBack => 'मागे';

  @override
  String get commonApply => 'दाखवा';

  @override
  String get commonRemove => 'काढा';

  @override
  String get commonCopy => 'कॉपी करा';

  @override
  String get commonCopied => 'कॉपी झाले';

  @override
  String get commonDr => 'नावे';

  @override
  String get commonCr => 'जमा';

  @override
  String get commonView => 'पहा';

  @override
  String get commonArchived => 'संग्रहित';

  @override
  String get commonPrint => 'छापा';

  @override
  String commonListCapped(String count) {
    return 'नवीनतम $count दस्तऐवज दाखवले आहेत. जुने पाहण्यासाठी तारखा निवडा.';
  }

  @override
  String get commonClear => 'Clear';

  @override
  String get commonNothingFound => 'Nothing found';

  @override
  String get authLoginTitle => 'तुमच्या व्यवसायात साइन इन करा';

  @override
  String get authLoginSubtitle => 'पुन्हा स्वागत आहे.';

  @override
  String get authSignupTitle => 'तुमचा व्यवसाय Varchasv वर सुरू करा';

  @override
  String get authSignupSubtitle =>
      '₹40 लाखांपेक्षा कमी उलाढालीच्या व्यवसायांसाठी मोफत. कार्डची गरज नाही.';

  @override
  String get authEmail => 'ईमेल';

  @override
  String get authPassword => 'पासवर्ड';

  @override
  String get authPasswordHint => 'किमान 8 अक्षरे';

  @override
  String get authName => 'तुमचे नाव';

  @override
  String get authBusinessName => 'व्यवसायाचे नाव';

  @override
  String get authState => 'राज्य';

  @override
  String get authGstin => 'जीएसटीआयएन';

  @override
  String get authGstinHint => 'जीएसटी नोंदणी नसल्यास रिकामे ठेवा';

  @override
  String get authIndustry => 'व्यवसायाचा प्रकार';

  @override
  String get authLogin => 'साइन इन करा';

  @override
  String get authSignup => 'खाते तयार करा';

  @override
  String get authLogout => 'साइन आउट करा';

  @override
  String get authNoAccount => 'Varchasv वर नवीन आहात?';

  @override
  String get authHaveAccount => 'आधीच खाते आहे?';

  @override
  String get authCreateOne => 'खाते तयार करा';

  @override
  String get authSignInInstead => 'साइन इन करा';

  @override
  String get authErrorsInvalidCredentials => 'हा ईमेल आणि पासवर्ड जुळत नाहीत.';

  @override
  String get authErrorsEmailTaken => 'या ईमेलचे खाते आधीच आहे.';

  @override
  String get authErrorsGstinLength => 'जीएसटीआयएन 15 अक्षरांचा असतो.';

  @override
  String get authErrorsGstinFormat => 'हा जीएसटीआयएन वाटत नाही.';

  @override
  String get authErrorsGstinState => 'जीएसटीआयएन अज्ञात राज्य कोडने सुरू होतो.';

  @override
  String get authErrorsGstinChecksum =>
      'या जीएसटीआयएनमध्ये टायपिंगची चूक आहे: शेवटचे अक्षर जुळत नाही.';

  @override
  String get authErrorsGstinStateMismatch =>
      'हा जीएसटीआयएन निवडलेल्या राज्यापेक्षा वेगळ्या राज्याचा आहे.';

  @override
  String get authErrorsValidation => 'कृपया चिन्हांकित जागा तपासा.';

  @override
  String get authErrorsGeneric => 'काहीतरी चुकले. कृपया पुन्हा प्रयत्न करा.';

  @override
  String get authErrorsInvalidOrExpiredLink =>
      'ही लिंक कालबाह्य झाली आहे किंवा आधीच वापरली गेली आहे. नवीन लिंक मागवा.';

  @override
  String get authErrorsWrongPassword => 'तुमचा सध्याचा पासवर्ड चुकीचा आहे.';

  @override
  String get authErrorsPasswordsDiffer => 'दोन्ही पासवर्ड जुळत नाहीत.';

  @override
  String get authErrorsNeedsChangeDate =>
      'तुम्हाला दस्तऐवजावर मागची तारीख टाकण्याचा अधिकार नाही. आजची तारीख वापरा किंवा मालकाकडून अधिकार मागा.';

  @override
  String get authErrorsNeedsFutureDate =>
      'तुम्हाला दस्तऐवजावर पुढची तारीख टाकण्याचा अधिकार नाही. आजची तारीख वापरा किंवा मालकाकडून अधिकार मागा.';

  @override
  String get authErrorsNeedsSellBelowCost =>
      'एका ओळीचा भाव खरेदी किमतीपेक्षा कमी आहे. तुम्हाला खरेदी किमतीखाली विकण्याचा अधिकार नाही; भाव वाढवा किंवा मालकाला विचारा.';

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
  String get authForgotLink => 'पासवर्ड विसरलात?';

  @override
  String get authForgotTitle => 'तुमचा पासवर्ड रीसेट करा';

  @override
  String get authForgotSubtitle =>
      'तुमच्या खात्याचा ईमेल टाका, नवीन पासवर्ड निवडण्यासाठी आम्ही लिंक पाठवू.';

  @override
  String get authSendLink => 'रीसेट लिंक पाठवा';

  @override
  String authForgotSent(String email) {
    return '$email साठी खाते असल्यास, रीसेट लिंक पाठवली जात आहे. ती एकदाच चालते आणि एका तासात कालबाह्य होते.';
  }

  @override
  String get authBackToLogin => 'साइन इनकडे परत';

  @override
  String get authResetTitle => 'नवीन पासवर्ड निवडा';

  @override
  String get authNewPassword => 'नवीन पासवर्ड';

  @override
  String get authConfirmPassword => 'नवीन पासवर्ड पुन्हा लिहा';

  @override
  String get authSetPassword => 'पासवर्ड सेट करा';

  @override
  String get authResetDone =>
      'तुमचा पासवर्ड बदलला आहे आणि तुम्ही सर्व ठिकाणांहून साइन आउट झाला आहात. नवीन पासवर्डने साइन इन करा.';

  @override
  String get authShowPassword => 'Show password';

  @override
  String get authHidePassword => 'Hide password';

  @override
  String get shellGoTo => 'येथे जा…';

  @override
  String get shellGoToPlaceholder => 'स्क्रीन उघडा किंवा नवीन नोंद सुरू करा';

  @override
  String shellNoMatch(String query) {
    return '“$query” शी काहीही जुळले नाही.';
  }

  @override
  String get shellTallyKeys =>
      'टॅलीच्या की मजकूर क्षेत्राबाहेर कुठेही चालतात: F4 कॉन्ट्रा, F5 देयक, F6 जमा, F7 जर्नल, F8 विक्री, F9 खरेदी.';

  @override
  String get shellCreate => 'नवीन';

  @override
  String get shellEntries => 'नवीन नोंद';

  @override
  String get shellScreens => 'स्क्रीन';

  @override
  String get shellMenu => 'मेनू';

  @override
  String shellFy(String years) {
    return 'आ.व. $years';
  }

  @override
  String shellNewVoucher(String type) {
    return '$type व्हाउचर';
  }

  @override
  String get shellFold => 'मेनू लहान करा';

  @override
  String get shellUnfold => 'मेनू उघडा';

  @override
  String get accountTitle => 'माझे खाते';

  @override
  String get accountSubtitle =>
      'तुमचे नाव आणि पासवर्ड, तुमच्या प्रत्येक व्यवसायासाठी वापरले जातात.';

  @override
  String get accountProfile => 'प्रोफाइल';

  @override
  String get accountSave => 'जतन करा';

  @override
  String get accountSaved => 'जतन केले';

  @override
  String get accountPasswordTitle => 'पासवर्ड बदला';

  @override
  String get accountCurrentPassword => 'सध्याचा पासवर्ड';

  @override
  String get accountPasswordChanged =>
      'पासवर्ड बदलला. तुमची इतर उपकरणे साइन आउट केली आहेत.';

  @override
  String get industryApparel => 'वस्त्र आणि कापड';

  @override
  String get industryGeneral => 'सामान्य';

  @override
  String get industryTrading => 'व्यापार / वितरण';

  @override
  String get industryManufacturing => 'उत्पादन';

  @override
  String get industryRetail => 'किरकोळ दुकान';

  @override
  String get industryServices => 'सेवा';

  @override
  String get navDashboard => 'डॅशबोर्ड';

  @override
  String get navSales => 'विक्री';

  @override
  String get navPurchase => 'खरेदी';

  @override
  String get navInventory => 'माल';

  @override
  String get navAccounts => 'हिशेब';

  @override
  String get navGst => 'जीएसटी';

  @override
  String get navHr => 'एचआर आणि पगार';

  @override
  String get navReports => 'अहवाल';

  @override
  String get navSettings => 'सेटिंग्ज';

  @override
  String get navCompany => 'कंपनी आणि शाखा';

  @override
  String get navNumberSeries => 'क्रमांक मालिका';

  @override
  String get navAuditLog => 'लेखापरीक्षण नोंद';

  @override
  String get navTools => 'साधने';

  @override
  String get navTeam => 'टीम आणि भूमिका';

  @override
  String get navChart => 'खात्यांची यादी';

  @override
  String get navVouchers => 'व्हाउचर आणि कूपन';

  @override
  String get navTrialBalance => 'तेरीज';

  @override
  String get navProfitLoss => 'नफा-तोटा';

  @override
  String get navBalanceSheet => 'ताळेबंद';

  @override
  String get navFinancialYears => 'आर्थिक वर्षे';

  @override
  String get navItems => 'वस्तू';

  @override
  String get navStock => 'स्टॉक सारांश';

  @override
  String get navStockJournals => 'स्टॉक जर्नल';

  @override
  String get navReorder => 'पुन्हा मागणी';

  @override
  String get navPurchaseOrders => 'खरेदी ऑर्डर';

  @override
  String get navGoodsReceipts => 'इनवर्ड चलन';

  @override
  String get navPurchaseBills => 'खरेदी बिले';

  @override
  String get navPurchaseReturns => 'खरेदी परतावा';

  @override
  String get navSalesOrders => 'विक्री ऑर्डर';

  @override
  String get navDeliveryNotes => 'डिलिव्हरी चलन';

  @override
  String get navSalesInvoices => 'विक्री बीजक';

  @override
  String get navCreditNotes => 'क्रेडिट नोट';

  @override
  String get navReceivables => 'येणे बाकी';

  @override
  String get navPayables => 'देणे बाकी';

  @override
  String get navGstReturns => 'जीएसटी रिटर्न';

  @override
  String get navGstSettings => 'जीएसटी आणि बीजक';

  @override
  String get navImport => 'डेटा आयात';

  @override
  String get navQuotations => 'कोटेशन';

  @override
  String get navEmployees => 'कर्मचारी';

  @override
  String get navAttendance => 'हजेरी';

  @override
  String get navLeave => 'रजा';

  @override
  String get navPayroll => 'पगार';

  @override
  String get navPayrollSettings => 'पगार';

  @override
  String get navStatutory => 'वैधानिक आणि टीडीएस';

  @override
  String get navManufacturing => 'उत्पादन';

  @override
  String get navBoms => 'साहित्य यादी (BOM)';

  @override
  String get navProduction => 'उत्पादन ऑर्डर';

  @override
  String get navMrp => 'साहित्य नियोजन';

  @override
  String get navJobWork => 'जॉब वर्क';

  @override
  String get navPos => 'पॉइंट ऑफ सेल';

  @override
  String get navPosBilling => 'बिलिंग';

  @override
  String get navPosBills => 'बिले';

  @override
  String get navPosSettings => 'काउंटर सेटिंग';

  @override
  String get navBanking => 'बँकिंग';

  @override
  String get navBankAccounts => 'बँक जुळवणी';

  @override
  String get navBankRules => 'बँक नियम';

  @override
  String get navSettlements => 'गेटवे सेटलमेंट';

  @override
  String get navAssets => 'स्थिर मालमत्ता';

  @override
  String get navAssetRegister => 'मालमत्ता नोंदवही';

  @override
  String get navDepreciation => 'घसारा';

  @override
  String get navItDepreciation => 'आयकर घसारा';

  @override
  String get navExpenses => 'खर्च';

  @override
  String get navExpenseClaims => 'खर्च दावे';

  @override
  String get navExpenseCategories => 'खर्च प्रकार';

  @override
  String get navProjects => 'प्रकल्प';

  @override
  String get navProjectList => 'प्रकल्प';

  @override
  String get navTimesheets => 'टाइमशीट';

  @override
  String get navAssistant => 'सहाय्यक';

  @override
  String get navCrm => 'सीआरएम';

  @override
  String get navLeads => 'लीड';

  @override
  String get navFollowUps => 'पाठपुरावा';

  @override
  String get navMessageTemplates => 'संदेश नमुने';

  @override
  String get navReportBuilder => 'अहवाल तयार करा';

  @override
  String get navSavedReports => 'जतन केलेले अहवाल';

  @override
  String get navChecks => 'तपासण्या';

  @override
  String get navStyles => 'स्टाइल';

  @override
  String get navProformas => 'प्रोफॉर्मा इनव्हॉइस';

  @override
  String get navApprovals => 'मंजुरीवरील माल';

  @override
  String get navPriceLists => 'किंमत यादी';

  @override
  String get navInterest => 'थकबाकीवर व्याज';

  @override
  String get navAgents => 'एजंट कमिशन';

  @override
  String get navTargets => 'सेल्समन लक्ष्य';

  @override
  String get navSchemes => 'स्कीम आणि ऑफर';

  @override
  String get navPosReturns => 'परतावा आणि बदल';

  @override
  String get navAlterations => 'ऑल्टरेशन';

  @override
  String get navTailoring => 'शिवणकाम';

  @override
  String get navConsignment => 'कन्साइनमेंट';

  @override
  String get navCatalogue => 'इमेज कॅटलॉग';

  @override
  String get navInsights => 'व्यवसाय अंतर्दृष्टी';

  @override
  String get navSalesRegister => 'विक्री रजिस्टर';

  @override
  String get navColourSize => 'रंग-साइज अहवाल';

  @override
  String get navStockAgeing => 'स्टॉकचे वय';

  @override
  String get navLabels => 'बारकोड लेबल';

  @override
  String get navMessageLog => 'व्हॉट्सॲप लॉग';

  @override
  String get navMyMenu => 'माझा मेनू';

  @override
  String get navAllActions => 'सर्व कामे';

  @override
  String get navStockCounts => 'स्टॉक मोजणी';

  @override
  String get navWorkspace => 'कार्यक्षेत्र';

  @override
  String get navSalesPos => 'विक्री आणि काउंटर';

  @override
  String get navPromotions => 'ऑफर आणि किंमत';

  @override
  String get navFinance => 'खाती आणि बँकिंग';

  @override
  String get navOperations => 'खर्च, प्रकल्प आणि मालमत्ता';

  @override
  String get navMasters => 'मास्टर';

  @override
  String get navReportsHub => 'सर्व अहवाल';

  @override
  String get navMastersHub => 'सर्व मास्टर';

  @override
  String get navSizesColours => 'साइज आणि रंग';

  @override
  String get navBandWorkspace => 'कार्यक्षेत्र';

  @override
  String get navBandCommerce => 'विक्री';

  @override
  String get navBandSupply => 'खरेदी आणि स्टॉक';

  @override
  String get navBandProduction => 'उत्पादन आणि कामकाज';

  @override
  String get navBandMoney => 'पैसा आणि लोक';

  @override
  String get navBandInsight => 'अहवाल';

  @override
  String get navBandAdmin => 'सेटअप';

  @override
  String get navIntegrity => 'अखंडता तपासणी';

  @override
  String get navCfoView => 'मालकाचा दृष्टिकोन';

  @override
  String get navStockMovement => 'वेगाने आणि हळू विकणारा माल';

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
    return 'नमस्कार, $name';
  }

  @override
  String dashboardSubtitle(String business) {
    return '$business आज कुठे आहे ते पहा.';
  }

  @override
  String get dashboardSetupTitle => 'सेटअप पूर्ण करा';

  @override
  String get dashboardSetupCompany => 'कंपनीचा तपशील आणि पॅन जोडा';

  @override
  String get dashboardSetupBranch => 'प्रत्येक शाखेसाठी जीएसटीआयएन जोडा';

  @override
  String get dashboardSetupSeries => 'बीजक क्रमांक मालिका तपासा';

  @override
  String get dashboardRoadmapTitle => 'पुढे काय येत आहे';

  @override
  String get dashboardCalcTitle => 'झटपट जीएसटी कॅल्क्युलेटर';

  @override
  String get dashboardCalcSubtitle =>
      'पुरवठ्याच्या ठिकाणावरून सीजीएसटी/एसजीएसटी किंवा आयजीएसटी काढतो.';

  @override
  String get dashboardKSalesToday => 'आजची विक्री';

  @override
  String dashboardKVsYesterday(String amount) {
    return 'काल $amount';
  }

  @override
  String get dashboardKSalesMonth => 'या महिन्याची विक्री';

  @override
  String dashboardKVsLastMonth(String amount) {
    return 'मागील महिन्यात याच दिवसांत $amount';
  }

  @override
  String get dashboardKReceivables => 'येणे बाकी';

  @override
  String dashboardKOverdue(String amount) {
    return '$amount थकीत';
  }

  @override
  String get dashboardKPayables => 'देणे बाकी';

  @override
  String dashboardKDueSoon(String amount) {
    return '7 दिवसांत $amount देय';
  }

  @override
  String get dashboardKProfit => 'या महिन्याचा नफा';

  @override
  String dashboardKGrossProfit(String amount) {
    return 'एकूण नफा $amount';
  }

  @override
  String get dashboardKStockValue => 'स्टॉकचे मूल्य';

  @override
  String dashboardKLowStock(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count वस्तू',
      one: '$count वस्तू',
    );
    return '$_temp0 पुन्हा मागणी पातळीच्या खाली';
  }

  @override
  String get dashboardKPipeline => 'विक्री पाइपलाइन';

  @override
  String dashboardKWeighted(String count, String amount) {
    return '$count खुले लीड · भारित $amount';
  }

  @override
  String get dashboardKApprovals => 'तुमच्या प्रतीक्षेत';

  @override
  String get dashboardKClaims => 'खर्च दावे';

  @override
  String get dashboardKTimesheets => 'टाइमशीट';

  @override
  String get dashboardKLeave => 'रजा अर्ज';

  @override
  String get dashboardKNothingWaiting => 'काहीही प्रतीक्षेत नाही.';

  @override
  String get dashboardKSalesTrend => 'मागील 30 दिवसांची विक्री';

  @override
  String get dashboardKCashBank => 'रोख आणि बँक';

  @override
  String get dashboardKTopCustomers => 'या महिन्यातील प्रमुख ग्राहक';

  @override
  String get dashboardKTopItems => 'या महिन्यात सर्वाधिक विकलेले';

  @override
  String get dashboardKTopDebtors => 'सर्वात मोठी वसुली';

  @override
  String get dashboardKAlerts => 'लक्ष द्या';

  @override
  String get dashboardKNoAlerts => 'सर्व ठीक आहे.';

  @override
  String get dashboardKAsk => 'सहाय्यकाला विचारा';

  @override
  String dashboardKYesterday(String amount) {
    return 'काल $amount';
  }

  @override
  String get dashboardPosition => 'पैशांची स्थिती';

  @override
  String dashboardAccounts(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count खाती',
      one: '$count खाते',
    );
    return '$_temp0';
  }

  @override
  String get insightsTitle => 'व्यवसाय अंतर्दृष्टी';

  @override
  String get insightsSubtitle =>
      'कोणत्याही कालावधीची विक्री, नफा, स्टॉक आणि पैसा, मागील वर्षाच्या त्याच कालावधीशी तुलना.';

  @override
  String get insightsNoLastYear => 'या वर्षी नवीन';

  @override
  String get insightsPts => 'अंक';

  @override
  String get insightsVsLastYear => 'मागील वर्षाच्या तुलनेत';

  @override
  String get insightsNoSales => 'या कालावधीत विक्री नाही.';

  @override
  String get insightsHideTable => 'तक्ता लपवा';

  @override
  String get insightsShowTable => 'तक्त्यात पाहा';

  @override
  String get insightsPresetsThisMonth => 'या महिन्यात';

  @override
  String get insightsPresetsLastMonth => 'मागील महिना';

  @override
  String get insightsPresetsThisFy => 'हे आर्थिक वर्ष';

  @override
  String get insightsPresetsLastFy => 'मागील आर्थिक वर्ष';

  @override
  String get insightsPresetsLast12 => 'मागील 12 महिने';

  @override
  String get insightsFrom => 'पासून';

  @override
  String get insightsTo => 'पर्यंत';

  @override
  String get insightsApply => 'दाखवा';

  @override
  String insightsCompared(String from, String to) {
    return 'बदल $from ते $to च्या तुलनेत आहेत.';
  }

  @override
  String get insightsKpiSales => 'विक्री';

  @override
  String get insightsKpiPieces => 'विकलेले नग';

  @override
  String get insightsKpiAvgBill => 'सरासरी बिल';

  @override
  String get insightsKpiProfit => 'मार्जिन';

  @override
  String get insightsKpiPurchases => 'खरेदी';

  @override
  String get insightsKpiStock => 'सध्याचा स्टॉक';

  @override
  String get insightsKpiReceivable => 'येणे बाकी';

  @override
  String get insightsKpiPayable => 'देणे बाकी';

  @override
  String get insightsBeforeTax => 'GST पूर्वी, परतावा वजा';

  @override
  String insightsBillsCount(String n) {
    return 'बिले: $n';
  }

  @override
  String insightsAvgRate(String v) {
    return '$v प्रति नग';
  }

  @override
  String insightsPiecesCount(String n) {
    return '$n नग';
  }

  @override
  String get insightsOwedToUs => 'ग्राहकांकडून';

  @override
  String get insightsWeOwe => 'पुरवठादारांना';

  @override
  String get insightsTrend => 'विक्रीचा कल';

  @override
  String get insightsByMonth => 'महिनावार, GST पूर्वी';

  @override
  String get insightsByDay => 'दिवसवार, GST पूर्वी';

  @override
  String get insightsWeekday => 'गर्दीचे दिवस';

  @override
  String get insightsWeekdaySub => 'आठवड्याच्या दिवसानुसार विक्री';

  @override
  String get insightsDaysD1 => 'सोम';

  @override
  String get insightsDaysD2 => 'मंगळ';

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
  String get insightsDesigns => 'सर्वोत्तम डिझाइन';

  @override
  String get insightsByValue => 'विक्री मूल्यानुसार';

  @override
  String get insightsSalesmen => 'सर्वोत्तम सेल्समन';

  @override
  String get insightsSalesmenSub => 'त्यांनी विकलेल्या काउंटर ओळी आणि बीजके';

  @override
  String get insightsNoSalesmen => 'अद्याप कोणत्याही विक्रीवर सेल्समन नाही.';

  @override
  String get insightsCustomers => 'मोठे ग्राहक';

  @override
  String get insightsCustomersSub => 'बीजक असलेले ग्राहक, परतावा वजा';

  @override
  String get insightsBrands => 'ब्रँड';

  @override
  String get insightsTenders => 'ग्राहकांनी कसे पैसे दिले';

  @override
  String get insightsTendersSub => 'GST सह: काउंटर पेमेंट आणि उधारी बीजके';

  @override
  String get insightsModesCash => 'रोख';

  @override
  String get insightsModesUpi => 'UPI';

  @override
  String get insightsModesCard => 'कार्ड';

  @override
  String get insightsModesCredit => 'काउंटर उधारी';

  @override
  String get insightsModesInvoice => 'बीजके';

  @override
  String get insightsAgeing => 'विक्रीचे वय';

  @override
  String get insightsAgeingSub => 'विकण्यापूर्वी माल किती काळ होता';

  @override
  String get insightsAge => 'वय';

  @override
  String get insightsPieces => 'नग';

  @override
  String get insightsValue => 'मूल्य';

  @override
  String get insightsAgesD030 => '0 ते 30 दिवस';

  @override
  String get insightsAgesD3160 => '31 ते 60 दिवस';

  @override
  String get insightsAgesD6190 => '61 ते 90 दिवस';

  @override
  String get insightsAgesD91180 => '91 ते 180 दिवस';

  @override
  String get insightsAgesD181365 => '6 ते 12 महिने';

  @override
  String get insightsAgesY12 => '1 ते 2 वर्षे';

  @override
  String get insightsAgesY2plus => '2 वर्षांपेक्षा जास्त';

  @override
  String get insightsErrorsInvalidPeriod =>
      'सुरुवातीची तारीख शेवटच्या नंतर आहे.';

  @override
  String insightsOnCost(String v) {
    return 'मानक खर्चापेक्षा $v जास्त';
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
  String get calcFrom => 'पुरवठादाराचे राज्य';

  @override
  String get calcTo => 'पुरवठ्याचे ठिकाण';

  @override
  String get calcQty => 'प्रमाण';

  @override
  String get calcRate => 'दर (₹)';

  @override
  String get calcGstRate => 'जीएसटी %';

  @override
  String get calcTaxable => 'करपात्र मूल्य';

  @override
  String get calcCgst => 'सीजीएसटी';

  @override
  String get calcSgst => 'एसजीएसटी';

  @override
  String get calcUtgst => 'यूटीजीएसटी';

  @override
  String get calcIgst => 'आयजीएसटी';

  @override
  String get calcRoundOff => 'पूर्णांक';

  @override
  String get calcTotal => 'एकूण';

  @override
  String get calcInWords => 'अक्षरी';

  @override
  String get calcCess => 'उपकर';

  @override
  String get companyTitle => 'कंपनी आणि शाखा';

  @override
  String get companySubtitle =>
      'कायदेशीर तपशील आणि प्रत्येक जीएसटीआयएन किंवा ठिकाणासाठी एक शाखा.';

  @override
  String get companyName => 'दाखवायचे नाव';

  @override
  String get companyLegalName => 'कायदेशीर नाव';

  @override
  String get companyPan => 'पॅन';

  @override
  String get companyBooksBegin => 'हिशेब सुरुवात';

  @override
  String get companyBranches => 'शाखा';

  @override
  String get companyAddBranch => 'शाखा जोडा';

  @override
  String get companyBranchName => 'शाखेचे नाव';

  @override
  String get companyHeadOffice => 'मुख्य कार्यालय';

  @override
  String get companyUnregistered => 'नोंदणीकृत नाही';

  @override
  String get companyCity => 'शहर';

  @override
  String get companyPincode => 'पिन कोड';

  @override
  String get seriesTitle => 'क्रमांक मालिका';

  @override
  String get seriesSubtitle =>
      'बीजक आणि व्हाउचरना क्रमांक कसे दिले जातात. जीएसटीनुसार जास्तीत जास्त 16 अक्षरे: अक्षरे, अंक, - आणि /.';

  @override
  String get seriesDocType => 'दस्तऐवज';

  @override
  String get seriesPattern => 'नमुना';

  @override
  String get seriesNext => 'पुढील क्रमांक';

  @override
  String get seriesFy => 'आर्थिक वर्ष';

  @override
  String get seriesTokens =>
      'टोकन: FY = 25-26, FYL = 2025-26, SEQ:5 = 00001, DEV = डिव्हाइस कोड (ऑफलाइन ॲप)';

  @override
  String get seriesTypesSalesInvoice => 'विक्री बीजक';

  @override
  String get seriesTypesCreditNote => 'क्रेडिट नोट';

  @override
  String get seriesTypesDebitNote => 'डेबिट नोट';

  @override
  String get seriesTypesPurchaseBill => 'खरेदी बिल';

  @override
  String get seriesTypesReceipt => 'पावती';

  @override
  String get seriesTypesPayment => 'भरणा';

  @override
  String get seriesTypesJournal => 'जर्नल व्हाउचर';

  @override
  String get seriesErrorsSeriesTooLong =>
      'या नमुन्यातील क्रमांक 16 अक्षरांपेक्षा मोठे होतील.';

  @override
  String get seriesErrorsSeriesBadChars => 'फक्त अक्षरे, अंक, - आणि / चालतात.';

  @override
  String get seriesErrorsSeriesEmpty => 'नमुन्यात SEQ टोकन असणे आवश्यक आहे.';

  @override
  String get seriesErrorsSeriesCannotGoBack =>
      'पुढील क्रमांक आधी दिलेल्या क्रमांकांपेक्षा कमी असू शकत नाही.';

  @override
  String get auditTitle => 'लेखापरीक्षण नोंद';

  @override
  String get auditSubtitle =>
      'प्रत्येक बदल, कोणी आणि केव्हा केला. नोंदी बदलता किंवा हटवता येत नाहीत.';

  @override
  String get auditWhen => 'केव्हा';

  @override
  String get auditWho => 'कोणी';

  @override
  String get auditWhat => 'काय';

  @override
  String get auditDetails => 'तपशील';

  @override
  String get auditLoadMore => 'जुन्या नोंदी लोड करा';

  @override
  String get auditActionsCreate => 'तयार केले';

  @override
  String get auditActionsUpdate => 'बदलले';

  @override
  String get auditActionsLogin => 'साइन इन केले';

  @override
  String get auditActionsDelete => 'हटवले';

  @override
  String get auditActionsCancel => 'रद्द केले';

  @override
  String get auditVerify => 'ऑडिट ट्रेल तपासा';

  @override
  String get auditVerifying => 'तपासत आहे...';

  @override
  String auditVerifyOk(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: 'सर्व $n नोंदी सुरक्षित आहेत. काहीही बदललेले किंवा काढलेले नाही.',
      one: 'सर्व $n नोंद सुरक्षित आहे. काहीही बदललेले किंवा काढलेले नाही.',
    );
    return '$_temp0';
  }

  @override
  String auditVerifyBroken(String seq, String reason) {
    return 'नोंद क्रमांक $seq आधीच्या नोंदींशी जुळत नाही ($reason). ऑडिट ट्रेल बदलले किंवा बिघडले आहे. प्रत ठेवा आणि सहाय्याशी संपर्क साधा.';
  }

  @override
  String get auditReasonGap => 'एक नोंद गायब आहे';

  @override
  String get auditReasonLink => 'क्रम तुटला आहे';

  @override
  String get auditReasonContent => 'नोंद बदलली आहे';

  @override
  String get auditReasonAnchor =>
      'the saved copy no longer matches: an entry at or after it was removed or changed';

  @override
  String get auditVerifyFailed => 'तपासणी करता आली नाही. पुन्हा प्रयत्न करा.';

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
  String get backupTitle => 'बॅकअप आणि एक्सपोर्ट';

  @override
  String get backupSubtitle =>
      'तुमचा डेटा तुमचा आहे. केव्हाही सगळा डाउनलोड करा, Varchasv शिवायही उघडणाऱ्या फाइलमध्ये.';

  @override
  String get backupDownload => 'सर्व काही डाउनलोड करा (ZIP)';

  @override
  String get backupWhat => 'तुम्हाला काय मिळते';

  @override
  String get backupItem1 =>
      'प्रत्येक तक्ता Excel साठी CSV फाइलमध्ये आणि अचूक मूल्यांसह JSON फाइलमध्ये.';

  @override
  String get backupItem2 =>
      'तुम्ही अपलोड केलेला प्रत्येक दस्तऐवज जसा होता तसा.';

  @override
  String get backupItem3 =>
      'प्रत्येक तक्ता समजावणारी README आणि चेकसम यादी, म्हणजे काही बदलले नाही हे नंतर दाखवता येईल.';

  @override
  String get backupLeftOut =>
      'Passwords, login and share tokens, tax-portal sessions, the backup passphrase and employee bank account numbers are left out. Your encrypted backup keeps the bank account numbers, so a restore puts them back.';

  @override
  String get backupKeep =>
      'फाइल सुरक्षित ठिकाणी ठेवा. त्यात तुमचे ग्राहक, पुरवठादार, किमती आणि हिशेब आहेत.';

  @override
  String get backupSlow =>
      'मोठ्या व्यवसायासाठी तयार व्हायला एक मिनिट लागू शकतो.';

  @override
  String get backupAuditLink => 'तुमचे ऑडिट ट्रेल अबाधित आहे का ते तपासा';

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
  String get roadmapAccounts => 'हिशेब आणि जीएसटी रिटर्न';

  @override
  String get roadmapInventory => 'माल आणि खरेदी';

  @override
  String get roadmapSales => 'विक्री, ई-इनव्हॉइस आणि ई-वे बिल';

  @override
  String get roadmapOffline =>
      'Windows, Mac, Linux, Android आणि iOS साठी ऑफलाइन ॲप';

  @override
  String get roadmapPayroll => 'एचआर आणि पगार';

  @override
  String get switcherTitle => 'तुमचे व्यवसाय';

  @override
  String get switcherAddBusiness => 'व्यवसाय जोडा';

  @override
  String get switcherCreate => 'व्यवसाय तयार करा';

  @override
  String get teamTitle => 'टीम आणि भूमिका';

  @override
  String get teamSubtitle =>
      'हा व्यवसाय कोण वापरू शकतो आणि प्रत्येकजण काय करू शकतो.';

  @override
  String get teamMembers => 'सदस्य';

  @override
  String get teamInvite => 'आमंत्रित करा';

  @override
  String get teamInviteTitle => 'एखाद्याला आमंत्रित करा';

  @override
  String get teamEmail => 'ईमेल';

  @override
  String get teamRole => 'भूमिका';

  @override
  String get teamStatus => 'स्थिती';

  @override
  String get teamActive => 'सक्रिय';

  @override
  String get teamSuspended => 'निलंबित';

  @override
  String get teamYou => 'तुम्ही';

  @override
  String get teamPendingInvites => 'प्रलंबित आमंत्रणे';

  @override
  String get teamExpires => 'मुदत संपते';

  @override
  String get teamRevoke => 'मागे घ्या';

  @override
  String get teamSuspend => 'निलंबित करा';

  @override
  String get teamReactivate => 'पुन्हा सक्रिय करा';

  @override
  String get teamRemove => 'काढा';

  @override
  String get teamInviteLink => 'आमंत्रण लिंक';

  @override
  String get teamInviteLinkHint =>
      'आम्ही ती ईमेल केली आहे. तुम्ही ती WhatsApp वरही पाठवू शकता: ती एकदाच चालते आणि 7 दिवसांत संपते.';

  @override
  String get teamRoles => 'भूमिका';

  @override
  String get teamNewRole => 'नवीन भूमिका';

  @override
  String get teamRoleName => 'भूमिकेचे नाव';

  @override
  String get teamPermissions => 'परवानग्या';

  @override
  String get teamSystemRole => 'अंगभूत';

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
  String get teamModulesAccounts => 'हिशेब';

  @override
  String get teamModulesSales => 'विक्री';

  @override
  String get teamModulesPurchase => 'खरेदी';

  @override
  String get teamModulesInventory => 'माल';

  @override
  String get teamModulesGst => 'जीएसटी';

  @override
  String get teamModulesHr => 'एचआर';

  @override
  String get teamModulesPayroll => 'पगार';

  @override
  String get teamModulesReports => 'अहवाल';

  @override
  String get teamModulesSettings => 'सेटिंग्ज';

  @override
  String get teamModulesBanking => 'बँकिंग';

  @override
  String get teamModulesAssets => 'स्थिर मालमत्ता';

  @override
  String get teamModulesExpenses => 'खर्च';

  @override
  String get teamModulesProjects => 'प्रकल्प';

  @override
  String get teamModulesCrm => 'सीआरएम';

  @override
  String get teamPermView => 'पहा';

  @override
  String get teamPermCreate => 'तयार करा';

  @override
  String get teamPermEdit => 'बदला';

  @override
  String get teamPermSubmit => 'सादर करा';

  @override
  String get teamPermCancel => 'रद्द करा';

  @override
  String get teamPermDelete => 'हटवा';

  @override
  String get teamPermExport => 'निर्यात';

  @override
  String get teamPermApprove => 'मंजूर करा';

  @override
  String get teamPermPrint => 'Print';

  @override
  String get teamPermReprint => 'Reprint';

  @override
  String get teamErrorsCannotChangeSelf =>
      'तुम्ही स्वतःचा प्रवेश बदलू शकत नाही.';

  @override
  String get teamErrorsLastOwner => 'व्यवसायाला किमान एक सक्रिय मालक हवा.';

  @override
  String get teamErrorsOwnerOnly => 'हे फक्त मालक करू शकतो.';

  @override
  String get teamErrorsAlreadyMember => 'ही व्यक्ती आधीच सदस्य आहे.';

  @override
  String get teamErrorsPermissionEscalation =>
      'तुमच्याकडे नसलेल्या परवानग्या तुम्ही देऊ शकत नाही.';

  @override
  String get teamErrorsSystemRole => 'अंगभूत भूमिका बदलता येत नाहीत.';

  @override
  String get teamErrorsRoleInUse =>
      'ही भूमिका हटवण्यापूर्वी सदस्यांना दुसऱ्या भूमिकेत हलवा.';

  @override
  String get teamErrorsUnknownRole => 'ती भूमिका आता अस्तित्वात नाही.';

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
      'वरील तक्त्याबाहेरचे एकेक अधिकार. कोणी बिले बनवू शकतो पण मागची तारीख टाकणे किंवा खरेदी किमतीखाली विकणे त्याच्या हातात नसते.';

  @override
  String get teamSpecialChangeDate => 'दस्तऐवजांवर मागची तारीख टाकणे';

  @override
  String get teamSpecialFutureDate => 'दस्तऐवजांवर पुढची तारीख टाकणे';

  @override
  String get teamSpecialSellBelowCost => 'खरेदी किमतीखाली विकणे';

  @override
  String get teamSpecialSeeAgentCommission => 'एजंट कमिशन पाहणे';

  @override
  String get teamSpecialImportData => 'डेटा आयात करणे';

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
    return '$business मध्ये सामील व्हा';
  }

  @override
  String inviteSubtitle(String email, String role) {
    return '$email यांना $role म्हणून आमंत्रित केले आहे.';
  }

  @override
  String get inviteCreateAccount => 'स्वीकारण्यासाठी तुमचे खाते तयार करा.';

  @override
  String get inviteSignInToAccept =>
      'स्वीकारण्यासाठी तुमचा Varchasv पासवर्ड टाका.';

  @override
  String get inviteAccept => 'आमंत्रण स्वीकारा';

  @override
  String get inviteInvalid =>
      'ही आमंत्रण लिंक अवैध आहे, आधीच वापरली गेली आहे किंवा तिची मुदत संपली आहे. नवीन लिंक मागा.';

  @override
  String get accountsTitle => 'खात्यांची यादी';

  @override
  String get accountsSubtitle =>
      'तुमच्या लेखापालाला अपेक्षित गटांनुसार खाती. ग्राहक विविध देणेकरी (Sundry Debtors) खाली, पुरवठादार विविध घेणेकरी (Sundry Creditors) खाली.';

  @override
  String get accountsNewAccount => 'नवीन खाते';

  @override
  String get accountsName => 'खात्याचे नाव';

  @override
  String get accountsNameHi => 'हिंदीतील नाव';

  @override
  String get accountsGroup => 'गट';

  @override
  String get accountsBalance => 'शिल्लक';

  @override
  String get accountsOpeningBalance => 'आरंभीची शिल्लक';

  @override
  String get accountsOpeningHint =>
      'नावे (रोख, बँक, देणेकरी) साठी धन; जमा (भांडवल, कर्ज, घेणेकरी) साठी ऋण.';

  @override
  String get accountsCode => 'कोड';

  @override
  String get accountsParty => 'पक्षाचा तपशील';

  @override
  String get accountsPhone => 'फोन';

  @override
  String get accountsIfsc => 'आयएफएससी';

  @override
  String get accountsAccountNumber => 'खाते क्रमांक';

  @override
  String get accountsAllGroups => 'सर्व गट';

  @override
  String get accountsEmpty => 'जुळणारे खाते नाही.';

  @override
  String get accountsErrorsAccountNameTaken => 'या नावाचे खाते आधीच आहे.';

  @override
  String get accountsErrorsUnknownGroup => 'गट निवडा.';

  @override
  String get accountsErrorsInvalidIfsc => 'आयएफएससी HDFC0001234 सारखा असतो.';

  @override
  String get accountsErrorsInvalidPan => 'पॅन ABCDE1234F सारखा असतो.';

  @override
  String get accountsErrorsSystemAccountGroup =>
      'अंगभूत खाती त्यांच्या गटातच राहतात.';

  @override
  String get accountsErrorsNotAnAgent =>
      'दलाल किंवा एजंट म्हणून खूण केलेले खाते निवडा.';

  @override
  String get accountsErrorsUnknownSalesman =>
      'तुमच्या कर्मचाऱ्यांमधून सेल्समन निवडा.';

  @override
  String get accountsErrorsInvalidUdyam =>
      'Enter the Udyam number like UDYAM-MH-00-0000000.';

  @override
  String get accountsCreditLimit => 'उधारी मर्यादा (₹)';

  @override
  String get accountsCreditDays => 'उधारी दिवस';

  @override
  String get accountsCreditControl => 'मर्यादा ओलांडल्यास किंवा थकबाकी असल्यास';

  @override
  String get accountsCreditControlHint =>
      'ब्लॉक केल्यास मालक किंवा अॅडमिन परवानगी देईपर्यंत नवी विक्री थांबते.';

  @override
  String get accountsCreditWarn => 'इशारा देऊन परवानगी';

  @override
  String get accountsCreditBlock => 'ब्लॉक';

  @override
  String get accountsBlockOverdueDays => 'परवानगी असलेले थकीत दिवस';

  @override
  String get accountsInterestRate => 'थकबाकीवर व्याज (% वार्षिक)';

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
  String get vouchersTitle => 'व्हाउचर';

  @override
  String get vouchersSubtitle =>
      'तुमच्या हिशेबातील प्रत्येक नोंद. नोंदवलेले व्हाउचर कधीही बदलले जात नाहीत: रद्द करून पुन्हा नोंदवा.';

  @override
  String get vouchersNew => 'नवीन व्हाउचर';

  @override
  String get vouchersTypesJournal => 'जर्नल';

  @override
  String get vouchersTypesPayment => 'भरणा';

  @override
  String get vouchersTypesReceipt => 'पावती';

  @override
  String get vouchersTypesContra => 'कॉन्ट्रा';

  @override
  String get vouchersTypesPurchase => 'खरेदी';

  @override
  String get vouchersTypesDebitNote => 'डेबिट नोट';

  @override
  String get vouchersTypesSales => 'विक्री';

  @override
  String get vouchersTypesCreditNote => 'क्रेडिट नोट';

  @override
  String get vouchersTypesGatewaySettlement => 'गेटवे सेटलमेंट';

  @override
  String get vouchersTypesAssetPurchase => 'मालमत्ता खरेदी';

  @override
  String get vouchersTypesDepreciation => 'घसारा';

  @override
  String get vouchersTypesAssetDisposal => 'मालमत्ता विक्री';

  @override
  String get vouchersTypesExpenseClaim => 'खर्च दावा';

  @override
  String get vouchersTypesBrokerage => 'दलाली बिल';

  @override
  String get vouchersTypeHintsJournal =>
      'समायोजन, उधारी विक्री व खरेदी, तरतुदी.';

  @override
  String get vouchersTypeHintsPayment => 'रोख किंवा बँकेतून बाहेर जाणारे पैसे.';

  @override
  String get vouchersTypeHintsReceipt => 'रोख किंवा बँकेत येणारे पैसे.';

  @override
  String get vouchersTypeHintsContra => 'फक्त रोख आणि बँक खात्यांमध्ये.';

  @override
  String get vouchersNumber => 'क्रमांक';

  @override
  String get vouchersReference => 'संदर्भ';

  @override
  String get vouchersAccount => 'खाते';

  @override
  String get vouchersAccounts => 'खाती';

  @override
  String get vouchersAmount => 'रक्कम';

  @override
  String get vouchersAddLine => 'ओळ जोडा';

  @override
  String get vouchersDifference => 'फरक';

  @override
  String get vouchersPost => 'व्हाउचर नोंदवा';

  @override
  String get vouchersCancel => 'व्हाउचर रद्द करा';

  @override
  String get vouchersCancelReason => 'रद्द करण्याचे कारण';

  @override
  String get vouchersCancelled => 'रद्द';

  @override
  String get vouchersPosted => 'नोंदवले';

  @override
  String get vouchersStatus => 'स्थिती';

  @override
  String get vouchersEmpty => 'या कालावधीत व्हाउचर नाहीत.';

  @override
  String get vouchersChooseAccount => 'खाते निवडा…';

  @override
  String get vouchersErrorsUnbalanced => 'नावे आणि जमा समान असणे आवश्यक आहे.';

  @override
  String get vouchersErrorsTooFewLines => 'व्हाउचरला किमान दोन ओळी हव्यात.';

  @override
  String get vouchersErrorsZeroLine => 'प्रत्येक ओळीला रक्कम हवी.';

  @override
  String get vouchersErrorsBothSides =>
      'एक ओळ नावे किंवा जमा असू शकते, दोन्ही नाही.';

  @override
  String get vouchersErrorsNegativeAmount => 'रक्कम ऋण असू शकत नाही.';

  @override
  String get vouchersErrorsPaymentNeedsCashBankCredit =>
      'भरण्यात रोख किंवा बँक खाते जमा असणे आवश्यक आहे.';

  @override
  String get vouchersErrorsReceiptNeedsCashBankDebit =>
      'पावतीत रोख किंवा बँक खाते नावे असणे आवश्यक आहे.';

  @override
  String get vouchersErrorsContraOnlyCashBank =>
      'कॉन्ट्रा व्हाउचरमध्ये फक्त रोख आणि बँक खाती चालतात.';

  @override
  String get vouchersErrorsPeriodLocked =>
      'ही तारीख बंद केलेल्या कालावधीत आहे.';

  @override
  String get vouchersErrorsPeriodClosed => 'हे आर्थिक वर्ष बंद आहे.';

  @override
  String get vouchersErrorsBeforeBooksBegin =>
      'ही तारीख हिशेब सुरू होण्यापूर्वीची आहे.';

  @override
  String get vouchersErrorsAlreadyCancelled => 'हे व्हाउचर आधीच रद्द आहे.';

  @override
  String get vouchersErrorsUnknownAccount => 'एखादे खाते आता अस्तित्वात नाही.';

  @override
  String get vouchersErrorsAccountArchived => 'एखादे खाते संग्रहित आहे.';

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
    return '$account शून्याखाली जाईल: $amount. तरीही तुम्ही नोंदवू शकता.';
  }

  @override
  String get vouchersPrintAll => 'Print all as PDF';

  @override
  String get promosTitle => 'व्हाउचर आणि कूपन';

  @override
  String get promosSubtitle =>
      'काउंटरसाठी गिफ्ट व्हाउचर, कूपन कोड, डिस्काउंट कार्ड आणि लकी ड्रॉ.';

  @override
  String get promosStatusesActive => 'सुरू';

  @override
  String get promosStatusesUsed => 'पूर्ण वापरले';

  @override
  String get promosStatusesExpired => 'मुदत संपली';

  @override
  String get promosGiftTitle => 'गिफ्ट व्हाउचर';

  @override
  String promosGiftHint(String amount) {
    return 'सुरू व्हाउचरवर अजून $amount देय आहे. GST व्हाउचर विकताना नाही, त्याने माल घेताना लागतो.';
  }

  @override
  String get promosGiftCode => 'कोड';

  @override
  String get promosGiftFor => 'कोणासाठी';

  @override
  String get promosGiftValue => 'मूल्य (₹)';

  @override
  String get promosGiftBalance => 'शिल्लक';

  @override
  String get promosGiftExpires => 'मुदत संपण्याची तारीख';

  @override
  String get promosGiftEmpty => 'अजून गिफ्ट व्हाउचर विकले नाहीत.';

  @override
  String get promosGiftCount => 'किती';

  @override
  String get promosGiftPaidBy => 'पैसे कसे दिले';

  @override
  String get promosGiftSell => 'व्हाउचर विका';

  @override
  String get promosGiftIssued => 'विकले. कोड:';

  @override
  String get promosGiftExpire => 'मुदत संपलेल्या व्हाउचरची रक्कम परत नोंदवा';

  @override
  String get promosGiftExpireHint =>
      'तारीख उलटलेल्या व्हाउचरची उरलेली रक्कम उत्पन्न होते.';

  @override
  String promosGiftExpiredDone(String n, String amount) {
    return '$n व्हाउचरची मुदत संपली, $amount परत नोंदवले.';
  }

  @override
  String get promosCouponsTitle => 'कूपन कोड';

  @override
  String get promosCouponsNew => 'नवीन कूपन';

  @override
  String get promosCouponsCode => 'कोड';

  @override
  String get promosCouponsOff => 'सूट';

  @override
  String get promosCouponsValid => 'वैध';

  @override
  String get promosCouponsUsed => 'वापर';

  @override
  String get promosCouponsEmpty => 'अजून कूपन नाहीत.';

  @override
  String promosCouponsUpTo(String amount) {
    return '$amount पर्यंत';
  }

  @override
  String get promosCouponsMaxDiscount => 'कमाल सूट (₹)';

  @override
  String get promosCouponsMinBill => 'किमान बिल (₹)';

  @override
  String get promosCouponsMaxUses => 'किती वेळा';

  @override
  String get promosCouponsMaxUsesHint => 'रिकामे = मर्यादा नाही';

  @override
  String get promosCardsTitle => 'डिस्काउंट कार्ड';

  @override
  String get promosCardsNew => 'नवीन कार्ड';

  @override
  String get promosCardsNumber => 'कार्ड क्रमांक';

  @override
  String get promosCardsHolder => 'धारक';

  @override
  String get promosCardsValidUntil => 'कधीपर्यंत वैध';

  @override
  String get promosCardsEmpty => 'अजून डिस्काउंट कार्ड नाहीत.';

  @override
  String get promosDrawTitle => 'लकी ड्रॉ';

  @override
  String promosDrawSummary(String from, String to, String entries) {
    return '$from ते $to · $entries नोंदी';
  }

  @override
  String get promosDrawEmpty => 'अजून ड्रॉ नाहीत.';

  @override
  String get promosDrawWinners => 'विजेते';

  @override
  String get promosDrawHint =>
      'या कालावधीतील ग्राहक मोबाईल असलेले प्रत्येक बिल एक नोंद आहे; प्रत्येक मोबाईल एकदाच जिंकू शकतो.';

  @override
  String get promosDrawRun => 'विजेते निवडा';

  @override
  String get promosStatus => 'स्थिती';

  @override
  String get promosErrorsInvalidAmount => 'रुपयांत रक्कम लिहा.';

  @override
  String get promosErrorsInvalidPercent => '0 ते 100 मधील टक्के लिहा.';

  @override
  String get promosErrorsCodeTaken => 'हा कोड आधीच वापरात आहे.';

  @override
  String get promosErrorsExpiryBeforeIssue =>
      'मुदत संपण्याची तारीख आजनंतरची हवी.';

  @override
  String get promosErrorsEndsBeforeStart =>
      'शेवटची तारीख सुरुवातीच्या तारखेच्या आधी आहे.';

  @override
  String get promosErrorsNoEntries =>
      'त्या कालावधीत ग्राहक मोबाईल असलेले बिल नाही.';

  @override
  String get promosErrorsInvalidCode => 'फक्त अक्षरे, अंक आणि हायफन.';

  @override
  String get promosErrorsInvalidPhone => '10 अंकी मोबाईल क्रमांक लिहा.';

  @override
  String get posReturnsTitle => 'परतावा आणि बदल';

  @override
  String get posReturnsSubtitle =>
      'बिलाविरुद्ध माल परत घ्या. साइज किंवा रंग बदलण्यासाठी स्टोअर क्रेडिट द्या आणि त्याने नवीन नग बिल करा.';

  @override
  String get posReturnsReturn => 'परत';

  @override
  String posReturnsSaved(String number) {
    return 'परतावा $number जतन केला';
  }

  @override
  String get posReturnsCreditCode => 'स्टोअर क्रेडिट कोड:';

  @override
  String get posReturnsExchangeNow => 'आता बदलाचे बिल करा';

  @override
  String posReturnsRefunded(String mode) {
    return '$mode ने परत दिले.';
  }

  @override
  String posReturnsAgainst(String number) {
    return '$number विरुद्ध परतावा';
  }

  @override
  String get posReturnsCanReturn => 'परत होऊ शकते';

  @override
  String get posReturnsQty => 'परत नग';

  @override
  String get posReturnsReason => 'कारण';

  @override
  String get posReturnsCondition => 'स्थिती';

  @override
  String get posReturnsCounter => 'काउंटर';

  @override
  String get posReturnsNoShift => 'आधी काउंटरवर शिफ्ट सुरू करा.';

  @override
  String get posReturnsGive => 'कशा रूपात परत द्या';

  @override
  String get posReturnsVoucherHint =>
      'आता किंवा नंतर बदलाचे पैसे देण्यासाठी व्हाउचर कोड';

  @override
  String get posReturnsStoreCredit => 'स्टोअर क्रेडिट (बदल)';

  @override
  String posReturnsAbout(String amount) {
    return 'सुमारे $amount';
  }

  @override
  String get posReturnsTake => 'परत घ्या';

  @override
  String get posReturnsNumber => 'परतावा';

  @override
  String get posReturnsBill => 'बिल';

  @override
  String get posReturnsWhat => 'काय परत आले';

  @override
  String get posReturnsNone => 'या दिवशी परतावा नाही.';

  @override
  String get posReturnsByReason => 'कारणानुसार';

  @override
  String get posReturnsByCondition => 'स्थितीनुसार';

  @override
  String get posReturnsBillNumber => 'बिल क्रमांक';

  @override
  String get posReturnsFind => 'बिल शोधा';

  @override
  String get posReturnsNotFound => 'त्या क्रमांकाचे बिल नाही.';

  @override
  String get posReturnsDate => 'तारीख';

  @override
  String get posReturnsShow => 'दाखवा';

  @override
  String get posReturnsReasonsSize => 'साइज';

  @override
  String get posReturnsReasonsColour => 'रंग';

  @override
  String get posReturnsReasonsDefect => 'उत्पादन दोष';

  @override
  String get posReturnsReasonsDamaged => 'खराब झालेले';

  @override
  String get posReturnsReasonsNotLiked => 'आवडले नाही';

  @override
  String get posReturnsReasonsOther => 'इतर';

  @override
  String get posReturnsGradesA => 'A: नवीनसारखे, शेल्फवर परत';

  @override
  String get posReturnsGradesB => 'B: किरकोळ दोष, सेकंड म्हणून विका';

  @override
  String get posReturnsGradesC => 'C: विकता येणार नाही';

  @override
  String get posReturnsErrorsBillVoid =>
      'हे बिल रद्द झाले आहे; त्यावर परतावा होणार नाही.';

  @override
  String get posReturnsErrorsOverReturn =>
      'हे त्या ओळीवर उरलेल्यापेक्षा जास्त आहे.';

  @override
  String get posReturnsErrorsSessionNotOpen =>
      'आधी या काउंटरवर शिफ्ट सुरू करा.';

  @override
  String get posReturnsErrorsDuplicateLine => 'एक ओळ दोनदा आहे.';

  @override
  String get posReturnsErrorsOfferNoReturn =>
      'Goods bought on an offer that does not allow returns cannot be returned.';

  @override
  String get alterationsTitle => 'ऑल्टरेशन आणि दुरुस्ती';

  @override
  String get alterationsSubtitle =>
      'फिटिंगसाठी कपडे घ्या, कारागिराला द्या आणि ठरलेल्या दिवशी परत द्या.';

  @override
  String get alterationsNewSlip => 'नवीन ऑल्टरेशन स्लिप';

  @override
  String get alterationsSetUpFirst =>
      'स्लिप घेण्यासाठी आधी खाली ऑल्टरेशनचे प्रकार जोडा.';

  @override
  String get alterationsStatusReceived => 'घेतले';

  @override
  String get alterationsStatusWithKarigar => 'कारागिराकडे';

  @override
  String get alterationsStatusReady => 'ग्राहकासाठी तयार';

  @override
  String get alterationsNone => 'येथे काही नाही.';

  @override
  String alterationsLabour(String from, String to) {
    return 'कारागीर मजुरी, $from ते $to';
  }

  @override
  String get alterationsKarigar => 'कारागीर';

  @override
  String get alterationsKarigars => 'कारागीर';

  @override
  String get alterationsKarigarHint =>
      'बाहेरच्या कारागिरांचे स्वतःचे खाते बनते; काम परत आल्यावर मजुरी जमा होते. आतले कारागीर पगारातून.';

  @override
  String get alterationsNoKarigars => 'अजून कारागीर नाहीत.';

  @override
  String get alterationsOutside => 'बाहेरचा कारागीर';

  @override
  String get alterationsInHouse => 'आतले';

  @override
  String get alterationsPhone => 'मोबाईल';

  @override
  String get alterationsSlips => 'स्लिप';

  @override
  String get alterationsPieces => 'नग';

  @override
  String get alterationsLabourCol => 'मजुरी';

  @override
  String get alterationsNoLabour =>
      'या महिन्यात कारागिरांकडून काही परत आले नाही.';

  @override
  String get alterationsOverdue => 'उशीर';

  @override
  String alterationsDue(String date) {
    return '$date पर्यंत';
  }

  @override
  String alterationsTrial(String date) {
    return 'ट्रायल $date';
  }

  @override
  String alterationsWith(String name) {
    return '$name कडे';
  }

  @override
  String get alterationsFree => 'मोफत';

  @override
  String get alterationsGive => 'द्या';

  @override
  String get alterationsBack => 'कारागिराकडून परत';

  @override
  String get alterationsDeliver => 'द्या';

  @override
  String alterationsDeliverCollect(String amount) {
    return 'द्या आणि $amount घ्या';
  }

  @override
  String get alterationsCancelSlip => 'स्लिप रद्द करा';

  @override
  String get alterationsAgainstBill => 'बिलाविरुद्ध';

  @override
  String get alterationsTrialOn => 'ट्रायलची तारीख';

  @override
  String get alterationsDeliveryOn => 'देण्याची तारीख';

  @override
  String get alterationsComplimentary => 'खरेदीसोबत मोफत';

  @override
  String get alterationsGarment => 'कपडा';

  @override
  String get alterationsWork => 'काम';

  @override
  String get alterationsNotes => 'मापे आणि टिपा';

  @override
  String get alterationsAddWork => 'काम जोडा';

  @override
  String get alterationsTakeIn => 'स्लिप करा';

  @override
  String alterationsCharge(String amount) {
    return 'शुल्क $amount';
  }

  @override
  String get alterationsTypes => 'दिल्या जाणाऱ्या ऑल्टरेशन आणि दुरुस्ती';

  @override
  String get alterationsCustomerCharge => 'ग्राहक देईल';

  @override
  String get alterationsKindsAlteration => 'ऑल्टरेशन';

  @override
  String get alterationsKindsRepair => 'दुरुस्ती';

  @override
  String get alterationsErrorsNameTaken => 'हे नाव आधीच वापरात आहे.';

  @override
  String get alterationsErrorsNotReceived =>
      'ही स्लिप आधीच कारागिराकडे गेली आहे.';

  @override
  String get alterationsErrorsNotWithKarigar =>
      'ही स्लिप कोणत्याही कारागिराकडे नाही.';

  @override
  String get alterationsErrorsNotReady => 'ही स्लिप अजून तयार नाही.';

  @override
  String get alterationsErrorsTerminalRequired =>
      'शुल्क घेण्यासाठी काउंटर निवडा.';

  @override
  String get alterationsErrorsDeliveryBeforeDate =>
      'देण्याची तारीख स्लिपच्या तारखेच्या आधी आहे.';

  @override
  String get alterationsErrorsTrialOutOfRange =>
      'ट्रायल स्लिप आणि देण्याच्या तारखेच्या दरम्यान हवी.';

  @override
  String get alterationsErrorsCannotCancel =>
      'दिलेली किंवा रद्द स्लिप रद्द करता येत नाही.';

  @override
  String get alterationsErrorsServiceItemNameConflict =>
      'The charge name belongs to a goods item. Choose a distinct service item before billing labour.';

  @override
  String get alterationsErrorsServiceItemArchived =>
      'The service item used for these charges is archived. Review it before billing.';

  @override
  String get tailoringTitle => 'ऑर्डरनुसार शिवणकाम';

  @override
  String get tailoringSubtitle =>
      'मापे, आगाऊ रक्कम, प्रत्येक काम कारागिराकडून, आणि देताना शिवणकामाचे बिल.';

  @override
  String get tailoringNewOrder => 'नवीन शिवण ऑर्डर';

  @override
  String get tailoringTakeMeasurements => 'मापे घ्या';

  @override
  String get tailoringStatusBooked => 'नोंदवले';

  @override
  String get tailoringStatusInWork => 'काम सुरू आहे';

  @override
  String get tailoringStatusReady => 'देण्यासाठी तयार';

  @override
  String get tailoringTrialDue => 'ट्रायल बाकी';

  @override
  String get tailoringToday => 'आज द्यायचे';

  @override
  String get tailoringMarkDone => 'झाले';

  @override
  String get tailoringMarkReady => 'तयार म्हणून नोंदवा';

  @override
  String tailoringTotalAdvance(String total, String advance) {
    return 'एकूण $total, आगाऊ $advance';
  }

  @override
  String tailoringDeliver(String amount) {
    return 'द्या आणि $amount घ्या';
  }

  @override
  String get tailoringCancelOrder => 'ऑर्डर रद्द करा';

  @override
  String tailoringCardsFound(String n) {
    return '$n माप कार्ड आहेत';
  }

  @override
  String get tailoringStitchingPrice => 'शिवणकामाची किंमत';

  @override
  String get tailoringMeasurements => 'माप कार्ड';

  @override
  String get tailoringNoCard => 'कार्ड नाही';

  @override
  String get tailoringFabric => 'कापड';

  @override
  String get tailoringOwnFabric => 'ग्राहकाचे स्वतःचे कापड';

  @override
  String get tailoringMetres => 'मीटर';

  @override
  String get tailoringStyleNotes =>
      'स्टाइल टिपा (कॉलर, खिसे, फिटिंग, अस्तर...)';

  @override
  String get tailoringAddGarment => 'कपडा जोडा';

  @override
  String get tailoringAdvance => 'आगाऊ (₹)';

  @override
  String get tailoringAdvanceHint =>
      'या ऑर्डरसाठी जमा राहते; देताना बिलातून वजा होते';

  @override
  String get tailoringBook => 'ऑर्डर नोंदवा';

  @override
  String tailoringEstimate(String amount) {
    return 'अंदाज $amount';
  }

  @override
  String get tailoringInches => 'मापे इंचात. नको ते रिकामे ठेवा.';

  @override
  String get tailoringOtherMeasure => 'इतर माप';

  @override
  String get tailoringValue => 'मूल्य';

  @override
  String get tailoringPhoto => 'फोटो जोडा';

  @override
  String get tailoringRates => 'कामानुसार कारागीर दर';

  @override
  String get tailoringRatesHint =>
      'प्रत्येक कपड्याच्या प्रत्येक कामाची प्रति नग मजुरी, होण्याच्या क्रमाने. नवीन ऑर्डर ही कामे घेतात.';

  @override
  String get tailoringProcess => 'काम';

  @override
  String get tailoringNoRates =>
      'अजून दर नाहीत: दर जोडेपर्यंत ऑर्डरमध्ये कामे नसतील.';

  @override
  String get tailoringAddRate => 'काम जोडा';

  @override
  String get tailoringKeysChest => 'छाती';

  @override
  String get tailoringKeysWaist => 'कंबर';

  @override
  String get tailoringKeysHip => 'नितंब';

  @override
  String get tailoringKeysShoulder => 'खांदा';

  @override
  String get tailoringKeysLength => 'लांबी';

  @override
  String get tailoringKeysSleeve => 'बाही';

  @override
  String get tailoringKeysNeck => 'गळा';

  @override
  String get tailoringKeysInseam => 'आतील लांबी';

  @override
  String get tailoringErrorsPhotoTooBig => 'फोटो खूप मोठा आहे (कमाल 6 MB).';

  @override
  String get tailoringErrorsAdvanceMoreThanTotal =>
      'आगाऊ रक्कम ऑर्डरच्या एकूणपेक्षा जास्त आहे.';

  @override
  String get tailoringErrorsAssignFirst => 'आधी काम कारागिराला द्या.';

  @override
  String get tailoringErrorsProcessDone => 'ते काम आधीच झाले आहे.';

  @override
  String get tailoringErrorsProcessesPending => 'काही कामे अजून बाकी आहेत.';

  @override
  String get tailoringErrorsNotReady => 'ही ऑर्डर अजून तयार नाही.';

  @override
  String get tailoringErrorsOrderClosed =>
      'ही ऑर्डर आधीच दिली किंवा रद्द झाली आहे.';

  @override
  String get tailoringErrorsFabricQtyRequired => 'किती मीटर कापड ते लिहा.';

  @override
  String get tailoringErrorsNoMeasurements => 'किमान एक माप लिहा.';

  @override
  String get tailoringErrorsDuplicateRate => 'तोच कपडा आणि काम दोनदा आहे.';

  @override
  String get consignmentTitle => 'कन्साइनमेंट आणि शॉप-इन-शॉप';

  @override
  String get consignmentSubtitle =>
      'इतर दुकानांत ठेवलेला माल विकला जाईपर्यंत तुमचाच असतो. माल पाठवा, परत घ्या आणि त्यांच्या विक्री अहवालानुसार बिल करा.';

  @override
  String get consignmentSend => 'माल पाठवा';

  @override
  String get consignmentBillSales => 'त्यांच्या विक्रीचे बिल';

  @override
  String get consignmentTakeBack => 'माल परत घ्या';

  @override
  String get consignmentConsignee => 'कन्साइनी';

  @override
  String get consignmentHeld => 'त्यांच्याकडे';

  @override
  String get consignmentValueAtCost => 'खर्चानुसार मूल्य';

  @override
  String get consignmentSold => 'विकले';

  @override
  String get consignmentAgeing => 'जुना माल';

  @override
  String consignmentItemsAgeing(String n) {
    return '150 दिवसांपेक्षा जुन्या वस्तू: $n';
  }

  @override
  String get consignmentFine => 'सर्व नवीन';

  @override
  String get consignmentNone => 'अद्याप कोणताही माल कन्साइनमेंटवर नाही.';

  @override
  String consignmentReconcileTitle(String name) {
    return 'जुळवणी: $name';
  }

  @override
  String get consignmentReconcileHint =>
      'त्यांच्या दुकानात मोजलेली संख्या भरा. कमी भरलेले पीस विकले म्हणून त्यांना बिल केले जातील. माल पाठवल्यापासून सहा महिन्यांत बिल करणे आवश्यक आहे.';

  @override
  String get consignmentSent => 'पाठवले';

  @override
  String get consignmentReturned => 'परत आले';

  @override
  String get consignmentCounted => 'मोजणी';

  @override
  String get consignmentInvoiceBy => 'बिलाची अंतिम तारीख';

  @override
  String consignmentMismatch(String n) {
    return '$n चा फरक';
  }

  @override
  String consignmentShortage(String n) {
    return 'मोजणीत कमी पीस: $n';
  }

  @override
  String get consignmentShortageNarration => 'स्टॉक मोजणीत विकलेले आढळले';

  @override
  String get consignmentBillShortage => 'कमतरता विकली म्हणून बिल करा';

  @override
  String get consignmentRegister => 'हालचाली';

  @override
  String get consignmentKindsSend => 'पाठवले';

  @override
  String get consignmentKindsReturn => 'परत आले';

  @override
  String get consignmentKindsSale => 'विकले आणि बिल झाले';

  @override
  String get consignmentFormsSend => 'कन्साइनमेंटवर माल पाठवा';

  @override
  String get consignmentFormsReturn => 'माल परत घ्या';

  @override
  String get consignmentFormsSales => 'त्यांचा विक्री अहवाल';

  @override
  String get consignmentFormHintsSend =>
      'माल त्यांच्या दुकानात जातो आणि तुमच्या हिशोबात राहतो. दर रिकामा ठेवल्यास त्यांची किंमत यादी किंवा वस्तूचा विक्री दर लागेल.';

  @override
  String get consignmentFormHintsReturn =>
      'न विकलेले पीस तुमच्या मुख्य गोदामात परत येतात.';

  @override
  String get consignmentFormHintsSales =>
      'प्रत्येक विक्री अहवाल त्यांच्या दुकानातील मालातून त्यांच्या नावे कर बीजक बनतो. क्रेडिट मर्यादा ओलांडली तरी इशाऱ्यासह बनतो.';

  @override
  String get consignmentAgreedRate => 'ठरलेला दर';

  @override
  String get consignmentAddLine => 'वस्तू जोडा';

  @override
  String get consignmentSaveSend => 'पाठवा';

  @override
  String get consignmentSaveReturn => 'परत घ्या';

  @override
  String get consignmentSaveSales => 'बीजक बनवा';

  @override
  String get consignmentErrorsMoreThanHeld =>
      'हे त्यांच्याकडील मालापेक्षा जास्त आहे.';

  @override
  String get consignmentErrorsNotACustomer => 'ग्राहक खाते निवडा.';

  @override
  String get consignmentErrorsDuplicateItem => 'तीच वस्तू दोनदा आहे.';

  @override
  String get consignmentErrorsUnknownItem => 'एक वस्तू आता अस्तित्वात नाही.';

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
  String get reportsParticulars => 'तपशील';

  @override
  String get reportsTradingIncome => 'विक्री आणि प्रत्यक्ष उत्पन्न';

  @override
  String get reportsTradingExpense => 'खरेदी आणि प्रत्यक्ष खर्च';

  @override
  String get reportsGrossProfit => 'एकूण नफा';

  @override
  String get reportsOtherIncome => 'अप्रत्यक्ष उत्पन्न';

  @override
  String get reportsOtherExpense => 'अप्रत्यक्ष खर्च';

  @override
  String get reportsNetProfit => 'निव्वळ नफा';

  @override
  String get reportsNetLoss => 'निव्वळ तोटा';

  @override
  String get reportsAssets => 'मालमत्ता';

  @override
  String get reportsLiabilities => 'देणी आणि भांडवल';

  @override
  String get reportsProfitAndLoss => 'नफा-तोटा खाते';

  @override
  String get reportsDifference => 'फरक';

  @override
  String get reportsOpeningDifference => 'आरंभीच्या शिलकेतील फरक';

  @override
  String get reportsOpening => 'आरंभीची शिल्लक';

  @override
  String get reportsClosing => 'अखेरची शिल्लक';

  @override
  String get reportsNoData => 'या कालावधीत दाखवण्यासारखे काही नाही.';

  @override
  String reportsLedgerTitle(String account) {
    return 'खतावणी: $account';
  }

  @override
  String get reportsStockNote =>
      'माल (टप्पा 3) आल्यानंतर अखेरचा स्टॉक जोडला जातो.';

  @override
  String get reportsOpeningStock => 'आरंभीचा स्टॉक';

  @override
  String get reportsClosingStock => 'अखेरचा स्टॉक';

  @override
  String get reportsBuilderTitle => 'अहवाल तयार करा';

  @override
  String get reportsBuilderSubtitle =>
      'विक्री, खरेदी, खर्च, खतावणी नोंदी किंवा वेळ हवे तसे गटबद्ध करा आणि बेरीज करा; जतन करा, किंवा ईमेलने मागवा.';

  @override
  String get reportsBuilderDataset => 'डेटा';

  @override
  String get reportsBuilderDatasetsSales => 'विक्री';

  @override
  String get reportsBuilderDatasetsPurchases => 'खरेदी';

  @override
  String get reportsBuilderDatasetsExpenses => 'खर्च';

  @override
  String get reportsBuilderDatasetsLedger => 'खतावणी नोंदी';

  @override
  String get reportsBuilderDatasetsTime => 'टाइमशीट';

  @override
  String get reportsBuilderGroupBy => 'गट (जास्तीत जास्त 3)';

  @override
  String get reportsBuilderMeasures => 'दाखवा';

  @override
  String get reportsBuilderDimsMonth => 'महिना';

  @override
  String get reportsBuilderDimsDay => 'दिवस';

  @override
  String get reportsBuilderDimsCustomer => 'ग्राहक';

  @override
  String get reportsBuilderDimsItem => 'वस्तू';

  @override
  String get reportsBuilderDimsHsn => 'एचएसएन';

  @override
  String get reportsBuilderDimsState => 'राज्य';

  @override
  String get reportsBuilderDimsSupplier => 'पुरवठादार';

  @override
  String get reportsBuilderDimsCategory => 'प्रकार';

  @override
  String get reportsBuilderDimsEmployee => 'कर्मचारी';

  @override
  String get reportsBuilderDimsProject => 'प्रकल्प';

  @override
  String get reportsBuilderDimsAccount => 'खाते';

  @override
  String get reportsBuilderDimsGroup => 'गट';

  @override
  String get reportsBuilderDimsType => 'व्हाउचर प्रकार';

  @override
  String get reportsBuilderMeasureNamesQty => 'प्रमाण';

  @override
  String get reportsBuilderMeasureNamesTaxable => 'करपात्र मूल्य';

  @override
  String get reportsBuilderMeasureNamesTax => 'जीएसटी';

  @override
  String get reportsBuilderMeasureNamesTotal => 'एकूण';

  @override
  String get reportsBuilderMeasureNamesDocuments => 'दस्तऐवज';

  @override
  String get reportsBuilderMeasureNamesAmount => 'रक्कम';

  @override
  String get reportsBuilderMeasureNamesItc => 'जीएसटी क्रेडिट';

  @override
  String get reportsBuilderMeasureNamesDebit => 'नावे';

  @override
  String get reportsBuilderMeasureNamesCredit => 'जमा';

  @override
  String get reportsBuilderMeasureNamesNet => 'निव्वळ';

  @override
  String get reportsBuilderMeasureNamesHours => 'तास';

  @override
  String get reportsBuilderMeasureNamesCost => 'खर्च';

  @override
  String get reportsBuilderMeasureNamesBillableValue => 'बिल करण्याजोगे मूल्य';

  @override
  String get reportsBuilderPeriod => 'कालावधी';

  @override
  String get reportsBuilderPresetsToday => 'आज';

  @override
  String get reportsBuilderPresetsYesterday => 'काल';

  @override
  String get reportsBuilderPresetsThisMonth => 'हा महिना';

  @override
  String get reportsBuilderPresetsLastMonth => 'मागील महिना';

  @override
  String get reportsBuilderPresetsThisQuarter => 'ही तिमाही';

  @override
  String get reportsBuilderPresetsLastQuarter => 'मागील तिमाही';

  @override
  String get reportsBuilderPresetsThisFy => 'हे आर्थिक वर्ष';

  @override
  String get reportsBuilderPresetsLastFy => 'मागील आर्थिक वर्ष';

  @override
  String get reportsBuilderPresetsCustom => 'तारखा निवडा';

  @override
  String get reportsBuilderRun => 'चालवा';

  @override
  String get reportsBuilderCsv => 'CSV डाउनलोड करा';

  @override
  String get reportsBuilderSave => 'अहवाल जतन करा';

  @override
  String get reportsBuilderName => 'अहवालाचे नाव';

  @override
  String get reportsBuilderSchedule => 'ईमेल करा';

  @override
  String get reportsBuilderFrequenciesNone => 'ईमेल करू नका';

  @override
  String get reportsBuilderFrequenciesDaily => 'दररोज (कालचे आकडे)';

  @override
  String get reportsBuilderFrequenciesWeekly =>
      'दर आठवड्याला (मागील सोमवार ते रविवार)';

  @override
  String get reportsBuilderFrequenciesMonthly => 'दर महिन्याला (मागील महिना)';

  @override
  String get reportsBuilderHour => 'वेळ';

  @override
  String get reportsBuilderWeekday => 'दिवस';

  @override
  String get reportsBuilderWeekdays0 => 'रविवार';

  @override
  String get reportsBuilderWeekdays1 => 'सोमवार';

  @override
  String get reportsBuilderWeekdays2 => 'मंगळवार';

  @override
  String get reportsBuilderWeekdays3 => 'बुधवार';

  @override
  String get reportsBuilderWeekdays4 => 'गुरुवार';

  @override
  String get reportsBuilderWeekdays5 => 'शुक्रवार';

  @override
  String get reportsBuilderWeekdays6 => 'शनिवार';

  @override
  String get reportsBuilderDay => 'तारीख (1–28)';

  @override
  String get reportsBuilderRecipients =>
      'यांना ईमेल करा (स्वल्पविरामाने वेगळे)';

  @override
  String get reportsBuilderSaved => 'जतन झाले.';

  @override
  String get reportsBuilderTotal => 'एकूण';

  @override
  String get reportsBuilderNoRows => 'या कालावधीत डेटा नाही.';

  @override
  String get reportsBuilderSavedTitle => 'जतन केलेले अहवाल';

  @override
  String reportsBuilderNextRun(String date) {
    return 'पुढील ईमेल: $date';
  }

  @override
  String reportsBuilderLastError(String error) {
    return 'मागील वेळी अयशस्वी: $error';
  }

  @override
  String get reportsBuilderDelete => 'हटवा';

  @override
  String get reportsBuilderNone => 'अजून जतन केलेले अहवाल नाहीत.';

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
  String get reportsErrorsUnknownDataset => 'कशावर अहवाल हवा ते निवडा.';

  @override
  String get reportsErrorsUnknownMeasure => 'दाखवण्यासाठी किमान एक आकडा निवडा.';

  @override
  String get reportsErrorsUnknownDimension => 'हा गट येथे उपलब्ध नाही.';

  @override
  String get reportsErrorsInvalidPeriod => 'तारखा तपासा.';

  @override
  String get reportsErrorsRecipientsRequired => 'किमान एक ईमेल पत्ता जोडा.';

  @override
  String get reportsErrorsInvalidHour => 'वेळ निवडा.';

  @override
  String get reportsErrorsInvalidWeekday => 'आठवड्याचा दिवस निवडा.';

  @override
  String get reportsErrorsInvalidDay => '1 ते 28 मधील तारीख निवडा.';

  @override
  String get reportsErrorsUnknownFilter => 'हा फिल्टर येथे उपलब्ध नाही.';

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
  String get ownerReportsColourSizeTitle => 'रंग आणि साइज अहवाल';

  @override
  String get ownerReportsColourSizeSubtitle =>
      'प्रत्येक डिझाइन रंग आणि साइजच्या ग्रिडमध्ये, स्टॉक किंवा विकलेल्या नगांसह.';

  @override
  String get ownerReportsAgeingTitle => 'स्टॉकचे वय आणि डेड स्टॉक';

  @override
  String get ownerReportsAgeingSubtitle =>
      'आजचा स्टॉक किती काळापासून आहे (आधी आलेला आधी विकतो), आणि काय विकणे थांबले.';

  @override
  String get ownerReportsRegisterTitle => 'विक्री रजिस्टर';

  @override
  String get ownerReportsRegisterSubtitle =>
      'कालावधीतील प्रत्येक बीजक, काउंटर बिल आणि परतावा, पैसे कसे दिले यासह.';

  @override
  String get ownerReportsDesign => 'डिझाइन';

  @override
  String get ownerReportsName => 'नाव';

  @override
  String get ownerReportsBrand => 'ब्रँड';

  @override
  String get ownerReportsColour => 'रंग';

  @override
  String get ownerReportsSize => 'साइज';

  @override
  String get ownerReportsSold => 'विकले';

  @override
  String get ownerReportsStock => 'स्टॉक';

  @override
  String get ownerReportsSales => 'विक्री';

  @override
  String get ownerReportsReportType => 'दाखवा';

  @override
  String get ownerReportsFrom => 'पासून';

  @override
  String get ownerReportsTo => 'पर्यंत';

  @override
  String get ownerReportsAsOf => 'या तारखेला';

  @override
  String get ownerReportsStore => 'गोदाम';

  @override
  String get ownerReportsAllStores => 'आमची सर्व गोदामे';

  @override
  String get ownerReportsAllBrands => 'सर्व ब्रँड';

  @override
  String get ownerReportsCategory => 'श्रेणी';

  @override
  String get ownerReportsAllCategories => 'सर्व श्रेणी';

  @override
  String get ownerReportsSearchDesign => 'डिझाइन क्र. किंवा नाव';

  @override
  String ownerReportsTotalSold(String n) {
    return 'विकलेले नग: $n';
  }

  @override
  String ownerReportsTotalStock(String n) {
    return 'स्टॉकमधील नग: $n';
  }

  @override
  String get ownerReportsExcel => 'Excel';

  @override
  String ownerReportsMrp(String v) {
    return 'एमआरपी $v';
  }

  @override
  String get ownerReportsTotal => 'एकूण';

  @override
  String get ownerReportsNoPhoto => 'फोटो नाही';

  @override
  String get ownerReportsNothing => 'या निवडींसाठी काही नाही.';

  @override
  String get ownerReportsItem => 'वस्तू';

  @override
  String get ownerReportsValue => 'मूल्य';

  @override
  String get ownerReportsDeadAfter => 'डेड केव्हा';

  @override
  String ownerReportsDeadAfterDays(String n) {
    return 'डेड: $n दिवस विक्री नाही';
  }

  @override
  String get ownerReportsOnlyDead => 'फक्त डेड स्टॉक';

  @override
  String ownerReportsByAge(String v, String n) {
    return 'वयानुसार स्टॉक: $v, $n नग';
  }

  @override
  String ownerReportsDeadTitle(String n) {
    return 'डेड स्टॉक ($n दिवस विक्री नाही)';
  }

  @override
  String ownerReportsDeadDetail(String items, String qty) {
    return 'वस्तू: $items, नग: $qty';
  }

  @override
  String get ownerReportsDeadHint =>
      'सूट, पुरवठादाराला परत किंवा दुसऱ्या गोदामात पाठवण्यासाठी योग्य.';

  @override
  String get ownerReportsDead => 'डेड';

  @override
  String get ownerReportsLastSold => 'शेवटची विक्री';

  @override
  String get ownerReportsIdleDays => 'विक्रीशिवाय दिवस';

  @override
  String ownerReportsIdle(String date, String n) {
    return '$date ($n दिवसांपूर्वी)';
  }

  @override
  String get ownerReportsNeverSold => 'कधीच विकले नाही';

  @override
  String get ownerReportsDate => 'तारीख';

  @override
  String get ownerReportsNumber => 'क्र.';

  @override
  String get ownerReportsKind => 'दस्तऐवज';

  @override
  String get ownerReportsParty => 'ग्राहक';

  @override
  String get ownerReportsColsPieces => 'नग';

  @override
  String get ownerReportsColsGross => 'एकूण रक्कम';

  @override
  String get ownerReportsColsDiscount => 'सूट';

  @override
  String get ownerReportsColsTaxable => 'करपात्र';

  @override
  String get ownerReportsColsTax => 'GST';

  @override
  String get ownerReportsColsTotal => 'बिल रक्कम';

  @override
  String get ownerReportsColsCash => 'रोख';

  @override
  String get ownerReportsColsUpi => 'UPI';

  @override
  String get ownerReportsColsCard => 'कार्ड';

  @override
  String get ownerReportsColsCredit => 'उधारी';

  @override
  String get ownerReportsKindsInvoice => 'बीजक';

  @override
  String get ownerReportsKindsBill => 'काउंटर बिल';

  @override
  String get ownerReportsKindsCreditNote => 'क्रेडिट नोट';

  @override
  String get ownerReportsKindsCounterReturn => 'काउंटर परतावा';

  @override
  String get ownerReportsSearchRegister => 'क्रमांक किंवा ग्राहक';

  @override
  String get ownerReportsAllKinds => 'सर्व दस्तऐवज';

  @override
  String ownerReportsDocuments(String n) {
    return 'दस्तऐवज: $n';
  }

  @override
  String get ownerReportsRegisterHint =>
      'परतावे वजा ओळींमध्ये आहेत. छटा असलेल्या ओळींवर सूट होती; खोडलेल्या ओळी रद्द आहेत आणि एकूणात नाहीत.';

  @override
  String get ownerReportsCompareLastYear => 'मागील वर्षाशी तुलना';

  @override
  String get ownerReportsThisPeriod => 'हा कालावधी';

  @override
  String get ownerReportsSameLastYear => 'मागील वर्षी हाच कालावधी';

  @override
  String get ownerReportsChange => 'बदल';

  @override
  String get ownerReportsErrorsInvalidPeriod =>
      'सुरुवातीची तारीख शेवटच्या नंतर आहे.';

  @override
  String get ownerReportsWithMaterials => 'कापड आणि ट्रिम्ससह';

  @override
  String get ownerReportsAvgBill => 'सरासरी बिल';

  @override
  String get ownerReportsPercentOfSales => '% of sales';

  @override
  String get fyTitle => 'आर्थिक वर्षे';

  @override
  String get fySubtitle =>
      'हिशेब अंतिम झाल्यावर कालावधी बंद करा: उदा. जीएसटी रिटर्न भरल्यानंतर. बंद तारखेपर्यंत कोणीही नोंदी करू किंवा रद्द करू शकत नाही.';

  @override
  String get fyYear => 'वर्ष';

  @override
  String get fyPeriod => 'कालावधी';

  @override
  String get fyLockedUpTo => 'पर्यंत बंद';

  @override
  String get fyOpen => 'खुले';

  @override
  String get fyLock => 'बंद करा';

  @override
  String get fyUnlock => 'बंदी काढा';

  @override
  String get fyErrorsLockOutsideYear => 'बंद तारीख याच आर्थिक वर्षात असावी.';

  @override
  String get appConnectTitle => 'हे डिव्हाइस जोडा';

  @override
  String get appConnectSubtitle =>
      'तुमच्या Varchasv खात्याने एकदा साइन इन करा. त्यानंतर ॲप इंटरनेटशिवाय चालते आणि ऑनलाइन असताना सिंक होते.';

  @override
  String get appServer => 'सर्व्हरचा पत्ता';

  @override
  String get appConnect => 'जोडा';

  @override
  String get appConnecting => 'जोडत आहे…';

  @override
  String get appNoBusiness =>
      'हे खाते अजून कोणत्याही व्यवसायाचा भाग नाही. आधी वेबसाइटवर व्यवसाय तयार करा.';

  @override
  String get appCantReach =>
      'सर्व्हरपर्यंत पोहोचता येत नाही. पत्ता आणि इंटरनेट कनेक्शन तपासा.';

  @override
  String get appSyncTitle => 'सिंक';

  @override
  String get appSyncNow => 'आता सिंक करा';

  @override
  String appLastSync(String time) {
    return 'शेवटचे सिंक $time';
  }

  @override
  String get appNeverSynced => 'अजून सिंक झाले नाही';

  @override
  String appPending(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count बदल अपलोडच्या प्रतीक्षेत',
      one: '$count बदल अपलोडच्या प्रतीक्षेत',
      zero: 'सर्व काही अपलोड झाले आहे',
    );
    return '$_temp0';
  }

  @override
  String appRefused(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count बदल सर्व्हरने नाकारले',
      one: '$count बदल सर्व्हरने नाकारला',
    );
    return '$_temp0';
  }

  @override
  String get appRetry => 'नाकारलेले बदल पुन्हा पाठवा';

  @override
  String get appOffline =>
      'ऑफलाइन: तुमचे काम या डिव्हाइसवर जतन आहे आणि नंतर अपलोड होईल.';

  @override
  String get appSyncing => 'सिंक होत आहे…';

  @override
  String get appDevice => 'हे डिव्हाइस';

  @override
  String appDeviceCode(String code) {
    return 'डिव्हाइस कोड $code';
  }

  @override
  String get appBusiness => 'व्यवसाय';

  @override
  String get appSignOut => 'या डिव्हाइसवरून साइन आउट करा';

  @override
  String appSignOutWarning(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count बदल अजून अपलोड झालेले नाहीत आणि ते हरवतील.',
      one: '$count बदल अजून अपलोड झालेला नाही आणि तो हरवेल.',
      zero: 'यामुळे तुमच्या हिशेबाची स्थानिक प्रत या डिव्हाइसवरून काढली जाईल.',
    );
    return '$_temp0';
  }

  @override
  String get appBadgePending => 'अपलोडच्या प्रतीक्षेत';

  @override
  String get appBadgeFailed => 'नाकारले';

  @override
  String get appBadgeSynced => 'अपलोड झाले';

  @override
  String get appNoVouchers => 'अजून व्हाउचर नाहीत. जोडण्यासाठी + दाबा.';

  @override
  String get appAddAccount => 'खाते जोडा';

  @override
  String get appNoPermission => 'तुम्हाला हे करण्याची परवानगी नाही.';

  @override
  String get appToday => 'आज';

  @override
  String get appPreviousDay => 'मागील दिवस';

  @override
  String get appNextDay => 'पुढील दिवस';

  @override
  String get appNotSyncedYet => 'सिंकच्या प्रतीक्षेत';

  @override
  String get appFieldTitle => 'फील्ड काम';

  @override
  String get appFieldNewOrder => 'नवीन ऑर्डर';

  @override
  String get appFieldNewClaim => 'नवीन खर्च दावा';

  @override
  String get appFieldOrders => 'या डिव्हाइसवरील ऑर्डर';

  @override
  String get appFieldClaims => 'या डिव्हाइसवरील दावे';

  @override
  String appFieldSentAs(String number) {
    return '$number म्हणून अपलोड झाले';
  }

  @override
  String appFieldApprox(String amount) {
    return 'जीएसटीसह सुमारे ₹$amount; अंतिम रक्कम अपलोड करताना ठरते';
  }

  @override
  String get appFieldAddItem => 'वस्तू जोडा';

  @override
  String get appFieldQty => 'प्रमाण';

  @override
  String get appFieldRate => 'दर';

  @override
  String get appFieldSave => 'जतन करा';

  @override
  String get appFieldSaved =>
      'या डिव्हाइसवर जतन झाले; ऑनलाइन असताना अपलोड होईल.';

  @override
  String get appFieldNone => 'अजून काही नाही.';

  @override
  String get appOverviewTitle => 'आढावा';

  @override
  String appOverviewAsOf(String time) {
    return '$time चे आकडे';
  }

  @override
  String appOverviewOffline(String time) {
    return '$time चे आकडे दाखवत आहे. ताजे करण्यासाठी इंटरनेटशी जोडा.';
  }

  @override
  String get appOverviewNever => 'आजचे आकडे पाहण्यासाठी इंटरनेटशी जोडा.';

  @override
  String get appOverviewRefresh => 'ताजे करा';

  @override
  String get appApprovalsTitle => 'मंजुरी';

  @override
  String get appApprovalsNone => 'तुमच्या प्रतीक्षेत काहीही नाही.';

  @override
  String appApprovalsHours(String project, String hours) {
    return '$project · $hours तास';
  }

  @override
  String get appApprovalsNeedOnline => 'मंजुरीसाठी इंटरनेट हवे.';

  @override
  String get itemsTitle => 'वस्तू';

  @override
  String get itemsSubtitle =>
      'तुम्ही ठेवता तो माल आणि तुम्ही खरेदी किंवा विक्री करता त्या सेवा, एचएसएन/एसएसी आणि जीएसटी दरासह.';

  @override
  String get itemsNew => 'नवीन वस्तू';

  @override
  String get itemsName => 'वस्तूचे नाव';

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
  String get itemsUom => 'एकक';

  @override
  String get itemsPurchaseRate => 'खरेदी दर';

  @override
  String get itemsSaleRate => 'विक्री दर';

  @override
  String get itemsMrp => 'एमआरपी';

  @override
  String get itemsReorderLevel => 'पुन्हा मागणी पातळी';

  @override
  String get itemsReorderQty => 'पुन्हा मागणी प्रमाण';

  @override
  String get itemsTrackBatches => 'बॅच क्रमांक आणि मुदत नोंदवा';

  @override
  String get itemsInStock => 'स्टॉकमध्ये';

  @override
  String get itemsEmpty => 'अजून वस्तू नाहीत.';

  @override
  String get itemsErrorsInvalidHsn => 'एचएसएन कोड 4, 6 किंवा 8 अंकी असतो.';

  @override
  String get itemsErrorsInvalidSac =>
      'एसएसी कोड 99 ने सुरू होणारा 6 अंकी असतो.';

  @override
  String get itemsErrorsItemNameTaken => 'या नावाची वस्तू आधीच आहे.';

  @override
  String get itemsErrorsSkuTaken => 'हा कोड दुसरी वस्तू वापरते.';

  @override
  String get itemsErrorsUnknownUom => 'एकक निवडा.';

  @override
  String get itemsErrorsSameAsBaseUnit => 'हे आधीच वस्तूचे स्वतःचे एकक आहे.';

  @override
  String get itemsErrorsDuplicateUnit => 'प्रत्येक एकक एकदाच जोडता येते.';

  @override
  String get itemsErrorsInvalidFactor =>
      'यात मूळ एककाचे किती आहेत ते 0 पेक्षा जास्त लिहा.';

  @override
  String get itemsErrorsShortCodeTaken =>
      'Another item already has this short code.';

  @override
  String get itemsErrorsInvalidShortCode =>
      'A short code is letters and numbers only, up to 12.';

  @override
  String get itemsLeadTimeDays => 'पुरवठा कालावधी (दिवस)';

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
  String get itemsSlabNone => 'ठरलेला दर';

  @override
  String get itemsSlabApparelKey48e2b717 => 'कपडे: प्रति नग किंमतीनुसार';

  @override
  String get itemsSlabFootwearKey38729277 =>
      'पादत्राणे: प्रति जोडी किंमतीनुसार';

  @override
  String get itemsSlabPieces => 'एका एककात नग';

  @override
  String get itemsSlabPiecesHint =>
      'एक एकक म्हणून विकल्या जाणाऱ्या सेटची किंमत जीएसटी तपासणीसाठी इतक्या नगांत विभागली जाते. सेटला एक नग मानण्यासाठी 1 लिहा.';

  @override
  String get itemsByPrice => 'किंमतीनुसार';

  @override
  String get itemsSlabApparel =>
      'सवलतीनंतर प्रति नग ₹2,500 पर्यंत 5%, त्यावर 18% (22 सप्टेंबर 2025 पासून)';

  @override
  String get itemsSlabFootwear =>
      'सवलतीनंतर प्रति जोडी ₹2,500 पर्यंत 5%, त्यावर 18% (22 सप्टेंबर 2025 पासून)';

  @override
  String get itemsOtherUnits => 'इतर एकके';

  @override
  String get itemsUnitFactor => 'मूळ एककात किती';

  @override
  String get itemsOfBaseUnit => 'मूळ एकक';

  @override
  String get itemsAddUnit => 'एकक जोडा';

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
      'रंग आणि साइजमध्ये विकले जाणारे डिझाइन. प्रत्येक रंग आणि साइज स्वतंत्र आयटम आहे, ज्याचा स्वतःचा बारकोड आणि स्टॉक आहे.';

  @override
  String get stylesSizesAndColors => 'साइज आणि रंग';

  @override
  String get stylesSizesAndColorsSubtitle =>
      'स्टाइल जोडताना निवडायचे साइज स्केल आणि रंग.';

  @override
  String get stylesNew => 'नवीन स्टाइल';

  @override
  String get stylesCreate => 'स्टाइल तयार करा';

  @override
  String get stylesCode => 'डिझाइन क्र.';

  @override
  String get stylesCodeHint =>
      'प्रत्येक SKU मध्ये वापरला जातो, उदा. KT-101-NVY-M.';

  @override
  String get stylesName => 'नाव';

  @override
  String get stylesBrand => 'ब्रँड';

  @override
  String get stylesCategory => 'वर्ग';

  @override
  String get stylesSeason => 'सीझन';

  @override
  String get stylesSeasonExample => 'सण 2026';

  @override
  String get stylesCollection => 'कलेक्शन';

  @override
  String get stylesSizeScale => 'साइज स्केल';

  @override
  String get stylesSizes => 'साइज';

  @override
  String get stylesSizesExample => 'S, M, L, XL';

  @override
  String get stylesColors => 'रंग';

  @override
  String get stylesColor => 'रंग';

  @override
  String get stylesFits => 'फिट';

  @override
  String get stylesFitsHint =>
      'रंग आणि साइजशिवाय तिसरा पर्याय, स्वल्पविरामाने वेगळा.';

  @override
  String get stylesFitsExample => 'स्लिम, रेग्युलर';

  @override
  String get stylesVariants => 'प्रकार';

  @override
  String get stylesSaleRate => 'विक्री दर';

  @override
  String stylesWillCreate(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'यातून $count आयटम तयार होतील, प्रत्येक रंग आणि साइजसाठी एक.',
      one: 'यातून $count आयटम तयार होईल.',
      zero: 'साइज आणि रंग निवडा.',
    );
    return '$_temp0';
  }

  @override
  String get stylesEmpty =>
      'अजून स्टाइल नाहीत. एक जोडा आणि त्याचे सर्व रंग-साइज एकदम तयार होतील.';

  @override
  String get stylesNoMatch => 'शोधाशी जुळणारी स्टाइल नाही.';

  @override
  String get stylesSearchStyles => 'डिझाइन क्र., नाव किंवा ब्रँडने शोधा';

  @override
  String get stylesNoStyles => 'स्टाइल सापडली नाही.';

  @override
  String get stylesChooseStyle => 'स्टाइल निवडा';

  @override
  String get stylesOtherStyle => 'दुसरी स्टाइल';

  @override
  String get stylesAddBySize => 'साइजनुसार जोडा';

  @override
  String stylesAddPieces(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count नग जोडा',
      one: '$count नग जोडा',
    );
    return '$_temp0';
  }

  @override
  String get stylesStockUnder =>
      'प्रत्येक चौकटीखालील छोटा आकडा हातातील स्टॉक आहे.';

  @override
  String get stylesFreeUnder =>
      'Under each box: pieces free to promise, then pieces on order from suppliers (+).';

  @override
  String get stylesStockGrid => 'रंग आणि साइजनुसार स्टॉक';

  @override
  String get stylesAllWarehouses => 'सर्व गोदामे';

  @override
  String get stylesDetails => 'स्टाइलचे तपशील';

  @override
  String get stylesApplyPrices => 'हे दर प्रत्येक साइजला लागू करा';

  @override
  String get stylesAddVariants => 'रंग किंवा साइज जोडा';

  @override
  String get stylesAddVariantsHint =>
      'नवीन रंग, साइज किंवा दोन्ही निवडा. स्टाइलमध्ये आधीपासून असलेले प्रकार तसेच राहतील.';

  @override
  String get stylesSets => 'सेट';

  @override
  String get stylesNoSets => 'अजून सेट नाहीत.';

  @override
  String get stylesNewSet => 'नवीन सेट';

  @override
  String get stylesNewSetHint =>
      'एका रंगाचा साइज प्रमाणातील सेट, एक एकक म्हणून विकला जातो. स्टॉक त्याच्या नगांप्रमाणे हलतो.';

  @override
  String get stylesRatio => 'साइजचे नग';

  @override
  String get stylesSetAsOnePiece => 'जीएसटीसाठी संपूर्ण सेट एक नग माना';

  @override
  String stylesCreateSet(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count नगांचा सेट तयार करा',
      one: '$count नगांचा सेट तयार करा',
    );
    return '$_temp0';
  }

  @override
  String get stylesSizeScales => 'साइज स्केल';

  @override
  String get stylesScaleName => 'स्केलचे नाव';

  @override
  String get stylesColorName => 'रंगाचे नाव';

  @override
  String get stylesColorCode => 'कोड';

  @override
  String get stylesSwatch => 'रंग नमुना';

  @override
  String get stylesArchive => 'संग्रहित करा';

  @override
  String get stylesRestore => 'परत आणा';

  @override
  String get stylesErrorsStyleCodeTaken =>
      'हा डिझाइन क्र. दुसऱ्या स्टाइलमध्ये आधीच आहे.';

  @override
  String get stylesErrorsColorsAndSizesRequired =>
      'किमान एक रंग आणि एक साइज निवडा.';

  @override
  String get stylesErrorsUnknownColor => 'हा रंग तुमच्या यादीत नाही.';

  @override
  String get stylesErrorsVariantMissing =>
      'या स्टाइलमध्ये त्या रंगाचा तो साइज नाही. आधी तो जोडा.';

  @override
  String get stylesErrorsRatioRequired => 'सेटमध्ये किमान एका साइजचे नग लिहा.';

  @override
  String get stylesErrorsPackExists => 'हा सेट आधीच आहे.';

  @override
  String get stylesErrorsScaleNameTaken => 'या नावाचा साइज स्केल आधीच आहे.';

  @override
  String get stylesErrorsColorTaken => 'या नावाचा किंवा कोडचा रंग आधीच आहे.';

  @override
  String get stylesErrorsSizesRequired => 'किमान एक साइज लिहा.';

  @override
  String get stylesErrorsColorCodeRequired => 'रंगाचा कोड लिहा.';

  @override
  String get stylesSummaryTaxonomy => 'डिझाइन';

  @override
  String get stylesSummaryCode => 'डिझाइन क्र.';

  @override
  String get stylesSummaryName => 'नाव';

  @override
  String get stylesSummaryBrand => 'ब्रँड';

  @override
  String get stylesSummaryCategory => 'श्रेणी';

  @override
  String get stylesSummarySeason => 'हंगाम';

  @override
  String get stylesSummaryCollection => 'कलेक्शन';

  @override
  String get stylesSummarySizes => 'साइज';

  @override
  String get stylesSummaryColours => 'रंग';

  @override
  String get stylesSummaryPricing => 'किंमत आणि खर्च';

  @override
  String stylesSummaryMarkup(String pct) {
    return 'मार्क-अप $pct%';
  }

  @override
  String get stylesSummaryCost => 'खरेदी दर';

  @override
  String get stylesSummarySaleRate => 'विक्री दर';

  @override
  String stylesSummaryRange(String from, String to) {
    return '$from ते $to';
  }

  @override
  String get stylesSummaryPieces => 'स्टॉकमधील नग';

  @override
  String get stylesSummarySkus => 'रंग आणि साइजच्या वस्तू';

  @override
  String get stylesSummaryValueAtCost => 'खर्चाने स्टॉक';

  @override
  String get stylesSummaryMedia => 'फोटो';

  @override
  String stylesSummaryPhotos(String n) {
    return '$n जतन';
  }

  @override
  String get stylesSummaryNoPhotos => 'अजून फोटो नाहीत.';

  @override
  String get stylesSummaryManagePhotos => 'फोटो जोडा किंवा बदला';

  @override
  String get stylesAttributes => 'स्टाइलचे वर्णन (तुमच्या याद्यांमधून)';

  @override
  String get catalogueTitle => 'इमेज कॅटलॉग';

  @override
  String get catalogueSubtitle =>
      'प्रत्येक डिझाइन आणि रंग फोटो, दर, स्टॉक आणि विक्रीसह. पार्टीसाठी डिझाइन निवडा, मग प्रिंट, एक्सपोर्ट किंवा शेअर करा.';

  @override
  String get catalogueAllColours => 'सर्व रंग';

  @override
  String get cataloguePhotos => 'फोटो';

  @override
  String get catalogueView => 'दृश्य';

  @override
  String get catalogueViewsFront => 'पुढून';

  @override
  String get catalogueViewsBack => 'मागून';

  @override
  String get catalogueViewsDetail => 'तपशील';

  @override
  String get catalogueViewsModel => 'मॉडेलवर';

  @override
  String get catalogueViewsOther => 'इतर';

  @override
  String get catalogueUploading => 'अपलोड होत आहे…';

  @override
  String get catalogueAddPhotos => 'फोटो जोडा';

  @override
  String get cataloguePhotoHint =>
      'अपलोडपूर्वी फोटो याच डिव्हाइसवर लहान केले जातात. फोनवर कॅमेऱ्याने काढता येतात.';

  @override
  String get catalogueShownFirst => 'आधी दिसते';

  @override
  String get catalogueShowFirst => 'आधी दाखवा';

  @override
  String get catalogueNoPhotos => 'अद्याप फोटो नाहीत.';

  @override
  String catalogueRecords(String n) {
    return 'दिसणारे डिझाइन: $n';
  }

  @override
  String get catalogueTileSize => 'टाइल आकार';

  @override
  String get catalogueSort => 'क्रम';

  @override
  String get catalogueSortsCode => 'डिझाइन क्र.नुसार';

  @override
  String get catalogueSortsNewest => 'नवीन आधी';

  @override
  String get catalogueSortsBest => 'सर्वाधिक विक्री';

  @override
  String get catalogueSortsPriceLow => 'किंमत: कमी ते जास्त';

  @override
  String get catalogueSortsPriceHigh => 'किंमत: जास्त ते कमी';

  @override
  String get catalogueSortsStock => 'सर्वाधिक स्टॉक';

  @override
  String catalogueCart(String n) {
    return 'कार्ट ($n)';
  }

  @override
  String get catalogueNoPhoto => 'फोटो नाही';

  @override
  String catalogueStock(String n) {
    return 'स्टॉक: $n';
  }

  @override
  String catalogueSold(String n) {
    return '90 दिवसांत विकले: $n';
  }

  @override
  String get catalogueAdded => 'कार्टमध्ये';

  @override
  String get catalogueAdd => 'जोडा';

  @override
  String get catalogueNone => 'या फिल्टरशी कोणतेही डिझाइन जुळत नाही.';

  @override
  String get cataloguePrevious => 'मागील';

  @override
  String get catalogueNext => 'पुढील';

  @override
  String catalogueShowing(String from, String to, String total) {
    return '$total पैकी $from ते $to';
  }

  @override
  String get catalogueSelections => 'जतन केलेल्या निवडी';

  @override
  String catalogueDesigns(String n) {
    return 'डिझाइन: $n';
  }

  @override
  String get catalogueSharedBadge => 'लिंक चालू';

  @override
  String get catalogueNoSelections =>
      'अद्याप निवडी नाहीत. डिझाइन कार्टमध्ये टाकून जतन करा.';

  @override
  String get catalogueSearch => 'बारकोड, डिझाइन किंवा नाव';

  @override
  String get cataloguePriceFor => 'किंमत कोणासाठी';

  @override
  String get catalogueSaleRate => 'विक्री दर';

  @override
  String get catalogueInStockOnly => 'फक्त स्टॉकमधील';

  @override
  String get catalogueWithPhotoOnly => 'फक्त फोटो असलेले';

  @override
  String get catalogueRate => 'दर';

  @override
  String get catalogueRateFrom => 'दर पासून';

  @override
  String get catalogueRateTo => 'दर पर्यंत';

  @override
  String get catalogueReceived => 'यादरम्यान आले';

  @override
  String get catalogueReceivedFrom => 'पासून आले';

  @override
  String get catalogueReceivedTo => 'पर्यंत आले';

  @override
  String get catalogueApply => 'लागू करा';

  @override
  String get catalogueBrand => 'ब्रँड';

  @override
  String get catalogueCategory => 'श्रेणी';

  @override
  String get catalogueSeason => 'हंगाम';

  @override
  String get catalogueClear => 'फिल्टर काढा';

  @override
  String catalogueDefaultName(String party) {
    return '$party साठी';
  }

  @override
  String get catalogueUntitled => 'नवीन निवड';

  @override
  String get catalogueCartTitle => 'कार्ट';

  @override
  String get catalogueCartEmpty => 'कार्ट रिकामे आहे. डिझाइनवर जोडा दाबा.';

  @override
  String get catalogueSelectionName => 'निवडीचे नाव';

  @override
  String get catalogueForParty => 'पार्टीसाठी';

  @override
  String get catalogueAnyone => 'कोणीही';

  @override
  String get catalogueSaveSelection => 'निवड जतन करा';

  @override
  String get catalogueEmptyCart => 'कार्ट रिकामे करा';

  @override
  String get catalogueColsCode => 'डिझाइन क्र.';

  @override
  String get catalogueColsName => 'नाव';

  @override
  String get catalogueColsSize => 'साइज';

  @override
  String get catalogueColsRate => 'दर';

  @override
  String get catalogueColsMrp => 'एमआरपी';

  @override
  String get catalogueColsStock => 'स्टॉक';

  @override
  String get cataloguePrintPdf => 'प्रिंट किंवा PDF';

  @override
  String get catalogueExportExcel => 'Excel मध्ये काढा';

  @override
  String get catalogueShowPrices => 'किंमत दाखवा';

  @override
  String get catalogueShowStock => 'स्टॉकमधील साइज दाखवा';

  @override
  String get catalogueDeleteConfirm =>
      'ही निवड हटवायची? शेअर केलेली लिंक बंद होईल.';

  @override
  String get catalogueDelete => 'निवड हटवा';

  @override
  String get catalogueShareTitle => 'शेअर करा';

  @override
  String catalogueSharedUntil(String date) {
    return 'एक लिंक $date पर्यंत चालू आहे. नवीन बनवल्यास जुनी बंद होईल.';
  }

  @override
  String get catalogueShareHint =>
      'लॉगिनशिवाय हा कॅटलॉग उघडणारी लिंक बनवा, मग कॉपी करा किंवा WhatsApp वर पाठवा.';

  @override
  String get catalogueLinkWorksFor => 'लिंक चालेल';

  @override
  String catalogueDays(String n) {
    return '$n दिवस';
  }

  @override
  String get catalogueNewLink => 'नवीन लिंक बनवा';

  @override
  String get catalogueMakeLink => 'लिंक बनवा';

  @override
  String get catalogueStopSharing => 'शेअर बंद करा';

  @override
  String get catalogueLink => 'लिंक';

  @override
  String get catalogueCopied => 'लिंक कॉपी झाली.';

  @override
  String get catalogueCopy => 'कॉपी';

  @override
  String get catalogueWhatsappTo => 'WhatsApp क्रमांक';

  @override
  String catalogueSentDemo(String to) {
    return '$to ला पाठवले म्हणून नोंदवले (डेमो: अद्याप WhatsApp प्रदाता सेट नाही).';
  }

  @override
  String catalogueSent(String to) {
    return '$to ला WhatsApp वर पाठवले.';
  }

  @override
  String get catalogueSendWhatsapp => 'WhatsApp वर पाठवा';

  @override
  String catalogueOrderHint(String party) {
    return '$party साठी विक्री ऑर्डर बनवण्यासाठी साइजनुसार नग भरा.';
  }

  @override
  String catalogueMrp(String v) {
    return 'एमआरपी $v';
  }

  @override
  String catalogueOrderTotal(String pieces, String value) {
    return 'नग: $pieces, करापूर्वी $value';
  }

  @override
  String catalogueOrderNarration(String name) {
    return 'कॅटलॉग निवड $name मधून';
  }

  @override
  String get catalogueMakeOrder => 'विक्री ऑर्डर बनवा';

  @override
  String catalogueForPartyLine(String party) {
    return '$party साठी';
  }

  @override
  String get catalogueSelectionSubtitle => 'एक कॅटलॉग निवड';

  @override
  String get catalogueLinkExpiredTitle => 'हा कॅटलॉग आता शेअर नाही';

  @override
  String get catalogueLinkExpired =>
      'लिंकची मुदत संपली किंवा ती बदलली. पाठवणाऱ्याकडे नवीन लिंक मागा.';

  @override
  String get catalogueErrorsUnknownStyle => 'ते डिझाइन आता अस्तित्वात नाही.';

  @override
  String get catalogueErrorsUnknownColor => 'या डिझाइनमध्ये हा रंग नाही.';

  @override
  String get catalogueErrorsUnknownFile =>
      'फोटो अपलोड झाला नाही. पुन्हा प्रयत्न करा.';

  @override
  String get catalogueErrorsFileType => 'JPEG, PNG किंवा WebP फोटो वापरा.';

  @override
  String get catalogueErrorsFileTooLarge => 'फोटो खूप मोठा आहे.';

  @override
  String get catalogueErrorsFileEmpty => 'फोटो रिकामा आहे.';

  @override
  String get catalogueErrorsDuplicateImage =>
      'हा फोटो या डिझाइन आणि रंगावर आधीच आहे.';

  @override
  String get catalogueErrorsNoLines => 'किमान एक डिझाइन जोडा.';

  @override
  String get catalogueErrorsDuplicateLine =>
      'एक डिझाइन आणि रंग यादीत दोनदा आहे.';

  @override
  String get catalogueErrorsUnknownAccount => 'यादीतून पार्टी निवडा.';

  @override
  String get catalogueErrorsInvalidDays => 'लिंक 1 ते 90 दिवस चालू शकते.';

  @override
  String get catalogueErrorsShareLinkStale =>
      'ती लिंक आता चालू नाही. आधी नवीन लिंक बनवा.';

  @override
  String get catalogueErrorsInvalidPhone =>
      '10 अंकी भारतीय मोबाइल क्रमांक भरा.';

  @override
  String get catalogueErrorsSendFailed =>
      'WhatsApp ने संदेश स्वीकारला नाही. नंतर प्रयत्न करा.';

  @override
  String get labelsTitle => 'बारकोड आणि किंमत लेबल';

  @override
  String get labelsSubtitle =>
      'लेबल रोल, A4 शीट किंवा हँग टॅगवर बारकोड, MRP आणि साइजचे टॅग छापा.';

  @override
  String get labelsSearch => 'बारकोड स्कॅन करा किंवा नाव लिहा';

  @override
  String get labelsWholeDesign => 'संपूर्ण डिझाइन';

  @override
  String get labelsAddOneEach => 'प्रत्येक साइजचा एक';

  @override
  String get labelsAddStock => 'स्टॉकमधील प्रत्येक नगाचा एक';

  @override
  String get labelsItem => 'वस्तू';

  @override
  String get labelsBarcode => 'बारकोड';

  @override
  String get labelsMrp => 'एमआरपी';

  @override
  String get labelsPrice => 'किंमत';

  @override
  String get labelsLabels => 'लेबल';

  @override
  String get labelsNoBarcode => 'नाही';

  @override
  String get labelsRemove => 'काढा';

  @override
  String get labelsEmpty =>
      'लेबल जोडण्यासाठी वस्तू स्कॅन करा किंवा शोधा, किंवा डिझाइन निवडा.';

  @override
  String get labelsStock => 'लेबल प्रकार';

  @override
  String get labelsTemplatesRoll50x25 => 'रोल, 50 x 25 mm, एक रांग';

  @override
  String get labelsTemplatesRoll38x25x2 => 'रोल, 38 x 25 mm, दोन रांगा';

  @override
  String get labelsTemplatesA4x65 => 'A4 शीट, 65 लेबल (38.1 x 21.2 mm)';

  @override
  String get labelsTemplatesTag50x75 => 'हँग टॅग, 50 x 75 mm';

  @override
  String get labelsTemplatesA4x48 => 'A4 sheet, 48 labels (45.7 x 21.2 mm)';

  @override
  String get labelsTemplatesA4x40 => 'A4 sheet, 40 labels (45.7 x 25.4 mm)';

  @override
  String get labelsTemplatesA4x24 => 'A4 sheet, 24 labels (63.5 x 33.9 mm)';

  @override
  String get labelsFieldsBusiness => 'व्यवसायाचे नाव';

  @override
  String get labelsFieldsName => 'वस्तूचे नाव';

  @override
  String get labelsFieldsDesign => 'डिझाइन क्र.';

  @override
  String get labelsFieldsColourSize => 'रंग आणि साइज';

  @override
  String get labelsFieldsMrp => 'एमआरपी';

  @override
  String get labelsFieldsPrice => 'विक्री किंमत';

  @override
  String get labelsFieldsExtra => 'अतिरिक्त ओळ';

  @override
  String get labelsFieldsPhoto => 'Item photo';

  @override
  String get labelsExtraText => 'अतिरिक्त ओळीचा मजकूर';

  @override
  String get labelsExtraHint => 'उदा. उत्पादनाचा महिना किंवा उत्पादकाचा पत्ता.';

  @override
  String get labelsPreview => 'मूळ आकारात पूर्वावलोकन';

  @override
  String get labelsPreviewEmpty => 'लेबल पाहण्यासाठी वस्तू जोडा.';

  @override
  String labelsPrint(String n) {
    return '$n लेबल छापा';
  }

  @override
  String get labelsPrintHint =>
      'प्रिंट विंडो लेबलच्या आकारात उघडते; लेबल प्रिंटर निवडा आणि मार्जिन शून्य ठेवा.';

  @override
  String get labelsNothingToPrint =>
      'छापण्यासाठी काही नाही. इन्व्हेंटरीत लेबल निवडा, मग प्रिंट दाबा.';

  @override
  String get labelsForBill => 'या मालाचे लेबल छापा';

  @override
  String get labelsPrintLabels => 'लेबल छापा';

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
  String get shareSendWhatsApp => 'व्हॉट्सॲपवर पाठवा';

  @override
  String get shareSend => 'पाठवा';

  @override
  String get shareMobile => 'मोबाइल नंबर';

  @override
  String shareSentTo(String to) {
    return '$to वर व्हॉट्सॲप पाठवले';
  }

  @override
  String get shareAgain => 'पुन्हा पाठवा';

  @override
  String get shareFailed => 'पाठवले नाही. नंबर तपासून पुन्हा प्रयत्न करा.';

  @override
  String get shareAutoFailed =>
      'बिल आपोआप व्हॉट्सॲपवर जाऊ शकले नाही. पुन्हा पाठवा.';

  @override
  String get shareRemind => 'आठवण करा';

  @override
  String get shareRemindAll => 'सर्व थकबाकीदारांना आठवण करा';

  @override
  String get shareRemindAllConfirm =>
      'थकीत बिल असलेल्या प्रत्येक ग्राहकाला व्हॉट्सॲपवर पेमेंटची आठवण पाठवायची?';

  @override
  String get shareReminded => 'आठवण पाठवली';

  @override
  String shareRemindedAll(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n आठवणी पाठवल्या',
      zero: 'एकही आठवण पाठवली नाही',
    );
    return '$_temp0';
  }

  @override
  String shareNoPhone(String names) {
    return 'मोबाइल नंबर नाही, फोन करा: $names';
  }

  @override
  String get shareLogTitle => 'व्हॉट्सॲप लॉग';

  @override
  String get shareLogSubtitle =>
      'ग्राहकांना पाठवलेली सर्व बिले, इनव्हॉइस, आठवणी आणि संदेश, नवे आधी.';

  @override
  String get shareFilterAll => 'सर्व';

  @override
  String get shareFilterSent => 'पाठवले';

  @override
  String get shareFilterFailed => 'गेले नाहीत';

  @override
  String get shareThisMonth => 'मोजणी या महिन्याची आहे';

  @override
  String get shareWhen => 'केव्हा';

  @override
  String get shareToCol => 'कोणाला';

  @override
  String get shareKind => 'प्रकार';

  @override
  String get shareMessage => 'संदेश';

  @override
  String get shareStatus => 'स्थिती';

  @override
  String shareBy(String name) {
    return '$name यांनी पाठवले';
  }

  @override
  String get shareNone =>
      'अजून संदेश नाहीत. व्हॉट्सॲपवर पाठवलेली बिले, इनव्हॉइस आणि आठवणी इथे दिसतील.';

  @override
  String get shareKindsBillShare => 'काउंटर बिल';

  @override
  String get shareKindsInvoiceShare => 'इनव्हॉइस';

  @override
  String get shareKindsPaymentReminderLink => 'पेमेंटची आठवण';

  @override
  String get shareKindsPaymentReminder => 'पेमेंटची आठवण';

  @override
  String get shareKindsOrderConfirmation => 'ऑर्डरची पुष्टी';

  @override
  String get shareKindsFollowUp => 'फॉलो-अप';

  @override
  String get shareExpiredTitle => 'ही लिंक आता चालू नाही';

  @override
  String get shareExpired =>
      'लिंकची मुदत संपली आहे. दुकानाला पुन्हा पाठवायला सांगा.';

  @override
  String get shareStatement => 'खाते विवरण';

  @override
  String shareStatementFor(String name) {
    return '$name यांचे खाते विवरण';
  }

  @override
  String shareAsOf(String date) {
    return '$date पर्यंत';
  }

  @override
  String get shareBalance => 'देय रक्कम';

  @override
  String shareOverdue(String amount) {
    return '₹$amount थकीत';
  }

  @override
  String get shareBill => 'बिल';

  @override
  String get shareDate => 'तारीख';

  @override
  String get shareDue => 'देय तारीख';

  @override
  String get shareLate => 'उशीर';

  @override
  String get shareAmount => 'रक्कम';

  @override
  String shareDays(num n) {
    return '$n दिवस';
  }

  @override
  String get shareNotDue => 'अजून देय नाही';

  @override
  String get shareNothingOpen => 'काहीही देय नाही. धन्यवाद.';

  @override
  String shareAdvance(String amount) {
    return 'वजा आगाऊ दिलेले: ₹$amount';
  }

  @override
  String get sharePayTo => 'पेमेंट इथे करा';

  @override
  String get shareStatementNote =>
      'आपण आधीच पैसे दिले असल्यास हे विवरण दुर्लक्षित करा किंवा पेमेंटचा तपशील आम्हाला पाठवा.';

  @override
  String get shareErrorsInvalidPhone => '10 अंकी मोबाइल नंबर टाका.';

  @override
  String get shareErrorsNothingOutstanding => 'काहीही थकीत नाही.';

  @override
  String get shareErrorsSendFailed =>
      'व्हॉट्सॲपने संदेश स्वीकारला नाही. पुन्हा प्रयत्न करा.';

  @override
  String get shareErrorsOutside24hWindow =>
      'या ग्राहकाने 24 तासांत संदेश केला नाही, म्हणून व्हॉट्सॲपला मंजूर टेम्पलेट हवा. संदेश टेम्पलेटमध्ये त्याचे मंजूर नाव टाका.';

  @override
  String get shareErrorsBillVoid => 'हे बिल रद्द झाले आहे.';

  @override
  String get shareErrorsInvoiceCancelled => 'हे इनव्हॉइस रद्द झाले आहे.';

  @override
  String get shareErrorsUnknownTemplate =>
      'संदेश टेम्पलेट संग्रहात गेला आहे. संदेश टेम्पलेटमध्ये तो परत आणा.';

  @override
  String get launcherTitle => 'सर्व कामे';

  @override
  String get launcherSubtitle =>
      'प्रत्येक नोंद, स्क्रीन आणि अहवाल एका ठिकाणी. तारा दाबून टाइल माझ्या मेनूमध्ये जोडा.';

  @override
  String get launcherFilter => 'काम शोधण्यासाठी लिहा';

  @override
  String get launcherPin => 'माझ्या मेनूत जोडा';

  @override
  String get launcherUnpin => 'माझ्या मेनूतून काढा';

  @override
  String get launcherSaveFailed =>
      'माझा मेनू जतन झाला नाही. पुन्हा प्रयत्न करा.';

  @override
  String get launcherNoMatch => 'याच्याशी काहीही जुळत नाही.';

  @override
  String get launcherDone => 'झाले';

  @override
  String get launcherEdit => 'टाइल बदला';

  @override
  String get launcherAddTiles => 'टाइल जोडा';

  @override
  String get launcherReset => 'मूळ टाइलवर परत जा';

  @override
  String get launcherMoveLeft => 'आधी हलवा';

  @override
  String get launcherMoveRight => 'नंतर हलवा';

  @override
  String get launcherEmpty => 'अजून टाइल नाहीत. सर्व कामे मधून जोडा.';

  @override
  String get launcherMyMenu => 'माझा मेनू';

  @override
  String launcherMyMenuSubtitle(String name) {
    return 'नमस्कार $name. तुमच्या स्वतःच्या टाइल; टाइल बदला मधून बदला.';
  }

  @override
  String get launcherWaiting => 'तुमची वाट पाहत आहे';

  @override
  String get launcherSalesToday => 'आजची विक्री';

  @override
  String get launcherToCollect => 'वसूल करायचे';

  @override
  String get launcherToPay => 'द्यायचे';

  @override
  String launcherOverdue(String amount) {
    return '$amount थकीत';
  }

  @override
  String get launcherFullDashboard => 'पूर्ण डॅशबोर्ड';

  @override
  String get launcherGroupsEntries => 'नवीन नोंद';

  @override
  String get launcherGroupsPos => 'शोरूम काउंटर';

  @override
  String get launcherGroupsSales => 'विक्री';

  @override
  String get launcherGroupsPurchase => 'खरेदी';

  @override
  String get launcherGroupsInventory => 'स्टॉक';

  @override
  String get launcherGroupsManufacturing => 'उत्पादन आणि जॉब वर्क';

  @override
  String get launcherGroupsAccounts => 'खाती आणि GST';

  @override
  String get launcherGroupsBanking => 'बँकिंग';

  @override
  String get launcherGroupsReports => 'अहवाल';

  @override
  String get launcherGroupsCrm => 'ग्राहक आणि व्हॉट्सॲप';

  @override
  String get launcherGroupsHr => 'कर्मचारी आणि पगार';

  @override
  String get launcherGroupsExpenses => 'खर्च';

  @override
  String get launcherGroupsAssets => 'स्थिर मालमत्ता';

  @override
  String get launcherGroupsProjects => 'प्रकल्प';

  @override
  String get launcherGroupsHome => 'होम';

  @override
  String get launcherGroupsSettings => 'सेटिंग';

  @override
  String get launcherLaunchpad => 'लॉन्चपॅड';

  @override
  String launcherPinned(String n) {
    return '$n पिन केलेले';
  }

  @override
  String get launcherRecent => 'अलीकडे उघडलेले';

  @override
  String get launcherMoney => 'आजचे पैसे';

  @override
  String launcherVsYesterday(String pct) {
    return 'कालपेक्षा $pct%';
  }

  @override
  String launcherCounterBills(num n) {
    return '$n काउंटर बिले';
  }

  @override
  String get launcherCashToday => 'काउंटरवरील रोख';

  @override
  String get launcherUpiToday => 'काउंटरवरील UPI';

  @override
  String get launcherCardToday => 'काउंटरवरील कार्ड';

  @override
  String get launcherOverdueToCollect => 'थकीत वसुली';

  @override
  String get launcherAllTab => 'सर्व काही';

  @override
  String get launcherGridView => 'टाइल';

  @override
  String get launcherListView => 'यादी';

  @override
  String get launcherOpen => 'उघडा';

  @override
  String launcherCount(String n) {
    return '$n स्क्रीन आणि नोंदी ज्या तुम्ही उघडू शकता';
  }

  @override
  String get menuHMasters => 'मास्टर';

  @override
  String get menuHTransaction => 'व्यवहार';

  @override
  String get menuHReports => 'अहवाल';

  @override
  String get menuHAccountReports => 'खाते अहवाल';

  @override
  String get menuHPayroll => 'पगार';

  @override
  String get menuHUtility => 'युटिलिटी';

  @override
  String get menuHChat => 'चॅट';

  @override
  String get menuHExit => 'बाहेर';

  @override
  String get menuSoon => 'लवकरच';

  @override
  String get menuNotBuilt => 'अजून बनलेले नाही; यादीत आहे.';

  @override
  String get menuFilter => 'फिल्टर';

  @override
  String get menuHome => 'होम';

  @override
  String get menuOpenScreens => 'उघडलेल्या स्क्रीन';

  @override
  String get menuGAccount => 'खाते';

  @override
  String get menuGStock => 'स्टॉक';

  @override
  String get menuGParameters => 'पॅरामीटर';

  @override
  String get menuGPromotion => 'प्रमोशन मास्टर';

  @override
  String get menuGSales => 'विक्री व्यवहार';

  @override
  String get menuGAccounting => 'लेखा व्यवहार';

  @override
  String get menuGPurchase => 'खरेदी व्यवहार';

  @override
  String get menuGJobwork => 'जॉबवर्क व्यवहार';

  @override
  String get menuGOther => 'इतर व्यवहार';

  @override
  String get menuGSalesReports => 'विक्री अहवाल';

  @override
  String get menuGStockReports => 'स्टॉक अहवाल';

  @override
  String get menuGCustomReports => 'स्वतःचे अहवाल आणि तपासणी';

  @override
  String get menuGAccountReportsGroup => 'खाते अहवाल गट';

  @override
  String get menuGFinalReportGroup => 'अंतिम अहवाल गट';

  @override
  String get menuGMasterGroup => 'मास्टर गट';

  @override
  String get menuGPayrollTransactionGroup => 'पगार व्यवहार गट';

  @override
  String get menuGReportGroup => 'अहवाल गट';

  @override
  String get menuGUtilityGroup => 'युटिलिटी गट';

  @override
  String get menuGBarcodeGroup => 'बारकोड गट';

  @override
  String get menuGExtraUtility => 'अतिरिक्त युटिलिटी';

  @override
  String get menuGUserManagement => 'वापरकर्ता व्यवस्थापन';

  @override
  String get menuGSoftwareUtility => 'सॉफ्टवेअर युटिलिटी';

  @override
  String get menuGChatGroup => 'चॅट आणि ग्राहक';

  @override
  String get menuIAccountMaster => 'खाते मास्टर';

  @override
  String get menuIBankMaster => 'बँक मास्टर';

  @override
  String get menuIOpeningBalance => 'सुरुवातीची शिल्लक';

  @override
  String get menuIBalanceSheetGroup => 'ताळेबंद गट';

  @override
  String get menuIAccountGroup => 'खाते गट';

  @override
  String get menuIAccountCategory => 'खाते श्रेणी';

  @override
  String get menuIRegionMaster => 'प्रदेश मास्टर';

  @override
  String get menuICustomerSubCategory => 'ग्राहक उप-श्रेणी';

  @override
  String get menuIRemarksMaster => 'शेरा मास्टर';

  @override
  String get menuICompanyMaster => 'कंपनी मास्टर';

  @override
  String get menuICountryMaster => 'देश मास्टर';

  @override
  String get menuIDepartmentMaster => 'विभाग मास्टर';

  @override
  String get menuIManufactureCompany => 'उत्पादक कंपनी';

  @override
  String get menuIBrandMaster => 'ब्रँड मास्टर';

  @override
  String get menuIProductMaster => 'उत्पादन मास्टर';

  @override
  String get menuIStyleMaster => 'स्टाइल मास्टर';

  @override
  String get menuIItemGroup => 'वस्तू गट';

  @override
  String get menuIItemMaster => 'वस्तू मास्टर';

  @override
  String get menuIDesignMaster => 'डिझाइन मास्टर';

  @override
  String get menuIColorMaster => 'रंग मास्टर';

  @override
  String get menuISizeGroupMaster => 'साइज गट मास्टर';

  @override
  String get menuISizeMaster => 'साइज मास्टर';

  @override
  String get menuIFabric => 'कापड';

  @override
  String get menuISleeves => 'बाही';

  @override
  String get menuINeck => 'गळा';

  @override
  String get menuIFit => 'फिट';

  @override
  String get menuISeason => 'हंगाम';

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
  String get menuIMaterialMaster => 'मटेरियल मास्टर';

  @override
  String get menuIFixedBarcode => 'स्थिर बारकोड';

  @override
  String get menuIMinMaxStock => 'किमान कमाल स्टॉक';

  @override
  String get menuIOpeningStock => 'सुरुवातीचा स्टॉक';

  @override
  String get menuISeasonMaster => 'हंगाम मास्टर';

  @override
  String get menuIProcessMaster => 'प्रक्रिया मास्टर';

  @override
  String get menuIOrderType => 'ऑर्डर प्रकार';

  @override
  String get menuIWarehouses => 'गोदाम आणि स्टोअर';

  @override
  String get menuIDayBookMaster => 'डेबुक मास्टर';

  @override
  String get menuILedgerParameter => 'खाते पॅरामीटर';

  @override
  String get menuISalesmanMaster => 'सेल्समन मास्टर';

  @override
  String get menuITaxMaster => 'कर मास्टर';

  @override
  String get menuITdsMaster => 'TDS मास्टर';

  @override
  String get menuITcsTaxMaster => 'TCS कर मास्टर';

  @override
  String get menuIFinanceYearMaster => 'आर्थिक वर्ष मास्टर';

  @override
  String get menuIHsnCodeMaster => 'HSN कोड मास्टर';

  @override
  String get menuISalesReturnReason => 'विक्री परत कारण';

  @override
  String get menuISalesmanCommTarget => 'सेल्समन कमिशन लक्ष्य';

  @override
  String get menuIItemDiscountSetup => 'वस्तू सवलत सेटअप';

  @override
  String get menuIPromoMaster => 'प्रोमो मास्टर';

  @override
  String get menuISisSetup => 'SIS सेटअप';

  @override
  String get menuIItemCommissionSetup => 'वस्तू कमिशन सेटअप';

  @override
  String get menuISourceMaster => 'स्रोत मास्टर';

  @override
  String get menuISalesOrderWh => 'विक्री ऑर्डर (घाऊक)';

  @override
  String get menuIWhSalesOrderCancel => 'घाऊक ऑर्डर रद्द';

  @override
  String get menuIDeliveryOrder => 'डिलिव्हरी ऑर्डर (D.O)';

  @override
  String get menuIDeliveryChallan => 'डिलिव्हरी चलन';

  @override
  String get menuISalesBillWh => 'विक्री बिल (घाऊक)';

  @override
  String get menuIDeliveryChallanReturnWh => 'डिलिव्हरी चलन परत (घाऊक)';

  @override
  String get menuICreditNoteWh => 'क्रेडिट नोट (घाऊक)';

  @override
  String get menuIAdvanceReceipt => 'आगाऊ पावती';

  @override
  String get menuICashPayRec => 'रोख भरणा/जमा';

  @override
  String get menuIBankPayRec => 'बँक भरणा/जमा';

  @override
  String get menuIBillWiseReceipt => 'बिलनिहाय पावती';

  @override
  String get menuICardReceipt => 'कार्ड पावती';

  @override
  String get menuIJournalVoucher => 'जर्नल व्हाउचर';

  @override
  String get menuIContraVoucher => 'कॉन्ट्रा व्हाउचर';

  @override
  String get menuIPurchaseOrder => 'खरेदी ऑर्डर';

  @override
  String get menuIInwardChallan => 'इनवर्ड चलन';

  @override
  String get menuIPurchase => 'खरेदी';

  @override
  String get menuIGoodsReturn => 'माल परत';

  @override
  String get menuIDebitNote => 'डेबिट नोट';

  @override
  String get menuIGstJv => 'GST JV';

  @override
  String get menuIJobIssue => 'जॉब इश्यू';

  @override
  String get menuIJobReceipt => 'जॉब पावती';

  @override
  String get menuIJobWorkIssue => 'जॉबवर्क इश्यू';

  @override
  String get menuIJobWorkReceipt => 'जॉबवर्क पावती';

  @override
  String get menuIStockAdjustment => 'स्टॉक समायोजन';

  @override
  String get menuISampleIssue => 'नमुना इश्यू';

  @override
  String get menuISampleReceive => 'नमुना प्राप्ती';

  @override
  String get menuIQuotation => 'कोटेशन';

  @override
  String get menuILrTransportEntry => 'LR/वाहतूक नोंद';

  @override
  String get menuIEWayBill => 'ई-वे बिल';

  @override
  String get menuIRePackingBox => 'रीपॅकिंग बॉक्स';

  @override
  String get menuIReOpenBox => 'बॉक्स पुन्हा उघडा';

  @override
  String get menuILedgerReport => 'खातेवही अहवाल';

  @override
  String get menuICashBookReport => 'रोख वही अहवाल';

  @override
  String get menuIBankReport => 'बँक अहवाल';

  @override
  String get menuIBankReconciliation => 'बँक जुळवणी';

  @override
  String get menuIGroupMonthSummary => 'गट/महिना सारांश';

  @override
  String get menuICashBankExpense => 'रोख बँक खर्च';

  @override
  String get menuICashFlowReportGroup => 'रोख प्रवाह अहवाल';

  @override
  String get menuIBillToBillAdjustment => 'बिल ते बिल समायोजन';

  @override
  String get menuIMsmeReport => 'MSME अहवाल';

  @override
  String get menuIOutstandingPayable => 'थकीत देय';

  @override
  String get menuIOutstandingReceivable => 'थकीत येणे';

  @override
  String get menuIDebtorsList => 'ऋणको यादी';

  @override
  String get menuICreditorList => 'धनको यादी';

  @override
  String get menuIInterestReport => 'व्याज अहवाल';

  @override
  String get menuIDepreciationAssetReport => 'घसारा मालमत्ता अहवाल';

  @override
  String get menuIJournalVoucherReport => 'जर्नल व्हाउचर अहवाल';

  @override
  String get menuIGstReport => 'GST अहवाल';

  @override
  String get menuITdsReport => 'TDS अहवाल';

  @override
  String get menuITdsForm26q => 'TDS फॉर्म 26Q';

  @override
  String get menuIFinalReport => 'अंतिम अहवाल';

  @override
  String get menuIRcmRegister => 'RCM रजिस्टर';

  @override
  String get menuITcsReport => 'TCS अहवाल';

  @override
  String get menuIEmployee => 'कर्मचारी';

  @override
  String get menuIEmployeeKyc => 'कर्मचारी KYC अपडेट';

  @override
  String get menuISalaryDeduction => 'पगार कपात';

  @override
  String get menuIWeekOff => 'साप्ताहिक सुट्टी';

  @override
  String get menuIWeekOffCancel => 'साप्ताहिक सुट्टी रद्द';

  @override
  String get menuIHolidays => 'सुट्ट्या';

  @override
  String get menuIDesignation => 'पद';

  @override
  String get menuIDepartment => 'विभाग';

  @override
  String get menuIShiftMaster => 'शिफ्ट मास्टर';

  @override
  String get menuIDailyAttendance => 'दैनिक हजेरी';

  @override
  String get menuILeaveApplication => 'रजा अर्ज';

  @override
  String get menuIAdvanceSalary => 'आगाऊ पगार (उपाड)';

  @override
  String get menuILoanIssue => 'कर्ज देणे';

  @override
  String get menuILoanReceipt => 'कर्ज वसुली';

  @override
  String get menuIMonthlySalary => 'मासिक पगार';

  @override
  String get menuIStipend => 'विद्यावेतन';

  @override
  String get menuISalaryPayment => 'पगार अदायगी';

  @override
  String get menuIStipendPayment => 'विद्यावेतन अदायगी';

  @override
  String get menuIIncentive => 'प्रोत्साहन';

  @override
  String get menuIOtherDeduction => 'इतर कपात';

  @override
  String get menuIAdvanceLoanRequest => 'आगाऊ आणि कर्ज विनंती';

  @override
  String get menuIMonthlyAttendanceRegister => 'मासिक हजेरी रजिस्टर';

  @override
  String get menuIDayWiseAttendanceRegister => 'दिवसनिहाय हजेरी रजिस्टर';

  @override
  String get menuISalarySlipRegister => 'पगार स्लिप रजिस्टर';

  @override
  String get menuIPtReport => 'PT अहवाल';

  @override
  String get menuILeaveReport => 'रजा अहवाल';

  @override
  String get menuIMenuLogSessionReport => 'मेनू लॉग सत्र अहवाल';

  @override
  String get menuIPayrollParameter => 'पगार पॅरामीटर';

  @override
  String get menuIDeviceSettings => 'डिव्हाइस सेटिंग';

  @override
  String get menuIBarcodePrint => 'बारकोड प्रिंट';

  @override
  String get menuIBarcodeSearch => 'बारकोड शोध';

  @override
  String get menuIBarcodeDesignImage => 'बारकोड/डिझाइन फोटो';

  @override
  String get menuIRateUpdation => 'दर अद्ययावत';

  @override
  String get menuIImageCatalogue => 'फोटो कॅटलॉग';

  @override
  String get menuISalesDiscountMaster => 'विक्री सवलत मास्टर';

  @override
  String get menuISalesDiscountDesignWise => 'डिझाइननिहाय विक्री सवलत';

  @override
  String get menuISalesmanCommission => 'सेल्समन कमिशन';

  @override
  String get menuIDayClose => 'दिवस बंद';

  @override
  String get menuISms => 'SMS';

  @override
  String get menuIEmail => 'ईमेल';

  @override
  String get menuIBulkMessenger => 'बल्क मेसेंजर';

  @override
  String get menuILogHistoryReport => 'लॉग इतिहास अहवाल';

  @override
  String get menuIOutstandingAdj => 'थकीत समायोजन';

  @override
  String get menuIResetPhysicalStock => 'प्रत्यक्ष स्टॉक रीसेट';

  @override
  String get menuIPhysicalStockVerification => 'प्रत्यक्ष स्टॉक पडताळणी';

  @override
  String get menuIMerge => 'विलीन';

  @override
  String get menuISalesStockLedgerDiff => 'विक्री स्टॉक खाते फरक';

  @override
  String get menuINoteReport => 'नोंद अहवाल';

  @override
  String get menuIEInvoiceUpload => 'ई-इनव्हॉइस अपलोड';

  @override
  String get menuIEWayBillUpload => 'ई-वे बिल अपलोड';

  @override
  String get menuIAutoOutstandingReminder => 'स्वयं थकबाकी आठवण';

  @override
  String get menuIUsers => 'वापरकर्ते';

  @override
  String get menuIUserGroup => 'वापरकर्ता गट';

  @override
  String get menuICurrentDateSetting => 'चालू तारीख सेटिंग';

  @override
  String get menuIDataLockTillDate => 'तारखेपर्यंत डेटा लॉक';

  @override
  String get menuIMyDevices => 'माझी डिव्हाइसेस';

  @override
  String get menuILedgerStockPosting => 'खाते आणि स्टॉक पोस्टिंग';

  @override
  String get menuIReportType => 'अहवाल प्रकार';

  @override
  String get menuIUserParameter => 'वापरकर्ता पॅरामीटर';

  @override
  String get menuIBalanceTransfer => 'शिल्लक हस्तांतरण';

  @override
  String get menuIDatabaseBackup => 'डेटाबेस बॅकअप';

  @override
  String get menuISoftwareUpdate => 'सॉफ्टवेअर अपडेट';

  @override
  String get menuIDbUpdates => 'DB अपडेट';

  @override
  String get menuIScheduleBackup => 'बॅकअप वेळ ठरवा';

  @override
  String get menuIExportVouchersPdf => 'व्हाउचर PDF मध्ये काढा';

  @override
  String get menuIEmployeeDepartment => 'विभाग';

  @override
  String get menuISensitiveChanges => 'संवेदनशील बदल';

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
  String get menuITransporterMaster => 'ट्रान्सपोर्टर मास्टर';

  @override
  String get menuIStockTransfer => 'स्टॉक ट्रान्सफर';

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
      'या व्यवसायाची स्वतःची यादी. नोंद हटवण्याऐवजी संग्रहित करा, म्हणजे जुन्या दस्तऐवजांत तिचे मूल्य टिकून राहील.';

  @override
  String get listsName => 'नाव';

  @override
  String get listsCode => 'कोड';

  @override
  String get listsNote => 'टीप';

  @override
  String get listsNewEntry => 'नवीन नोंद';

  @override
  String listsShowArchived(String n) {
    return 'संग्रहित दाखवा ($n)';
  }

  @override
  String listsEntries(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n नोंदी',
      one: '$n नोंद',
    );
    return '$_temp0';
  }

  @override
  String get listsArchive => 'संग्रहित करा';

  @override
  String get listsRestore => 'परत आणा';

  @override
  String get listsNoMatch => 'शोधाशी जुळणारी नोंद नाही.';

  @override
  String get listsEmpty =>
      'या यादीत अजून काही नाही. पहिली नोंद वरच्या ओळीत लिहा.';

  @override
  String get listsEmptyReadOnly => 'या यादीत अजून काही नाही.';

  @override
  String get listsOtherLists => 'याद्या';

  @override
  String get listsErrorsLookupTaken => 'या यादीत या नावाची नोंद आधीच आहे.';

  @override
  String get listsErrorsEndBeforeStart =>
      'शेवटची तारीख सुरुवातीच्या तारखेपूर्वी आहे.';

  @override
  String get limitsTitle => 'किमान आणि कमाल स्टॉक';

  @override
  String get limitsSubtitle =>
      'प्रत्येक मालाचा साठा गोदामात किमान आणि कमाल किती असावा ते ठरवा. किमानपेक्षा कमी असलेल्या मालावर खूण दिसते, म्हणजे काय मागवायचे ते कळते.';

  @override
  String get limitsWarehouse => 'गोदाम';

  @override
  String limitsOnlyBelow(String n) {
    return 'फक्त किमानपेक्षा कमी ($n)';
  }

  @override
  String limitsSaved(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n ओळी जतन केल्या',
      one: '$n ओळ जतन केली',
    );
    return '$_temp0';
  }

  @override
  String limitsSaveN(String n) {
    return '$n बदललेल्या ओळी जतन करा';
  }

  @override
  String get limitsItem => 'माल';

  @override
  String get limitsInStock => 'साठ्यात';

  @override
  String get limitsMin => 'किमान';

  @override
  String get limitsMax => 'कमाल';

  @override
  String get limitsToOrder => 'मागवायचे';

  @override
  String get limitsBelow => 'किमानपेक्षा कमी';

  @override
  String get limitsNoMatch => 'जुळणारा माल नाही.';

  @override
  String get limitsEmpty =>
      'अजून माल नाही. आधी माल किंवा स्टाइल जोडा, मग इथे मर्यादा ठरवा.';

  @override
  String get limitsErrorsMaxBelowMin => 'कमाल हे किमानपेक्षा कमी असू शकत नाही.';

  @override
  String get billReceiptTitleReceivable => 'बिलानुसार पावती';

  @override
  String get billReceiptTitlePayable => 'बिलानुसार पेमेंट';

  @override
  String get billReceiptSubtitleReceivable =>
      'मिळालेली रक्कम नोंदवा आणि ती कोणत्या बिलांची आहे ते निवडा. उरलेली रक्कम खात्यावर राहते आणि सर्वात जुनी बिले फेडते.';

  @override
  String get billReceiptSubtitlePayable =>
      'पुरवठादाराला दिलेले पेमेंट नोंदवा आणि ते कोणत्या बिलांचे आहे ते निवडा. उरलेली रक्कम खात्यावर राहते आणि सर्वात जुनी बिले फेडते.';

  @override
  String get billReceiptTabReceipt => 'पावती';

  @override
  String get billReceiptTabPayment => 'पेमेंट';

  @override
  String get billReceiptCustomer => 'ग्राहक';

  @override
  String get billReceiptSupplier => 'पुरवठादार';

  @override
  String get billReceiptChoose => 'पक्ष निवडा';

  @override
  String get billReceiptAccount => 'रोख किंवा बँक खाते';

  @override
  String get billReceiptAmountReceived => 'मिळालेली रक्कम';

  @override
  String get billReceiptAmountPaid => 'दिलेली रक्कम';

  @override
  String get billReceiptReference => 'संदर्भ (धनादेश, UPI आयडी)';

  @override
  String get billReceiptOpenBills => 'बाकी बिले';

  @override
  String billReceiptAdvance(String amount) {
    return 'आधीच खात्यावर: $amount';
  }

  @override
  String get billReceiptFillOldest => 'सर्वात जुन्यापासून भरा';

  @override
  String get billReceiptClear => 'साफ करा';

  @override
  String get billReceiptBill => 'बिल';

  @override
  String get billReceiptDueOn => 'देय तारीख';

  @override
  String get billReceiptPending => 'बाकी';

  @override
  String get billReceiptPayNow => 'आत्ता भरा';

  @override
  String billReceiptLate(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n दिवस उशीर',
      one: '$n दिवस उशीर',
    );
    return '$_temp0';
  }

  @override
  String get billReceiptNoBills => 'या पक्षाचे कोणतेही बाकी बिल नाही.';

  @override
  String get billReceiptOnBills => 'बिलांवर';

  @override
  String get billReceiptOnAccount => 'खात्यावर';

  @override
  String get billReceiptSaveReceipt => 'पावती जतन करा';

  @override
  String get billReceiptSavePayment => 'पेमेंट जतन करा';

  @override
  String billReceiptSaved(String number) {
    return '$number म्हणून जतन केले';
  }

  @override
  String get billReceiptErrorsOverAllocated =>
      'बिलांची एकूण रक्कम दिलेल्या रकमेपेक्षा जास्त आहे.';

  @override
  String get billReceiptErrorsBillNotOpen =>
      'यापैकी एक बिल आता बाकी नाही. पान पुन्हा उघडून पुन्हा प्रयत्न करा.';

  @override
  String get billReceiptErrorsOverBill =>
      'एक रक्कम बिलाच्या बाकीपेक्षा जास्त आहे.';

  @override
  String get billReceiptErrorsAmountRequired => 'रक्कम भरा.';

  @override
  String get billReceiptErrorsBillTwice => 'तेच बिल दोनदा दिले आहे.';

  @override
  String get gstjvTitle => 'जीएसटी जर्नल व्हाउचर';

  @override
  String get gstjvSubtitle =>
      'जीएसटी स्वतंत्रपणे समायोजित करा: क्रेडिटमधून कर भरा, क्रेडिट उलट करा किंवा घ्या, किंवा देय कर वाढवा किंवा कमी करा. यात माल किंवा पार्टीचे बिल नसते.';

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
  String get gstjvHeadIgst => 'आयजीएसटी';

  @override
  String get gstjvHeadCess => 'उपकर';

  @override
  String get gstjvKind => 'काय समायोजित करत आहात';

  @override
  String get gstjvKindsSetoff => 'क्रेडिटमधून कर भरा';

  @override
  String get gstjvKindsItcReverse => 'इनपुट क्रेडिट उलट करा';

  @override
  String get gstjvKindsItcClaim => 'इनपुट क्रेडिट घ्या';

  @override
  String get gstjvKindsLiabilityAdd => 'देय कर वाढवा';

  @override
  String get gstjvKindsLiabilityCut => 'देय कर कमी करा';

  @override
  String get gstjvHelpSetoff =>
      'इनपुट क्रेडिटमधून आउटपुट कर भरते. आयजीएसटी क्रेडिट आयजीएसटी, सीजीएसटी आणि एसजीएसटी भरते; सीजीएसटी आणि एसजीएसटी क्रेडिट स्वतःचा कर आणि आयजीएसटी भरते.';

  @override
  String get gstjvHelpItcReverse =>
      'इनपुट कर खात्यांमधून क्रेडिट परत काढते, उदा. अवरुद्ध क्रेडिट किंवा हरवलेल्या मालावरील क्रेडिट. दुसरी बाजू तुम्ही निवडलेल्या खात्यात जाते.';

  @override
  String get gstjvHelpItcClaim =>
      'इनपुट कर खात्यांमध्ये क्रेडिट जोडते, उदा. मागील महिन्यात राहिलेले क्रेडिट. दुसरी बाजू तुम्ही निवडलेल्या खात्यातून येते.';

  @override
  String get gstjvHelpLiabilityAdd =>
      'देय कर वाढवते, उदा. रिव्हर्स चार्ज किंवा मागणीवरील कर. दुसरी बाजू तुम्ही निवडलेल्या खात्यावर टाकली जाते.';

  @override
  String get gstjvHelpLiabilityCut =>
      'देय कर कमी करते, उदा. फक्त-कर क्रेडिट नोट. दुसरी बाजू तुम्ही निवडलेल्या खात्यात जाते.';

  @override
  String get gstjvPay => 'भरायचा कर';

  @override
  String get gstjvUsing => 'वापरायचे क्रेडिट';

  @override
  String get gstjvAmount => 'रक्कम';

  @override
  String get gstjvAddRow => 'ओळ जोडा';

  @override
  String get gstjvRemoveRow => 'ही ओळ काढा';

  @override
  String get gstjvCounter => 'नोंदीची दुसरी बाजू';

  @override
  String get gstjvChooseCounter => 'खाते निवडा';

  @override
  String get gstjvPost => 'व्हाउचर नोंदवा';

  @override
  String gstjvPosted(String number) {
    return 'नोंदवले $number';
  }

  @override
  String get gstjvErrorsSetoffNotAllowed => 'ते क्रेडिट तो कर भरू शकत नाही.';

  @override
  String get gstjvErrorsAmountRequired => 'रक्कम लिहा.';

  @override
  String get gstjvErrorsCounterAccountRequired =>
      'नोंदीच्या दुसऱ्या बाजूचे खाते निवडा.';

  @override
  String get gstjvErrorsInvalidAmount => 'योग्य रक्कम लिहा.';

  @override
  String get deliveryOrdersTitle => 'डिलिव्हरी ऑर्डर';

  @override
  String get deliveryOrdersSubtitle =>
      'गोदामाला काय पाठवायचे ते सांगा. चलन बनेपर्यंत कोणताही साठा हलत नाही.';

  @override
  String get deliveryOrdersNew => 'नवीन डिलिव्हरी ऑर्डर';

  @override
  String get deliveryOrdersDate => 'तारीख';

  @override
  String get deliveryOrdersNumber => 'क्रमांक';

  @override
  String get deliveryOrdersCustomer => 'ग्राहक';

  @override
  String get deliveryOrdersStatusLabel => 'स्थिती';

  @override
  String get deliveryOrdersPieces => 'नग';

  @override
  String get deliveryOrdersSent => 'पाठवले';

  @override
  String get deliveryOrdersBilled => 'बिल झाले';

  @override
  String get deliveryOrdersEmpty => 'अजून डिलिव्हरी ऑर्डर नाहीत.';

  @override
  String get deliveryOrdersStatusOpen => 'उघडा';

  @override
  String get deliveryOrdersStatusClosed => 'बंद';

  @override
  String get deliveryOrdersStatusCancelled => 'रद्द';

  @override
  String get deliveryOrdersDeliverBy => 'पर्यंत पोहोचवा';

  @override
  String get deliveryOrdersTransporter => 'ट्रान्सपोर्टर';

  @override
  String get deliveryOrdersItem => 'वस्तू';

  @override
  String get deliveryOrdersQty => 'प्रमाण';

  @override
  String get deliveryOrdersChooseItem => 'वस्तू निवडा';

  @override
  String get deliveryOrdersRemoveLine => 'ही ओळ काढा';

  @override
  String get deliveryOrdersSave => 'डिलिव्हरी ऑर्डर जतन करा';

  @override
  String deliveryOrdersFromOrder(String number) {
    return 'विक्री ऑर्डर $number विरुद्ध';
  }

  @override
  String deliveryOrdersFromDeliveryOrder(String number) {
    return 'डिलिव्हरी ऑर्डर $number विरुद्ध';
  }

  @override
  String get deliveryOrdersFromOrderButton => 'डिलिव्हरी ऑर्डर';

  @override
  String get deliveryOrdersOrdered => 'ऑर्डर';

  @override
  String get deliveryOrdersToSend => 'अजून पाठवायचे';

  @override
  String get deliveryOrdersNotBilled => 'अजून बिल नाही';

  @override
  String get deliveryOrdersChallans => 'केलेली चलने';

  @override
  String get deliveryOrdersNoChallans => 'अजून चलन केलेले नाही.';

  @override
  String get deliveryOrdersMakeChallan => 'चलन बनवा';

  @override
  String get deliveryOrdersClose => 'ऑर्डर बंद करा';

  @override
  String get deliveryOrdersCancel => 'ऑर्डर रद्द करा';

  @override
  String deliveryOrdersDeliverByOn(String date) {
    return '$date पर्यंत पोहोचवायचे';
  }

  @override
  String get deliveryOrdersErrorsOverDelivery =>
      'हे विक्री ऑर्डरमध्ये पोहोचवायला उरलेल्या मालापेक्षा जास्त आहे.';

  @override
  String get deliveryOrdersErrorsOverDispatch =>
      'हे या डिलिव्हरी ऑर्डरमध्ये पाठवायला उरलेल्या मालापेक्षा जास्त आहे.';

  @override
  String get deliveryOrdersErrorsDeliveryOrderNotOpen =>
      'हा डिलिव्हरी ऑर्डर बंद किंवा रद्द आहे.';

  @override
  String get deliveryOrdersErrorsDeliveryOrderHasDispatch =>
      'या ऑर्डरवर माल गेला आहे, म्हणून तो रद्द करता येत नाही. त्याऐवजी बंद करा.';

  @override
  String get deliveryOrdersErrorsDeliveryOrderCustomerMismatch =>
      'हा डिलिव्हरी ऑर्डर दुसऱ्या ग्राहकाचा आहे.';

  @override
  String get deliveryOrdersErrorsDeliveryOrderItemMismatch =>
      'ती वस्तू डिलिव्हरी ऑर्डरमध्ये नाही.';

  @override
  String get deliveryOrdersErrorsUnknownDeliveryOrderLine =>
      'डिलिव्हरी ऑर्डरची ती ओळ सापडली नाही.';

  @override
  String get loanRequestsTitle => 'अग्रिम आणि कर्ज विनंत्या';

  @override
  String get loanRequestsSubtitle =>
      'कर्मचाऱ्याच्या वतीने अग्रिम किंवा कर्ज मागा. मंजुरीचा अधिकार असलेल्याने मंजूर करेपर्यंत काहीही दिले जात नाही.';

  @override
  String get loanRequestsEmployee => 'कर्मचारी';

  @override
  String get loanRequestsChooseEmployee => 'कर्मचारी निवडा';

  @override
  String get loanRequestsKind => 'प्रकार';

  @override
  String get loanRequestsKindsAdvance => 'पगार अग्रिम';

  @override
  String get loanRequestsKindsLoan => 'कर्ज';

  @override
  String get loanRequestsAmount => 'रक्कम';

  @override
  String get loanRequestsInstalment => 'दरमहा वसुली';

  @override
  String get loanRequestsReason => 'कारण';

  @override
  String get loanRequestsSend => 'विनंती पाठवा';

  @override
  String get loanRequestsWaiting => 'निर्णयाची वाट पाहत आहेत';

  @override
  String get loanRequestsNonePending => 'कोणत्याही विनंत्या प्रतीक्षेत नाहीत.';

  @override
  String get loanRequestsHistory => 'निर्णय झालेल्या';

  @override
  String loanRequestsPerMonth(String amount) {
    return 'दरमहा $amount';
  }

  @override
  String get loanRequestsDecide => 'निर्णय घ्या';

  @override
  String get loanRequestsPaidFrom => 'येथून द्या';

  @override
  String get loanRequestsNote => 'टीप';

  @override
  String get loanRequestsApprove => 'मंजूर करा आणि द्या';

  @override
  String get loanRequestsReject => 'नाकारा';

  @override
  String get loanRequestsStatusApproved => 'मंजूर';

  @override
  String get loanRequestsStatusRejected => 'नाकारले';

  @override
  String get loanRequestsErrorsRequestAlreadyDecided =>
      'या विनंतीवर निर्णय झाला आहे.';

  @override
  String get loanRequestsErrorsPaymentDetailsRequired =>
      'देण्याचे खाते आणि तारीख निवडा.';

  @override
  String get stipendsTitle => 'वृत्तिका';

  @override
  String get stipendsSubtitle =>
      'प्रशिक्षणार्थी किंवा अप्रेंटिसला मासिक वृत्तिका द्या. प्रति व्यक्ती दरमहा एक भरणा, पीएफ किंवा ईएसआयशिवाय.';

  @override
  String get stipendsMonth => 'महिना';

  @override
  String get stipendsShow => 'दाखवा';

  @override
  String get stipendsEmployee => 'कर्मचारी';

  @override
  String get stipendsChooseEmployee => 'कर्मचारी निवडा';

  @override
  String get stipendsAmount => 'रक्कम';

  @override
  String get stipendsPaidFrom => 'येथून द्या';

  @override
  String get stipendsRemarks => 'शेरा';

  @override
  String get stipendsPay => 'वृत्तिका द्या';

  @override
  String get stipendsCancel => 'रद्द करा';

  @override
  String get stipendsCancelled => 'रद्द';

  @override
  String get stipendsTotal => 'या महिन्यात दिले';

  @override
  String get stipendsEmpty => 'या महिन्यात कोणतीही वृत्तिका दिलेली नाही.';

  @override
  String get stipendsErrorsStipendAlreadyPaid =>
      'या व्यक्तीला त्या महिन्याची वृत्तिका आधीच दिली आहे. पुन्हा देण्यासाठी आधी ती रद्द करा.';

  @override
  String get rateUpdateTitle => 'दर अद्ययावत';

  @override
  String get rateUpdateSubtitle =>
      'वस्तूंच्या गटाचा विक्री दर, एमआरपी किंवा खरेदी दर एकदम बदला. आधी पूर्वावलोकन पहा; लागू करेपर्यंत काही बदलत नाही.';

  @override
  String get rateUpdateWho => 'कोणत्या वस्तू';

  @override
  String get rateUpdateHow => 'काय बदलायचे';

  @override
  String get rateUpdateAny => 'कोणताही';

  @override
  String get rateUpdateBrand => 'ब्रँड';

  @override
  String get rateUpdateCategory => 'वर्ग';

  @override
  String get rateUpdateSeason => 'हंगाम';

  @override
  String get rateUpdateStyle => 'स्टाइल';

  @override
  String get rateUpdateEverything =>
      'प्रत्येक वस्तू (ब्रँड, वर्ग, हंगाम किंवा स्टाइल निवडलेला नाही)';

  @override
  String get rateUpdateField => 'दर';

  @override
  String get rateUpdateFieldsSaleRate => 'विक्री दर';

  @override
  String get rateUpdateFieldsMrp => 'एमआरपी';

  @override
  String get rateUpdateFieldsPurchaseRate => 'खरेदी दर';

  @override
  String get rateUpdateMode => 'बदलाची पद्धत';

  @override
  String get rateUpdateModesPercent => 'टक्के';

  @override
  String get rateUpdateModesAmount => 'रुपये';

  @override
  String get rateUpdateModesSet => 'दर ठरवा';

  @override
  String get rateUpdateValuePercent => 'टक्के (सवलतीसाठी वजा चिन्ह)';

  @override
  String get rateUpdateValueAmount => 'रुपये (कमी करण्यासाठी वजा चिन्ह)';

  @override
  String get rateUpdateValueSet => 'नवा दर';

  @override
  String get rateUpdateRound => 'पूर्णांक';

  @override
  String get rateUpdateRounds1 => 'जवळचा रुपया';

  @override
  String get rateUpdateRounds5 => 'जवळचा 5';

  @override
  String get rateUpdateRounds10 => 'जवळचा 10';

  @override
  String get rateUpdateRoundsNone => 'नाही';

  @override
  String get rateUpdateRoundsEnds9 => 'पुढची 9 वर संपणारी किंमत';

  @override
  String get rateUpdatePreview => 'पूर्वावलोकन';

  @override
  String get rateUpdateApply => 'बदल लागू करा';

  @override
  String rateUpdateSummary(String matched, String changed) {
    return '$matched वस्तू जुळतात, $changed बदलतील.';
  }

  @override
  String rateUpdateApplied(String n) {
    return 'झाले: $n वस्तू बदलल्या.';
  }

  @override
  String rateUpdateAboveMrp(String n) {
    return '$n एमआरपीपेक्षा वर जातील, म्हणून लागू करता येत नाही.';
  }

  @override
  String get rateUpdateItem => 'वस्तू';

  @override
  String get rateUpdateWas => 'आधी';

  @override
  String get rateUpdateNow => 'आता';

  @override
  String get rateUpdateErrorsScopeRequired =>
      'ब्रँड, वर्ग, हंगाम किंवा स्टाइल निवडा, किंवा प्रत्येक वस्तू निवडा.';

  @override
  String get rateUpdateErrorsInvalidValue => 'योग्य मूल्य लिहा.';

  @override
  String get rateUpdateErrorsAboveMrp =>
      'काही विक्री दर एमआरपीपेक्षा वर जातील. आधी एमआरपी वाढवा किंवा लहान बदल करा.';

  @override
  String get rateUpdateErrorsTooManyItems =>
      'हे 5,000 पेक्षा जास्त वस्तू आहेत. व्याप्ती कमी करा.';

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
  String get barcodeSearchTitle => 'बारकोड शोध';

  @override
  String get barcodeSearchSubtitle =>
      'वस्तू, तिचे दर आणि साठा पाहण्यासाठी बारकोड, एसकेयू किंवा नावाचा भाग स्कॅन करा किंवा टाइप करा.';

  @override
  String get barcodeSearchScan => 'बारकोड, एसकेयू किंवा नाव';

  @override
  String get barcodeSearchFind => 'शोधा';

  @override
  String get barcodeSearchItem => 'वस्तू';

  @override
  String get barcodeSearchBarcode => 'बारकोड';

  @override
  String get barcodeSearchSaleRate => 'विक्री दर';

  @override
  String get barcodeSearchMrp => 'एमआरपी';

  @override
  String get barcodeSearchStock => 'साठ्यात';

  @override
  String get barcodeSearchNone => 'कोणतीही वस्तू सापडली नाही.';

  @override
  String get transfersTitle => 'स्टॉक ट्रान्सफर';

  @override
  String get transfersSubtitle =>
      'गोदामांदरम्यान पाठवलेला साठा. तो आता स्रोतातून निघतो आणि पलीकडे मोजून घेईपर्यंत वाटेत दिसतो.';

  @override
  String get transfersNew => 'नवा ट्रान्सफर';

  @override
  String get transfersDate => 'तारीख';

  @override
  String get transfersNumber => 'क्रमांक';

  @override
  String get transfersFrom => 'कडून';

  @override
  String get transfersTo => 'कडे';

  @override
  String get transfersStatusLabel => 'स्थिती';

  @override
  String get transfersSent => 'पाठवले';

  @override
  String get transfersReceived => 'मिळाले';

  @override
  String get transfersShort => 'कमी';

  @override
  String get transfersEmpty => 'अजून ट्रान्सफर नाहीत.';

  @override
  String get transfersStatusInTransit => 'वाटेत';

  @override
  String get transfersStatusReceived => 'मिळाले';

  @override
  String get transfersStatusCancelled => 'परत बोलावले';

  @override
  String get transfersChooseWarehouse => 'गोदाम निवडा';

  @override
  String get transfersTransporter => 'ट्रान्सपोर्टर';

  @override
  String get transfersVehicle => 'गाडी क्रमांक';

  @override
  String get transfersItem => 'वस्तू';

  @override
  String get transfersQty => 'प्रमाण';

  @override
  String get transfersChooseItem => 'वस्तू निवडा';

  @override
  String get transfersRemoveLine => 'ही ओळ काढा';

  @override
  String get transfersSend => 'साठा पाठवा';

  @override
  String get transfersReceive => 'साठा स्वीकारा';

  @override
  String get transfersCallBack => 'परत बोलवा';

  @override
  String get transfersReceivedOnLabel => 'मिळाल्याची तारीख';

  @override
  String transfersReceivedOn(String date) {
    return '$date रोजी मिळाले';
  }

  @override
  String transfersShortNote(String n) {
    return '$n नग कमी आहेत. कमतरता नोंदली जाते आणि साठ्यातून जाते.';
  }

  @override
  String get transfersErrorsTransferNotInTransit =>
      'हा ट्रान्सफर आधीच मिळाला आहे किंवा परत बोलावला आहे.';

  @override
  String get transfersErrorsTransferAlreadyReceived =>
      'हा मिळाला आहे, म्हणून परत बोलावता येत नाही.';

  @override
  String get transfersErrorsReceivedMoreThanSent =>
      'पाठवलेल्यापेक्षा जास्त मिळाले आहे.';

  @override
  String get transfersErrorsReceivedBeforeSent =>
      'मिळाल्याची तारीख पाठवल्याच्या तारखेआधी आहे.';

  @override
  String get transfersErrorsReceiptLineMissing =>
      'प्रत्येक ओळीसाठी मिळालेले प्रमाण लिहा.';

  @override
  String get transfersErrorsItemTwice => 'एक वस्तू यादीत दोनदा आहे.';

  @override
  String get transfersErrorsUnknownWarehouse => 'दोन सामान्य गोदामे निवडा.';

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
  String get booksTitle => 'खाते वही';

  @override
  String get booksSubtitle =>
      'रोख आणि बँकेचे व्यवहार, एखाद्या गटाचा महिनावार तपशील, रोख व बँकेतून झालेला खर्च, आणि पैसे कुठून आले व कुठे गेले.';

  @override
  String get booksCash => 'रोखवही';

  @override
  String get booksBank => 'बँक वही';

  @override
  String get booksGroup => 'गट महिनावार';

  @override
  String get booksExpense => 'रोख आणि बँक खर्च';

  @override
  String get booksFlow => 'रोख प्रवाह';

  @override
  String get booksShow => 'दाखवा';

  @override
  String get booksPickGroup => 'खाते गट';

  @override
  String get booksOpening => 'सुरुवातीची शिल्लक';

  @override
  String get booksReceipts => 'जमा';

  @override
  String get booksPayments => 'खर्च';

  @override
  String get booksClosing => 'अखेरची शिल्लक';

  @override
  String get booksAccounts => 'खाती';

  @override
  String get booksByDay => 'दिवसानुसार';

  @override
  String get booksMonth => 'महिना';

  @override
  String get booksDebit => 'नावे';

  @override
  String get booksCredit => 'जमा';

  @override
  String get booksExpenseAccount => 'खर्च खाते';

  @override
  String get booksVouchers => 'व्हाउचर';

  @override
  String get booksOtherSide => 'नोंदीची दुसरी बाजू';

  @override
  String get booksMoneyIn => 'आलेले पैसे';

  @override
  String get booksMoneyOut => 'गेलेले पैसे';

  @override
  String get booksNet => 'निव्वळ';

  @override
  String get booksTotal => 'एकूण';

  @override
  String get booksEmpty => 'या कालावधीत काही नाही.';

  @override
  String get booksNoAccounts => 'या गटात अजून खाते नाहीत.';

  @override
  String get booksRcm => 'आरसीएम नोंदवही';

  @override
  String get booksAdjust => 'बिल ते बिल समायोजन';

  @override
  String get booksVoucher => 'व्हाउचर';

  @override
  String get booksBill => 'फेडलेले बिल';

  @override
  String get booksParty => 'पक्ष';

  @override
  String get booksAmount => 'रक्कम';

  @override
  String get booksSupplier => 'पुरवठादार';

  @override
  String get booksInvoice => 'पुरवठादाराचे बिल';

  @override
  String get booksTaxable => 'करपात्र';

  @override
  String get booksCgst => 'सीजीएसटी';

  @override
  String get booksSgst => 'एसजीएसटी / यूटीजीएसटी';

  @override
  String get booksIgst => 'आयजीएसटी';

  @override
  String get booksCess => 'उपकर';

  @override
  String get booksStatementLink =>
      'See the cash flow statement: operating, investing and financing';

  @override
  String get hubReportsTitle => 'अहवाल';

  @override
  String get hubReportsSubtitle =>
      'प्रत्येक अहवाल एका ठिकाणी, तो कोणत्या प्रश्नाचे उत्तर देतो त्यानुसार.';

  @override
  String get hubMastersTitle => 'मास्टर';

  @override
  String get hubMastersSubtitle =>
      'प्रत्येक बिल आणि व्हाउचर ज्यावर आधारित असते ते रेकॉर्ड: तुम्ही काय विकता, कोणाशी व्यवहार करता, किंमती आणि नियम, स्टोअर आणि काउंटर.';

  @override
  String get hubGroupsMerchandise => 'माल';

  @override
  String get hubGroupsParties => 'पार्टी आणि लोक';

  @override
  String get hubGroupsCommercial => 'किंमती, ऑफर आणि कर';

  @override
  String get hubGroupsOperational => 'स्टोअर, काउंटर आणि नियम';

  @override
  String get hubGroupsSales => 'विक्री';

  @override
  String get hubGroupsStock => 'स्टॉक';

  @override
  String get hubGroupsAccounts => 'खाते अहवाल';

  @override
  String get hubGroupsTax => 'कर आणि वैधानिक';

  @override
  String get hubGroupsAudit => 'तपासणी आणि ऑडिट';

  @override
  String get hubGroupsCustom => 'तुमचे स्वतःचे अहवाल';

  @override
  String get hubAboutMerchandise => 'डिझाइन, साइज, रंग आणि फोटो';

  @override
  String get hubAboutParties => 'ग्राहक, पुरवठादार आणि प्रत्येक खाते; कर्मचारी';

  @override
  String get hubAboutCommercial =>
      'वस्तू कोणत्या किंमतीला विकल्या जातात आणि कोणता GST लागतो';

  @override
  String get hubAboutOperational =>
      'स्टॉक कुठे असतो आणि काउंटर व क्रमांक कसे चालतात';

  @override
  String get hubAboutSales => 'काय विकले, कुठे आणि कोणाला';

  @override
  String get hubAboutStock => 'शेल्फवर काय आहे आणि किती दिवस पडून आहे';

  @override
  String get hubAboutAccounts => 'कोणाचे किती देणे, नफा आणि खाती';

  @override
  String get hubAboutTax => 'GST रिटर्न, पगार वैधानिक आणि कर घसारा';

  @override
  String get hubAboutAudit => 'पाहण्याजोग्या अपवाद आणि कोणी काय बदलले';

  @override
  String get hubAboutCustom => 'स्वतःचे अहवाल बनवा, जतन करा आणि वेळ ठरवा';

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
  String get exchangeOpen => 'परत किंवा बदल';

  @override
  String get exchangeTitle => 'या बिलावर परत आलेला माल';

  @override
  String exchangeTaking(num pieces, String number) {
    return '$number मधून $pieces नग परत';
  }

  @override
  String get exchangeCredit => 'क्रेडिट';

  @override
  String get exchangeAdd => 'या बिलावर परत घ्या';

  @override
  String exchangeCreditUsed(String number) {
    return '$number विरुद्ध परत';
  }

  @override
  String exchangeCreditLeft(String amount) {
    return '$amount क्रेडिट उरले आहे; ते स्टोअर क्रेडिट राहील.';
  }

  @override
  String exchangeDone(String number, String amount) {
    return 'परत $number ने या बिलातून $amount कमी केले.';
  }

  @override
  String exchangeLeftCode(String amount) {
    return '$amount चे स्टोअर क्रेडिट उरले, कोड:';
  }

  @override
  String exchangeReceiptReturned(String number) {
    return 'परत (बिल $number)';
  }

  @override
  String exchangeReceiptCredit(String amount, String code) {
    return 'स्टोअर क्रेडिट $amount, कोड $code';
  }

  @override
  String get inwardTransporter => 'ट्रान्सपोर्टर';

  @override
  String get inwardLrNumber => 'LR क्रमांक';

  @override
  String get inwardLrDate => 'LR तारीख';

  @override
  String get inwardMarkup => 'मार्क-अप %';

  @override
  String get inwardMarkupHint => 'खर्चावरून MRP भरते';

  @override
  String get inwardRounding => 'MRP गोल करा';

  @override
  String get inwardRound1 => 'जवळचा रुपया';

  @override
  String get inwardRound9 => '9 ने शेवट (1,299)';

  @override
  String get inwardRound10 => 'पुढील 10';

  @override
  String get inwardRound50 => 'पुढील 50';

  @override
  String get inwardCost => 'खर्च';

  @override
  String get inwardMrp => 'MRP';

  @override
  String get inwardMarkupCol => 'मार्क-अप';

  @override
  String get inwardMarkupTitle => 'खर्चावर MRP, खर्चाचा %';

  @override
  String get inwardMarginCol => 'मार्जिन';

  @override
  String get inwardMarginTitle => 'MRP पासून खर्चापर्यंत घट, MRP चा %';

  @override
  String inwardTotals(String pieces, String value) {
    return '$pieces नग, खर्च $value';
  }

  @override
  String get inwardLastPurchases => 'मागील खरेदी';

  @override
  String get inwardPickLine => 'आधीचा खर्च पाहण्यासाठी एखादी ओळ निवडा.';

  @override
  String get inwardCurrentMrp => 'सध्याचा MRP';

  @override
  String get inwardInStock => 'स्टॉकमध्ये';

  @override
  String get inwardDate => 'तारीख';

  @override
  String get inwardNeverBought => 'आधी खरेदी केले नाही.';

  @override
  String get inwardPrintLabels => 'या नगांचे लेबल छापा';

  @override
  String get inwardDocument => 'चलन';

  @override
  String get inwardState => 'राज्य';

  @override
  String get inwardTransport => 'वाहतूक';

  @override
  String get inwardSizeCurve => 'साइजनुसार नग';

  @override
  String get inwardTotalQty => 'नग';

  @override
  String get inwardAtCost => 'खर्चाने';

  @override
  String get inwardAvgMarkup => 'मार्क-अप';

  @override
  String get inwardSerials => 'Serial numbers, one for each piece';

  @override
  String get countsTitle => 'स्टॉक मोजणी';

  @override
  String get countsSubtitle =>
      'बारकोड स्कॅन करून स्टोअर मोजा. मंजूर करणारा फरक व त्याचे मूल्य पाहतो, आणि मंजुरीने खाती दुरुस्त होतात.';

  @override
  String get countsWholeStore => 'संपूर्ण स्टोअर';

  @override
  String get countsWhat => 'काय मोजायचे';

  @override
  String get countsByAll => 'स्टोअरमधील सर्व माल';

  @override
  String get countsByBrand => 'एक ब्रँड';

  @override
  String get countsByCategory => 'एक श्रेणी';

  @override
  String get countsByStyleId => 'एक डिझाइन';

  @override
  String get countsName => 'नाव';

  @override
  String get countsNamePlaceholder => 'उदा. कुर्ता भिंत';

  @override
  String get countsBlind => 'अंध मोजणी (मोजणारे खात्याचे आकडे पाहत नाहीत)';

  @override
  String get countsBlindShort => 'अंध मोजणी';

  @override
  String get countsStart => 'मोजणी सुरू करा';

  @override
  String get countsScanHere => 'बारकोड स्कॅन करा';

  @override
  String get countsAdd => 'जोडा';

  @override
  String get countsScanHint =>
      'प्रत्येक स्कॅन एक नग जोडतो. पाचसाठी 5*बारकोड लिहा, किंवा खालील तक्त्यात संख्या लिहा.';

  @override
  String get countsOutOfScope => 'या मोजणीत नव्हते, जोडले';

  @override
  String get countsStatusCounting => 'मोजणी सुरू आहे';

  @override
  String get countsStatusSubmitted => 'मंजुरीची प्रतीक्षा';

  @override
  String get countsStatusApproved => 'मंजूर, खाती दुरुस्त';

  @override
  String get countsStatusCancelled => 'रद्द';

  @override
  String get countsJournal => 'स्टॉक समायोजन पहा';

  @override
  String get countsPiecesCounted => 'मोजलेले नग';

  @override
  String get countsItemsCounted => 'मोजलेल्या वस्तू';

  @override
  String get countsInBooks => 'खात्यात';

  @override
  String get countsShort => 'कमी (मूल्य)';

  @override
  String get countsExcess => 'जास्त (मूल्य)';

  @override
  String get countsNet => 'निव्वळ फरक';

  @override
  String get countsBlindNote =>
      'अंध मोजणी: सादर केल्यानंतर खात्याचे आकडे दिसतील.';

  @override
  String get countsSubmit => 'मोजणी पूर्ण करा';

  @override
  String get countsReason => 'फरकाचे कारण';

  @override
  String countsApproveAdjust(num n) {
    return 'मंजूर करा आणि $n वस्तू दुरुस्त करा';
  }

  @override
  String get countsApproveNone => 'मंजूर करा (फरक नाही)';

  @override
  String get countsRecount => 'पुन्हा मोजण्यासाठी परत पाठवा';

  @override
  String get countsWaitingApproval => 'मालक किंवा अ‍ॅडमिन फरक मंजूर करतात.';

  @override
  String get countsCancelConfirm =>
      'ही मोजणी रद्द करायची? खात्यात काहीही बदलणार नाही.';

  @override
  String get countsCancel => 'मोजणी रद्द करा';

  @override
  String get countsOnlyDiff => 'फक्त फरक असलेल्या वस्तू दाखवा';

  @override
  String get countsItem => 'वस्तू';

  @override
  String get countsCounted => 'मोजले';

  @override
  String get countsDiff => 'फरक';

  @override
  String get countsValue => 'मूल्य';

  @override
  String get countsNoDiff => 'खात्यापेक्षा काहीही वेगळे नाही.';

  @override
  String get countsNumber => 'मोजणी';

  @override
  String get countsStarted => 'सुरू';

  @override
  String get countsState => 'स्थिती';

  @override
  String get countsNone => 'अजून मोजणी नाही.';

  @override
  String get countsErrorsCountClosed => 'ही मोजणी आता खुली नाही.';

  @override
  String get countsErrorsCountNotSubmitted => 'आधी मोजणी पूर्ण करा.';

  @override
  String get countsErrorsReasonRequired => 'फरकाचे कारण लिहा.';

  @override
  String get countsErrorsUnknownBarcode => 'या बारकोडची कोणतीही वस्तू नाही.';

  @override
  String get countsErrorsNothingToCount =>
      'त्या निवडीशी कोणताही माल जुळत नाही.';

  @override
  String get countsErrorsUnknownWarehouse => 'स्टोअर निवडा.';

  @override
  String get countsErrorsTooManyCodes =>
      'फाइलमध्ये 5,000 पेक्षा जास्त वेगवेगळे बारकोड आहेत. ती विभागून भागांत आयात करा.';

  @override
  String get countsImportTitle => 'स्कॅनर फाइल आयात करा';

  @override
  String get countsImportHelp =>
      'हँडहेल्ड स्कॅनरची टेक्स्ट फाइल: प्रत्येक ओळीत एक बारकोड, किंवा बारकोड आणि संख्या (\"8901234567890,3\"). पुन्हा आलेले बारकोड बेरीज होतात.';

  @override
  String get countsImportMode => 'संख्यांचे काय करायचे';

  @override
  String get countsImportAdd => 'मोजलेल्यात मिळवा';

  @override
  String get countsImportReplace => 'या बारकोडची मोजणी बदला';

  @override
  String get countsImportChoose => 'फाइल निवडा';

  @override
  String get countsImportReading => 'वाचत आहे...';

  @override
  String get countsImportTooBig =>
      'ही फाइल खूप मोठी आहे (2 एमबी पेक्षा जास्त).';

  @override
  String countsImportDone(num matched, String pieces) {
    String _temp0 = intl.Intl.pluralLogic(
      matched,
      locale: localeName,
      other: '$matched माल मोजले',
      one: '$matched माल मोजला',
    );
    return '$_temp0, $pieces नग';
  }

  @override
  String countsImportExtra(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n माल या मोजणीच्या यादीत नव्हते, जोडले.',
      one: '$n माल या मोजणीच्या यादीत नव्हता, जोडला.',
    );
    return '$_temp0';
  }

  @override
  String countsImportUnknown(num n, String list) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n कोड माल नाहीत: $list',
      one: '$n कोड माल नाही: $list',
    );
    return '$_temp0';
  }

  @override
  String countsImportSkipped(num n, String list) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n ओळी वाचता आल्या नाहीत (ओळी $list)',
      one: '$n ओळ वाचता आली नाही (ओळ $list)',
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
    return 'प्रत्येक वस्तूचे प्रमाण आणि मूल्य. मूल्यांकन $method ने.';
  }

  @override
  String get stockMethodAverage => 'चल सरासरी';

  @override
  String get stockMethodFifo => 'FIFO (आधी आले, आधी गेले)';

  @override
  String get stockWarehouse => 'गोदाम';

  @override
  String get stockAllWarehouses => 'सर्व गोदामे';

  @override
  String get stockQty => 'प्रमाण';

  @override
  String get stockRate => 'दर';

  @override
  String get stockValue => 'मूल्य';

  @override
  String get stockTotalValue => 'एकूण स्टॉक मूल्य';

  @override
  String get stockBelowReorder => 'पुन्हा मागणी पातळीखाली';

  @override
  String get stockReorderTitle => 'पुन्हा मागवायच्या वस्तू';

  @override
  String get stockReorderEmpty => 'काहीही पुन्हा मागणी पातळीखाली नाही.';

  @override
  String get stockSuggested => 'सुचवलेली ऑर्डर';

  @override
  String stockLedgerTitle(String item) {
    return 'स्टॉक खतावणी: $item';
  }

  @override
  String get stockIn => 'आवक';

  @override
  String get stockOut => 'जावक';

  @override
  String get stockSourceStockJournal => 'स्टॉक जर्नल';

  @override
  String get stockSourceGrn => 'माल पावती';

  @override
  String get stockSourcePurchaseBill => 'खरेदी बिल';

  @override
  String get stockSourcePurchaseReturn => 'खरेदी परतावा';

  @override
  String get stockNegativeWarning =>
      'एखाद्या वस्तूचा स्टॉक शून्याखाली गेला. खरेदीची नोंद राहिली आहे का ते तपासा.';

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
      'आरंभीचा स्टॉक, प्रत्यक्ष मोजणीनंतरचे समायोजन, गोदामांमधील हस्तांतरण आणि वापर.';

  @override
  String get sjNew => 'नवीन स्टॉक जर्नल';

  @override
  String get sjKindsOpening => 'आरंभीचा स्टॉक';

  @override
  String get sjKindsAdjustment => 'समायोजन';

  @override
  String get sjKindsTransfer => 'हस्तांतरण';

  @override
  String get sjKindsIssue => 'वापर / उपभोग';

  @override
  String get sjKindHintsOpening =>
      'हिशेब सुरू झाले तेव्हा तुमच्याकडे असलेला स्टॉक. प्रमाण आणि किंमत टाका.';

  @override
  String get sjKindHintsAdjustment =>
      'प्रत्यक्ष मोजणीनंतर स्टॉक दुरुस्त करा: प्रमाण वाढवा किंवा कमी करा.';

  @override
  String get sjKindHintsTransfer => 'सध्याच्या किमतीवर गोदामांमध्ये माल हलवा.';

  @override
  String get sjKindHintsIssue =>
      'व्यवसायात वापरलेला माल (नमुने, स्वतःसाठी, उत्पादन).';

  @override
  String get sjDirection => 'वाढवा / कमी करा';

  @override
  String get sjAdd => 'वाढवा';

  @override
  String get sjRemove => 'कमी करा';

  @override
  String get sjToWarehouse => 'या गोदामात';

  @override
  String get sjBatch => 'बॅच';

  @override
  String get sjExpiry => 'मुदत';

  @override
  String get sjPost => 'स्टॉक जर्नल नोंदवा';

  @override
  String get sjErrorsRateRequired => 'आरंभीच्या स्टॉकसाठी किंमत दर टाका.';

  @override
  String get sjErrorsServiceHasNoStock => 'सेवांना स्टॉक नसतो.';

  @override
  String get sjErrorsTransferNeedsTwoWarehouses => 'दोन वेगवेगळी गोदामे निवडा.';

  @override
  String get sjErrorsBatchRequired =>
      'ही वस्तू बॅचनुसार ठेवली जाते: बॅच क्रमांक टाका.';

  @override
  String get sjErrorsQtyMustBePositive => 'प्रमाण शून्यापेक्षा जास्त असावे.';

  @override
  String get purchaseSupplier => 'पुरवठादार';

  @override
  String get purchaseChooseSupplier => 'पुरवठादार निवडा…';

  @override
  String get purchaseItem => 'वस्तू';

  @override
  String get purchaseChooseItem => 'वस्तू निवडा…';

  @override
  String get purchaseQty => 'प्रमाण';

  @override
  String get purchaseRate => 'दर';

  @override
  String get purchaseDiscount => 'सूट';

  @override
  String get purchaseGst => 'जीएसटी %';

  @override
  String get purchaseAmount => 'रक्कम';

  @override
  String get purchaseTaxable => 'करपात्र मूल्य';

  @override
  String get purchaseTotal => 'एकूण';

  @override
  String get purchaseStatus => 'स्थिती';

  @override
  String get purchaseStatusesOpen => 'खुली';

  @override
  String get purchaseStatusesPartial => 'अंशतः आली';

  @override
  String get purchaseStatusesReceived => 'आली';

  @override
  String get purchaseStatusesClosed => 'बंद';

  @override
  String get purchaseStatusesCancelled => 'रद्द';

  @override
  String get purchaseStatusesPosted => 'नोंदवले';

  @override
  String get purchaseStatusesBilled => 'बिल झाले';

  @override
  String get purchaseOrdersTitle => 'खरेदी ऑर्डर';

  @override
  String get purchaseOrdersSubtitle =>
      'तुम्ही पुरवठादारांकडे काय मागवले आणि किती आले.';

  @override
  String get purchaseOrdersNew => 'नवीन खरेदी ऑर्डर';

  @override
  String get purchaseOrdersExpectedOn => 'अपेक्षित तारीख';

  @override
  String get purchaseOrdersOrdered => 'मागवले';

  @override
  String get purchaseOrdersReceived => 'आले';

  @override
  String get purchaseOrdersBilled => 'बिल झाले';

  @override
  String get purchaseOrdersReceive => 'माल स्वीकारा';

  @override
  String get purchaseOrdersBill => 'बिल नोंदवा';

  @override
  String get purchaseOrdersClose => 'ऑर्डर बंद करा';

  @override
  String get purchaseReceiptsTitle => 'इनवर्ड चलन';

  @override
  String get purchaseReceiptsSubtitle =>
      'आलेला माल (जीआरएन). पावतीवर स्टॉक वाढतो; बिल नंतर येते.';

  @override
  String get purchaseReceiptsNew => 'नवे इनवर्ड चलन';

  @override
  String get purchaseReceiptsChallan => 'पुरवठादाराचा चलन क्र.';

  @override
  String get purchaseReceiptsBill => 'बिल नोंदवा';

  @override
  String purchaseReceiptsFromOrder(String number) {
    return 'ऑर्डर $number विरुद्ध';
  }

  @override
  String get purchaseBillsTitle => 'खरेदी बिले';

  @override
  String get purchaseBillsSubtitle =>
      'पुरवठादारांची बीजके. प्रत्येक बिल खरेदी, इनपुट जीएसटी आणि पुरवठादाराच्या खात्यात नोंदवले जाते.';

  @override
  String get purchaseBillsNew => 'नवीन खरेदी बिल';

  @override
  String get purchaseBillsInvoiceNo => 'पुरवठादाराचा बीजक क्र.';

  @override
  String get purchaseBillsInvoiceDate => 'पुरवठादाराच्या बीजकाची तारीख';

  @override
  String get purchaseBillsPostingDate => 'नोंदीची तारीख';

  @override
  String get purchaseBillsDueOn => 'देय तारीख';

  @override
  String get purchaseBillsReverseCharge => 'रिव्हर्स चार्ज (कर आम्ही भरतो)';

  @override
  String get purchaseBillsReturn => 'माल परत करा';

  @override
  String get purchaseBillsReturned => 'परत केले';

  @override
  String get purchaseBillsPost => 'बिल नोंदवा';

  @override
  String purchaseBillsRateWarning(String line) {
    return 'ओळ $line वर बिलाचा दर माल पावतीपेक्षा वेगळा आहे. स्टॉक पावतीच्या दरानेच राहतो.';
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
  String get purchaseReturnsTitle => 'खरेदी परतावा';

  @override
  String get purchaseReturnsSubtitle =>
      'पुरवठादारांना परत पाठवलेला माल (डेबिट नोट).';

  @override
  String get purchaseReturnsNew => 'माल परत करा';

  @override
  String get purchaseReturnsReason => 'कारण';

  @override
  String get purchaseReturnsPost => 'डेबिट नोट नोंदवा';

  @override
  String purchaseReturnsBillNo(String number) {
    return 'बिल $number विरुद्ध';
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
      'विविध घेणेकरी (Sundry Creditors) खालील खाते निवडा.';

  @override
  String get purchaseErrorsUnknownSupplier => 'पुरवठादार निवडा.';

  @override
  String get purchaseErrorsOverReceipt => 'हे ऑर्डरवरील बाकीपेक्षा जास्त आहे.';

  @override
  String get purchaseErrorsOverBilling =>
      'हे आलेल्या आणि अजून बिल न झालेल्या मालापेक्षा जास्त आहे.';

  @override
  String get purchaseErrorsOverReturn =>
      'हे बिल झालेल्या आणि अजून परत न केलेल्या मालापेक्षा जास्त आहे.';

  @override
  String get purchaseErrorsDuplicateSupplierInvoice =>
      'हे पुरवठादार बीजक आधीच नोंदवले आहे.';

  @override
  String get purchaseErrorsBillHasReturns =>
      'आधी या बिलाविरुद्धचे परतावे रद्द करा.';

  @override
  String get purchaseErrorsReceiptIsBilled =>
      'या पावतीचे बिल झाले आहे; आधी बिल रद्द करा.';

  @override
  String get purchaseErrorsOrderHasReceipts =>
      'या ऑर्डरविरुद्ध माल आला आहे; ती बंद करा.';

  @override
  String get purchaseErrorsOrderNotOpen => 'ही ऑर्डर बंद आहे.';

  @override
  String get purchaseErrorsInvoiceAfterPostingDate =>
      'पुरवठादाराच्या बीजकाची तारीख नोंदीच्या तारखेनंतरची असू शकत नाही.';

  @override
  String get purchaseErrorsNoLines => 'किमान एक ओळ जोडा.';

  @override
  String get purchaseErrorsItemArchived => 'एखादी वस्तू संग्रहित आहे.';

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
  String get purchaseReadButton => 'बिल वाचा';

  @override
  String get purchaseReadHint =>
      'पुरवठादाराच्या बिलाचा फोटो किंवा PDF: फॉर्म भरला जाईल, तुम्ही तपासा.';

  @override
  String get purchaseReadReading => 'बिल वाचत आहे…';

  @override
  String get purchaseReadDone =>
      'बिलावरून भरले. जतन करण्यापूर्वी प्रत्येक ओळ तपासा.';

  @override
  String purchaseReadUnmatched(String items) {
    return 'यांची वस्तू निवडा: $items.';
  }

  @override
  String get purchaseReadDemo => 'आपोआप वाचणे सुरू केलेले नाही; कृपया बिल भरा.';

  @override
  String get purchaseReadNone => 'हे बिल वाचता आले नाही; कृपया भरा.';

  @override
  String get inventorySettingsTitle => 'मालाची सेटिंग्ज';

  @override
  String get inventorySettingsValuation => 'स्टॉक मूल्यांकन पद्धत';

  @override
  String get inventorySettingsValuationHint =>
      'वापरलेल्या आणि शिल्लक स्टॉकचे मूल्य कसे काढायचे. बदलल्यास सर्व स्टॉकचे सुरुवातीपासून पुन्हा मूल्यांकन होते.';

  @override
  String get inventorySettingsWarehouses => 'गोदामे';

  @override
  String get inventorySettingsAddWarehouse => 'गोदाम जोडा';

  @override
  String get inventorySettingsWarehouseName => 'गोदामाचे नाव';

  @override
  String get inventorySettingsDefault => 'मुख्य';

  @override
  String get inventorySettingsNameTaken => 'या नावाचे गोदाम आधीच आहे.';

  @override
  String get salesCustomer => 'ग्राहक';

  @override
  String get salesChooseCustomer => 'ग्राहक निवडा…';

  @override
  String get salesPlaceOfSupply => 'पुरवठ्याचे ठिकाण';

  @override
  String get salesExport => 'निर्यात';

  @override
  String get salesSez => 'एसईझेड ग्राहक';

  @override
  String get salesLut => 'एलयूटी अंतर्गत (कराशिवाय)';

  @override
  String get salesStatusesDelivered => 'पोहोचवले';

  @override
  String get salesStatusesInvoiced => 'बीजक झाले';

  @override
  String get salesStatusesAccepted => 'स्वीकारले';

  @override
  String get salesStatusesDeclined => 'नाकारले';

  @override
  String get salesStatusesConverted => 'रूपांतरित';

  @override
  String get salesStatusesExpired => 'मुदत संपली';

  @override
  String get salesOrdersTitle => 'विक्री ऑर्डर';

  @override
  String get salesOrdersSubtitle => 'ग्राहकांनी काय मागवले आणि किती गेले.';

  @override
  String get salesOrdersNew => 'नवीन विक्री ऑर्डर';

  @override
  String get salesOrdersDeliverBy => 'पोहोचवण्याची तारीख';

  @override
  String get salesOrdersCustomerRef => 'ग्राहकाचा पीओ क्र.';

  @override
  String get salesOrdersOrdered => 'मागवले';

  @override
  String get salesOrdersDelivered => 'पोहोचवले';

  @override
  String get salesOrdersInvoiced => 'बीजक झाले';

  @override
  String get salesOrdersDeliver => 'माल पोहोचवा';

  @override
  String get salesOrdersInvoice => 'बीजक तयार करा';

  @override
  String get salesOrdersClose => 'ऑर्डर बंद करा';

  @override
  String get salesDeliveriesPackOverride => 'Send before packing';

  @override
  String get salesDeliveriesPackOverrideReason =>
      'Why is it going out before it is packed?';

  @override
  String get salesDeliveriesTitle => 'डिलिव्हरी चलन';

  @override
  String get salesDeliveriesSubtitle =>
      'बीजकापूर्वी (किंवा बीजकाशिवाय) पाठवलेला माल. डिलिव्हरीवर स्टॉक कमी होतो.';

  @override
  String get salesDeliveriesNew => 'नवीन डिलिव्हरी चलन';

  @override
  String get salesDeliveriesInvoice => 'बीजक तयार करा';

  @override
  String salesDeliveriesFromOrder(String number) {
    return 'ऑर्डर $number विरुद्ध';
  }

  @override
  String get salesDeliveriesReason => 'कारण';

  @override
  String get salesDeliveriesValue => 'मूल्य';

  @override
  String get salesDeliveriesTransporter => 'वाहतूकदार';

  @override
  String get salesDeliveriesVehicleNo => 'वाहन क्र.';

  @override
  String get salesDeliveriesPrint => 'चलन छापा (3 प्रती)';

  @override
  String salesDeliveriesInvoiceBy(String date) {
    return '$date पर्यंत इनव्हॉइस';
  }

  @override
  String salesDeliveriesReturnsMade(num count, String dates) {
    return 'माल $count वेळा परत आला: $dates';
  }

  @override
  String get salesDeliveriesTakeBack => 'माल परत घ्या';

  @override
  String get salesDeliveriesStillOut => 'अजून बाहेर';

  @override
  String get salesDeliveriesCameBack => 'परत आला';

  @override
  String get salesDeliveriesSaveReturn => 'परतावा जतन करा';

  @override
  String get salesDeliveriesNewApproval => 'नवीन मंजुरी मेमो';

  @override
  String get salesDeliveriesReasonsSupply => 'पुरवठा, इनव्हॉइस नंतर';

  @override
  String get salesDeliveriesReasonsApproval => 'मंजुरीवर विक्री';

  @override
  String get salesDeliveriesReasonsJobWork => 'जॉब वर्क';

  @override
  String get salesDeliveriesReasonsNotSupply =>
      'पुरवठा नाही (स्वतःचा वापर, दुरुस्ती)';

  @override
  String get salesDeliveriesReasonsLots => 'हप्त्यांत पुरवठा';

  @override
  String get salesDeliveriesReasonsExhibition => 'प्रदर्शन किंवा जत्रा';

  @override
  String get salesDeliveriesReasonsOther => 'इतर';

  @override
  String get salesDeliveriesReasonsSample => 'सॅम्पल';

  @override
  String get salesDeliveriesReasonHintsSupply => 'माल विकला; कर इनव्हॉइस नंतर.';

  @override
  String get salesDeliveriesReasonHintsApproval =>
      'ग्राहक विकले जाईल ते ठेवतो. सहा महिन्यांत इनव्हॉइस करा किंवा माल परत घ्या.';

  @override
  String get salesDeliveriesReasonHintsJobWork =>
      'प्रक्रियेसाठी पाठवला; माल परत येईल.';

  @override
  String get salesDeliveriesReasonHintsNotSupply =>
      'विक्रीशिवाय माल जातो, म्हणून कर दाखवला जात नाही.';

  @override
  String get salesDeliveriesReasonHintsLots => 'एक पुरवठा अनेक हप्त्यांत.';

  @override
  String get salesDeliveriesReasonHintsExhibition =>
      'प्रदर्शनात दाखवला; न विकलेला माल परत येईल.';

  @override
  String get salesDeliveriesReasonHintsOther => 'मालाची इतर कोणतीही हालचाल.';

  @override
  String get salesDeliveriesReasonHintsSample =>
      'दाखवण्यासाठी किंवा वापरून पाहण्यासाठी पाठवले; विक्री नाही, म्हणून कर दिसत नाही. न ठेवलेले नग परताव्यावर परत येतात.';

  @override
  String get salesInvoicesTitle => 'विक्री बीजके';

  @override
  String get salesInvoicesSubtitle =>
      'कर बीजके. प्रत्येक बीजक विक्री, आउटपुट जीएसटी आणि ग्राहकाच्या खात्यात नोंदवले जाते.';

  @override
  String get salesInvoicesNew => 'नवीन बीजक';

  @override
  String get salesInvoicesDueOn => 'देय तारीख';

  @override
  String get salesInvoicesPost => 'बीजक जतन करा';

  @override
  String get salesInvoicesPrint => 'छापा';

  @override
  String get salesInvoicesCreditNote => 'क्रेडिट नोट / परतावा';

  @override
  String get salesInvoicesReturned => 'परत आले';

  @override
  String salesInvoicesWarningsCreditLimitExceeded(String detail) {
    return 'यामुळे ग्राहक उधारी मर्यादेपलीकडे जातो ($detail बाकी).';
  }

  @override
  String salesInvoicesWarningsEwayBillRequired(String detail) {
    return '$detail चा माल: हलवण्यापूर्वी ई-वे बिल आवश्यक.';
  }

  @override
  String salesInvoicesWarningsMissingHsn(String lineNo) {
    return 'ओळ $lineNo ला एचएसएन कोड नाही; कर बीजकावर तो आवश्यक आहे.';
  }

  @override
  String get salesInvoicesWarningsNegativeStock =>
      'काही स्टॉक शून्याखाली गेला. खरेदीची नोंद राहिली आहे का ते तपासा.';

  @override
  String salesInvoicesWarningsOverdueBills(String days) {
    return 'या ग्राहकाचे एक बिल $days दिवस थकीत आहे.';
  }

  @override
  String get salesInvoicesPackingSlip => 'Packing slip';

  @override
  String get salesCreditNotesTitle => 'क्रेडिट नोट';

  @override
  String get salesCreditNotesSubtitle =>
      'विक्री परतावा आणि विक्रीनंतरची किंमत कपात.';

  @override
  String get salesCreditNotesNew => 'क्रेडिट नोट';

  @override
  String get salesCreditNotesReason => 'कारण';

  @override
  String get salesCreditNotesGoodsReturned => 'माल स्टॉकमध्ये परत आला';

  @override
  String get salesCreditNotesPriceReduction => 'फक्त किंमत कपात (माल परत नाही)';

  @override
  String get salesCreditNotesCreditRate => 'प्रति एकक क्रेडिट';

  @override
  String get salesCreditNotesPost => 'क्रेडिट नोट नोंदवा';

  @override
  String salesCreditNotesAgainstInvoice(String number) {
    return 'बीजक $number विरुद्ध';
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
      'विविध देणेकरी (Sundry Debtors) खालील खाते निवडा.';

  @override
  String get salesErrorsUnknownCustomer => 'ग्राहक निवडा.';

  @override
  String get salesErrorsOverDelivery => 'हे ऑर्डरवरील बाकीपेक्षा जास्त आहे.';

  @override
  String get salesErrorsOverInvoicing =>
      'हे पोहोचवलेल्या आणि अजून बीजक न झालेल्या मालापेक्षा जास्त आहे.';

  @override
  String get salesErrorsOverReturn => 'बाहेर आहे त्यापेक्षा जास्त परत येत आहे.';

  @override
  String get salesErrorsInvoiceHasCreditNotes =>
      'आधी या बीजकाविरुद्धच्या क्रेडिट नोट रद्द करा.';

  @override
  String get salesErrorsDeliveryIsInvoiced =>
      'या चलनाचे बीजक झाले आहे; आधी बीजक रद्द करा.';

  @override
  String get salesErrorsOrderHasDeliveries =>
      'या ऑर्डरविरुद्ध माल गेला आहे; ती बंद करा.';

  @override
  String get salesErrorsCancelIrnFirst => 'आधी ई-इनव्हॉइस (आयआरएन) रद्द करा.';

  @override
  String get salesErrorsCreditAboveInvoiceRate =>
      'क्रेडिट बीजकाच्या दरापेक्षा जास्त असू शकत नाही.';

  @override
  String get salesErrorsRateRequired => 'प्रति एकक क्रेडिट टाका.';

  @override
  String get salesErrorsQuotationNotOpen =>
      'हे कोटेशन आधीच रूपांतरित किंवा बंद झाले आहे.';

  @override
  String get salesErrorsQuotationConverted =>
      'हे कोटेशन रूपांतरित झाले आहे; आधी त्यावरून बनवलेली ऑर्डर किंवा बीजक रद्द करा.';

  @override
  String get salesErrorsQuotationCustomerMismatch =>
      'हे कोटेशन वेगळ्या ग्राहकासाठी आहे.';

  @override
  String get salesErrorsValidUntilBeforeDate =>
      '“पर्यंत वैध” कोटेशनच्या तारखेपूर्वीचे असू शकत नाही.';

  @override
  String get salesErrorsCancelEwbFirst => 'आधी ई-वे बिल रद्द करा.';

  @override
  String get salesErrorsGstr1FiledForPeriod =>
      'या महिन्याचा GSTR-1 आधीच भरला आहे. चालू महिन्याची तारीख द्या, किंवा जीएसटी पोर्टलवर सुधारणा करा.';

  @override
  String get salesErrorsAdvanceMoreThanTotal =>
      'आगाऊ रक्कम एकूणपेक्षा जास्त असू शकत नाही.';

  @override
  String get salesErrorsDeliveryHasReturns =>
      'या चलनावर माल परत आला आहे, त्यामुळे रद्द करता येत नाही.';

  @override
  String get salesErrorsReturnBeforeChallan =>
      'परताव्याची तारीख चलनाच्या तारखेपूर्वी आहे.';

  @override
  String get salesErrorsDeliveryCancelled => 'हे चलन रद्द आहे.';

  @override
  String get salesErrorsUnknownDeliveryLine => 'ही ओळ या चलनावर नाही.';

  @override
  String get salesErrorsCreditBlocked =>
      'ही विक्री ग्राहकाला क्रेडिट मर्यादेपलीकडे नेते आणि त्यांचे खाते ब्लॉकवर आहे.';

  @override
  String get salesErrorsOverdueBlocked =>
      'या ग्राहकाचे एक बिल परवानगीपेक्षा जास्त काळ थकीत आहे आणि त्यांचे खाते ब्लॉकवर आहे.';

  @override
  String get salesErrorsOverrideNotAllowed =>
      'फक्त मालक किंवा अॅडमिन क्रेडिट ब्लॉक ओलांडू शकतात.';

  @override
  String get salesErrorsNotAnAgent =>
      'दलाल किंवा एजंट म्हणून खूण केलेले खाते निवडा.';

  @override
  String get salesErrorsUnknownSalesman =>
      'तुमच्या कर्मचाऱ्यांमधून सेल्समन निवडा.';

  @override
  String get salesErrorsUnknownOrder => 'ती ऑर्डर सापडली नाही.';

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
      'ग्राहकांसाठी किमतीचे प्रस्ताव. रूपांतरित होईपर्यंत स्टॉक किंवा हिशेबावर परिणाम नाही.';

  @override
  String get salesQuotationsNew => 'नवीन कोटेशन';

  @override
  String get salesQuotationsSave => 'कोटेशन जतन करा';

  @override
  String get salesQuotationsValidUntil => 'पर्यंत वैध';

  @override
  String get salesQuotationsToOrder => 'ऑर्डरमध्ये रूपांतर करा';

  @override
  String get salesQuotationsToInvoice => 'बीजकात रूपांतर करा';

  @override
  String get salesQuotationsAccept => 'स्वीकारले म्हणून चिन्हांकित करा';

  @override
  String get salesQuotationsDecline => 'नाकारले म्हणून चिन्हांकित करा';

  @override
  String get salesQuotationsPrint => 'छापा / PDF';

  @override
  String salesQuotationsConvertedTo(String kind) {
    String _temp0 = intl.Intl.selectLogic(kind, {
      'order': 'ऑर्डरमध्ये',
      'other': 'बीजकात',
    });
    return '$_temp0 रूपांतरित';
  }

  @override
  String salesQuotationsFromQuotation(String number) {
    return 'कोटेशन $number वरून';
  }

  @override
  String get salesQuotationsTerms => 'अटी';

  @override
  String get salesProformasTitle => 'प्रोफॉर्मा इनव्हॉइस';

  @override
  String get salesProformasSubtitle =>
      'माल पाठवण्यापूर्वी पेमेंट किंवा आगाऊ रक्कम मागा. इनव्हॉइसपर्यंत कर किंवा स्टॉकवर परिणाम नाही.';

  @override
  String get salesProformasNew => 'नवीन प्रोफॉर्मा इनव्हॉइस';

  @override
  String get salesProformasSave => 'प्रोफॉर्मा जतन करा';

  @override
  String get salesProformasAdvanceDue => 'मागितलेली आगाऊ रक्कम';

  @override
  String get salesProformasAdvanceHint => 'पूर्ण रक्कम मागण्यासाठी रिकामे ठेवा';

  @override
  String get salesApprovalsTitle => 'मंजुरीवरील माल';

  @override
  String get salesApprovalsSubtitle =>
      'ज्यांचा माल अजून ग्राहकाकडे आहे असे मंजुरी मेमो. न विकलेला माल परत घ्या; बाकीचे सहा महिन्यांत इनव्हॉइस करा.';

  @override
  String salesApprovalsSummary(num count, String value) {
    return '$count मेमो उघडे, मूल्य $value';
  }

  @override
  String get salesApprovalsDaysOut => 'बाहेरचे दिवस';

  @override
  String salesApprovalsDaysLeft(num days) {
    return '$days दिवस बाकी';
  }

  @override
  String get salesApprovalsEmpty => 'मंजुरीवर कोणताही माल बाहेर नाही.';

  @override
  String get salesOverrideCredit => 'परवानगी देऊन जतन करा';

  @override
  String get salesSamplesTitle => 'बाहेर गेलेले सॅम्पल';

  @override
  String get salesSamplesSubtitle =>
      'पक्षांना पाठवलेले पण अजून परत न आलेले सॅम्पल. ही विक्री नाही आणि यावर कर नाही. जे ठेवले जात नाही ते परत घ्या.';

  @override
  String salesSamplesSummary(num count, String pieces) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count चलन',
      one: '$count चलन',
    );
    return '$_temp0 मध्ये $pieces नग अजून बाहेर';
  }

  @override
  String get salesSamplesNew => 'नवीन सॅम्पल चलन';

  @override
  String get salesSamplesEmpty => 'कोणतेही सॅम्पल बाहेर नाही.';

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
  String get einvoiceTitle => 'ई-इनव्हॉइस';

  @override
  String get einvoiceStatusNotRequired => 'आवश्यक नाही';

  @override
  String get einvoiceStatusPending => 'आयआरएन प्रलंबित';

  @override
  String get einvoiceStatusGenerated => 'आयआरएन तयार';

  @override
  String get einvoiceStatusCancelled => 'आयआरएन रद्द';

  @override
  String get einvoiceStatusFailed => 'आयआरएन अयशस्वी';

  @override
  String get einvoiceGenerate => 'आयआरएन तयार करा';

  @override
  String get einvoiceCancel => 'आयआरएन रद्द करा';

  @override
  String get einvoiceCancelHint =>
      'आयआरएन तयार झाल्यापासून 24 तासांतच रद्द करता येतो.';

  @override
  String get einvoiceReasons1 => 'दुहेरी';

  @override
  String get einvoiceReasons2 => 'नोंदीतील चूक';

  @override
  String get einvoiceReasons3 => 'ऑर्डर रद्द';

  @override
  String get einvoiceReasons4 => 'इतर';

  @override
  String get einvoiceRemark => 'शेरा';

  @override
  String get einvoiceIrn => 'आयआरएन';

  @override
  String get einvoiceAckNo => 'पोच क्र.';

  @override
  String get einvoiceAckDate => 'पोच तारीख';

  @override
  String get einvoiceSimulator =>
      'चाचणी मोड: जीएसटी प्रदाता जोडेपर्यंत आयआरएन अंगभूत सिम्युलेटरकडून येतात.';

  @override
  String get einvoiceErrorsEinvoiceBuyerGstinRequired =>
      'ग्राहकाचा जीएसटीआयएन नाही; ई-इनव्हॉइस फक्त नोंदणीकृत खरेदीदार आणि निर्यातीसाठी आहेत.';

  @override
  String get einvoiceErrorsEinvoiceInvalidDocNumber =>
      'हा बीजक क्रमांक आयआरपीसाठी वैध नाही.';

  @override
  String get einvoiceErrorsEinvoiceInvalidPincode =>
      'ग्राहक आणि तुमच्या शाखेचा वैध पिन कोड जोडा.';

  @override
  String get einvoiceErrorsEinvoiceAddressRequired =>
      'ग्राहक आणि तुमच्या शाखेचे पत्ते जोडा.';

  @override
  String get einvoiceErrorsEinvoiceInvalidHsn =>
      'प्रत्येक वस्तूला एचएसएन कोड हवा.';

  @override
  String get einvoiceErrorsEinvoiceTotalsMismatch => 'बेरजा जुळत नाहीत.';

  @override
  String get einvoiceErrorsBranchGstinRequired =>
      'आधी तुमच्या शाखेचा जीएसटीआयएन जोडा.';

  @override
  String get einvoiceErrorsDuplicateIrn => 'आयआरपीकडे हे बीजक आधीच आहे.';

  @override
  String get einvoiceErrorsIrnCancelWindowPassed =>
      'हा आयआरएन रद्द करण्याचे 24 तास उलटले. त्याऐवजी क्रेडिट नोट द्या.';

  @override
  String get einvoiceErrorsIrnAlreadyGenerated => 'आयआरएन आधीच तयार झाला आहे.';

  @override
  String get einvoiceErrorsCancelEwbFirst => 'आधी ई-वे बिल रद्द करा.';

  @override
  String get einvoiceErrorsProviderOutcomeUncertain =>
      'The provider may have accepted this request. Sending again is blocked. Check the submission review list and verify the provider status.';

  @override
  String get einvoiceErrorsProviderResourceAlreadyAccepted =>
      'The provider already accepted a different version of this operation. Reconcile its reference before trying another submission.';

  @override
  String get ewbTitle => 'ई-वे बिल';

  @override
  String get ewbGenerate => 'ई-वे बिल तयार करा';

  @override
  String get ewbVehicleNo => 'वाहन क्र.';

  @override
  String get ewbDistance => 'अंतर (किमी)';

  @override
  String get ewbNumber => 'ईडब्ल्यूबी क्र.';

  @override
  String get ewbValidUpto => 'पर्यंत वैध';

  @override
  String get ewbErrorsInvalidVehicleNo =>
      'हा वाहन क्रमांक वाटत नाही (उदा. MH12AB1234).';

  @override
  String get ewbErrorsInvalidDistance => 'अंतर किमीमध्ये टाका.';

  @override
  String get ewbErrorsEwbExtensionWindow =>
      'ई-वे बिलाची मुदत संपण्यापूर्वी 8 तास ते संपल्यानंतर 8 तासांतच वाढवता येते.';

  @override
  String get ewbErrorsEwbCancelWindowPassed =>
      'हे ई-वे बिल रद्द करण्याचे 24 तास उलटले.';

  @override
  String get ewbErrorsEwbExpired => 'या ई-वे बिलाची मुदत संपली; मुदत वाढवा.';

  @override
  String get ewbErrorsNoActiveEwb => 'या बीजकावर सक्रिय ई-वे बिल नाही.';

  @override
  String get ewbErrorsEwbAlreadyGenerated =>
      'या बीजकावर ई-वे बिल आधीच सक्रिय आहे.';

  @override
  String get ewbErrorsInvalidPincode => '6 अंकी पिन कोड टाका.';

  @override
  String get ewbErrorsProviderOutcomeUncertain =>
      'The provider may have accepted this request. Sending again is blocked. Check the submission review list and verify the provider status.';

  @override
  String get ewbErrorsProviderResourceAlreadyAccepted =>
      'The provider already accepted a different version of this operation. Reconcile its reference before trying another submission.';

  @override
  String get ewbStatusActive => 'सक्रिय';

  @override
  String get ewbStatusCancelled => 'रद्द';

  @override
  String get ewbChangeVehicle => 'वाहन बदला';

  @override
  String get ewbExtend => 'मुदत वाढवा';

  @override
  String get ewbCancel => 'ई-वे बिल रद्द करा';

  @override
  String get ewbNewVehicle => 'नवीन वाहन क्र.';

  @override
  String get ewbCurrentPlace => 'सध्याचे ठिकाण';

  @override
  String get ewbCurrentPincode => 'सध्याचा पिन कोड';

  @override
  String get ewbRemainingKm => 'उरलेले अंतर (किमी)';

  @override
  String get ewbReason => 'कारण';

  @override
  String get ewbRemark => 'शेरा';

  @override
  String get ewbSave => 'जतन करा';

  @override
  String get ewbExtendHint =>
      'ई-वे बिलाची मुदत संपण्यापूर्वी 8 तास ते संपल्यानंतर 8 तासांपर्यंत परवानगी.';

  @override
  String get ewbCancelHint =>
      'तयार झाल्यापासून 24 तासांत, माल हलला नसल्यास परवानगी.';

  @override
  String ewbCancelledNote(String number) {
    return 'ई-वे बिल $number रद्द झाले. तुम्ही नवीन तयार करू शकता.';
  }

  @override
  String get ewbVehicleReasons1 => 'वाहन बिघाड';

  @override
  String get ewbVehicleReasons2 => 'मालवाहतूक बदल';

  @override
  String get ewbVehicleReasons3 => 'इतर';

  @override
  String get ewbVehicleReasons4 => 'पहिल्यांदा';

  @override
  String get ewbExtendReasons1 => 'नैसर्गिक आपत्ती';

  @override
  String get ewbExtendReasons2 => 'कायदा व सुव्यवस्था';

  @override
  String get ewbExtendReasons4 => 'मालवाहतूक बदल';

  @override
  String get ewbExtendReasons5 => 'अपघात';

  @override
  String get ewbExtendReasons99 => 'इतर';

  @override
  String get ewbCancelReasons1 => 'दुहेरी';

  @override
  String get ewbCancelReasons2 => 'ऑर्डर रद्द';

  @override
  String get ewbCancelReasons3 => 'नोंदीतील चूक';

  @override
  String get ewbCancelReasons4 => 'इतर';

  @override
  String get ewbPrint => 'Print e-way bill';

  @override
  String get printTaxInvoice => 'कर बीजक';

  @override
  String get printCreditNote => 'क्रेडिट नोट';

  @override
  String get printOriginal => 'प्राप्तकर्त्यासाठी मूळ प्रत';

  @override
  String get printBillTo => 'बिल यांना';

  @override
  String get printShipTo => 'माल यांना';

  @override
  String get printInvoiceNo => 'बीजक क्र.';

  @override
  String get printInvoiceDate => 'बीजक तारीख';

  @override
  String get printSno => '#';

  @override
  String get printHsn => 'एचएसएन/एसएसी';

  @override
  String get printTaxSummary => 'कर सारांश';

  @override
  String get printRate => 'दर';

  @override
  String get printAmountInWords => 'रक्कम अक्षरी';

  @override
  String get printBank => 'बँक तपशील';

  @override
  String get printTerms => 'अटी व शर्ती';

  @override
  String printForCompany(String company) {
    return '$company करिता';
  }

  @override
  String get printSignatory => 'अधिकृत स्वाक्षरीकर्ता';

  @override
  String get printComputerGenerated => 'हे संगणकाद्वारे तयार केलेले बीजक आहे.';

  @override
  String get printReverseCharge => 'रिव्हर्स चार्जवर देय कर';

  @override
  String get printExportLut =>
      'आयजीएसटी न भरता एलयूटी अंतर्गत निर्यातीसाठीचा पुरवठा';

  @override
  String get printQuotation => 'कोटेशन';

  @override
  String get printQuotationNo => 'कोटेशन क्र.';

  @override
  String get printQuotationDate => 'कोटेशन तारीख';

  @override
  String get printQuotedTo => 'यांना कोटेशन';

  @override
  String get printComputerGeneratedQuote =>
      'हे संगणकाद्वारे तयार केलेले कोटेशन आहे. दिलेल्या तारखेपर्यंत किमती वैध आहेत.';

  @override
  String get printProforma => 'प्रोफॉर्मा इनव्हॉइस';

  @override
  String get printProformaNo => 'प्रोफॉर्मा क्र.';

  @override
  String get printProformaDate => 'प्रोफॉर्मा तारीख';

  @override
  String get printComputerGeneratedProforma =>
      'हे प्रोफॉर्मा इनव्हॉइस आहे, कर इनव्हॉइस नाही. पुरवठ्यावर कर इनव्हॉइस दिले जाईल.';

  @override
  String get printDeliveryChallan => 'डिलिव्हरी चलन';

  @override
  String get printApprovalMemo => 'मंजुरी मेमो';

  @override
  String get printCopyConsignee => 'मूळ प्रत प्राप्तकर्त्यासाठी';

  @override
  String get printCopyTransporter => 'दुसरी प्रत वाहतूकदारासाठी';

  @override
  String get printCopyConsignor => 'तिसरी प्रत पाठवणाऱ्यासाठी';

  @override
  String get printConsignee => 'प्राप्तकर्ता';

  @override
  String get printChallanNo => 'चलन क्र.';

  @override
  String get printChallanDate => 'चलन तारीख';

  @override
  String get printInvoiceBy => 'इनव्हॉइसची अंतिम तारीख';

  @override
  String get printValue => 'मूल्य';

  @override
  String get printNotASupply =>
      'माल पुरवठ्याव्यतिरिक्त कारणासाठी पाठवला. या चलनावर कर नाही.';

  @override
  String get printReceivedBy => 'स्वीकारणारा';

  @override
  String get printSignatureAndDate => 'सही आणि तारीख';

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
  String get outstandingReceivablesTitle => 'येणे बाकी';

  @override
  String get outstandingReceivablesSubtitle =>
      'ग्राहकांकडून येणे, वयानुसार. पावत्या आधी सर्वात जुनी बिले भरतात.';

  @override
  String get outstandingPayablesTitle => 'देणे बाकी';

  @override
  String get outstandingPayablesSubtitle =>
      'पुरवठादारांना देणे, वयानुसार. भरणा आधी सर्वात जुनी बिले भरतो.';

  @override
  String get outstandingParty => 'पक्ष';

  @override
  String get outstandingBalance => 'शिल्लक';

  @override
  String get outstandingNotDue => 'अजून देय नाही';

  @override
  String get outstandingD030 => '1-30 दिवस';

  @override
  String get outstandingD3160 => '31-60 दिवस';

  @override
  String get outstandingD6190 => '61-90 दिवस';

  @override
  String get outstandingAdvance => 'आगाऊ';

  @override
  String get outstandingOpenItems => 'खुली बिले';

  @override
  String outstandingOverdue(num days) {
    String _temp0 = intl.Intl.pluralLogic(
      days,
      locale: localeName,
      other: '$days दिवस थकीत',
      one: '$days दिवस थकीत',
      zero: 'देय',
    );
    return '$_temp0';
  }

  @override
  String get outstandingNone => 'काहीही बाकी नाही.';

  @override
  String get outstandingD91180 => '91 ते 180 दिवस';

  @override
  String get outstandingD180plus => '180 दिवसांपेक्षा जास्त';

  @override
  String get returnsTitle => 'जीएसटी रिटर्न';

  @override
  String get returnsSubtitle =>
      'तुमच्या बीजक आणि बिलांमधून तयार केलेले GSTR-1 आणि GSTR-3B.';

  @override
  String get returnsPeriod => 'कर कालावधी';

  @override
  String get returnsGstr1 => 'GSTR-1';

  @override
  String get returnsGstr3b => 'GSTR-3B';

  @override
  String get returnsDownload => 'JSON डाउनलोड करा';

  @override
  String get returnsSection => 'विभाग';

  @override
  String get returnsCount => 'बीजके';

  @override
  String get returnsTaxable => 'करपात्र मूल्य';

  @override
  String get returnsTax => 'कर';

  @override
  String get returnsB2b => 'B2B: नोंदणीकृत ग्राहक';

  @override
  String get returnsB2cl => 'B2C मोठे: इतर राज्य, ₹1 लाखापेक्षा जास्त';

  @override
  String get returnsB2cs => 'B2C लहान';

  @override
  String get returnsExp => 'निर्यात';

  @override
  String get returnsCdn => 'क्रेडिट नोट';

  @override
  String get returnsCancelled => 'रद्द बीजके (दस्तऐवज सारांशात)';

  @override
  String get returnsOutward => '3.1(a) जावक करपात्र पुरवठा';

  @override
  String get returnsZeroRated => '3.1(b) शून्य दर (निर्यात, एसईझेड)';

  @override
  String get returnsNil => '3.1(c) शून्य दर / सवलतप्राप्त';

  @override
  String get returnsRcm => '3.1(d) रिव्हर्स चार्जवरील आवक पुरवठा';

  @override
  String get returnsItc => '4. इनपुट कर क्रेडिट';

  @override
  String get returnsSetOff => '6.1 कराचा भरणा';

  @override
  String get returnsHead => 'कर प्रकार';

  @override
  String get returnsLiability => 'देय कर';

  @override
  String get returnsPaidByCredit => 'क्रेडिटने भरले';

  @override
  String get returnsCash => 'रोखीने भरा';

  @override
  String get returnsCarryForward => 'पुढे नेलेले क्रेडिट';

  @override
  String get returnsFilingNote =>
      'रिटर्न तुमच्या जीएसटी प्रदात्यामार्फत भरले जातात. प्रदाता जोडेपर्यंत चाचणी मोड अंगभूत सिम्युलेटर वापरतो.';

  @override
  String get returnsDownloadExcel => 'Download workings (Excel)';

  @override
  String get gstSettingsTitle => 'जीएसटी आणि बीजक';

  @override
  String get gstSettingsFilingMethod => 'GST फाइलिंग पद्धत';

  @override
  String get gstSettingsManualFiling => 'मॅन्युअल फाइलिंग (लेखापाल)';

  @override
  String get gstSettingsSimulatorProvider => 'GSP सिम्युलेटर (फक्त डेमो)';

  @override
  String get gstSettingsManualHint =>
      'तुमचे लेखापाल GST पोर्टलवर रिटर्न दाखल करतात. हे पृष्ठ वर्कपेपर तयार करून नोंदवते; रिटर्न दाखल करत नाही.';

  @override
  String get gstSettingsProviderHint =>
      'फक्त डेमो: हे कनेक्शन सिम्युलेटर वापरते आणि GSTN ला काहीही पाठवत नाही.';

  @override
  String get gstSettingsEinvoice => 'ई-इनव्हॉइस (आयआरएन) तयार करा';

  @override
  String get gstSettingsEinvoiceHint =>
      '2017-18 पासून कोणत्याही वर्षी उलाढाल ₹5 कोटी ओलांडल्यावर बंधनकारक.';

  @override
  String get gstSettingsEwbThreshold => 'यापेक्षा जास्त मूल्यावर ई-वे बिल (₹)';

  @override
  String get gstSettingsBilingual =>
      'बीजके, वेतन पावत्या आणि फॉर्म 16 दोन भाषांत छापा';

  @override
  String get gstSettingsPrintLanguage => 'छपाईची दुसरी भाषा';

  @override
  String get gstSettingsTerms => 'बीजकाच्या अटी व शर्ती';

  @override
  String get gstSettingsBank => 'बीजकावरील बँक तपशील';

  @override
  String get importTitle => 'डेटा आयात';

  @override
  String get importSubtitle =>
      'स्प्रेडशीट किंवा Tally मधून ग्राहक, पुरवठादार आणि वस्तू आणा.';

  @override
  String get importParties => 'ग्राहक आणि पुरवठादार (CSV)';

  @override
  String get importItems => 'वस्तू (CSV)';

  @override
  String get importTally => 'Tally XML';

  @override
  String get importTemplate => 'नमुना CSV डाउनलोड करा';

  @override
  String get importTallyHint =>
      'Tally मध्ये: Display → List of Accounts → Alt+E (Export), XML स्वरूप. स्टॉक वस्तूही समाविष्ट करा.';

  @override
  String get importChoose => 'फाइल निवडा';

  @override
  String get importPreview => 'फाइल तपासा';

  @override
  String importCommit(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count ओळी',
      one: '$count ओळ',
    );
    return '$_temp0 आयात करा';
  }

  @override
  String get importRow => 'ओळ';

  @override
  String get importStatus => 'निकाल';

  @override
  String get importCreate => 'तयार होईल';

  @override
  String get importExists => 'आधीच आहे: वगळले';

  @override
  String get importDone => 'आयात झाले.';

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
  String get filingTitle => 'जीएसटी पोर्टलवर भरा';

  @override
  String get filingPortal => 'जीएसटी पोर्टल जोडणी';

  @override
  String get filingPortalHint =>
      'आधी तुमच्या जीएसटी पोर्टल प्रोफाइलमध्ये “API access” सुरू करा. सत्र सुमारे 6 तास टिकते.';

  @override
  String get filingUsername => 'जीएसटी पोर्टल वापरकर्तानाव';

  @override
  String get filingSendOtp => 'ओटीपी पाठवा';

  @override
  String get filingOtp => 'ओटीपी';

  @override
  String get filingConnect => 'जोडा';

  @override
  String filingConnected(String username, String time) {
    return '$username म्हणून $time पर्यंत जोडलेले';
  }

  @override
  String get filingDisconnect => 'जोडणी काढा';

  @override
  String filingSimulatorOtp(String otp) {
    return 'चाचणी मोड: ओटीपी $otp आहे.';
  }

  @override
  String get filingUpload => 'अपलोड करा';

  @override
  String get filingUploadAgain => 'पुन्हा अपलोड करा';

  @override
  String filingUploaded(String time) {
    return '$time ला अपलोड झाले';
  }

  @override
  String get filingGetOtp => 'ईव्हीसी ओटीपी पाठवा';

  @override
  String get filingEvcHint =>
      'ओटीपी तुमच्या अधिकृत स्वाक्षरीकर्त्याच्या मोबाइलवर जातो.';

  @override
  String get filingFile => 'ईव्हीसीने भरा';

  @override
  String filingFiled(String time) {
    return '$time ला भरले';
  }

  @override
  String get filingArn => 'एआरएन';

  @override
  String get filingNotUploaded => 'अपलोड झाले नाही';

  @override
  String get filingLocked =>
      'एखाद्या महिन्याचा GSTR-1 भरल्यावर त्या महिन्याची बीजके आणि क्रेडिट नोट बंद होतात.';

  @override
  String filingCashNote(String amount) {
    return 'भरण्यापूर्वी तुमच्या इलेक्ट्रॉनिक रोख खतावणीत $amount ठेवा (जीएसटी पोर्टलवर चलन).';
  }

  @override
  String get filingErrorsGstSessionRequired => 'आधी जीएसटी पोर्टलशी जोडा.';

  @override
  String get filingErrorsGstSessionExpired =>
      'जीएसटी पोर्टल सत्र संपले. पुन्हा जोडा.';

  @override
  String get filingErrorsInvalidOtp => 'हा ओटीपी बरोबर नाही.';

  @override
  String get filingErrorsInvalidPortalUsername =>
      'तुमचे जीएसटी पोर्टल वापरकर्तानाव टाका.';

  @override
  String get filingErrorsUploadFirst => 'आधी रिटर्न अपलोड करा.';

  @override
  String get filingErrorsBooksChangedSinceUpload =>
      'अपलोडनंतर तुमच्या हिशेबात बदल झाले. पुन्हा अपलोड करा, मग भरा.';

  @override
  String get filingErrorsReturnAlreadyFiled => 'हा रिटर्न आधीच भरला आहे.';

  @override
  String get filingErrorsCompanyPanRequired =>
      'कंपनी आणि शाखा मध्ये व्यवसायाचा पॅन जोडा.';

  @override
  String get filingErrorsInvalidPan => 'व्यवसायाचा पॅन वैध नाही.';

  @override
  String get filingErrorsBranchGstinRequired =>
      'आधी मुख्य कार्यालयाचा जीएसटीआयएन जोडा.';

  @override
  String get filingErrorsProviderOutcomeUncertain =>
      'The provider may have accepted this request. Sending again is blocked. Check the submission review list and verify the provider status.';

  @override
  String get filingErrorsProviderResourceAlreadyAccepted =>
      'The provider already accepted a different version of this operation. Reconcile its reference before trying another submission.';

  @override
  String get hrEmployeesTitle => 'कर्मचारी';

  @override
  String get hrEmployeesSubtitle =>
      'तुमची टीम, त्यांचे वेतन आणि वैधानिक तपशील.';

  @override
  String get hrEmployeesNew => 'कर्मचारी जोडा';

  @override
  String get hrEmployeesNone => 'अजून कर्मचारी नाहीत.';

  @override
  String get hrSectionsPersonal => 'वैयक्तिक';

  @override
  String get hrSectionsJob => 'नोकरी';

  @override
  String get hrSectionsStatutory => 'पीएफ, ईएसआय आणि कर';

  @override
  String get hrSectionsBank => 'वेतन भरणा';

  @override
  String get hrSectionsSalary => 'वेतन रचना';

  @override
  String get hrCode => 'कर्मचारी कोड';

  @override
  String get hrCodeHint => 'आपोआप क्रमांकासाठी रिकामे ठेवा';

  @override
  String get hrName => 'पूर्ण नाव';

  @override
  String get hrNameHi => 'हिंदीत नाव (ऐच्छिक)';

  @override
  String get hrGender => 'लिंग';

  @override
  String get hrGendersMale => 'पुरुष';

  @override
  String get hrGendersFemale => 'स्त्री';

  @override
  String get hrGendersOther => 'इतर';

  @override
  String get hrDob => 'जन्मतारीख';

  @override
  String get hrJoinedOn => 'रुजू तारीख';

  @override
  String get hrLeftOn => 'सोडल्याची तारीख';

  @override
  String get hrFixedTerm => 'ठराविक मुदतीचा कर्मचारी';

  @override
  String get hrDepartment => 'विभाग';

  @override
  String get hrDesignation => 'पद';

  @override
  String get hrWorkState => 'कामाचे राज्य';

  @override
  String get hrWorkStateHint => 'यावरून व्यवसाय कर ठरतो';

  @override
  String get hrPhone => 'मोबाइल';

  @override
  String get hrEmail => 'ईमेल';

  @override
  String get hrAddress => 'पत्ता';

  @override
  String get hrCity => 'शहर';

  @override
  String get hrPincode => 'पिन कोड';

  @override
  String get hrPan => 'पॅन';

  @override
  String get hrAadhaarLast4 => 'आधार (फक्त शेवटचे 4 अंक)';

  @override
  String get hrUan => 'यूएएन';

  @override
  String get hrEsiNumber => 'ईएसआय आयपी क्रमांक';

  @override
  String get hrPfMember => 'पीएफ सदस्य';

  @override
  String get hrEpsEligible => 'पेन्शन योजनेत (ईपीएस)';

  @override
  String get hrPfOnActual => 'पूर्ण वेतनावर पीएफ (₹15,000 पेक्षा जास्त)';

  @override
  String get hrDisabled => 'दिव्यांग व्यक्ती (₹25,000 पर्यंत ईएसआय)';

  @override
  String get hrTaxRegime => 'कर प्रणाली';

  @override
  String get hrRegimesNew => 'नवी प्रणाली';

  @override
  String get hrRegimesOld => 'जुनी प्रणाली';

  @override
  String get hrMetro => 'महानगरात राहतात (एचआरएसाठी)';

  @override
  String get hrPaymentMode => 'भरणा पद्धत';

  @override
  String get hrPaymentModesBank => 'बँक हस्तांतरण';

  @override
  String get hrPaymentModesCash => 'रोख';

  @override
  String get hrPaymentModesCheque => 'धनादेश';

  @override
  String get hrBankName => 'बँक';

  @override
  String get hrBankIfsc => 'आयएफएससी';

  @override
  String get hrBankAccount => 'खाते क्रमांक';

  @override
  String hrBankAccountHint(String last4) {
    return 'सांकेतिक स्वरूपात जतन. नोंदीत: शेवटचे $last4';
  }

  @override
  String get hrMonthlyGross => 'मासिक एकूण वेतन';

  @override
  String get hrStatus => 'स्थिती';

  @override
  String get hrStatusesActive => 'सक्रिय';

  @override
  String get hrStatusesLeft => 'सोडले';

  @override
  String get hrSave => 'जतन करा';

  @override
  String get hrSaved => 'जतन झाले';

  @override
  String get hrCreate => 'कर्मचारी जोडा';

  @override
  String get hrSalaryTitle => 'वेतन रचना';

  @override
  String get hrSalaryEffectiveFrom => 'पासून लागू';

  @override
  String get hrSalaryComponent => 'घटक';

  @override
  String get hrSalaryMonthly => 'मासिक (₹)';

  @override
  String get hrSalaryPfWage => 'मूळ/महागाई भत्ता (पीएफ वेतन)';

  @override
  String get hrSalaryHra => 'एचआरए';

  @override
  String get hrSalaryEsiExcluded => 'ईएसआय वेतनात नाही';

  @override
  String get hrSalaryAdd => 'घटक जोडा';

  @override
  String get hrSalaryRevise => 'सुधारणा जतन करा';

  @override
  String get hrSalaryHistory => 'आधीच्या रचना';

  @override
  String get hrSalaryGross => 'मासिक एकूण';

  @override
  String get hrSalaryAnnual => 'वार्षिक';

  @override
  String get hrSalaryDefaultsBasic => 'मूळ वेतन';

  @override
  String get hrSalaryDefaultsHra => 'एचआरए';

  @override
  String get hrSalaryDefaultsSpecial => 'विशेष भत्ता';

  @override
  String get hrDeclarationTitle => 'कर घोषणा';

  @override
  String get hrDeclarationHint =>
      'टीडीएससाठी वापरले जाते. मानक वजावटीव्यतिरिक्त वजावटी फक्त जुन्या प्रणालीत लागू.';

  @override
  String get hrDeclarationFy => 'आर्थिक वर्ष';

  @override
  String get hrDeclarationRentPaid => 'वर्षात भरलेले भाडे';

  @override
  String get hrDeclarationC80 => '80C गुंतवणूक (पीएफ आपोआप जोडला जातो)';

  @override
  String get hrDeclarationCcd1b => '80CCD(1B) एनपीएस';

  @override
  String get hrDeclarationD80 => '80D आरोग्य विमा';

  @override
  String get hrDeclarationHomeLoanInterest => 'गृहकर्ज व्याज';

  @override
  String get hrDeclarationOtherDeductions => 'इतर वजावटी (80E, 80G…)';

  @override
  String get hrDeclarationOtherIncome => 'इतर उत्पन्न';

  @override
  String get hrDeclarationPreviousEmployerSalary =>
      'या वर्षी आधीच्या नियोक्त्याकडून वेतन';

  @override
  String get hrDeclarationPreviousEmployerTds =>
      'या वर्षी आधीच कापलेला टीडीएस (आधीचा नियोक्ता, किंवा Varchasv पूर्वी)';

  @override
  String get hrDeclarationSave => 'घोषणा जतन करा';

  @override
  String get hrAttendanceTitle => 'हजेरी';

  @override
  String get hrAttendanceSubtitle =>
      'न नोंदवलेले कामाचे दिवस उपस्थित धरले जातात. गैरहजर करण्यासाठी दिवसावर क्लिक करा, मग अर्धा दिवस, मग पुन्हा उपस्थित.';

  @override
  String get hrAttendanceLegendPresent => 'उपस्थित';

  @override
  String get hrAttendanceLegendAbsent => 'गैरहजर';

  @override
  String get hrAttendanceLegendHalfDay => 'अर्धा दिवस';

  @override
  String get hrAttendanceLegendLeave => 'रजेवर';

  @override
  String get hrAttendanceLegendWeekOff => 'साप्ताहिक सुट्टी';

  @override
  String get hrAttendanceLegendHoliday => 'सुट्टी';

  @override
  String get hrAttendanceLegendLate => 'उशीर';

  @override
  String get hrAttendanceLop => 'बिनपगारी';

  @override
  String get hrAttendanceLocked =>
      'या महिन्याचा पगार अंतिम झाला आहे, त्यामुळे हजेरी बदलता येत नाही.';

  @override
  String get hrAttendanceHolidays => 'सुट्ट्या';

  @override
  String get hrAttendanceAddHoliday => 'सुट्टी जोडा';

  @override
  String get hrAttendanceHolidayName => 'सुट्टी';

  @override
  String get hrAttendanceNoEmployees => 'या महिन्यात कोणीही नोकरीत नव्हते.';

  @override
  String get hrAttendanceSaving => 'जतन करत आहे…';

  @override
  String get hrLeaveTitle => 'रजा';

  @override
  String get hrLeaveSubtitle => 'अर्ज, मंजुरी आणि शिल्लक.';

  @override
  String get hrLeaveNew => 'रजेसाठी अर्ज करा';

  @override
  String get hrLeaveEmployee => 'कर्मचारी';

  @override
  String get hrLeaveType => 'रजेचा प्रकार';

  @override
  String get hrLeaveFrom => 'पासून';

  @override
  String get hrLeaveTo => 'पर्यंत';

  @override
  String get hrLeaveHalfDay => 'अर्धा दिवस';

  @override
  String get hrLeaveReason => 'कारण';

  @override
  String get hrLeaveDays => 'दिवस';

  @override
  String get hrLeaveSubmit => 'अर्ज पाठवा';

  @override
  String get hrLeaveApprove => 'मंजूर करा';

  @override
  String get hrLeaveReject => 'नाकारा';

  @override
  String get hrLeaveCancel => 'रद्द करा';

  @override
  String get hrLeavePending => 'मंजुरीच्या प्रतीक्षेत';

  @override
  String get hrLeaveAll => 'सर्व अर्ज';

  @override
  String get hrLeaveBalances => 'रजा शिल्लक';

  @override
  String get hrLeaveOpening => 'मागील शिल्लक';

  @override
  String get hrLeaveQuota => 'या वर्षी';

  @override
  String get hrLeaveTaken => 'घेतलेली';

  @override
  String get hrLeaveBalance => 'शिल्लक';

  @override
  String get hrLeaveNone => 'रजेचे अर्ज नाहीत.';

  @override
  String get hrLeaveStatusesPending => 'प्रलंबित';

  @override
  String get hrLeaveStatusesApproved => 'मंजूर';

  @override
  String get hrLeaveStatusesRejected => 'नाकारले';

  @override
  String get hrLeaveStatusesCancelled => 'रद्द';

  @override
  String get hrSettleTitle => 'अंतिम हिशेब';

  @override
  String get hrSettleHint =>
      'कर्मचाऱ्याला सोडले म्हणून नोंदवते आणि उपदान व रजा रोखीकरण देते. शेवटच्या महिन्याचा पगार पेरोलमधून येतो.';

  @override
  String get hrSettleLeftOn => 'शेवटचा कामाचा दिवस';

  @override
  String get hrSettleServiceYears => 'सेवा (वर्षे)';

  @override
  String get hrSettleGratuity => 'उपदान (ग्रॅच्युइटी)';

  @override
  String get hrSettleNotEligible => 'देय नाही (5 वर्षांपेक्षा कमी)';

  @override
  String get hrSettleLeaveDays => 'रोखीकरणाची रजा (दिवस)';

  @override
  String get hrSettleEncashment => 'रजा रोखीकरण';

  @override
  String get hrSettleOtherEarnings => 'इतर देणी (बोनस, नोटीस वेतन)';

  @override
  String get hrSettleRecoveries => 'वसुली (आगाऊ रक्कम)';

  @override
  String get hrSettleRemarks => 'शेरा';

  @override
  String get hrSettleTotal => 'निव्वळ देय';

  @override
  String get hrSettleConfirm => 'हिशेब करा आणि सोडले म्हणून नोंदवा';

  @override
  String hrSettleDone(String date, String amount) {
    return '$date रोजी हिशेब झाला: $amount';
  }

  @override
  String get hrPayslips => 'वेतन पावत्या';

  @override
  String get hrErrorsInvalidPan => 'हा पॅन वैध नाही (उदा. ABCDE1234F).';

  @override
  String get hrErrorsInvalidIfsc => 'हा आयएफएससी वैध नाही (उदा. HDFC0001234).';

  @override
  String get hrErrorsInvalidBankAccount => '6 ते 18 अंक टाका.';

  @override
  String get hrErrorsBasicRequired =>
      'किमान एक घटक मूळ/महागाई भत्ता म्हणून चिन्हांकित करा.';

  @override
  String get hrErrorsNoComponents => 'किमान एक वेतन घटक जोडा.';

  @override
  String get hrErrorsDuplicateComponent => 'दोन घटकांचा कोड सारखा आहे.';

  @override
  String get hrErrorsEmployeeCodeTaken => 'हा कोड दुसऱ्या कर्मचाऱ्याचा आहे.';

  @override
  String get hrErrorsDobAfterJoining => 'जन्मतारीख रुजू तारखेपूर्वीची हवी.';

  @override
  String get hrErrorsBeforeJoining => 'हे रुजू तारखेपूर्वीचे आहे.';

  @override
  String get hrErrorsLeaveOverlap => 'हे दुसऱ्या रजा अर्जाशी जुळते.';

  @override
  String get hrErrorsInsufficientLeaveBalance => 'पुरेशी रजा शिल्लक नाही.';

  @override
  String get hrErrorsNoWorkingDays =>
      'या सर्व तारखा सुट्ट्या किंवा साप्ताहिक सुट्ट्या आहेत.';

  @override
  String get hrErrorsHalfDaySingleDate => 'अर्धा दिवस एकाच तारखेचा असावा.';

  @override
  String get hrErrorsLeaveCrossesYear =>
      '31 मार्चनंतर जाणारी रजा विभागून द्या.';

  @override
  String get hrErrorsNotEmployedOnDate => 'त्या तारखेला नोकरीत नव्हते.';

  @override
  String get hrErrorsDayOnLeave =>
      'त्या दिवशी मंजूर रजा आहे; आधी रजा रद्द करा.';

  @override
  String get hrErrorsPayrollFinalized =>
      'त्या महिन्याचा पगार आधीच अंतिम झाला आहे.';

  @override
  String get hrErrorsLeaveNotPending => 'या अर्जावर आधीच निर्णय झाला आहे.';

  @override
  String get hrErrorsLeaveNotOpen => 'हा अर्ज आधीच बंद आहे.';

  @override
  String get hrErrorsLeftBeforeJoining => 'हे रुजू तारखेपूर्वीचे आहे.';

  @override
  String get hrErrorsNoSalaryStructure => 'आधी वेतन रचना जोडा.';

  @override
  String get hrErrorsAlreadyLeft => 'या कर्मचाऱ्याचा हिशेब आधीच झाला आहे.';

  @override
  String get hrErrorsRecoveriesExceedDues =>
      'वसुली देण्यांपेक्षा जास्त असू शकत नाही.';

  @override
  String get hrErrorsInvalidUan => 'यूएएन 12 अंकी असतो.';

  @override
  String get hrErrorsInvalidEsiNumber =>
      'ईएसआय आयपी क्रमांक 10 ते 17 अंकी असतो.';

  @override
  String get hrErrorsInvalidAadhaarLast4 => 'फक्त शेवटचे 4 अंक टाका.';

  @override
  String get hrErrorsInvalidPhone => '10 अंकी मोबाइल क्रमांक टाका.';

  @override
  String get hrErrorsToBeforeFrom =>
      '“पर्यंत” हे “पासून” च्या आधी असू शकत नाही.';

  @override
  String get hrErrorsUnknownLeaveType => 'रजेचा प्रकार निवडा.';

  @override
  String get hrErrorsUnknownEmployee => 'कर्मचारी निवडा.';

  @override
  String get hrErrorsLoanNotActive =>
      'हे कर्ज पूर्ण फेडले गेले आहे किंवा रद्द आहे.';

  @override
  String get hrErrorsOverRecovery =>
      'ही रक्कम कर्जावर शिल्लक असलेल्या रकमेपेक्षा जास्त आहे.';

  @override
  String get hrErrorsReceiptBeforeLoan =>
      'परतफेडीची तारीख कर्ज दिल्याच्या तारखेपूर्वी आहे.';

  @override
  String get hrErrorsExpiryBeforeIssue =>
      'मुदत संपण्याची तारीख जारी तारखेपूर्वी आहे.';

  @override
  String get hrErrorsNotAWeekOff =>
      'That date is not a week off for this person, so there is nothing to cancel.';

  @override
  String get hrErrorsAlreadyAWeekOff =>
      'That date is already a week off for this person.';

  @override
  String get hrLoansTitle => 'आगाऊ रक्कम आणि कर्जे';

  @override
  String get hrLoansNew => 'आगाऊ रक्कम किंवा कर्ज द्या';

  @override
  String get hrLoansKind => 'प्रकार';

  @override
  String get hrLoansKindsAdvance => 'वेतन आगाऊ';

  @override
  String get hrLoansKindsLoan => 'कर्ज';

  @override
  String get hrLoansDate => 'दिल्याची तारीख';

  @override
  String get hrLoansAmount => 'रक्कम';

  @override
  String get hrLoansInstalment => 'मासिक हप्ता';

  @override
  String get hrLoansStartPeriod => 'वसुली पासून';

  @override
  String get hrLoansPaidFrom => 'यातून दिले';

  @override
  String get hrLoansRemarks => 'शेरा';

  @override
  String get hrLoansRecovered => 'वसूल';

  @override
  String get hrLoansBalance => 'शिल्लक';

  @override
  String get hrLoansStatusesActive => 'वसुली सुरू';

  @override
  String get hrLoansStatusesClosed => 'वसूल झाले';

  @override
  String get hrLoansStatusesCancelled => 'रद्द';

  @override
  String get hrLoansNone => 'आगाऊ रक्कम किंवा कर्जे नाहीत.';

  @override
  String get hrLoansCreate => 'द्या';

  @override
  String get hrLoansCancel => 'रद्द करा';

  @override
  String get hrLoansReceive => 'परतफेड घ्या';

  @override
  String get hrLoansReceiveAmount => 'मिळालेली रक्कम';

  @override
  String get hrLoansReceivedInto => 'कोणत्या खात्यात मिळाले';

  @override
  String get hrLoansReceiveSave => 'परतफेड जतन करा';

  @override
  String get hrShiftsTitle => 'पाळ्या';

  @override
  String get hrShiftsName => 'पाळी';

  @override
  String get hrShiftsStart => 'सुरुवात';

  @override
  String get hrShiftsEnd => 'शेवट';

  @override
  String get hrShiftsGrace => 'सवलत (मिनिटे)';

  @override
  String get hrShiftsFullDay => 'पूर्ण दिवस (मिनिटे)';

  @override
  String get hrShiftsHalfDay => 'अर्धा दिवस (मिनिटे)';

  @override
  String get hrShiftsIsDefault => 'मुख्य';

  @override
  String get hrShiftsAdd => 'पाळी जोडा';

  @override
  String get hrShiftsSave => 'जतन करा';

  @override
  String get hrShiftsNone =>
      'अजून पाळ्या नाहीत. पंच 09:30–18:30 नुसार वाचले जातात.';

  @override
  String get hrShiftsShift => 'पाळी';

  @override
  String get hrShiftsNoShift => 'कंपनीची मुख्य';

  @override
  String get hrPunchesTitle => 'पंच आयात करा';

  @override
  String get hrPunchesHint =>
      'बायोमेट्रिक मशीनची CSV, स्तंभ: code, date (YYYY-MM-DD), in, out (24 तास HH:MM). प्रत्येक दिवस कर्मचाऱ्याच्या पाळीनुसार वाचला जातो.';

  @override
  String get hrPunchesTemplate => 'नमुना CSV डाउनलोड करा';

  @override
  String get hrPunchesChoose => 'CSV फाइल निवडा';

  @override
  String hrPunchesImport(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count दिवस',
      one: '$count दिवस',
    );
    return '$_temp0 आयात करा';
  }

  @override
  String hrPunchesDone(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count दिवस',
      one: '$count दिवस',
    );
    return '$_temp0 आयात झाले.';
  }

  @override
  String get hrPunchesRow => 'ओळ';

  @override
  String get hrPunchesCode => 'कोड';

  @override
  String get hrPunchesDate => 'तारीख';

  @override
  String get hrPunchesWorked => 'काम केले';

  @override
  String get hrPunchesStatus => 'निकाल';

  @override
  String get hrPunchesLate => 'उशीर';

  @override
  String get hrDocumentsTitle => 'दस्तऐवज आणि केवायसी';

  @override
  String get hrDocumentsHelp =>
      'ओळख आणि अनुपालन दस्तऐवज. क्रमांकाची फक्त शेवटची चार अक्षरे दिसतात. मुदत संपण्यापूर्वी आठवण हवी असल्यास मुदत जोडा.';

  @override
  String get hrDocumentsNone => 'अजून कोणतेही दस्तऐवज नोंदवलेले नाहीत.';

  @override
  String hrDocumentsExpires(String date) {
    return '$date रोजी संपते';
  }

  @override
  String get hrDocumentsNoExpiry => 'मुदत नाही';

  @override
  String get hrDocumentsExpired => 'संपले';

  @override
  String hrDocumentsDaysLeft(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n दिवस बाकी',
      one: '$n दिवस बाकी',
    );
    return '$_temp0';
  }

  @override
  String get hrDocumentsRemove => 'काढा';

  @override
  String get hrDocumentsKind => 'दस्तऐवज';

  @override
  String get hrDocumentsNumber => 'क्रमांक';

  @override
  String get hrDocumentsIssuedOn => 'जारी तारीख';

  @override
  String get hrDocumentsExpiresOnLabel => 'मुदत संपण्याची तारीख';

  @override
  String get hrDocumentsAdd => 'दस्तऐवज जोडा';

  @override
  String get hrDocumentsKindsAadhaar => 'आधार';

  @override
  String get hrDocumentsKindsPan => 'पॅन';

  @override
  String get hrDocumentsKindsPassport => 'पासपोर्ट';

  @override
  String get hrDocumentsKindsDrivingLicence => 'वाहन परवाना';

  @override
  String get hrDocumentsKindsVoterId => 'मतदार ओळखपत्र';

  @override
  String get hrDocumentsKindsBankProof => 'बँक पुरावा';

  @override
  String get hrDocumentsKindsPoliceVerification => 'पोलीस पडताळणी';

  @override
  String get hrDocumentsKindsMedicalFitness => 'वैद्यकीय तंदुरुस्ती';

  @override
  String get hrDocumentsKindsContract => 'करार';

  @override
  String get hrDocumentsKindsOther => 'इतर';

  @override
  String get hrDocumentsExpiringTitle => 'संपत असलेले दस्तऐवज';

  @override
  String get hrDocumentsExpiringSubtitle =>
      'कार्यरत कर्मचार्यांचे दस्तऐवज जे संपले आहेत किंवा लवकरच संपतील, लवकरात लवकर संपणारे वर.';

  @override
  String get hrDocumentsWithin => 'इतक्या कालावधीत संपणारे';

  @override
  String hrDocumentsWindowDays(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n दिवस',
      one: '$n दिवस',
    );
    return '$_temp0';
  }

  @override
  String get hrDocumentsShow => 'दाखवा';

  @override
  String get hrDocumentsEmployee => 'कर्मचारी';

  @override
  String get hrDocumentsNoneExpiring => 'या कालावधीत काहीही संपत नाही.';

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
  String get payrollTitle => 'पगार (पेरोल)';

  @override
  String get payrollSubtitle =>
      'पीएफ, ईएसआय, व्यवसाय कर आणि टीडीएस मोजून मासिक पगार, तुमच्या हिशेबात नोंदवलेला.';

  @override
  String get payrollRun => 'पगार काढा';

  @override
  String get payrollMonth => 'महिना';

  @override
  String get payrollNone => 'अजून पगार काढलेला नाही.';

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
  String get payrollStatusesDraft => 'मसुदा';

  @override
  String get payrollStatusesFinalized => 'अंतिम';

  @override
  String get payrollStatusesPaid => 'दिला';

  @override
  String get payrollStatusesCancelled => 'रद्द';

  @override
  String get payrollColsEmployee => 'कर्मचारी';

  @override
  String get payrollColsPaidDays => 'पगारी दिवस';

  @override
  String get payrollColsLop => 'बिनपगारी दिवस';

  @override
  String get payrollColsGross => 'एकूण';

  @override
  String get payrollColsPf => 'पीएफ';

  @override
  String get payrollColsEsi => 'ईएसआय';

  @override
  String get payrollColsPt => 'व्यवसाय कर';

  @override
  String get payrollColsLwf => 'एलडब्ल्यूएफ';

  @override
  String get payrollColsTds => 'टीडीएस';

  @override
  String get payrollColsOther => 'इतर';

  @override
  String get payrollColsNet => 'निव्वळ पगार';

  @override
  String get payrollRefresh => 'हजेरीवरून अद्ययावत करा';

  @override
  String get payrollFinalize => 'अंतिम करा आणि नोंदवा';

  @override
  String get payrollFinalizeHint =>
      'पगार, पीएफ, ईएसआय, व्यवसाय कर आणि टीडीएस देणे तुमच्या हिशेबात नोंदवते. त्यानंतर त्या महिन्याची हजेरी बंद होते.';

  @override
  String get payrollPay => 'भरणा नोंदवा';

  @override
  String get payrollPayFrom => 'यातून दिले';

  @override
  String get payrollPayDate => 'भरण्याची तारीख';

  @override
  String get payrollCancel => 'पगार रद्द करा';

  @override
  String get payrollFilesTitle => 'भरणा आणि रिटर्नसाठी फाइल्स';

  @override
  String get payrollFilesEcr => 'ईपीएफ ईसीआर';

  @override
  String get payrollFilesEsi => 'ईएसआय योगदान';

  @override
  String get payrollFilesBank => 'बँक हस्तांतरण';

  @override
  String payrollFilesMissing(String codes) {
    return 'वगळले (तपशील नाही): $codes';
  }

  @override
  String get payrollTotalsGross => 'एकूण पगार';

  @override
  String get payrollTotalsDeductions => 'कपात';

  @override
  String get payrollTotalsNet => 'निव्वळ पगार';

  @override
  String get payrollTotalsEmployer => 'नियोक्त्याचे पीएफ/ईएसआय/एलडब्ल्यूएफ';

  @override
  String get payrollLopEdited => 'हाताने टाकले';

  @override
  String get payrollLopReset => 'हजेरी वापरा';

  @override
  String get payrollAddDeduction => 'कपात जोडा';

  @override
  String get payrollDeductionName => 'कपात';

  @override
  String get payrollDeductionAmount => 'रक्कम';

  @override
  String get payrollEdit => 'बदला';

  @override
  String get payrollView => 'वेतन पावती';

  @override
  String get payrollErrorsRunExists => 'त्या महिन्याचा पगार आधीच आहे.';

  @override
  String get payrollErrorsEarlierRunOpen =>
      'आधी मागील महिन्याचा मसुदा अंतिम किंवा रद्द करा.';

  @override
  String get payrollErrorsRunNotDraft => 'फक्त मसुदा बदलता येतो.';

  @override
  String get payrollErrorsRunEmpty => 'अंतिम करण्यासाठी वेतन पावत्या नाहीत.';

  @override
  String get payrollErrorsRunNotFinalized => 'आधी पगार अंतिम करा.';

  @override
  String get payrollErrorsRunPaid => 'दिलेला पगार रद्द करता येत नाही.';

  @override
  String get payrollErrorsLaterRunFinal =>
      'नंतरचा महिना आधीच अंतिम आहे; आधी तो रद्द करा.';

  @override
  String get payrollErrorsLopExceedsDays =>
      'बिनपगारी दिवस महिन्याच्या दिवसांपेक्षा जास्त आहेत.';

  @override
  String get payrollErrorsDeductionsExceedPay => 'कपात पगारापेक्षा जास्त आहे.';

  @override
  String get payrollErrorsInvalidPeriod => 'महिना निवडा.';

  @override
  String get payrollErrorsInvalidSettings => 'सेटिंग्ज तपासा.';

  @override
  String get payrollErrorsReservedCode =>
      'हा कोड आपोआप मोजलेल्या थकबाकीसाठी राखीव आहे.';

  @override
  String get payrollErrorsInvalidInstalment =>
      'हप्ता 0 पेक्षा जास्त आणि रकमेपेक्षा जास्त नसावा.';

  @override
  String get payrollErrorsRecoveryBeforeLoan =>
      'कर्ज दिल्याआधी वसुली सुरू होऊ शकत नाही.';

  @override
  String get payrollErrorsEmployeeNotActive => 'हा कर्मचारी सोडून गेला आहे.';

  @override
  String get payrollErrorsLoanPartlyRecovered =>
      'यातील काही रक्कम आधीच वसूल झाली आहे; रद्द करता येत नाही.';

  @override
  String get payrollErrorsChallanDetailsRequired =>
      'बीएसआर कोड आणि चलन अनुक्रमांक टाका.';

  @override
  String get payrollErrorsInvalidBsrCode => 'बीएसआर कोड 7 अंकी असतो.';

  @override
  String get payrollErrorsInvalidChallanSerial =>
      'चलन अनुक्रमांक 5 अंकांपर्यंत असतो.';

  @override
  String get payrollErrorsInvalidTan => 'हा टॅन वैध नाही (उदा. MUMA12345B).';

  @override
  String get payrollErrorsNoFinalPayslips =>
      'त्या वर्षाच्या अंतिम वेतन पावत्या नाहीत.';

  @override
  String get payrollErrorsInvalidTime => '09:30 सारखी 24 तासांची वेळ वापरा.';

  @override
  String get payrollErrorsHalfDayLongerThanFull =>
      'अर्धा दिवस पूर्ण दिवसापेक्षा मोठा असू शकत नाही.';

  @override
  String get payrollErrorsInvalidAmount => 'रक्कम टाका.';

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
  String get payrollSettingsTitle => 'पेरोल सेटिंग्ज';

  @override
  String get payrollSettingsSubtitle =>
      'नोंदणी कोड, साप्ताहिक सुट्ट्या आणि राज्य कर.';

  @override
  String get payrollSettingsPfCode => 'ईपीएफ आस्थापना कोड';

  @override
  String get payrollSettingsEsiCode => 'ईएसआय नियोक्ता कोड';

  @override
  String get payrollSettingsLabourCode =>
      'कामगार संहितेचा 50% वेतन नियम लागू करा';

  @override
  String get payrollSettingsLabourCodeHint =>
      'सामाजिक सुरक्षा संहितेनुसार (21 नोव्हें 2025 पासून), भत्ते पगाराच्या निम्म्यापेक्षा जास्त असल्यास जादा भाग पीएफ वेतन धरला जातो.';

  @override
  String get payrollSettingsWeeklyOffs => 'साप्ताहिक सुट्ट्या';

  @override
  String get payrollSettingsLwf => 'कामगार कल्याण निधी';

  @override
  String get payrollSettingsLwfEmployee => 'कर्मचारी वाटा (₹)';

  @override
  String get payrollSettingsLwfEmployer => 'नियोक्ता वाटा (₹)';

  @override
  String get payrollSettingsLwfMonths => 'कपातीचे महिने';

  @override
  String get payrollSettingsEncashment => 'प्रतिदिन रजा रोखीकरण';

  @override
  String payrollSettingsDivisor(String n) {
    return 'मासिक वेतन ÷ $n';
  }

  @override
  String get payrollSettingsSave => 'जतन करा';

  @override
  String get payrollSettingsTan => 'टॅन (कर कपात खाते क्रमांक)';

  @override
  String get payrollSlipTitle => 'वेतन पावती';

  @override
  String payrollSlipFor(String month) {
    return '$month ची वेतन पावती';
  }

  @override
  String get payrollSlipEarnings => 'कमाई';

  @override
  String get payrollSlipDeductions => 'कपात';

  @override
  String get payrollSlipNetPay => 'निव्वळ पगार';

  @override
  String get payrollSlipInWords => 'अक्षरी';

  @override
  String get payrollSlipEmployer => 'नियोक्त्याचे योगदान (कापले नाही)';

  @override
  String get payrollSlipTax => 'आयकर गणना';

  @override
  String get payrollSlipAnnualSalary => 'वर्षाचा अंदाजे पगार';

  @override
  String get payrollSlipTaxableIncome => 'करपात्र उत्पन्न';

  @override
  String get payrollSlipAnnualTax => 'वर्षाचा कर';

  @override
  String get payrollSlipDeductedSoFar => 'आतापर्यंत कापले';

  @override
  String get payrollSlipPfEmployee => 'भविष्य निर्वाह निधी';

  @override
  String get payrollSlipEsiEmployee => 'ईएसआय';

  @override
  String get payrollSlipPt => 'व्यवसाय कर';

  @override
  String get payrollSlipLwf => 'कामगार कल्याण निधी';

  @override
  String get payrollSlipTds => 'आयकर (टीडीएस)';

  @override
  String get payrollSlipEps => 'पेन्शन (ईपीएस)';

  @override
  String get payrollSlipEpf => 'पीएफ (नियोक्ता)';

  @override
  String get payrollSlipEdli => 'ईडीएलआय';

  @override
  String get payrollSlipAdmin => 'पीएफ प्रशासन';

  @override
  String get payrollSlipEsiEmployer => 'ईएसआय (नियोक्ता)';

  @override
  String get payrollSlipComputerGenerated =>
      'ही संगणकाद्वारे तयार केलेली वेतन पावती आहे, स्वाक्षरीची गरज नाही.';

  @override
  String payrollSlipEstimated(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count आधीचे महिने',
      one: '$count आधीचा महिना',
    );
    return 'वेतन रचनेवरून अंदाजित $_temp0 समाविष्ट (Varchasv पूर्वी दिलेले).';
  }

  @override
  String get payrollExtraTitle => 'जादा कमाई (फक्त या महिन्यासाठी)';

  @override
  String get payrollExtraName => 'कमाई';

  @override
  String get payrollExtraAmount => 'रक्कम';

  @override
  String get payrollExtraAdd => 'कमाई जोडा';

  @override
  String get payrollExtraEsiExcluded => 'ईएसआय वेतनात नाही (उदा. बोनस)';

  @override
  String get payrollLoanRecoveryTitle => 'कर्ज आणि आगाऊ रकमेचे हप्ते';

  @override
  String get payrollLoanRecoveryHint =>
      'या महिन्यात वगळण्यासाठी 0 टाका; हप्ता वापरण्यासाठी रिकामे करा.';

  @override
  String get payrollRegister => 'पगार नोंदवही';

  @override
  String get payrollEmail => 'वेतन पावत्या ईमेल करा';

  @override
  String payrollEmailed(String sent) {
    return '$sent ईमेल केल्या.';
  }

  @override
  String payrollNoEmail(String codes) {
    return 'ईमेल पत्ता नाही: $codes';
  }

  @override
  String get statutoryTitle => 'वैधानिक देणी आणि टीडीएस';

  @override
  String get statutorySubtitle =>
      'अंतिम पगारातील पीएफ, ईएसआय, व्यवसाय कर, एलडब्ल्यूएफ आणि टीडीएस, किती भरले, तिमाही टीडीएस रिटर्न आणि फॉर्म 16.';

  @override
  String get statutoryFy => 'आर्थिक वर्ष';

  @override
  String get statutoryDues => 'देणी आणि भरणा';

  @override
  String get statutoryKind => 'प्रकार';

  @override
  String get statutoryKindsPf => 'पीएफ';

  @override
  String get statutoryKindsEsi => 'ईएसआय';

  @override
  String get statutoryKindsPt => 'व्यवसाय कर';

  @override
  String get statutoryKindsLwf => 'एलडब्ल्यूएफ';

  @override
  String get statutoryKindsTds => 'टीडीएस';

  @override
  String get statutoryPeriod => 'वेतन महिना';

  @override
  String get statutoryDue => 'देय';

  @override
  String get statutoryPaid => 'भरले';

  @override
  String get statutoryBalance => 'शिल्लक';

  @override
  String get statutoryDueDate => 'भरण्याची अंतिम तारीख';

  @override
  String get statutoryPay => 'भरणा नोंदवा';

  @override
  String get statutoryPaidOn => 'भरल्याची तारीख';

  @override
  String get statutoryAccount => 'यातून भरले';

  @override
  String get statutoryReference => 'चलन / टीआरआरएन क्र.';

  @override
  String get statutoryBsrCode => 'बीएसआर कोड';

  @override
  String get statutoryChallanSerial => 'चलन अनुक्रमांक';

  @override
  String get statutoryRecord => 'भरणा जतन करा';

  @override
  String get statutoryNone => 'या वर्षी अजून अंतिम पगार नाही.';

  @override
  String get statutoryOverdue => 'थकीत';

  @override
  String get statutoryQ24Title => 'तिमाही टीडीएस रिटर्न (फॉर्म 24Q)';

  @override
  String get statutoryQ24Quarter => 'तिमाही';

  @override
  String get statutoryQ24Quarters1 => 'Q1 · एप्रिल–जून';

  @override
  String get statutoryQ24Quarters2 => 'Q2 · जुलै–सप्टें';

  @override
  String get statutoryQ24Quarters3 => 'Q3 · ऑक्टो–डिसें';

  @override
  String get statutoryQ24Quarters4 => 'Q4 · जाने–मार्च';

  @override
  String get statutoryQ24Deductees => 'कपातग्रस्त ओळी';

  @override
  String get statutoryQ24Challans => 'चलने';

  @override
  String get statutoryQ24TotalTds => 'टीडीएस';

  @override
  String get statutoryQ24Download => 'कपातग्रस्त ओळी (CSV)';

  @override
  String get statutoryQ24DownloadAnnex2 => 'परिशिष्ट II (CSV)';

  @override
  String get statutoryQ24RpuHint =>
      'हे NSDL रिटर्न प्रिपरेशन युटिलिटी (RPU) मध्ये आयात करा, FVU ने फाइल तपासा, मग TIN-NSDL वर अपलोड करा.';

  @override
  String get statutoryQ24WarningsTanMissing => 'पेरोल सेटिंग्जमध्ये टॅन जोडा.';

  @override
  String statutoryQ24WarningsPanMissing(String detail) {
    return '$detail चा पॅन नाही: पॅनशिवाय 20% दराने कर कापावा.';
  }

  @override
  String statutoryQ24WarningsDepositMismatch(String detail) {
    return '$detail साठी कापलेला आणि जमा केलेला कर जुळत नाही.';
  }

  @override
  String get statutoryForm16Title => 'फॉर्म 16';

  @override
  String get statutoryForm16Hint =>
      'भाग ब पेरोलमधून. भाग अ TRACES वरून डाउनलोड करून जोडा; दोन्हींवर नियोक्त्याची स्वाक्षरी.';

  @override
  String get statutoryForm16View => 'भाग ब';

  @override
  String get form16Title => 'फॉर्म 16 · भाग ब';

  @override
  String get form16Subtitle =>
      'पगारावरील उगमस्थानी कर कपातीसाठी कलम 203 अंतर्गत प्रमाणपत्र';

  @override
  String get form16Employer => 'नियोक्ता';

  @override
  String get form16Employee => 'कर्मचारी';

  @override
  String get form16Tan => 'टॅन';

  @override
  String get form16Pan => 'पॅन';

  @override
  String get form16Ay => 'कर निर्धारण वर्ष';

  @override
  String get form16Period => 'नोकरीचा कालावधी';

  @override
  String get form16Salary => 'दिलेला पगार';

  @override
  String get form16Gross => 'एकूण पगार';

  @override
  String get form16Previous => 'आधीच्या नियोक्त्याकडून पगार';

  @override
  String get form16Exemptions => 'वजा: कलम 16 अंतर्गत सूट आणि वजावटी';

  @override
  String get form16HraExempt => 'घरभाडे भत्ता सूट';

  @override
  String get form16StandardDeduction => 'मानक वजावट';

  @override
  String get form16Pt => 'व्यवसाय कर';

  @override
  String get form16HouseProperty => 'घर मालमत्तेचे उत्पन्न (गृहकर्ज व्याज)';

  @override
  String get form16ChapterVIA => 'प्रकरण VI-A अंतर्गत वजावटी';

  @override
  String get form16TaxableIncome => 'एकूण करपात्र उत्पन्न';

  @override
  String get form16Tax => 'एकूण उत्पन्नावर कर';

  @override
  String get form16Rebate => 'कलम 87A अंतर्गत सवलत';

  @override
  String get form16Surcharge => 'अधिभार';

  @override
  String get form16Cess => 'आरोग्य व शिक्षण उपकर';

  @override
  String get form16Total => 'देय कर';

  @override
  String get form16Regime => 'कर प्रणाली';

  @override
  String get form16TdsQuarterly => 'कापलेला आणि जमा केलेला कर';

  @override
  String get form16Quarter => 'तिमाही';

  @override
  String get form16Challans => 'चलने (बीएसआर कोड · तारीख · अनुक्रमांक)';

  @override
  String get form16TdsDeducted => 'एकूण कापलेला कर';

  @override
  String get form16Balance => 'देय कर (परतावा)';

  @override
  String get form16Verification =>
      'उपलब्ध हिशेब पुस्तके, दस्तऐवज आणि नोंदींच्या आधारे वरील माहिती खरी आणि बरोबर असल्याचे प्रमाणित करण्यात येते.';

  @override
  String get form16Signature => 'कर कापण्यास जबाबदार व्यक्तीची स्वाक्षरी';

  @override
  String get form16PartA => 'भाग अ (TRACES वरून) जोडावा.';

  @override
  String form16Missing(String months) {
    return '$months च्या वेतन पावत्या येथे नाहीत (Varchasv पूर्वी दिलेले). स्वाक्षरीपूर्वी तो पगार आणि कर जोडा.';
  }

  @override
  String get mfgBomsTitle => 'साहित्य यादी (BOM)';

  @override
  String get mfgBomsSubtitle =>
      'तुम्ही बनवता त्या प्रत्येक वस्तूत काय लागते, नासाडी, कार्यकेंद्र वेळ आणि ओव्हरहेडसह.';

  @override
  String get mfgBomsNew => 'नवीन बीओएम';

  @override
  String get mfgBomsItem => 'बनवलेली वस्तू';

  @override
  String get mfgBomsVersion => 'आवृत्ती';

  @override
  String get mfgBomsOutputQty => 'उत्पादन (प्रमाण)';

  @override
  String get mfgBomsOverhead => 'प्रति बॅच स्थिर ओव्हरहेड (₹)';

  @override
  String get mfgBomsComponent => 'कच्चा माल';

  @override
  String get mfgBomsQty => 'प्रमाण';

  @override
  String get mfgBomsWastage => 'नासाडी %';

  @override
  String get mfgBomsOperations => 'प्रक्रिया';

  @override
  String get mfgBomsOperation => 'प्रक्रिया';

  @override
  String get mfgBomsWorkCentre => 'कार्यकेंद्र';

  @override
  String get mfgBomsMinutes => 'मिनिटे';

  @override
  String get mfgBomsAddLine => 'माल जोडा';

  @override
  String get mfgBomsAddOperation => 'प्रक्रिया जोडा';

  @override
  String get mfgBomsSave => 'बीओएम जतन करा';

  @override
  String get mfgBomsMakeDefault => 'मुख्य म्हणून वापरा';

  @override
  String get mfgBomsDefault => 'मुख्य';

  @override
  String get mfgBomsArchive => 'संग्रहित करा';

  @override
  String get mfgBomsArchived => 'संग्रहित';

  @override
  String get mfgBomsUnitCost => 'प्रति एकक खर्च';

  @override
  String get mfgBomsOverheadPerUnit => 'प्रति एकक ओव्हरहेड';

  @override
  String get mfgBomsRate => 'दर';

  @override
  String get mfgBomsCost => 'खर्च';

  @override
  String get mfgBomsNone => 'अजून बीओएम नाहीत.';

  @override
  String get mfgBomsNotes => 'टिपा';

  @override
  String mfgBomsLines(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count माल',
      one: '$count माल',
    );
    return '$_temp0';
  }

  @override
  String get mfgWorkCentresTitle => 'कार्यकेंद्रे';

  @override
  String get mfgWorkCentresName => 'कार्यकेंद्र';

  @override
  String get mfgWorkCentresCostPerHour => 'प्रति तास खर्च (₹)';

  @override
  String get mfgWorkCentresAdd => 'कार्यकेंद्र जोडा';

  @override
  String get mfgWorkCentresSave => 'जतन करा';

  @override
  String get mfgOrdersTitle => 'उत्पादन ऑर्डर';

  @override
  String get mfgOrdersSubtitle =>
      'उत्पादनाचे नियोजन, सुरुवात आणि पूर्तता. माल स्टॉकमधून जातो आणि उत्पादन खर्चाने येते.';

  @override
  String get mfgOrdersNew => 'नवीन उत्पादन ऑर्डर';

  @override
  String get mfgOrdersItem => 'वस्तू';

  @override
  String get mfgOrdersQty => 'प्रमाण';

  @override
  String get mfgOrdersDate => 'तारीख';

  @override
  String get mfgOrdersStatus => 'स्थिती';

  @override
  String get mfgOrdersStatusesPlanned => 'नियोजित';

  @override
  String get mfgOrdersStatusesReleased => 'सुरू';

  @override
  String get mfgOrdersStatusesCompleted => 'पूर्ण';

  @override
  String get mfgOrdersStatusesCancelled => 'रद्द';

  @override
  String get mfgOrdersProduced => 'उत्पादित';

  @override
  String get mfgOrdersRejected => 'नाकारले';

  @override
  String get mfgOrdersRelease => 'सुरू करा';

  @override
  String get mfgOrdersIssue => 'जादा माल द्या';

  @override
  String get mfgOrdersComplete => 'उत्पादन नोंदवा';

  @override
  String get mfgOrdersGoodQty => 'चांगले प्रमाण';

  @override
  String get mfgOrdersRejectedQty => 'नाकारलेले';

  @override
  String get mfgOrdersClose => 'यानंतर ऑर्डर बंद करा';

  @override
  String get mfgOrdersRemaining => 'अजून बनवायचे';

  @override
  String get mfgOrdersMaterials => 'उरलेल्यासाठी माल';

  @override
  String get mfgOrdersEntries => 'इतिहास';

  @override
  String get mfgOrdersUnitCost => 'एकक खर्च';

  @override
  String get mfgOrdersMaterialCost => 'मालाचा खर्च';

  @override
  String get mfgOrdersOverheadCost => 'ओव्हरहेड';

  @override
  String get mfgOrdersKindsIssue => 'जादा माल';

  @override
  String get mfgOrdersKindsComplete => 'उत्पादन';

  @override
  String get mfgOrdersReleaseNow => 'लगेच सुरू करा';

  @override
  String get mfgOrdersNone => 'अजून उत्पादन ऑर्डर नाहीत.';

  @override
  String get mfgOrdersSave => 'ऑर्डर तयार करा';

  @override
  String get mfgOrdersCancel => 'ऑर्डर रद्द करा';

  @override
  String get mfgMrpTitle => 'माल नियोजन (एमआरपी)';

  @override
  String get mfgMrpSubtitle =>
      'खुल्या विक्री ऑर्डर आणि पुनर्मागणी पातळी पूर्ण करण्यासाठी काय बनवायचे आणि काय खरेदी करायचे, स्टॉक आणि आधीच मागवलेले वजा करून.';

  @override
  String get mfgMrpAsOf => 'या तारखेनुसार नियोजन';

  @override
  String get mfgMrpAction => 'कृती';

  @override
  String get mfgMrpActionsMake => 'बनवा';

  @override
  String get mfgMrpActionsBuy => 'खरेदी करा';

  @override
  String get mfgMrpQty => 'प्रमाण';

  @override
  String get mfgMrpNeedBy => 'पर्यंत हवे';

  @override
  String get mfgMrpReleaseBy => 'सुरू / मागणी पर्यंत';

  @override
  String get mfgMrpOnHand => 'हातात';

  @override
  String get mfgMrpOnOrder => 'मागवलेले';

  @override
  String get mfgMrpSupplier => 'पुरवठादार';

  @override
  String get mfgMrpConvert => 'निवडलेल्यांच्या ऑर्डर तयार करा';

  @override
  String mfgMrpCreated(String orders) {
    return '$orders तयार झाल्या.';
  }

  @override
  String get mfgMrpNone =>
      'नियोजनाची गरज नाही: स्टॉक आणि ऑर्डर मागणी पूर्ण करतात.';

  @override
  String get mfgJobWorkTitle => 'जॉब वर्क';

  @override
  String get mfgJobWorkSubtitle =>
      'चलनावर जॉब वर्करकडे पाठवलेला आणि प्रक्रिया होऊन परत आलेला माल. कच्चा माल एका वर्षात परत यायला हवा (भांडवली वस्तू तीन वर्षांत).';

  @override
  String get mfgJobWorkSend => 'जॉब वर्कसाठी पाठवा';

  @override
  String get mfgJobWorkReceive => 'परत स्वीकारा';

  @override
  String get mfgJobWorkJobWorker => 'जॉब वर्कर';

  @override
  String get mfgJobWorkProcess => 'प्रक्रिया';

  @override
  String get mfgJobWorkSent => 'पाठवले';

  @override
  String get mfgJobWorkPending => 'अजून जॉब वर्करकडे';

  @override
  String get mfgJobWorkReturnBy => 'परतीची मुदत';

  @override
  String get mfgJobWorkOverdue => 'थकीत';

  @override
  String get mfgJobWorkReceived => 'स्वीकारलेली वस्तू';

  @override
  String get mfgJobWorkConsumed => 'वापरलेला माल';

  @override
  String get mfgJobWorkCharges => 'जॉब शुल्क (₹)';

  @override
  String get mfgJobWorkFrom => 'चलनातून';

  @override
  String get mfgJobWorkItc04 => 'ITC-04 (सहामाही)';

  @override
  String get mfgJobWorkHalf => 'सहामाही';

  @override
  String get mfgJobWorkHalvesH1 => 'एप्रिल–सप्टेंबर';

  @override
  String get mfgJobWorkHalvesH2 => 'ऑक्टोबर–मार्च';

  @override
  String get mfgJobWorkSentTable => 'पाठवलेला माल';

  @override
  String get mfgJobWorkReceivedTable => 'परत आलेला माल';

  @override
  String get mfgJobWorkPendingTable => 'जॉब वर्करकडे प्रलंबित';

  @override
  String get mfgJobWorkNone => 'अजून जॉब वर्क नाही.';

  @override
  String get mfgJobWorkCapitalGoods => 'भांडवली वस्तू';

  @override
  String get mfgErrorsBomCycle =>
      'यामुळे वर्तुळ तयार होते: वस्तूला स्वतःचीच गरज लागेल.';

  @override
  String get mfgErrorsBomEmpty => 'किमान एक माल जोडा.';

  @override
  String get mfgErrorsInvalidOutputQty => 'एका बॅचमध्ये किती बनते ते टाका.';

  @override
  String get mfgErrorsDuplicateComponent => 'एक माल दोनदा आला आहे.';

  @override
  String get mfgErrorsUnknownWorkCentre => 'कार्यकेंद्र निवडा.';

  @override
  String get mfgErrorsNoBom => 'या वस्तूचे सक्रिय बीओएम नाही.';

  @override
  String get mfgErrorsBomArchived => 'ते बीओएम संग्रहित आहे.';

  @override
  String get mfgErrorsOrderNotPlanned => 'फक्त नियोजित ऑर्डर सुरू करता येते.';

  @override
  String get mfgErrorsOrderNotReleased => 'आधी ऑर्डर सुरू करा.';

  @override
  String get mfgErrorsSupplierRequired =>
      'खरेदीच्या वस्तूंसाठी पुरवठादार निवडा.';

  @override
  String get mfgErrorsUnknownJobWorker =>
      'जॉब वर्कर म्हणून पुरवठादार किंवा ग्राहक निवडा.';

  @override
  String get mfgErrorsUnknownChallan => 'पाठवलेले चलन निवडा.';

  @override
  String get mfgErrorsChallanCancelled => 'ते चलन रद्द आहे.';

  @override
  String get mfgErrorsItemNotSent => 'ही वस्तू या चलनावर पाठवली नव्हती.';

  @override
  String get mfgErrorsMoreThanSent =>
      'हे जॉब वर्करकडे शिल्लक असलेल्यापेक्षा जास्त आहे.';

  @override
  String get mfgErrorsChallanHasReceipts =>
      'या चलनावर माल परत आला आहे; आधी ते रद्द करा.';

  @override
  String get posBillingTitle => 'बिलिंग';

  @override
  String get posBillingTerminal => 'काउंटर';

  @override
  String get posBillingChooseTerminal => 'काउंटर निवडा';

  @override
  String get posBillingOpenShift => 'पाळी सुरू करा';

  @override
  String get posBillingOpeningCash => 'सुरुवातीची रोख (₹)';

  @override
  String get posBillingCloseShift => 'पाळी बंद करा';

  @override
  String get posBillingCountedCash => 'मोजलेली रोख (₹)';

  @override
  String get posBillingExpected => 'अपेक्षित';

  @override
  String get posBillingDifference => 'फरक';

  @override
  String get posBillingSearch => 'बारकोड स्कॅन करा किंवा वस्तू शोधा';

  @override
  String get posBillingCart => 'बिल';

  @override
  String get posBillingEmpty => 'बिल सुरू करण्यासाठी वस्तू जोडा.';

  @override
  String get posBillingQty => 'प्रमाण';

  @override
  String get posBillingPrice => 'किंमत';

  @override
  String get posBillingAmount => 'रक्कम';

  @override
  String get posBillingDiscount => 'बिल सूट (₹)';

  @override
  String get posBillingCustomer => 'ग्राहक मोबाइल (गुणांसाठी)';

  @override
  String get posBillingCustomerName => 'नाव';

  @override
  String posBillingPoints(String points) {
    return '$points गुण';
  }

  @override
  String get posBillingRedeem => 'गुण वापरा';

  @override
  String posBillingRedeemable(String points, String value) {
    return '$points गुणांपर्यंत (₹$value)';
  }

  @override
  String get posBillingPayments => 'भरणा';

  @override
  String get posBillingModesCash => 'रोख';

  @override
  String get posBillingModesUpi => 'यूपीआय';

  @override
  String get posBillingModesCard => 'कार्ड';

  @override
  String get posBillingModesCredit => 'उधारीवर';

  @override
  String get posBillingReference => 'संदर्भ';

  @override
  String get posBillingAddPayment => 'विभागून भरणा';

  @override
  String get posBillingPay => 'बिल पूर्ण करा';

  @override
  String get posBillingTotal => 'एकूण';

  @override
  String get posBillingChange => 'परत द्यायचे सुटे';

  @override
  String get posBillingDue => 'अजून बाकी';

  @override
  String get posBillingTaxable => 'करपात्र';

  @override
  String get posBillingTax => 'जीएसटी';

  @override
  String get posBillingRoundOff => 'पूर्णांक';

  @override
  String posBillingDone(String number) {
    return 'बिल $number जतन झाले';
  }

  @override
  String get posBillingPrint => 'पावती छापा';

  @override
  String get posBillingNewBill => 'नवीन बिल';

  @override
  String get posBillingShiftTotals => 'ही पाळी';

  @override
  String get posBillingBills => 'बिले';

  @override
  String get posBillingDeviceTerminal =>
      'हा काउंटर त्याच्या उपकरणावरून बिल करतो (ऑफलाइन ॲप).';

  @override
  String posBillingApplyOffer(String name) {
    return 'Apply $name';
  }

  @override
  String get posBillsTitle => 'पीओएस बिले';

  @override
  String get posBillsSubtitle => 'एका दिवसाची सर्व काउंटरची बिले.';

  @override
  String get posBillsDate => 'तारीख';

  @override
  String get posBillsNumber => 'बिल क्र.';

  @override
  String get posBillsTime => 'वेळ';

  @override
  String get posBillsMode => 'भरणा पद्धत';

  @override
  String get posBillsVoid => 'रद्द करा';

  @override
  String get posBillsVoided => 'रद्द';

  @override
  String get posBillsReason => 'कारण';

  @override
  String get posBillsSummary => 'दिवसाचा सारांश';

  @override
  String get posBillsTopItems => 'सर्वाधिक विक्री';

  @override
  String get posBillsMismatch => 'उपकरणावरील एकूण वेगळी होती';

  @override
  String get posBillsNone => 'या दिवशी बिले नाहीत.';

  @override
  String get posSettingsTitle => 'काउंटर सेटिंग';

  @override
  String get posSettingsSubtitle =>
      'किंमत, लॉयल्टी पॉइंट, सवलत मर्यादा आणि काउंटर.';

  @override
  String get posSettingsPricesIncludeTax => 'किमतीत जीएसटी समाविष्ट';

  @override
  String get posSettingsLoyalty => 'लॉयल्टी गुण';

  @override
  String get posSettingsLoyaltyEnabled => 'लॉयल्टी गुण द्या';

  @override
  String get posSettingsPointsPer100 => 'प्रति ₹100 गुण';

  @override
  String get posSettingsPointValue => 'एका गुणाचे मूल्य (₹)';

  @override
  String get posSettingsMaxRedeem => 'गुणांनी भरता येणारा बिलाचा कमाल भाग (%)';

  @override
  String get posSettingsFooter => 'पावतीची तळटीप';

  @override
  String get posSettingsTerminals => 'काउंटर';

  @override
  String get posSettingsTerminalName => 'काउंटरचे नाव';

  @override
  String get posSettingsWarehouse => 'यातून विक्री';

  @override
  String get posSettingsDevice => 'ऑफलाइन उपकरण';

  @override
  String get posSettingsNoDevice => 'नाही (वेब बिलिंग)';

  @override
  String get posSettingsAddTerminal => 'काउंटर जोडा';

  @override
  String get posSettingsSave => 'जतन करा';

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
  String get posReceiptBillOfSupply => 'रोख मेमो';

  @override
  String get posReceiptThanks => 'धन्यवाद! पुन्हा भेट द्या.';

  @override
  String posReceiptPointsEarned(String points, String balance) {
    return 'मिळालेले गुण: $points · शिल्लक $balance';
  }

  @override
  String get posErrorsSessionNotOpen => 'आधी या काउंटरवर पाळी सुरू करा.';

  @override
  String get posErrorsSessionAlreadyOpen => 'या काउंटरवर पाळी आधीच सुरू आहे.';

  @override
  String get posErrorsSessionClosed => 'ती पाळी बंद आहे.';

  @override
  String get posErrorsDeviceTerminal =>
      'हा काउंटर त्याच्या उपकरणावरून बिल करतो.';

  @override
  String get posErrorsTerminalOnOtherDevice =>
      'हा काउंटर दुसऱ्या उपकरणाचा आहे.';

  @override
  String get posErrorsTooManyPoints =>
      'या बिलावर वापरता येतील त्यापेक्षा जास्त गुण.';

  @override
  String get posErrorsLoyaltyNotAvailable =>
      'आधी ग्राहकाचा मोबाइल क्रमांक टाका.';

  @override
  String get posErrorsOverpaidNonCash =>
      'यूपीआय आणि कार्ड बाकी रकमेपेक्षा जास्त असू शकत नाही.';

  @override
  String get posErrorsUnderpaid => 'बिल पूर्ण भरलेले नाही.';

  @override
  String get posErrorsInvalidPayment => 'भरण्याची रक्कम टाका.';

  @override
  String get posErrorsCustomerRequiredForCredit =>
      'उधारी विक्रीसाठी ग्राहक निवडा.';

  @override
  String get posErrorsDiscountExceedsAmount => 'सूट बिलापेक्षा जास्त आहे.';

  @override
  String get posErrorsVoidSameDayOnly => 'फक्त आजची बिले रद्द करता येतात.';

  @override
  String get posErrorsOrderNotOpen => 'ती ऑर्डर बंद आहे.';

  @override
  String get posErrorsBillNumberTaken => 'तो बिल क्रमांक आधीच वापरला आहे.';

  @override
  String get posErrorsInvalidPhone => '10 अंकी मोबाइल क्रमांक टाका.';

  @override
  String get posErrorsNoLines => 'किमान एक वस्तू जोडा.';

  @override
  String get posErrorsHelperIsSalesman =>
      'The helper cannot be the salesman on the same bill.';

  @override
  String get posErrorsOfferNoReturn =>
      'Goods bought on an offer that does not allow returns cannot be returned.';

  @override
  String get posDeviceNoTerminal =>
      'या उपकरणाला बिलिंग काउंटर नाही. वेबवर पीओएस सेटिंग्ज उघडा, या उपकरणाला काउंटर जोडा, मग सिंक करा.';

  @override
  String get posDeviceTodayBills => 'या उपकरणावरील आजची बिले';

  @override
  String get posDeviceWaiting => 'अपलोडच्या प्रतीक्षेत';

  @override
  String get posDeviceUploaded => 'अपलोड झाले';

  @override
  String posDeviceFailed(String error) {
    return 'स्वीकारले नाही: $error';
  }

  @override
  String posDeviceMismatch(String total) {
    return 'सर्व्हरवरील एकूण $total';
  }

  @override
  String get posDeviceOfflineNote =>
      'बिलांना या उपकरणावर क्रमांक मिळतात आणि ऑनलाइन असताना ती अपलोड होतात.';

  @override
  String get posDeviceNoFiscalYear =>
      'आजची तारीख कोणत्याही आर्थिक वर्षात नाही. आधी क्लाउडशी सिंक करा.';

  @override
  String get posPromoReferredBy => 'कोणी पाठवले (मोबाईल)';

  @override
  String posPromoReferredHint(String points) {
    return 'त्यांना $points पॉइंट मिळतील';
  }

  @override
  String get posPromoCoupon => 'कूपन कोड';

  @override
  String posPromoCouponOk(String off) {
    return '$off सूट';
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
    return 'गिफ्ट व्हाउचर $code';
  }

  @override
  String get posPromoToPay => 'भरायचे';

  @override
  String get posPromoVoucherCode => 'गिफ्ट व्हाउचर कोड';

  @override
  String get posPromoUseVoucher => 'व्हाउचर वापरा';

  @override
  String get posPromoReferralPoints => 'रेफरल पॉइंट';

  @override
  String get posPromoReferralPointsHint =>
      'ज्या सदस्याने पाठवलेला ग्राहक सामील होऊन खरेदी करतो त्याला (0 = बंद)';

  @override
  String get posPromoErrorsCouponNotFound => 'असे कूपन नाही, किंवा बंद आहे.';

  @override
  String get posPromoErrorsCouponNotValidToday => 'हे कूपन आज वैध नाही.';

  @override
  String get posPromoErrorsCouponUsedUp => 'हे कूपन पूर्ण वापरले गेले आहे.';

  @override
  String get posPromoErrorsCouponMinBill =>
      'बिल या कूपनच्या किमान रकमेपेक्षा कमी आहे.';

  @override
  String get posPromoErrorsCardNotFound =>
      'असे डिस्काउंट कार्ड नाही, किंवा बंद आहे.';

  @override
  String get posPromoErrorsCardExpired =>
      'या डिस्काउंट कार्डची मुदत संपली आहे.';

  @override
  String get posPromoErrorsVoucherNotFound => 'त्या कोडचे गिफ्ट व्हाउचर नाही.';

  @override
  String get posPromoErrorsVoucherNotUsable =>
      'हे गिफ्ट व्हाउचर पूर्ण वापरले किंवा मुदत संपली.';

  @override
  String get posPromoErrorsVoucherBalanceLow =>
      'व्हाउचरवर एवढी रक्कम उरलेली नाही.';

  @override
  String get posPromoErrorsVoucherMoreThanBill =>
      'व्हाउचरची रक्कम बिलापेक्षा जास्त आहे.';

  @override
  String get posPromoErrorsVoucherTwice => 'तेच व्हाउचर दोनदा टाकले.';

  @override
  String get posPromoErrorsOnlineOnly =>
      'कूपन, कार्ड आणि गिफ्ट व्हाउचरसाठी ऑनलाईन काउंटर हवा.';

  @override
  String get posCounterControls => 'काउंटर नियंत्रण';

  @override
  String get posCounterAllowRateChange => 'कॅशियर दर बदलू शकतात';

  @override
  String get posCounterRequireSalesman => 'प्रत्येक ओळीला सेल्समन आवश्यक';

  @override
  String get posCounterMaxLineDiscount => 'कमाल ओळ सूट, %';

  @override
  String get posCounterMaxBillDiscount => 'कमाल बिल सूट, %';

  @override
  String get posCounterLimitHint =>
      'रिकामे: मर्यादा नाही. जास्तीसाठी मंजूरकर्त्याचे कारण हवे.';

  @override
  String get posCounterSalesman => 'सेल्समन';

  @override
  String get posCounterNoSalesman => 'सेल्समन नाही';

  @override
  String get posCounterBillSalesman => 'बिलाचा सेल्समन';

  @override
  String get posCounterRate => 'दर';

  @override
  String get posCounterRateLocked => 'दर लॉक आहे';

  @override
  String get posCounterDisc => 'सूट ₹';

  @override
  String get posCounterLineDiscount => 'ओळ सूट रुपयांत';

  @override
  String posCounterVisits(String n) {
    return 'भेटी: $n';
  }

  @override
  String posCounterSpent(String v) {
    return 'खर्च $v';
  }

  @override
  String posCounterReturned(String v) {
    return 'परत $v';
  }

  @override
  String posCounterLastVisit(String date) {
    return 'शेवटची $date';
  }

  @override
  String get posCounterBuys => 'सहसा घेतात';

  @override
  String get posCounterNewCustomer => 'नवीन ग्राहक: या बिलाने सामील होतील.';

  @override
  String get posCounterApprovalReason => 'मंजुरीचे कारण';

  @override
  String get posCounterBrokenRate => 'दर बदलला';

  @override
  String get posCounterBrokenLineDiscount => 'ओळ सूट मर्यादेपेक्षा जास्त';

  @override
  String get posCounterBrokenBillDiscount => 'बिल सूट मर्यादेपेक्षा जास्त';

  @override
  String get posCounterNeedsApprover => 'मॅनेजरची मंजुरी हवी';

  @override
  String get posCounterHold => 'बिल थांबवा';

  @override
  String posCounterHeldBills(String n) {
    return 'थांबवलेली बिले ($n)';
  }

  @override
  String get posCounterHoldLabel => 'कोणासाठी? (ऐच्छिक)';

  @override
  String get posCounterHoldNow => 'थांबवा';

  @override
  String get posCounterUnnamed => 'ग्राहक';

  @override
  String posCounterPieces(String n) {
    return 'नग: $n';
  }

  @override
  String get posCounterResume => 'याचे बिल करा';

  @override
  String get posCounterNoneHeld => 'थांबवलेले बिल नाही.';

  @override
  String get posCounterHoldFirst =>
      'दुसरे घेण्यापूर्वी चालू बिल थांबवा किंवा पूर्ण करा.';

  @override
  String get posCounterSizeStock => 'येथे साइजनुसार स्टॉक';

  @override
  String get posCounterAddSize => 'हा रंग आणि साइज जोडा';

  @override
  String get posCounterKeysSearch => 'स्कॅन किंवा शोध';

  @override
  String get posCounterKeysHold => 'बिल थांबवा';

  @override
  String get posCounterKeysHeld => 'थांबवलेली बिले';

  @override
  String get posCounterKeysCustomer => 'ग्राहक';

  @override
  String get posCounterKeysDiscount => 'सूट';

  @override
  String get posCounterKeysCash => 'पूर्ण रोख';

  @override
  String get posCounterKeysUpi => 'पूर्ण UPI';

  @override
  String get posCounterKeysCard => 'पूर्ण कार्ड';

  @override
  String get posCounterKeysPay => 'बिल पूर्ण करा';

  @override
  String get posCounterKeysExchange => 'परत किंवा बदल';

  @override
  String get posCounterErrorsRateLocked =>
      'दर लॉक आहे. मॅनेजर कारणासह परवानगी देऊ शकतात.';

  @override
  String get posCounterErrorsDiscountOverLimit =>
      'ओळ सूट मर्यादेपेक्षा जास्त आहे. मॅनेजर कारणासह परवानगी देऊ शकतात.';

  @override
  String get posCounterErrorsBillDiscountOverLimit =>
      'बिल सूट मर्यादेपेक्षा जास्त आहे. मॅनेजर कारणासह परवानगी देऊ शकतात.';

  @override
  String get posCounterErrorsSalesmanRequired =>
      'प्रत्येक ओळीचा सेल्समन निवडा.';

  @override
  String get posCounterErrorsUnknownSalesman =>
      'तो सेल्समन कर्मचारी यादीत नाही.';

  @override
  String get posCounterErrorsHeldBillGone =>
      'ते थांबवलेले बिल आधीच घेतले गेले.';

  @override
  String get posCounterAutoSendBill =>
      'ग्राहकाने मोबाइल दिल्यास बिल आपोआप व्हॉट्सॲपवर पाठवा';

  @override
  String get posCounterBrowse => 'वस्तू पहा';

  @override
  String get posCounterItem => 'वस्तू';

  @override
  String posCounterPiecesInBill(String n) {
    return 'बिलात $n नग';
  }

  @override
  String posCounterGrossAtRate(String v) {
    return 'दराने एकूण $v';
  }

  @override
  String get posCounterOffers => 'सवलत आणि ऑफर';

  @override
  String get posCounterBreakdown => 'बिलाचा तपशील';

  @override
  String get posCounterInclGst => 'GST सह';

  @override
  String get posCounterBillItems => 'बिलातील वस्तू';

  @override
  String get posCounterScanToStart =>
      'बिल सुरू करण्यासाठी बारकोड स्कॅन करा किंवा शोधा. होल्ड बिल घेण्यासाठी F4 दाबा.';

  @override
  String get posCounterBillHelper => 'Helper';

  @override
  String get posCounterSerials => 'Serial numbers, one for each piece';

  @override
  String get bankingAccountsTitle => 'बँका';

  @override
  String get bankingAccountsSubtitle => 'तुमची बँक विवरणे हिशेबाशी जुळवा.';

  @override
  String get bankingAccountsBookBalance => 'हिशेबानुसार';

  @override
  String get bankingAccountsStatementBalance => 'बँकेनुसार';

  @override
  String bankingAccountsAsOf(String date) {
    return '$date रोजी';
  }

  @override
  String bankingAccountsUnmatched(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: 'जुळवायच्या $count ओळी',
      one: 'जुळवायची $count ओळ',
    );
    return '$_temp0';
  }

  @override
  String get bankingAccountsAllMatched => 'सर्व जुळले';

  @override
  String get bankingAccountsNone =>
      'अजून बँक खाती नाहीत. खातेसूचीत Bank Accounts खाली खाते जोडा.';

  @override
  String get bankingAccountsReconcile => 'जुळवणी करा';

  @override
  String get bankingAccountsNoStatement => 'अजून विवरण नाही';

  @override
  String get bankingProfileTitle => 'बँक तपशील';

  @override
  String get bankingProfileBankName => 'बँक';

  @override
  String get bankingProfileLast4 => 'खाते (शेवटचे 4 अंक)';

  @override
  String get bankingProfileIfsc => 'आयएफएससी';

  @override
  String get bankingProfileSave => 'जतन करा';

  @override
  String get bankingImportTitle => 'विवरण आयात करा';

  @override
  String get bankingImportHint =>
      'नेट बँकिंगमधून विवरण CSV मध्ये डाउनलोड करा (Excel मधून: Save As → CSV). स्तंभ त्यांच्या शीर्षकांवरून ओळखले जातात, त्यामुळे बहुतेक भारतीय बँका चालतात.';

  @override
  String get bankingImportFile => 'विवरण फाइल (CSV)';

  @override
  String get bankingImportButton => 'आयात करा';

  @override
  String bankingImportDone(String added, String duplicates, String matched) {
    return '$added ओळी जोडल्या, $duplicates आधीच होत्या, $matched आपोआप जुळल्या.';
  }

  @override
  String get bankingFeedTitle => 'बँक फीड';

  @override
  String get bankingFeedHint =>
      'तुम्ही संमती मंजूर केल्यावर व्यवहार RBI अकाउंट ॲग्रिगेटर प्रणालीद्वारे येतात. प्रदाता जोडेपर्यंत सिम्युलेटर काम करतो.';

  @override
  String get bankingFeedConnect => 'जोडा';

  @override
  String get bankingFeedFetch => 'आता आणा';

  @override
  String get bankingFeedDisconnect => 'जोडणी काढा';

  @override
  String get bankingFeedStatusesActive => 'जोडलेले';

  @override
  String get bankingFeedStatusesPending => 'संमतीच्या प्रतीक्षेत';

  @override
  String get bankingFeedStatusesRevoked => 'जोडणी काढली';

  @override
  String bankingFeedFetched(String date) {
    return '$date पर्यंत आणले';
  }

  @override
  String bankingFeedDone(String added, String matched) {
    return '$added नवीन व्यवहार, $matched जुळले.';
  }

  @override
  String get bankingTabsOpen => 'जुळवायचे';

  @override
  String get bankingTabsMatched => 'जुळलेले';

  @override
  String get bankingTabsIgnored => 'दुर्लक्षित';

  @override
  String get bankingTabsBrs => 'जुळवणी विवरण';

  @override
  String get bankingLinesDate => 'तारीख';

  @override
  String get bankingLinesDescription => 'तपशील';

  @override
  String get bankingLinesWithdrawal => 'काढले';

  @override
  String get bankingLinesDeposit => 'जमा';

  @override
  String get bankingLinesBalance => 'शिल्लक';

  @override
  String get bankingLinesSuggestion => 'असे दिसते';

  @override
  String get bankingLinesAccept => 'जुळवा';

  @override
  String get bankingLinesCreate => 'नोंद करा';

  @override
  String get bankingLinesIgnore => 'दुर्लक्ष करा';

  @override
  String get bankingLinesByHand => 'नोंद शोधा';

  @override
  String get bankingLinesUnmatch => 'जुळणी काढा';

  @override
  String get bankingLinesRestore => 'परत आणा';

  @override
  String get bankingLinesAccount => 'या खात्यात नोंदवा';

  @override
  String get bankingLinesNarration => 'तपशील';

  @override
  String bankingLinesRule(String account) {
    return 'नियम: $account';
  }

  @override
  String get bankingLinesApplyRules => 'नियमानुसार सर्व नोंदवा';

  @override
  String bankingLinesRulesDone(String count) {
    return '$count नोंदी झाल्या.';
  }

  @override
  String get bankingLinesNone => 'येथे काहीही नाही.';

  @override
  String bankingLinesEntries(String from, String to) {
    return '$from ते $to मधील न जुळलेल्या नोंदी';
  }

  @override
  String get bankingLinesMatchSelected => 'निवडलेले जुळवा';

  @override
  String bankingLinesSelectedTotal(String total, String amount) {
    return '$amount पैकी $total निवडले';
  }

  @override
  String get bankingLinesReasonsAmount => 'सारखी रक्कम';

  @override
  String get bankingLinesReasonsSameDay => 'त्याच दिवशी';

  @override
  String get bankingLinesReasonsReference => 'सारखा संदर्भ';

  @override
  String get bankingLinesReasonsParty => 'पक्षाचे नाव';

  @override
  String get bankingLinesIgnoreReason => 'Why is this line being set aside?';

  @override
  String get bankingLinesIgnoreHint =>
      'The reason and your name are kept. The line stays a difference in the reconciliation until an entry is made for it.';

  @override
  String get bankingLinesIgnoreSubmit => 'Set aside';

  @override
  String get bankingBrsAsOf => 'या तारखेला';

  @override
  String get bankingBrsPerBooks => 'हिशेबानुसार शिल्लक';

  @override
  String get bankingBrsNotPresented => 'अधिक: दिलेले पण अजून न वटलेले धनादेश';

  @override
  String get bankingBrsNotCredited => 'वजा: बँकेने अजून जमा न केलेल्या ठेवी';

  @override
  String get bankingBrsBankDebits => 'वजा: हिशेबात नसलेले बँकेचे नावे';

  @override
  String get bankingBrsBankCredits => 'अधिक: हिशेबात नसलेले बँकेचे जमा';

  @override
  String get bankingBrsPerBank => 'बँकेनुसार शिल्लक';

  @override
  String bankingBrsStatement(String date) {
    return '$date रोजी विवरण शिल्लक';
  }

  @override
  String get bankingBrsDifference => 'फरक';

  @override
  String get bankingBrsBalanced => 'जुळले';

  @override
  String get bankingRulesTitle => 'बँक नियम';

  @override
  String get bankingRulesSubtitle =>
      'हे शब्द असलेल्या विवरण ओळी एका क्लिकमध्ये खात्यात नोंदवल्या जातात (बँक शुल्क, व्याज, स्थायी सूचना).';

  @override
  String get bankingRulesContains => 'तपशीलात आहे';

  @override
  String get bankingRulesDirection => 'पैसे';

  @override
  String get bankingRulesDirectionsIn => 'आले';

  @override
  String get bankingRulesDirectionsOut => 'गेले';

  @override
  String get bankingRulesDirectionsAny => 'आले किंवा गेले';

  @override
  String get bankingRulesAccount => 'यात नोंदवा';

  @override
  String get bankingRulesNarration => 'तपशील';

  @override
  String get bankingRulesPriority => 'प्राधान्य';

  @override
  String get bankingRulesAdd => 'नियम जोडा';

  @override
  String get bankingRulesSave => 'जतन करा';

  @override
  String get bankingSettlementsTitle => 'गेटवे सेटलमेंट';

  @override
  String get bankingSettlementsSubtitle =>
      'Razorpay, PhonePe, Paytm इत्यादींकडून येणारी रक्कम: संकलन वजा परतावे, शुल्क आणि शुल्कावरील जीएसटी, बँकेत एकच जमा म्हणून.';

  @override
  String get bankingSettlementsProvider => 'गेटवे';

  @override
  String get bankingSettlementsBank => 'यात जमा';

  @override
  String get bankingSettlementsClearing => 'संकलन येथे नोंदवले होते';

  @override
  String get bankingSettlementsFile => 'सेटलमेंट अहवाल (CSV)';

  @override
  String get bankingSettlementsImport => 'आयात करा';

  @override
  String bankingSettlementsDone(String posted, String skipped, String matched) {
    return '$posted रकमा नोंदवल्या, $skipped आधीच झाल्या होत्या, $matched बँकेशी जुळल्या.';
  }

  @override
  String get bankingSettlementsSettlementId => 'सेटलमेंट';

  @override
  String get bankingSettlementsSettledOn => 'सेटल तारीख';

  @override
  String get bankingSettlementsPayments => 'भरणा';

  @override
  String get bankingSettlementsGross => 'संकलित';

  @override
  String get bankingSettlementsRefunds => 'परतावे';

  @override
  String get bankingSettlementsFees => 'शुल्क';

  @override
  String get bankingSettlementsTax => 'शुल्कावर जीएसटी';

  @override
  String get bankingSettlementsNet => 'दिलेली रक्कम';

  @override
  String get bankingSettlementsMatched => 'बँकेत';

  @override
  String get bankingSettlementsNone => 'अजून सेटलमेंट नाहीत.';

  @override
  String get bankingErrorsNoHeader =>
      'शीर्षक ओळ सापडली नाही. विवरण त्याच्या स्तंभ शीर्षकांसह CSV म्हणून जतन करा.';

  @override
  String get bankingErrorsNoRows => 'फाइलमध्ये व्यवहार सापडले नाहीत.';

  @override
  String get bankingErrorsBadAmount => 'फाइलमधील एक रक्कम वाचता आली नाही.';

  @override
  String get bankingErrorsUnknownFormat =>
      'हा सेटलमेंट अहवाल वाटत नाही (settlement id, amount आणि fee स्तंभ हवेत).';

  @override
  String get bankingErrorsInvalidFile => 'फाइल वाचता आली नाही.';

  @override
  String get bankingErrorsNotABankAccount => 'Bank Accounts खालील खाते निवडा.';

  @override
  String get bankingErrorsFeedNotConnected => 'आधी बँक फीड जोडा.';

  @override
  String get bankingErrorsLineAlreadyMatched => 'ती ओळ आधीच जुळली आहे.';

  @override
  String get bankingErrorsVoucherNotOpen =>
      'ती नोंद आधीच जुळली आहे किंवा रद्द आहे.';

  @override
  String get bankingErrorsWrongDirection =>
      'आलेले पैसे फक्त पावत्यांशी, गेलेले फक्त भरण्यांशी जुळतात.';

  @override
  String get bankingErrorsAmountsDiffer =>
      'नोंदींची बेरीज ओळीच्या रकमेइतकी होत नाही.';

  @override
  String get bankingErrorsSameAccount => 'वेगळे खाते निवडा.';

  @override
  String get bankingErrorsInvalidIfsc => 'वैध आयएफएससी टाका.';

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
  String get assetsRegisterTitle => 'स्थिर मालमत्ता';

  @override
  String get assetsRegisterSubtitle =>
      'नोंदवही, कंपनी कायद्यानुसार घसारा आणि आयकर गट तक्ता.';

  @override
  String get assetsRegisterNew => 'मालमत्ता जोडा';

  @override
  String get assetsRegisterCode => 'कोड';

  @override
  String get assetsRegisterName => 'मालमत्ता';

  @override
  String get assetsRegisterClass => 'वर्ग';

  @override
  String get assetsRegisterPurchased => 'खरेदी';

  @override
  String get assetsRegisterPutToUse => 'वापरात पासून';

  @override
  String get assetsRegisterCost => 'किंमत';

  @override
  String get assetsRegisterAccumulated => 'आजपर्यंतचा घसारा';

  @override
  String get assetsRegisterBookValue => 'पुस्तकी मूल्य';

  @override
  String get assetsRegisterStatus => 'स्थिती';

  @override
  String get assetsRegisterStatusesActive => 'वापरात';

  @override
  String get assetsRegisterStatusesDisposed => 'विकले / भंगार';

  @override
  String get assetsRegisterLocation => 'ठिकाण';

  @override
  String get assetsRegisterSerialNo => 'अनुक्रमांक';

  @override
  String get assetsRegisterCustodian => 'यांच्याकडे';

  @override
  String get assetsRegisterNone => 'अजून मालमत्ता नाही.';

  @override
  String get assetsClassesTitle => 'मालमत्ता वर्ग';

  @override
  String get assetsClassesPresets => 'मानक वर्ग जोडा';

  @override
  String get assetsClassesPreset => 'वर्ग';

  @override
  String get assetsClassesAdd => 'जोडा';

  @override
  String get assetsClassesCustom => 'किंवा तुमचा स्वतःचा ठरवा';

  @override
  String get assetsClassesName => 'नाव';

  @override
  String get assetsClassesMethod => 'पद्धत';

  @override
  String get assetsClassesMethodsSlm => 'सरळ रेषा';

  @override
  String get assetsClassesMethodsWdv => 'लिखित मूल्य (WDV)';

  @override
  String get assetsClassesLife => 'उपयुक्त आयुष्य (वर्षे)';

  @override
  String get assetsClassesResidual => 'अवशिष्ट मूल्य %';

  @override
  String get assetsClassesItBlock => 'आयकर गट';

  @override
  String get assetsClassesItRate => 'कर दर %';

  @override
  String get assetsClassesBlocksBuilding => 'इमारती';

  @override
  String get assetsClassesBlocksPlantMachinery => 'संयंत्र आणि यंत्रसामग्री';

  @override
  String get assetsClassesBlocksFurniture => 'फर्निचर आणि फिटिंग्ज';

  @override
  String get assetsClassesBlocksComputers => 'संगणक आणि सॉफ्टवेअर';

  @override
  String get assetsClassesBlocksIntangibles => 'अमूर्त मालमत्ता';

  @override
  String get assetsFormAcquisition => 'कशी आली';

  @override
  String get assetsFormAcquisitionsSupplier => 'उधारीवर खरेदी';

  @override
  String get assetsFormAcquisitionsPaid => 'रोख किंवा बँकेतून भरले';

  @override
  String get assetsFormAcquisitionsOpening => 'आधीच हिशेबात (पुढे आणलेली)';

  @override
  String get assetsFormSupplier => 'पुरवठादार';

  @override
  String get assetsFormPaidFrom => 'यातून भरले';

  @override
  String get assetsFormGstRate => 'जीएसटी दर % (इनपुट क्रेडिट घेतले)';

  @override
  String get assetsFormSupplierGstin => 'पुरवठादाराचा जीएसटीआयएन';

  @override
  String get assetsFormInvoiceRef => 'बिल क्र.';

  @override
  String get assetsFormOpeningAccumulated => 'आधी लावलेला घसारा';

  @override
  String get assetsFormNotes => 'टिपा';

  @override
  String get assetsFormSave => 'मालमत्ता जोडा';

  @override
  String get assetsDetailHistory => 'लावलेला घसारा';

  @override
  String get assetsDetailPeriod => 'कालावधी';

  @override
  String get assetsDetailDays => 'दिवस';

  @override
  String get assetsDetailVoucher => 'नोंद';

  @override
  String get assetsDetailDispose => 'विका किंवा भंगारात काढा';

  @override
  String get assetsDetailDisposeDate => 'तारीख';

  @override
  String get assetsDetailSaleValue => 'विक्री मूल्य (₹, भंगार असल्यास 0)';

  @override
  String get assetsDetailReceivedIn => 'यात मिळाले';

  @override
  String get assetsDetailSaleGst => 'विक्रीवर जीएसटी %';

  @override
  String get assetsDetailBuyerState =>
      'खरेदीदाराचे राज्य (तुमच्या राज्याबाहेर असल्यास)';

  @override
  String get assetsDetailDisposeButton => 'विक्री नोंदवा';

  @override
  String assetsDetailDisposed(String date, String value) {
    return '$date रोजी $value ला विकले';
  }

  @override
  String get assetsDetailProfit => 'विक्रीवर नफा';

  @override
  String get assetsDetailLoss => 'विक्रीवर तोटा';

  @override
  String get assetsDetailPurchase => 'खरेदी नोंद';

  @override
  String get assetsDepreciationTitle => 'घसारा';

  @override
  String get assetsDepreciationSubtitle =>
      'महिना, तिमाही किंवा वर्षाचा घसारा लावा. प्रत्येक मालमत्ता शेवटच्या वेळी जिथे थांबली तिथून पुढे जाते.';

  @override
  String get assetsDepreciationFrom => 'पासून';

  @override
  String get assetsDepreciationTo => 'पर्यंत';

  @override
  String get assetsDepreciationPreview => 'मोजा';

  @override
  String get assetsDepreciationPost => 'घसारा नोंदवा';

  @override
  String get assetsDepreciationTotal => 'एकूण';

  @override
  String get assetsDepreciationRuns => 'नोंदी';

  @override
  String get assetsDepreciationNone => 'या कालावधीत लावण्यासारखे काही नाही.';

  @override
  String get assetsDepreciationCancel => 'नोंद रद्द करा';

  @override
  String assetsDepreciationAssets(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count मालमत्ता',
      one: '$count मालमत्ता',
    );
    return '$_temp0';
  }

  @override
  String get assetsItTitle => 'आयकर घसारा';

  @override
  String get assetsItSubtitle =>
      'गटनिहाय, कर लेखापरीक्षण अहवालाप्रमाणे (फॉर्म 3CD, कलम 18). 180 दिवसांपेक्षा कमी वापरलेल्या भरींना निम्मा दर.';

  @override
  String get assetsItFy => 'वर्ष';

  @override
  String get assetsItBlock => 'गट';

  @override
  String get assetsItRate => 'दर';

  @override
  String get assetsItOpening => 'सुरुवातीचे WDV';

  @override
  String get assetsItAddFull => 'भर (180 दिवस किंवा जास्त)';

  @override
  String get assetsItAddHalf => 'भर (180 दिवसांपेक्षा कमी)';

  @override
  String get assetsItSales => 'विक्री';

  @override
  String get assetsItDepreciation => 'घसारा';

  @override
  String get assetsItClosing => 'अखेरचे WDV';

  @override
  String get assetsItGain => 'अल्पकालीन लाभ';

  @override
  String get assetsItLoss => 'अल्पकालीन तोटा';

  @override
  String get assetsItOpeningTitle => 'सुरुवातीचे लिखित मूल्य';

  @override
  String get assetsItOpeningHint =>
      'तुमच्या शेवटच्या कर रिटर्नवरून पहिल्या वर्षाच्या सुरुवातीचे प्रत्येक गटाचे WDV टाका; पुढील वर्षे आपोआप पुढे जातात.';

  @override
  String get assetsItSave => 'जतन करा';

  @override
  String get assetsItTotal => 'एकूण';

  @override
  String get assetsItNone => 'या वर्षी मालमत्ता नाही.';

  @override
  String get assetsErrorsClassExists => 'तो वर्ग आधीच आहे.';

  @override
  String get assetsErrorsClassIncomplete => 'नाव, आयुष्य आणि कर गट भरा.';

  @override
  String get assetsErrorsUnknownPreset => 'वर्ग निवडा.';

  @override
  String get assetsErrorsInvalidLife => 'उपयुक्त आयुष्य वर्षांत टाका.';

  @override
  String get assetsErrorsInvalidResidual =>
      'लिखित मूल्य पद्धतीसाठी अवशिष्ट मूल्य 0% पेक्षा जास्त हवे.';

  @override
  String get assetsErrorsUnknownClass => 'वर्ग निवडा.';

  @override
  String get assetsErrorsClassArchived => 'तो वर्ग संग्रहित आहे.';

  @override
  String get assetsErrorsInvalidCost => 'किंमत टाका.';

  @override
  String get assetsErrorsUsedBeforeBought => 'खरेदीपूर्वी वापरात असू शकत नाही.';

  @override
  String get assetsErrorsAccountRequired => 'खाते निवडा.';

  @override
  String get assetsErrorsNotASupplier => 'पुरवठादार निवडा.';

  @override
  String get assetsErrorsNotCashOrBank => 'रोख किंवा बँक खाते निवडा.';

  @override
  String get assetsErrorsSupplierGstinRequired =>
      'इनपुट क्रेडिट घेण्यासाठी पुरवठादाराचा जीएसटीआयएन टाका.';

  @override
  String get assetsErrorsPeriodCrossesYear => 'कालावधी एकाच आर्थिक वर्षात हवा.';

  @override
  String get assetsErrorsNothingToDepreciate =>
      'या कालावधीत लावण्यासारखे काही नाही.';

  @override
  String get assetsErrorsLaterRunExists =>
      'नंतरच्या नोंदीत या मालमत्तांवर घसारा आहे; आधी ती रद्द करा.';

  @override
  String get assetsErrorsAssetDisposed =>
      'या नोंदीतील एक मालमत्ता विकली गेली आहे.';

  @override
  String get assetsErrorsAlreadyDisposed => 'ही मालमत्ता आधीच विकली आहे.';

  @override
  String get assetsErrorsSoldBeforeUse =>
      'विक्रीची तारीख वापरात येण्यापूर्वीची आहे.';

  @override
  String get assetsErrorsDepreciatedPastSale =>
      'विक्री तारखेनंतरचा घसारा लावला आहे; आधी ती नोंद रद्द करा.';

  @override
  String get assetsErrorsInvalidDepreciation => 'घसारा मोजता आला नाही.';

  @override
  String get assetsErrorsInvalidFy => 'वर्ष निवडा.';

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
  String get expensesClaimsTitle => 'खर्च दावे';

  @override
  String get expensesClaimsSubtitle =>
      'कर्मचारी केलेल्या खर्चाचा दावा करतात; मंजुरीवर तो नोंदवला जातो (परवानगी असल्यास जीएसटी क्रेडिटसह) आणि भरल्यावर पूर्ण होतो.';

  @override
  String get expensesClaimsNew => 'नवीन दावा';

  @override
  String get expensesClaimsNumber => 'दावा';

  @override
  String get expensesClaimsEmployee => 'कर्मचारी';

  @override
  String get expensesClaimsDate => 'तारीख';

  @override
  String get expensesClaimsClaimTitle => 'उद्देश';

  @override
  String get expensesClaimsTotal => 'रक्कम';

  @override
  String get expensesClaimsItc => 'जीएसटी क्रेडिट';

  @override
  String get expensesClaimsStatus => 'स्थिती';

  @override
  String get expensesClaimsStatusesDraft => 'मसुदा';

  @override
  String get expensesClaimsStatusesSubmitted => 'मंजुरीच्या प्रतीक्षेत';

  @override
  String get expensesClaimsStatusesApproved => 'मंजूर';

  @override
  String get expensesClaimsStatusesRejected => 'नाकारले';

  @override
  String get expensesClaimsStatusesPaid => 'दिले';

  @override
  String get expensesClaimsStatusesCancelled => 'रद्द';

  @override
  String get expensesClaimsWaiting => 'मंजुरीच्या प्रतीक्षेत';

  @override
  String get expensesClaimsToPay => 'मंजूर, द्यायचे';

  @override
  String get expensesClaimsNone => 'अजून दावे नाहीत.';

  @override
  String get expensesClaimsAll => 'सर्व';

  @override
  String get expensesFormTitle => 'खर्च दावा';

  @override
  String get expensesFormProject => 'प्रकल्प';

  @override
  String get expensesFormLines => 'खर्च';

  @override
  String get expensesFormCategory => 'प्रकार';

  @override
  String get expensesFormDescription => 'तपशील';

  @override
  String get expensesFormAmount => 'रक्कम (₹)';

  @override
  String get expensesFormGstRate => 'जीएसटी %';

  @override
  String get expensesFormVendor => 'विक्रेता';

  @override
  String get expensesFormVendorGstin => 'विक्रेत्याचा जीएसटीआयएन';

  @override
  String get expensesFormInvoiceNo => 'बिल क्र.';

  @override
  String get expensesFormReceipt => 'पावती';

  @override
  String get expensesFormUpload => 'जोडा';

  @override
  String get expensesFormRead => 'पावती वाचा';

  @override
  String get expensesFormReading => 'वाचत आहे…';

  @override
  String get expensesFormReadDone => 'पावतीवरून भरले. कृपया तपासा.';

  @override
  String get expensesFormReadNone =>
      'ही पावती वाचता आली नाही; कृपया तपशील भरा.';

  @override
  String get expensesFormReadDemo =>
      'आपोआप वाचणे सुरू केलेले नाही; कृपया तपशील भरा.';

  @override
  String get expensesFormAddLine => 'खर्च जोडा';

  @override
  String get expensesFormSaveDraft => 'मसुदा जतन करा';

  @override
  String get expensesFormSubmit => 'मंजुरीसाठी पाठवा';

  @override
  String get expensesFormItcHint =>
      'बिल कंपनीच्या नावे विक्रेत्याच्या जीएसटीआयएनसह कर बीजक असेल आणि प्रकाराला परवानगी असेल तेव्हा जीएसटी क्रेडिट घेतले जाते.';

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
  String get expensesDetailApprove => 'मंजूर करा';

  @override
  String get expensesDetailReject => 'नाकारा';

  @override
  String get expensesDetailReason => 'कारण';

  @override
  String get expensesDetailPay => 'द्या';

  @override
  String get expensesDetailPayFrom => 'यातून द्या';

  @override
  String get expensesDetailPaidOn => 'भरण्याची तारीख';

  @override
  String get expensesDetailEdit => 'बदला';

  @override
  String get expensesDetailSubmit => 'पाठवा';

  @override
  String get expensesDetailCancel => 'दावा रद्द करा';

  @override
  String get expensesDetailVoucher => 'खर्च नोंद';

  @override
  String get expensesDetailPaymentVoucher => 'भरणा';

  @override
  String expensesDetailRejected(String reason) {
    return 'नाकारले: $reason';
  }

  @override
  String get expensesDetailReceipt => 'पावती पहा';

  @override
  String get expensesCategoriesTitle => 'खर्च प्रकार';

  @override
  String get expensesCategoriesSubtitle =>
      'प्रत्येक प्रकारचा खर्च कोणत्या खात्यात जातो, मर्यादा आणि जीएसटी क्रेडिट अवरोधित आहे का (कलम 17(5)).';

  @override
  String get expensesCategoriesName => 'प्रकार';

  @override
  String get expensesCategoriesAccount => 'खाते';

  @override
  String get expensesCategoriesBlocked => 'जीएसटी क्रेडिट नाही';

  @override
  String get expensesCategoriesLimit => 'प्रति दावा मर्यादा (₹)';

  @override
  String get expensesCategoriesReceiptAbove =>
      'यापेक्षा जास्त असल्यास पावती हवी (₹)';

  @override
  String get expensesCategoriesAdd => 'प्रकार जोडा';

  @override
  String get expensesCategoriesSave => 'जतन करा';

  @override
  String get expensesCategoriesPerKm => 'Rs per km';

  @override
  String get expensesCategoriesPerDay => 'Rs per day away';

  @override
  String get expensesErrorsNoLines => 'किमान एक खर्च जोडा.';

  @override
  String get expensesErrorsUnknownCategory => 'प्रकार निवडा.';

  @override
  String get expensesErrorsCategoryArchived => 'तो प्रकार संग्रहित आहे.';

  @override
  String get expensesErrorsInvalidAmount => 'रक्कम टाका.';

  @override
  String get expensesErrorsReceiptRequired => 'या खर्चाची पावती जोडा.';

  @override
  String get expensesErrorsOverLimit =>
      'हे प्रकाराच्या प्रति दावा मर्यादेपेक्षा जास्त आहे.';

  @override
  String get expensesErrorsInvalidGstin => 'विक्रेत्याचा जीएसटीआयएन वैध नाही.';

  @override
  String get expensesErrorsUnknownEmployee => 'कर्मचारी निवडा.';

  @override
  String get expensesErrorsUnknownProject => 'प्रकल्प निवडा.';

  @override
  String get expensesErrorsClaimLocked =>
      'फक्त मसुदा किंवा नाकारलेला दावा बदलता येतो.';

  @override
  String get expensesErrorsClaimNotSubmitted =>
      'दावा मंजुरीच्या प्रतीक्षेत नाही.';

  @override
  String get expensesErrorsClaimNotApproved => 'आधी दावा मंजूर करा.';

  @override
  String get expensesErrorsClaimPaid =>
      'दिलेला दावा रद्द करता येत नाही; आधी भरणा रद्द करा.';

  @override
  String get expensesErrorsPaidBeforeClaim =>
      'भरण्याची तारीख दाव्यापूर्वीची आहे.';

  @override
  String get expensesErrorsCategoryExists => 'तो प्रकार आधीच आहे.';

  @override
  String get expensesErrorsNotAnExpenseAccount => 'खर्चाचे खाते निवडा.';

  @override
  String get expensesErrorsFileType => 'फोटो (JPG, PNG, WebP) किंवा PDF जोडा.';

  @override
  String get expensesErrorsFileTooLarge => 'फाइल 5 MB पेक्षा मोठी आहे.';

  @override
  String get expensesErrorsFileEmpty => 'फाइल रिकामी आहे.';

  @override
  String get expensesErrorsTravelAmountMismatch =>
      'A trip is paid by the travel policy, so the amount cannot be typed over it.';

  @override
  String get expensesErrorsKmRequired => 'Enter the kilometres travelled.';

  @override
  String get expensesErrorsTripNeedsPlaces => 'Say where the trip started.';

  @override
  String get projectsListTitle => 'प्रकल्प';

  @override
  String get projectsListSubtitle =>
      'प्रत्येक कामाची कार्ये, वेळ, खर्च आणि बिलिंग.';

  @override
  String get projectsListNew => 'नवीन प्रकल्प';

  @override
  String get projectsListCode => 'कोड';

  @override
  String get projectsListName => 'प्रकल्प';

  @override
  String get projectsListCustomer => 'ग्राहक';

  @override
  String get projectsListBilling => 'बिलिंग';

  @override
  String get projectsListBillingsFixed => 'ठराविक किंमत';

  @override
  String get projectsListBillingsTimeMaterial => 'वेळ आणि साहित्य';

  @override
  String get projectsListBillingsNonBillable => 'अंतर्गत';

  @override
  String get projectsListStatus => 'स्थिती';

  @override
  String get projectsListStatusesActive => 'सक्रिय';

  @override
  String get projectsListStatusesOnHold => 'थांबवलेला';

  @override
  String get projectsListStatusesCompleted => 'पूर्ण';

  @override
  String get projectsListStatusesCancelled => 'रद्द';

  @override
  String get projectsListRevenue => 'बिल केले';

  @override
  String get projectsListCost => 'खर्च';

  @override
  String get projectsListMargin => 'नफा';

  @override
  String get projectsListHours => 'तास';

  @override
  String get projectsListNone => 'अजून प्रकल्प नाहीत.';

  @override
  String get projectsFormContractValue => 'कराराचे मूल्य (₹)';

  @override
  String get projectsFormBudgetCost => 'अंदाजपत्रकीय खर्च (₹)';

  @override
  String get projectsFormBudgetHours => 'अंदाजपत्रकीय तास';

  @override
  String get projectsFormBillRate => 'प्रति तास बिल दर (₹)';

  @override
  String get projectsFormBillingItem => 'बीजकावर (सेवा वस्तू)';

  @override
  String get projectsFormStartOn => 'सुरुवात';

  @override
  String get projectsFormEndOn => 'शेवट';

  @override
  String get projectsFormNotes => 'टिपा';

  @override
  String get projectsFormSave => 'प्रकल्प जतन करा';

  @override
  String get projectsDetailLabour => 'मजुरी';

  @override
  String get projectsDetailExpenses => 'खर्च';

  @override
  String get projectsDetailPurchases => 'खरेदी';

  @override
  String get projectsDetailUnbilled => 'बिल न केलेला वेळ';

  @override
  String projectsDetailBudgetUsed(String pct) {
    return 'अंदाजपत्रकाच्या $pct%';
  }

  @override
  String projectsDetailHoursUsed(String pct) {
    return 'तासांच्या $pct%';
  }

  @override
  String projectsDetailMarginPct(String pct) {
    return '$pct% नफा';
  }

  @override
  String get projectsDetailTasks => 'कार्ये';

  @override
  String get projectsDetailTask => 'कार्य';

  @override
  String get projectsDetailAssignee => 'यांना सोपवले';

  @override
  String get projectsDetailEstimate => 'अंदाज (तास)';

  @override
  String get projectsDetailLogged => 'नोंदवले (तास)';

  @override
  String get projectsDetailDue => 'मुदत';

  @override
  String get projectsDetailTaskStatusesTodo => 'करायचे';

  @override
  String get projectsDetailTaskStatusesDoing => 'सुरू';

  @override
  String get projectsDetailTaskStatusesDone => 'पूर्ण';

  @override
  String get projectsDetailAddTask => 'कार्य जोडा';

  @override
  String get projectsDetailMembers => 'टीम आणि दर';

  @override
  String get projectsDetailMember => 'व्यक्ती';

  @override
  String get projectsDetailMemberRate => 'बिल दर (₹/तास)';

  @override
  String get projectsDetailAddMember => 'जोडा';

  @override
  String get projectsDetailMilestones => 'टप्पे';

  @override
  String get projectsDetailMilestone => 'टप्पा';

  @override
  String get projectsDetailAmount => 'रक्कम (₹)';

  @override
  String get projectsDetailAddMilestone => 'टप्पा जोडा';

  @override
  String get projectsDetailBill => 'बीजक करा';

  @override
  String projectsDetailBilled(String number) {
    return 'बीजक $number';
  }

  @override
  String get projectsDetailTime => 'वेळ';

  @override
  String get projectsDetailBillTime => 'मंजूर तासांचे बीजक करा';

  @override
  String get projectsDetailBillUpTo => 'पर्यंत';

  @override
  String get projectsDetailInvoices => 'बीजके';

  @override
  String get projectsDetailEdit => 'प्रकल्प बदला';

  @override
  String get projectsDetailRemove => 'काढा';

  @override
  String projectsDetailInvoiced(String number) {
    return 'बीजक $number तयार झाले.';
  }

  @override
  String get projectsTimeTitle => 'वेळपत्रके';

  @override
  String get projectsTimeSubtitle =>
      'प्रकल्पांवर तास नोंदवा; मंजूर बिलयोग्य तासांचे बीजक करता येते.';

  @override
  String get projectsTimeLog => 'वेळ नोंदवा';

  @override
  String get projectsTimeEmployee => 'कर्मचारी';

  @override
  String get projectsTimeProject => 'प्रकल्प';

  @override
  String get projectsTimeTask => 'कार्य';

  @override
  String get projectsTimeDate => 'तारीख';

  @override
  String get projectsTimeHours => 'तास';

  @override
  String get projectsTimeBillable => 'बिलयोग्य';

  @override
  String get projectsTimeNote => 'टीप';

  @override
  String get projectsTimeSave => 'नोंदवा';

  @override
  String get projectsTimeApprove => 'मंजूर करा';

  @override
  String get projectsTimeReject => 'नाकारा';

  @override
  String projectsTimeSelected(String count) {
    return '$count निवडले';
  }

  @override
  String get projectsTimeStatusesSubmitted => 'पाठवले';

  @override
  String get projectsTimeStatusesApproved => 'मंजूर';

  @override
  String get projectsTimeStatusesRejected => 'नाकारले';

  @override
  String get projectsTimeStatusesBilled => 'बीजक झाले';

  @override
  String get projectsTimeTotal => 'एकूण';

  @override
  String get projectsTimeNone => 'वेळ नोंदवलेला नाही.';

  @override
  String get projectsTimeCostRate => 'खर्च/तास';

  @override
  String get projectsTimeBillRate => 'बिल/तास';

  @override
  String get projectsTimeDelete => 'हटवा';

  @override
  String get projectsErrorsNotACustomer => 'ग्राहक निवडा.';

  @override
  String get projectsErrorsUnknownItem => 'सेवा वस्तू निवडा.';

  @override
  String get projectsErrorsEndsBeforeStart =>
      'शेवटची तारीख सुरुवातीपूर्वीची आहे.';

  @override
  String get projectsErrorsProjectCustomerRequired =>
      'आधी प्रकल्पाचा ग्राहक ठरवा.';

  @override
  String get projectsErrorsBillingItemRequired =>
      'प्रकल्पात बीजकासाठी वस्तू निवडा.';

  @override
  String get projectsErrorsMilestoneBilled =>
      'त्या टप्प्याचे बीजक आधीच झाले आहे.';

  @override
  String get projectsErrorsProjectNotActive => 'प्रकल्प सक्रिय नाही.';

  @override
  String get projectsErrorsInvalidHours => '0 ते 24 मधील तास टाका.';

  @override
  String get projectsErrorsTooManyHours => 'एका दिवसात 24 तासांपेक्षा जास्त.';

  @override
  String get projectsErrorsUnknownTask => 'या प्रकल्पातील कार्य निवडा.';

  @override
  String get projectsErrorsTimesheetLocked =>
      'मंजूर किंवा बीजक झालेला वेळ बदलता येत नाही.';

  @override
  String get projectsErrorsNothingToBill =>
      'बीजकासाठी मंजूर बिलयोग्य तास नाहीत.';

  @override
  String get projectsErrorsNotTimeAndMaterial =>
      'फक्त वेळ-आणि-साहित्य प्रकल्पांचे तासावर बिल होते.';

  @override
  String get projectsErrorsNotEmployedOnDate =>
      'त्या तारखेला कर्मचारी नोकरीत नव्हता.';

  @override
  String get projectsErrorsUnknownEmployee => 'कर्मचारी निवडा.';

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
      other: '$count ग्राहकांचे',
      one: '$count ग्राहकाचे',
    );
    return '$_temp0 पैसे 60 दिवसांपेक्षा जास्त थकले आहेत: $amount';
  }

  @override
  String alertsGstOverdue(String form, String period, String days) {
    return '$period चा $form $days दिवस उशिरा आहे';
  }

  @override
  String alertsGstDue(String form, String period, String days) {
    return '$period चा $form $days दिवसांत देय आहे';
  }

  @override
  String alertsLowStock(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count वस्तू',
      one: '$count वस्तू',
    );
    return '$_temp0 पुनर्मागणी पातळीखाली';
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
    return '$count बँक विवरण ओळी आठवड्यापेक्षा जास्त काळ जुळणीच्या प्रतीक्षेत आहेत';
  }

  @override
  String alertsClaimsWaiting(String count) {
    return '$count खर्च दावे 3 दिवसांपेक्षा जास्त काळ मंजुरीच्या प्रतीक्षेत आहेत';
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
      other: '$count पाठपुरावे उशिरा आहेत',
      one: '$count पाठपुरावा उशिरा आहे',
    );
    return '$_temp0';
  }

  @override
  String alertsNegativeCash(String name, String amount) {
    return '$name मध्ये उणे शिल्लक ($amount) आहे: एखादी नोंद राहिली आहे किंवा चुकीची आहे';
  }

  @override
  String alertsApprovalInvoiceDue(num count) {
    return '$count मंजुरी मेमो सहा महिन्यांच्या इनव्हॉइस मर्यादेजवळ आहेत';
  }

  @override
  String alertsApprovalsOut(num count) {
    return '$count मंजुरी मेमोचा माल 30 दिवसांपेक्षा जास्त बाहेर आहे';
  }

  @override
  String alertsSensitiveChanges(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count संवेदनशील बदल',
      one: '$count संवेदनशील बदल',
    );
    return 'गेल्या 7 दिवसांत $_temp0 (बँक तपशील, उधार अटी, कर सेटिंग किंवा अधिकार)';
  }

  @override
  String alertsKycExpiring(num count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count कर्मचारी दस्तऐवज',
      one: '$count कर्मचारी दस्तऐवज',
    );
    return '$_temp0 संपले आहेत किंवा 30 दिवसांत संपतील';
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
  String get checksTitle => 'तपासण्या';

  @override
  String get checksSubtitle =>
      'तुमच्या सीएने पाहण्यापूर्वी पुन्हा पाहण्याजोग्या नोंदी: आयकर कायद्यानुसार रोख मर्यादा, संभाव्य दुहेरी बिले, खर्चापेक्षा कमी दराने विक्री, शून्याखाली स्टॉक.';

  @override
  String get checksNone => 'काहीही असामान्य आढळले नाही.';

  @override
  String checksKindsCash40A3(String party, String amount) {
    return '$party ला रोख दिले: एका दिवसात $amount. एका व्यक्तीला एका दिवसात ₹10,000 पेक्षा जास्त रोख खर्च मान्य नाही (कलम 40A(3)); बँकेने द्या.';
  }

  @override
  String checksKindsCash269ST(String party, String amount) {
    return '$party कडून रोख मिळाले: एका दिवसात $amount. ₹2 लाख किंवा जास्त रोख स्वीकारणे मान्य नाही (कलम 269ST); दंड त्याच रकमेइतका.';
  }

  @override
  String checksKindsDuplicateBill(
    String supplier,
    String amount,
    String first,
    String second,
  ) {
    return '$supplier ने आठवड्यात दोनदा $amount चे बिल दिले ($first आणि $second). एक दुहेरी आहे का?';
  }

  @override
  String checksKindsBelowCost(
    String number,
    String item,
    String rate,
    String cost,
  ) {
    return '$number: $item $rate ला विकले, खरेदी दर $cost पेक्षा कमी.';
  }

  @override
  String checksKindsNegativeStock(String item, String qty, String uom) {
    return '$item $qty $uom वर आहे: स्टॉकपेक्षा जास्त विकले किंवा दिले गेले.';
  }

  @override
  String get assistantTitle => 'सहाय्यक';

  @override
  String get assistantSubtitle =>
      'विक्री, येणे-देणे, नफा, स्टॉक किंवा जीएसटीबद्दल विचारा. तो तुमचे हिशेब वाचतो; कधीही बदलत नाही.';

  @override
  String get assistantPlaceholder => 'प्रश्न विचारा…';

  @override
  String get assistantSend => 'विचारा';

  @override
  String get assistantThinking => 'शोधत आहे…';

  @override
  String get assistantClear => 'नवीन संभाषण';

  @override
  String get assistantDemo =>
      'अंगभूत सहाय्यक: सामान्य प्रश्नांची उत्तरे देतो. काहीही विचारण्यासाठी AI सेवा जोडा.';

  @override
  String get assistantClaude =>
      'तुमच्या हिशेबातून, तुमच्या प्रवेश अधिकारांसह Claude ने उत्तर दिले.';

  @override
  String get assistantSuggestionsS1 =>
      'आपले सर्वात जास्त पैसे कोणाकडे थकले आहेत?';

  @override
  String get assistantSuggestionsS2 => 'या महिन्यात विक्री कशी आहे?';

  @override
  String get assistantSuggestionsS3 => 'या महिन्यात आपला नफा किती?';

  @override
  String get assistantSuggestionsS4 =>
      'कोणत्या वस्तू पुनर्मागणी पातळीखाली आहेत?';

  @override
  String get assistantSuggestionsS5 => 'मी तपासाव्या अशा काही नोंदी आहेत का?';

  @override
  String assistantTools(String tools) {
    return 'पाहिले: $tools';
  }

  @override
  String get assistantErrorsAssistantBusy =>
      'सहाय्यक व्यस्त आहे; एका मिनिटाने पुन्हा प्रयत्न करा.';

  @override
  String get assistantErrorsAssistantFailed =>
      'सहाय्यक आत्ता उत्तर देऊ शकला नाही.';

  @override
  String get assistantErrorsEmptyQuestion => 'प्रश्न टाइप करा.';

  @override
  String get crmLeadsTitle => 'लीड्स';

  @override
  String get crmLeadsSubtitle =>
      'पहिल्या चौकशीपासून ऑर्डरपर्यंत संभाव्य ग्राहक.';

  @override
  String get crmLeadsNew => 'नवीन लीड';

  @override
  String get crmLeadsName => 'संपर्क व्यक्ती';

  @override
  String get crmLeadsOrganisation => 'व्यवसाय';

  @override
  String get crmLeadsPhone => 'मोबाइल';

  @override
  String get crmLeadsEmail => 'ईमेल';

  @override
  String get crmLeadsGstin => 'जीएसटीआयएन';

  @override
  String get crmLeadsState => 'राज्य';

  @override
  String get crmLeadsCity => 'शहर';

  @override
  String get crmLeadsSource => 'स्रोत';

  @override
  String get crmLeadsSourcesWalkIn => 'थेट भेट';

  @override
  String get crmLeadsSourcesReferral => 'शिफारस';

  @override
  String get crmLeadsSourcesWebsite => 'वेबसाइट';

  @override
  String get crmLeadsSourcesIndiamart => 'IndiaMART';

  @override
  String get crmLeadsSourcesJustdial => 'Justdial';

  @override
  String get crmLeadsSourcesWhatsapp => 'WhatsApp';

  @override
  String get crmLeadsSourcesTradeFair => 'व्यापार प्रदर्शन';

  @override
  String get crmLeadsSourcesOther => 'इतर';

  @override
  String get crmLeadsStage => 'टप्पा';

  @override
  String get crmLeadsStagesNew => 'नवीन';

  @override
  String get crmLeadsStagesContacted => 'संपर्क झाला';

  @override
  String get crmLeadsStagesQualified => 'पात्र';

  @override
  String get crmLeadsStagesProposal => 'प्रस्ताव पाठवला';

  @override
  String get crmLeadsStagesWon => 'मिळाला';

  @override
  String get crmLeadsStagesLost => 'गेला';

  @override
  String get crmLeadsValue => 'अपेक्षित मूल्य (₹)';

  @override
  String get crmLeadsExpectedClose => 'अपेक्षित पूर्तता';

  @override
  String get crmLeadsOwner => 'जबाबदार';

  @override
  String get crmLeadsNotes => 'टिपा';

  @override
  String get crmLeadsNextFollowUp => 'पुढील पाठपुरावा';

  @override
  String get crmLeadsSave => 'जतन करा';

  @override
  String get crmLeadsNone => 'अजून लीड्स नाहीत.';

  @override
  String get crmLeadsSearch => 'नाव, व्यवसाय, मोबाइल किंवा शहर शोधा';

  @override
  String crmLeadsWeighted(String amount) {
    return 'भारित $amount';
  }

  @override
  String get crmLeadsConvert => 'मिळाला: ग्राहक बनवा';

  @override
  String get crmLeadsLost => 'गेला म्हणून नोंदवा';

  @override
  String get crmLeadsLostReason => 'का गेला?';

  @override
  String get crmLeadsEdit => 'लीड बदला';

  @override
  String get crmActivitiesTitle => 'पाठपुरावे';

  @override
  String get crmActivitiesSubtitle =>
      'कॉल, भेटी आणि कार्ये, सर्वात आधी देय असलेले प्रथम.';

  @override
  String get crmActivitiesAdd => 'जोडा';

  @override
  String get crmActivitiesKind => 'प्रकार';

  @override
  String get crmActivitiesKindsCall => 'कॉल';

  @override
  String get crmActivitiesKindsMeeting => 'भेट';

  @override
  String get crmActivitiesKindsTask => 'कार्य';

  @override
  String get crmActivitiesKindsNote => 'टीप';

  @override
  String get crmActivitiesKindsWhatsapp => 'WhatsApp';

  @override
  String get crmActivitiesKindsEmail => 'ईमेल';

  @override
  String get crmActivitiesSubject => 'काय करायचे किंवा काय झाले';

  @override
  String get crmActivitiesDue => 'केव्हा';

  @override
  String get crmActivitiesDone => 'पूर्ण म्हणून नोंदवा';

  @override
  String get crmActivitiesReopen => 'अपूर्ण म्हणून नोंदवा';

  @override
  String get crmActivitiesNotes => 'टिपा';

  @override
  String get crmActivitiesNone => 'येथे काहीही नाही.';

  @override
  String get crmActivitiesOpen => 'खुले';

  @override
  String get crmActivitiesAll => 'सर्व';

  @override
  String get crmActivitiesLate => 'उशीर';

  @override
  String get crmMessagesSend => 'WhatsApp पाठवा';

  @override
  String get crmMessagesTemplate => 'साचा';

  @override
  String crmMessagesSent(String to) {
    return '$to ला पाठवले.';
  }

  @override
  String crmMessagesFailed(String error) {
    return 'पाठवले नाही: $error';
  }

  @override
  String get crmMessagesDemo =>
      'डेमो मोड: WhatsApp Business जोडेपर्यंत संदेश नोंदवले जातात पण पोहोचवले जात नाहीत.';

  @override
  String get crmMessagesRemind => 'भरणा स्मरणपत्र पाठवा';

  @override
  String get crmTemplatesTitle => 'संदेश साचे';

  @override
  String get crmTemplatesSubtitle =>
      'नावे, रकमा आणि तारखांसाठी क्रमांकित रिकाम्या जागा असलेले WhatsApp संदेश. ग्राहकाला आधी संदेश पाठवण्यासाठी साचा Meta ने मंजूर केलेला हवा; त्याचे मंजूर नाव टाका.';

  @override
  String get crmTemplatesName => 'नाव (a–z, 0–9, _)';

  @override
  String get crmTemplatesBody => 'मजकूर';

  @override
  String get crmTemplatesCategory => 'वर्ग';

  @override
  String get crmTemplatesCategoriesUtility => 'अद्यतने (बिले, स्मरणपत्रे)';

  @override
  String get crmTemplatesCategoriesMarketing => 'विपणन';

  @override
  String get crmTemplatesProviderName => 'Meta कडील मंजूर नाव';

  @override
  String get crmTemplatesAdd => 'साचा जोडा';

  @override
  String get crmTemplatesSave => 'जतन करा';

  @override
  String get crmCustomerTitle => 'ग्राहक';

  @override
  String get crmCustomerBalance => 'शिल्लक';

  @override
  String get crmCustomerSalesThisYear => 'या वर्षीची विक्री';

  @override
  String get crmCustomerSalesLastYear => 'मागील वर्ष';

  @override
  String get crmCustomerOpenItems => 'खुली बिले';

  @override
  String get crmCustomerInvoices => 'अलीकडील बीजके';

  @override
  String get crmCustomerReceipts => 'अलीकडे मिळालेले पैसे';

  @override
  String get crmCustomerOrders => 'खुली कोटेशन आणि ऑर्डर';

  @override
  String get crmCustomerActivities => 'घडामोडी';

  @override
  String crmCustomerFromLead(String code, String source) {
    return 'लीड $code पासून ($source)';
  }

  @override
  String get crmCustomerLedger => 'खाते उतारा';

  @override
  String get crmErrorsInvalidPhone => '10 अंकी भारतीय मोबाइल क्रमांक टाका.';

  @override
  String get crmErrorsInvalidGstin => 'जीएसटीआयएन वैध नाही.';

  @override
  String get crmErrorsConvertToWin =>
      'लीड मिळवण्यासाठी “मिळाला: ग्राहक बनवा” वापरा.';

  @override
  String get crmErrorsLostReasonRequired => 'का गेला ते सांगा.';

  @override
  String get crmErrorsAlreadyConverted => 'हा लीड आधीच ग्राहक आहे.';

  @override
  String get crmErrorsLeadOrCustomerRequired => 'लीड किंवा ग्राहक निवडा.';

  @override
  String get crmErrorsUnknownTemplate => 'साचा निवडा.';

  @override
  String get crmErrorsMissingParam => 'साच्यातील प्रत्येक रिकामी जागा भरा.';

  @override
  String get crmErrorsTemplateTooLong => 'साचा खूप मोठा आहे.';

  @override
  String get crmErrorsTemplateExists => 'या नावाचा साचा आधीच आहे.';

  @override
  String get crmErrorsNothingOutstanding => 'या ग्राहकाकडून काहीही बाकी नाही.';

  @override
  String get crmErrorsInvalidTemplateName =>
      'फक्त लहान अक्षरे, अंक आणि _ वापरा.';

  @override
  String get crmErrorsUnknownAccount => 'ग्राहक निवडा.';

  @override
  String get crmErrorsInvalidStage => 'टप्पा निवडा.';

  @override
  String get priceListsTitle => 'किंमत यादी';

  @override
  String get priceListsSubtitle =>
      'घाऊक, वितरक किंवा किरकोळ दर. यादीतील ग्राहकाला नव्या ऑर्डर आणि इनव्हॉइसवर तिचे दर मिळतात.';

  @override
  String get priceListsOne => 'किंमत यादी';

  @override
  String get priceListsNone => 'काही नाही (विक्री दर)';

  @override
  String get priceListsNew => 'नवीन किंमत यादी';

  @override
  String get priceListsName => 'नाव';

  @override
  String get priceListsDiscountPct => 'विक्री दरावर सूट (%)';

  @override
  String get priceListsDiscountHint =>
      'ठरलेला दर नसलेल्या प्रत्येक वस्तूला लागू';

  @override
  String get priceListsFixedRates => 'ठरलेले दर';

  @override
  String get priceListsCustomers => 'ग्राहक';

  @override
  String get priceListsEmpty => 'अजून किंमत यादी नाही.';

  @override
  String get priceListsAddRate => 'ठरलेला दर जोडा';

  @override
  String get priceListsErrorsPriceListNameTaken =>
      'या नावाची किंमत यादी आधीच आहे.';

  @override
  String get priceListsErrorsDuplicateItem => 'एक वस्तू दोनदा आहे.';

  @override
  String get agentsTitle => 'दलाल आणि एजंट';

  @override
  String get agentsSubtitle =>
      'प्रत्येक एजंटने आणलेल्या ग्राहकांकडून मिळालेल्या पैशावर कमिशन. माल परत आल्यास कमिशन परत होते.';

  @override
  String get agentsIsAgent => 'दलाल किंवा एजंट (कमिशन मिळते)';

  @override
  String get agentsCommissionPct => 'कमिशन (%)';

  @override
  String get agentsCommissionHint => 'करपात्र मूल्यावर, ग्राहक पैसे देईल तसे';

  @override
  String get agentsAgent => 'एजंट';

  @override
  String get agentsNoAgent => 'एजंट नाही';

  @override
  String get agentsSalesman => 'सेल्समन';

  @override
  String get agentsNoSalesman => 'सेल्समन नाही';

  @override
  String get agentsEarned => 'मिळवलेले';

  @override
  String get agentsBilled => 'बिल केले';

  @override
  String get agentsDue => 'देय';

  @override
  String get agentsInvoice => 'बिल';

  @override
  String get agentsBase => 'करपात्र मूल्य';

  @override
  String get agentsReceived => 'मिळाले';

  @override
  String get agentsNoInvoices => 'अजून बिल नाहीत.';

  @override
  String get agentsMakeBill => 'दलाली बिल करा';

  @override
  String get agentsEmpty =>
      'अजून एजंट नाहीत. खात्यांच्या यादीत खात्याला दलाल किंवा एजंट म्हणून खूण करा.';

  @override
  String get agentsBills => 'दलाली बिले';

  @override
  String get agentsNumber => 'क्रमांक';

  @override
  String get agentsCommission => 'कमिशन';

  @override
  String get agentsTds => 'टीडीएस';

  @override
  String get agentsNet => 'निव्वळ देय';

  @override
  String get agentsNoBills => 'अजून दलाली बिले नाहीत.';

  @override
  String agentsBillFor(String name, String amount) {
    return '$name यांना देय $amount कमिशनचे बिल करा.';
  }

  @override
  String get agentsTdsRate => 'टीडीएस दर (%)';

  @override
  String get agentsTdsHint =>
      'रिकामे ठेवा: वर्षाचे कमिशन ₹20,000 पेक्षा जास्त झाल्यावर 194H नुसार 2%';

  @override
  String get agentsPost => 'बिल पोस्ट करा';

  @override
  String get agentsCancelBill => 'बिल रद्द करा';

  @override
  String get agentsErrorsNothingToBill =>
      'त्या तारखेला या एजंटचे काहीही देय नाही.';

  @override
  String get agentsErrorsNotAnAgent =>
      'दलाल किंवा एजंट म्हणून खूण केलेले खाते निवडा.';

  @override
  String get targetsTitle => 'सेल्समन लक्ष्य';

  @override
  String get targetsSubtitle =>
      'कमिशन स्लॅबसह मासिक लक्ष्य, प्रत्येक सेल्समनच्या विक्रीशी (परतावा वजा करून) तुलना.';

  @override
  String get targetsPrevious => 'मागील महिना';

  @override
  String get targetsNext => 'पुढील महिना';

  @override
  String get targetsEdit => 'लक्ष्य ठरवा';

  @override
  String get targetsChooseSalesman => 'सेल्समन निवडा';

  @override
  String get targetsTarget => 'लक्ष्य';

  @override
  String get targetsSlabs => 'स्लॅब';

  @override
  String get targetsSlabsHint =>
      'स्लॅब = लक्ष्याचे किती टक्के : कमिशन टक्के. उदा. 0:1, 100:2 म्हणजे लक्ष्याखाली 1% आणि लक्ष्यावर किंवा वर 2%.';

  @override
  String get targetsAdd => 'सेल्समन जोडा';

  @override
  String get targetsCopyLast => 'मागील महिन्यातून कॉपी करा';

  @override
  String get targetsAchieved => 'साध्य';

  @override
  String get targetsProgress => 'लक्ष्याच्या';

  @override
  String get targetsRate => 'दर';

  @override
  String targetsInvoices(num n) {
    return '$n बिले';
  }

  @override
  String targetsReturns(String amount) {
    return 'परतावा $amount';
  }

  @override
  String get targetsNoTarget => 'लक्ष्य नाही';

  @override
  String get targetsEmpty => 'या महिन्यात लक्ष्य किंवा सेल्समनची विक्री नाही.';

  @override
  String get targetsNote =>
      'विक्री = सेल्समनच्या बिलांचे करपात्र मूल्य, त्या महिन्यात त्या बिलांवर दिलेल्या क्रेडिट नोट वजा करून.';

  @override
  String get targetsErrorsInvalid =>
      'प्रत्येक ओळीत सेल्समन, रुपयांत लक्ष्य आणि 0:1, 100:2 असे स्लॅब हवेत.';

  @override
  String get targetsErrorsDuplicateSalesman => 'एक सेल्समन दोनदा आहे.';

  @override
  String get targetsErrorsDuplicateSlab =>
      'दोन स्लॅब एकाच टक्क्यापासून सुरू होतात.';

  @override
  String get targetsErrorsUnknownEmployee =>
      'तुमच्या कर्मचाऱ्यांमधून सेल्समन निवडा.';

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
  String get schemesTitle => 'स्कीम आणि ऑफर';

  @override
  String get schemesSubtitle =>
      'काउंटरवर आपोआप लागू होणाऱ्या ऑफर: टक्के सूट, रक्कम सूट, X घ्या Y मिळवा, स्लॅब आणि कॉम्बो.';

  @override
  String get schemesNew => 'नवीन स्कीम';

  @override
  String get schemesName => 'नाव';

  @override
  String get schemesOffer => 'ऑफर';

  @override
  String get schemesOn => 'कशावर';

  @override
  String get schemesDates => 'तारखा';

  @override
  String get schemesOff => 'बंद';

  @override
  String get schemesEmpty => 'अजून स्कीम नाहीत.';

  @override
  String get schemesRules =>
      'प्रत्येक ओळीला जास्तीत जास्त एक स्कीम लागते, आणि बिलाला ग्राहकाची सर्वाधिक बचत करणारा मेळ लागतो. स्वतःची सूट असलेल्या ओळीला स्कीम लागत नाही.';

  @override
  String get schemesEverything => 'सर्व काही';

  @override
  String get schemesAlways => 'नेहमी';

  @override
  String get schemesNow => 'आतापासून';

  @override
  String get schemesNoEnd => 'शेवटची तारीख नाही';

  @override
  String schemesRange(String from, String to) {
    return '$from ते $to';
  }

  @override
  String get schemesKind => 'प्रकार';

  @override
  String get schemesStartsOn => 'पासून';

  @override
  String get schemesEndsOn => 'पर्यंत';

  @override
  String get schemesPct => 'सूट (%)';

  @override
  String get schemesOffPct => 'जादा नगांवर सूट (%)';

  @override
  String get schemesOffPctHint => '100 म्हणजे मोफत';

  @override
  String get schemesAmount => 'सूट रक्कम (₹)';

  @override
  String get schemesMinValue => 'या वस्तूंवर किमान (₹)';

  @override
  String get schemesBuy => 'घ्या';

  @override
  String get schemesGet => 'मिळवा';

  @override
  String get schemesSlabs => 'स्लॅब';

  @override
  String get schemesQtySlabsHint => 'नग : टक्के सूट, उदा. 3:10, 5:20';

  @override
  String get schemesValueSlabsHint => 'रुपये : टक्के सूट, उदा. 2000:5, 5000:10';

  @override
  String get schemesComboPrice => 'कॉम्बो किंमत (₹)';

  @override
  String get schemesComboItems => 'कॉम्बोमधील वस्तू';

  @override
  String get schemesItem => 'वस्तू';

  @override
  String get schemesQty => 'नग';

  @override
  String get schemesAddItem => 'वस्तू जोडा';

  @override
  String get schemesAddStyle => 'स्टाइल जोडा';

  @override
  String get schemesScopeHint =>
      'सर्व वस्तूंसाठी हे रिकामे ठेवा; नाहीतर यांपैकी कोणत्याही एकाशी जुळणारी वस्तू मोजली जाईल.';

  @override
  String get schemesBrands => 'ब्रँड';

  @override
  String get schemesCategories => 'श्रेणी';

  @override
  String get schemesStyles => 'स्टाइल';

  @override
  String get schemesItems => 'वस्तू';

  @override
  String get schemesCommaHint => 'स्वल्पविरामाने वेगळे करा';

  @override
  String get schemesActive => 'सुरू';

  @override
  String get schemesKindsPercent => 'टक्के सूट';

  @override
  String get schemesKindsAmountOff => 'रक्कम सूट';

  @override
  String get schemesKindsQtySlab => 'नग स्लॅब';

  @override
  String get schemesKindsValueSlab => 'मूल्य स्लॅब';

  @override
  String get schemesKindsBuyGet => 'X घ्या Y मिळवा';

  @override
  String get schemesKindsCombo => 'कॉम्बो किंवा हॅम्पर';

  @override
  String get schemesKindHintPercent => 'प्रत्येक समाविष्ट वस्तूवर तेच टक्के';

  @override
  String get schemesKindHintAmountOff =>
      'ठरलेली रक्कम सूट, मूल्यानुसार विभागलेली';

  @override
  String get schemesKindHintQtySlab => 'जास्त नग, जास्त टक्के';

  @override
  String get schemesKindHintValueSlab => 'मोठे बिल, जास्त टक्के';

  @override
  String get schemesKindHintBuyGet =>
      'प्रत्येक गटातील सर्वात स्वस्त वस्तू मोफत किंवा सवलतीत';

  @override
  String get schemesKindHintCombo => 'वस्तूंचा संच एका किमतीत';

  @override
  String schemesSumPercent(String pct) {
    return '$pct% सूट';
  }

  @override
  String schemesSumMin(String amount) {
    return '$amount किंवा जास्त वर';
  }

  @override
  String schemesSumAmountOff(String amount) {
    return '$amount सूट';
  }

  @override
  String schemesSumQtySlab(String from, String pct) {
    return '$from+ नग $pct%';
  }

  @override
  String schemesSumValueSlab(String from, String pct) {
    return '$from+ $pct%';
  }

  @override
  String schemesSumBuyGetFree(String buy, String get) {
    return '$buy घ्या $get मोफत';
  }

  @override
  String schemesSumBuyGetOff(String buy, String get, String pct) {
    return '$buy घ्या $get वर $pct% सूट';
  }

  @override
  String schemesSumCombo(String n, String price) {
    return '$n वस्तू $price मध्ये';
  }

  @override
  String get schemesErrorsSchemeIncomplete =>
      'या प्रकारच्या स्कीमसाठी आवश्यक माहिती भरा.';

  @override
  String get schemesErrorsSchemeNameTaken => 'या नावाची स्कीम आधीच आहे.';

  @override
  String get schemesErrorsEndsBeforeStart =>
      'शेवटची तारीख सुरुवातीच्या तारखेच्या आधी आहे.';

  @override
  String get schemesErrorsDuplicateSlab =>
      'दोन स्लॅब एकाच बिंदूपासून सुरू होतात.';

  @override
  String get schemesErrorsUnknownItem => 'तुमच्या यादीतून वस्तू निवडा.';

  @override
  String get schemesErrorsUnknownStyle => 'तुमच्या यादीतून स्टाइल निवडा.';

  @override
  String get schemesErrorsSlabs => 'स्लॅब असे लिहा: 3:10, 5:20.';

  @override
  String get schemesErrorsNumber => 'रक्कम आणि टक्के संख्या असाव्यात.';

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
  String get interestTitle => 'थकबाकीवर व्याज';

  @override
  String get interestSubtitle =>
      'प्रत्येक बिलावर देय तारखेनंतरच्या दिवसांचे सरळ व्याज, ग्राहकाच्या दराने.';

  @override
  String get interestPartyRates => 'ज्यांचा व्याजदर ठरलेला आहे असे ग्राहक.';

  @override
  String interestUsingRate(String rate) {
    return 'स्वतःचा दर नसलेल्या ग्राहकांचा हिशोब $rate% ने.';
  }

  @override
  String get interestPartyRatesOnly => 'फक्त दर असलेले ग्राहक';

  @override
  String interestTryRate(String rate) {
    return 'सर्वांचा $rate% ने हिशोब करा';
  }

  @override
  String get interestRate => 'दर';

  @override
  String get interestOverdue => 'थकबाकी';

  @override
  String get interestInterest => 'व्याज';

  @override
  String interestDueOn(String date) {
    return 'देय $date';
  }

  @override
  String get interestNone => 'व्याज लावण्यासाठी थकीत बिल नाही.';

  @override
  String get interestGstNote =>
      'उशिरा पेमेंटवरील व्याज पुरवठ्याच्या मूल्याचा भाग आहे (CGST कायदा कलम 15(2)(d)); मालाच्या दराने GST सह बिल करा.';

  @override
  String get integrityTitle => 'अखंडता तपासणी';

  @override
  String get integritySubtitle =>
      'तुमची खाती एकमेकांशी जुळतात का? प्रत्येक तपासणी जुळायलाच हवेत अशा दोन गोष्टींची तुलना करते आणि फरक त्यामागील नोंदींसह दाखवते.';

  @override
  String get integrityAllGood =>
      'सर्व तपासण्या यशस्वी. तुमची खाती एकमेकांशी जुळतात.';

  @override
  String integrityProblems(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n तपासण्यांकडे लक्ष हवे',
      one: '$n तपासणीकडे लक्ष हवे',
    );
    return '$_temp0';
  }

  @override
  String get integrityPass => 'यशस्वी';

  @override
  String get integrityFail => 'फरक';

  @override
  String get integrityWarn => 'हे पहा';

  @override
  String get integrityRecords => 'नोंदी';

  @override
  String get integrityFirstTwenty => 'पहिल्या 20 दाखवल्या आहेत.';

  @override
  String get integrityVouchersBalanceTitle => 'प्रत्येक व्हाउचर जुळते';

  @override
  String get integrityVouchersBalanceHelp =>
      'प्रत्येक व्हाउचरमध्ये नावे आणि जमा समान आहेत. जे नाहीत ते इथे दिसतात.';

  @override
  String get integrityTrialBalanceTitle => 'ताळेबंद चाचणी जुळते';

  @override
  String get integrityTrialBalanceHelp =>
      'सुरुवातीची शिल्लक आणि प्रत्येक नोंद मिळून बेरीज शून्य हवी. फरक सहसा यामुळे येतो की सुरुवातीची शिल्लक दुसऱ्या बाजूशिवाय, उदा. मालकाचे भांडवल, नोंदवली गेली.';

  @override
  String get integrityInvoicesMatchLedgerTitle => 'विक्री बिले खात्याशी जुळतात';

  @override
  String get integrityInvoicesMatchLedgerHelp =>
      'प्रत्येक नोंदवलेल्या बिलाने त्याची एकूण रक्कम ग्राहकाच्या खात्यात टाकली.';

  @override
  String get integrityBillsMatchLedgerTitle => 'खरेदी बिले खात्याशी जुळतात';

  @override
  String get integrityBillsMatchLedgerHelp =>
      'रिव्हर्स चार्ज वगळता प्रत्येक नोंदवलेल्या बिलाने एकूण रक्कम पुरवठादाराच्या खात्यात टाकली.';

  @override
  String get integrityDocumentsPostedTitle =>
      'नोंदवलेल्या दस्तऐवजांच्या खाते नोंदी आहेत';

  @override
  String get integrityDocumentsPostedHelp =>
      'ज्या नोंदवलेल्या बिलामागे व्हाउचर नाही ते इथे दिसते.';

  @override
  String get integrityCancelledReversedTitle =>
      'रद्द व्हाउचरची निव्वळ बेरीज शून्य आहे';

  @override
  String get integrityCancelledReversedHelp =>
      'व्हाउचर रद्द केल्यावर त्याने स्पर्श केलेल्या प्रत्येक खात्याची उलट नोंद व्हायला हवी.';

  @override
  String get integrityReceivablesMatchTitle =>
      'ग्राहकांकडून येणे खात्याशी जुळते';

  @override
  String get integrityReceivablesMatchHelp =>
      'बाकी यादीची बेरीज ग्राहकांच्या खाते शिल्लकेइतकी आहे.';

  @override
  String get integrityPayablesMatchTitle => 'पुरवठादारांना देणे खात्याशी जुळते';

  @override
  String get integrityPayablesMatchHelp =>
      'बाकी यादीची बेरीज पुरवठादारांच्या खाते शिल्लकेइतकी आहे.';

  @override
  String get integrityGiftVoucherLiabilityTitle =>
      'गिफ्ट व्हाउचर देयता न वापरलेल्या व्हाउचरशी जुळते';

  @override
  String get integrityGiftVoucherLiabilityHelp =>
      'गिफ्ट व्हाउचरचे खाते सक्रिय व्हाउचरवरील शिल्लकेइतके आहे.';

  @override
  String get integrityNegativeStockTitle => 'कोणताही साठा शून्याखाली नाही';

  @override
  String get integrityNegativeStockHelp =>
      'खात्यात दिसणाऱ्या साठ्यापेक्षा जास्त विकलेला किंवा दिलेला माल. हा खरा वेळेचा फरक असू शकतो; राहिलेली पावती नोंदवा.';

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
  String get sensitiveTitle => 'संवेदनशील बदल';

  @override
  String get sensitiveSubtitle =>
      'पैसे हलवू शकणारे किंवा दार उघडणारे बदल: बँक तपशील, उधारीच्या अटी, कर सेटिंग, कोणाला काय अधिकार, कालावधी लॉक आणि पगार सेटिंग. सर्वात नवीन वर.';

  @override
  String get sensitiveKindBank => 'बँक तपशील';

  @override
  String get sensitiveKindCredit => 'उधारीच्या अटी';

  @override
  String get sensitiveKindTax => 'कर आणि कंपनी सेटिंग';

  @override
  String get sensitiveKindPermissions => 'कोणाला काय अधिकार';

  @override
  String get sensitiveKindPeriod => 'कालावधी लॉक आणि क्रमांक';

  @override
  String get sensitiveKindPayroll => 'पगार सेटिंग';

  @override
  String get sensitiveKindOverride => 'उधार मर्यादा ओलांडणे';

  @override
  String get sensitiveKindDevice => 'उपकरणे';

  @override
  String get sensitiveAll => 'सर्व प्रकार';

  @override
  String get sensitiveNone => 'या कालावधीत कोणताही संवेदनशील बदल नाही.';

  @override
  String get sensitiveShow => 'दाखवा';

  @override
  String get cfoTitle => 'मालकाचा दृष्टिकोन';

  @override
  String get cfoSubtitle =>
      'विक्रीपासून नफ्यापर्यंत, या कालावधीचे चित्र, गेल्या वर्षीच्या त्याच कालावधीसह. तुमच्या खात्यात आयकर नोंदवलेला नसल्यास करापूर्वीचा आणि नंतरचा नफा सारखाच दिसतो.';

  @override
  String get cfoThisPeriod => 'हा कालावधी';

  @override
  String get cfoLastYear => 'गेल्या वर्षीचा तोच कालावधी';

  @override
  String get cfoGrowth => 'वाढ';

  @override
  String get cfoRevenue => 'महसूल';

  @override
  String get cfoCostOfGoods => 'विकलेल्या मालाची किंमत';

  @override
  String get cfoGrossProfit => 'एकूण नफा';

  @override
  String get cfoGrossMargin => 'एकूण मार्जिन';

  @override
  String get cfoOperatingExpenses => 'परिचालन खर्च';

  @override
  String get cfoOtherIncome => 'इतर उत्पन्न';

  @override
  String get cfoDepreciation => 'घसारा';

  @override
  String get cfoEbitda => 'EBITDA (घसाऱ्यापूर्वीचा नफा)';

  @override
  String get cfoNetProfit => 'निव्वळ नफा';

  @override
  String get cfoMonthly => 'महिनावार एकूण मार्जिन';

  @override
  String get lrTitle => 'एलआर आणि वाहतूक नोंद';

  @override
  String get lrSubtitle =>
      'ट्रान्सपोर्टरमार्फत पाठवलेला माल: एलआर क्रमांक, बिल, भाडे, आणि ग्राहकापर्यंत पोहोचला का.';

  @override
  String get lrTransporter => 'ट्रान्सपोर्टर';

  @override
  String get lrLrNumber => 'एलआर क्रमांक';

  @override
  String get lrInvoice => 'बिल';

  @override
  String get lrNoInvoice => 'बिल नाही';

  @override
  String get lrDestination => 'गंतव्य';

  @override
  String get lrPackages => 'पॅकेज';

  @override
  String get lrWeight => 'वजन (किग्रॅ)';

  @override
  String get lrFreight => 'भाडे';

  @override
  String get lrFreightBy => 'भाडे कोण देणार';

  @override
  String get lrPaid => 'आम्ही भरले';

  @override
  String get lrToPay => 'ग्राहक देणार';

  @override
  String get lrAdd => 'पाठवलेला माल नोंदवा';

  @override
  String get lrStatus => 'स्थिती';

  @override
  String get lrAllStatuses => 'सर्व स्थिती';

  @override
  String get lrStatusesBooked => 'बुक केले';

  @override
  String get lrStatusesInTransit => 'मार्गात';

  @override
  String get lrStatusesDelivered => 'पोहोचला';

  @override
  String lrDeliveredOn(String date) {
    return '$date रोजी पोहोचला';
  }

  @override
  String lrDaysOut(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: 'पाठवून $n दिवस',
      one: 'पाठवून $n दिवस',
    );
    return '$_temp0';
  }

  @override
  String get lrEmpty => 'अजून कोणताही माल पाठवलेला नाही. वर पहिला नोंदवा.';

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
      'या ट्रान्सपोर्टरकडे हा एलआर क्रमांक आधीच नोंदवलेला आहे.';

  @override
  String get lrErrorsUnknownInvoice => 'ते बिल सापडले नाही.';

  @override
  String get lrErrorsDeliveredBeforeSent =>
      'पोहोचण्याची तारीख पाठवण्याच्या तारखेपूर्वी आहे.';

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
  String get hsnTitle => 'एचएसएन आणि एसएसी कोड';

  @override
  String get hsnSubtitle =>
      'तुमच्या व्यवसायात वापरले जाणारे कोड, सोप्या वर्णनासह. माल आणि स्टाइलचे फॉर्म या यादीतून सुचवतात. इथला दर फक्त सोयीसाठी: कपडे आणि पादत्राणांवर किमतीच्या स्लॅबनुसार कर लागतो.';

  @override
  String get hsnCode => 'कोड';

  @override
  String get hsnDescription => 'वर्णन';

  @override
  String get hsnKind => 'प्रकार';

  @override
  String get hsnGoods => 'माल (एचएसएन)';

  @override
  String get hsnService => 'सेवा (एसएसी)';

  @override
  String get hsnRate => 'दर';

  @override
  String get hsnAddStandard => 'मानक कपड्यांचे कोड जोडा';

  @override
  String hsnStandardAdded(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n कोड जोडले. आधीचे कोड बदलले नाहीत.',
      one: '$n कोड जोडला. आधीचे कोड बदलले नाहीत.',
    );
    return '$_temp0';
  }

  @override
  String get hsnShowArchived => 'संग्रहित दाखवा';

  @override
  String get hsnEmpty =>
      'अजून कोड नाहीत. वर जोडा, किंवा मानक कपड्यांचे कोड जोडा.';

  @override
  String get hsnErrorsHsnTaken => 'हा कोड यादीत आधीच आहे.';

  @override
  String get hsnErrorsInvalidHsn =>
      'एचएसएन कोडमध्ये 4, 6 किंवा 8 अंक असतात (एसएसी कोडमध्ये 6).';

  @override
  String get notesTitle => 'माझ्या नोंदी';

  @override
  String get notesPrivate => 'हे फक्त तुम्हीच पाहू शकता.';

  @override
  String get notesNone => 'काही नोंदवलेले नाही. खाली आठवण लिहा.';

  @override
  String get notesPlaceholder => 'नोंद किंवा आठवण लिहा';

  @override
  String get notesRemindOn => 'मला या दिवशी आठवण करा';

  @override
  String get notesAdd => 'जोडा';

  @override
  String get notesToday => 'आज';

  @override
  String notesOverdue(String date) {
    return '$date रोजी होते';
  }

  @override
  String notesMarkDone(String note) {
    return 'पूर्ण झाले: $note';
  }

  @override
  String get notesRemove => 'नोंद हटवा';

  @override
  String get movementTitle => 'वेगाने आणि हळू विकणारा माल';

  @override
  String movementSubtitle(String days, String fastMin) {
    return 'गेल्या $days दिवसांत काय विकले. वेगवान म्हणजे $fastMin किंवा जास्त नग; हळू म्हणजे काही विकले पण त्याहून कमी; न हलणारे म्हणजे काहीच नाही. न हलणारा माल आधी.';
  }

  @override
  String get movementWindow => 'मागे पहा';

  @override
  String movementWindowDays(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n दिवस',
      one: '$n दिवस',
    );
    return '$_temp0';
  }

  @override
  String get movementFastFrom => 'वेगवान सीमा (नग)';

  @override
  String get movementIncludeFabric => 'कापड आणि ट्रिम्स समाविष्ट करा';

  @override
  String get movementClassFast => 'वेगवान';

  @override
  String get movementClassSlow => 'हळू';

  @override
  String get movementClassNone => 'न हलणारे';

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
    return 'साठ्यात $n नग';
  }

  @override
  String get movementItem => 'माल';

  @override
  String get movementStatus => 'हालचाल';

  @override
  String movementSold(String days) {
    return '$days दिवसांत विकले';
  }

  @override
  String get movementInStock => 'साठ्यात';

  @override
  String get movementStockValue => 'साठ्याचे मूल्य';

  @override
  String get movementLastSold => 'शेवटची विक्री';

  @override
  String movementDaysAgo(num n) {
    String _temp0 = intl.Intl.pluralLogic(
      n,
      locale: localeName,
      other: '$n दिवसांपूर्वी',
      one: '$n दिवसापूर्वी',
    );
    return '$_temp0';
  }

  @override
  String get movementNever => 'कधीच नाही';

  @override
  String get movementEmpty => 'दाखवण्यासाठी साठा नाही.';

  @override
  String get movementFirstRows => 'पहिले 500 माल दाखवले आहेत.';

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
      'विवरणातील एक ओळ निवडलेल्या ताळमेळ कालावधीबाहेर आहे.';

  @override
  String get reconErrorsStatementTotalsMismatch =>
      'विवरणातील आरंभीची शिल्लक आणि पेस्ट केलेले व्यवहार यांची बेरीज अखेरच्या शिलकीइतकी नाही. धन/ऋण चिन्हे आणि गहाळ ओळी तपासा.';

  @override
  String get reconErrorsReconBooksChanged =>
      'हा ताळमेळ तयार केल्यानंतर वही बदलली आहे. सध्याच्या वहीनुसार नवीन ताळमेळ सुरू करा.';

  @override
  String get reconErrorsReconBalanceNotReady =>
      'पुनरावलोकनापूर्वी अस्पष्ट शिल्लक आणि प्रस्तावित दुरुस्त्यांचा निपटारा करा.';

  @override
  String get reconErrorsReconWriteoffsPending =>
      'बंद करण्यापूर्वी प्रत्येक प्रलंबित निर्लेखन मंजूर किंवा नामंजूर करा.';

  @override
  String get reconErrorsCannotReviewOwnReconciliation =>
      'या शिलकीच्या ताळमेळाचे पुनरावलोकन दुसऱ्या अधिकृत लेखापालाने किंवा मालकाने करावे. तो तुम्ही तयार केला आहे.';

  @override
  String get reconErrorsInvalidOwner =>
      'अपवादाची जबाबदारी देण्यासाठी या व्यवसायातील सक्रिय सदस्य निवडा.';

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
  String get reconBalanceTitle => 'शिलकीचा ताळमेळ';

  @override
  String get reconBalanceStatementOpening =>
      'त्यांच्या विवरणातील आरंभीची शिल्लक';

  @override
  String get reconBalanceStatementClosing =>
      'त्यांच्या विवरणातील अखेरची शिल्लक';

  @override
  String get reconBalanceLedgerOpening => 'तयार करतानाची वहीतील आरंभीची शिल्लक';

  @override
  String get reconBalanceLedgerClosing => 'तयार करतानाची वहीतील अखेरची शिल्लक';

  @override
  String get reconBalanceOpeningDifference => 'आरंभीच्या शिलकीतील फरक';

  @override
  String get reconBalanceBalanceDifference =>
      'अखेरच्या शिलकीतील फरक (त्यांची वजा तुमची)';

  @override
  String get reconBalanceTimingAdjustment =>
      'जोडा / वजा करा: वेळेतील फरकाच्या स्पष्ट केलेल्या बाबी';

  @override
  String get reconBalanceProposedAdjustment =>
      'जोडा / वजा करा: वहीतील प्रस्तावित दुरुस्त्या';

  @override
  String get reconBalanceApprovedAdjustment =>
      'जोडा / वजा करा: मंजूर निर्लेखन रकमा';

  @override
  String get reconBalanceMatchingDifference => 'जुळवलेल्या गटांमधील फरक';

  @override
  String get reconBalanceUnexplained => 'शिलकीतील अस्पष्ट फरक';

  @override
  String get reconBalanceDateWindow => 'जुळणीसाठी तारखांची मर्यादा (दिवस)';

  @override
  String get reconBalanceTolerance => 'जुळणीसाठी मान्य रकमेतील फरक (INR)';

  @override
  String get reconBalanceInputHint =>
      'त्यांच्या विवरणावर छापलेली आरंभीची आणि अखेरची शिल्लक नोंदवा, योग्य ठिकाणी शून्यही द्या. ग्राहकांकडून येणाऱ्या किंवा पुरवठादारांना देय रकमांसाठी धन रक्कम आणि आगाऊ रकमांसाठी ऋण रक्कम वापरा. आरंभीची शिल्लक आणि पेस्ट केलेले सर्व व्यवहार यांची बेरीज अखेरच्या शिलकीइतकी असावी. तारखेची मर्यादा आणि मान्य फरक फक्त जुळणी सुचवतात; ते फरकांना मंजुरी देत नाहीत.';

  @override
  String get reconBalanceReviewHint =>
      'कारण आणि जबाबदार व्यक्ती यांमुळे जबाबदारी स्पष्ट होते, शिलकीचा ताळमेळ नाही. वेळेतील फरकाच्या बाबी बाकी राहतात. प्रस्तावित दुरुस्त्यांनी वही बदलत नाही. मंजूर निर्लेखनांसाठी स्वतंत्र जर्नल मंजुरी असते. तयार केल्यानंतर वही बदलल्यास नवीन ताळमेळ सुरू करा. शिलकीच्या ताळमेळाला स्वतंत्र पुनरावलोकक मंजुरी देतो.';

  @override
  String get reconBalanceNotProvided => 'नोंदवलेले नाही';

  @override
  String get reconBalancePreparedBy => 'तयार करणारे';

  @override
  String get reconBalanceReviewedBy => 'पुनरावलोकन करणारे';

  @override
  String get reconBalanceNote =>
      'स्पष्टीकरण / बिल, परतावा, दावा किंवा वाहतूक खर्चाचा संदर्भ';

  @override
  String get reconBalanceStatusTransactionOnly =>
      'फक्त व्यवहार जुळवले: शिलकीची पुष्टी नाही';

  @override
  String get reconBalanceStatusBooksChanged => 'वही बदलली आहे: पुन्हा तयार करा';

  @override
  String get reconBalanceStatusNeedsReview => 'फरकांचे पुनरावलोकन आवश्यक';

  @override
  String get reconBalanceStatusTimingDifferences =>
      'वेळेतील स्पष्ट केलेले फरक बाकी आहेत';

  @override
  String get reconBalanceStatusAgreed => 'शिल्लक जुळतात';

  @override
  String get reconBalanceStatusAdjustmentsApproved =>
      'समायोजने मंजूर: नोंदीचा कालावधी तपासा';

  @override
  String get reconBalanceLedgerMovement => 'कालावधीतील वहीचे व्यवहार';

  @override
  String get reconBalanceStatementMovement => 'कालावधीतील विवरणाचे व्यवहार';

  @override
  String get reconBalanceMovementDifference =>
      'व्यवहारातील फरक (तुमचे वजा त्यांचे)';

  @override
  String get reconBalanceExplainedClosing =>
      'प्रस्तावित बाबींसह स्पष्ट केलेली अखेरची शिल्लक';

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
      'अद्याप बारकोड नसलेल्या निवडलेल्या सक्रिय मालाला बारकोड द्या.';

  @override
  String get fixedBarcodeSearch => 'नाव किंवा SKU ने माल शोधा';

  @override
  String get fixedBarcodeSelectVisible => 'दाखवलेला सर्व माल निवडा';

  @override
  String fixedBarcodeSelected(String count) {
    return '$count निवडले';
  }

  @override
  String fixedBarcodeSelectItem(String name) {
    return '$name निवडा';
  }

  @override
  String get fixedBarcodeEmpty => 'बारकोड द्यायचा असा सक्रिय माल नाही.';

  @override
  String get fixedBarcodeNoResults => 'या शोधात कोणताही माल सापडला नाही.';

  @override
  String get fixedBarcodeAssign => 'बारकोड द्या';

  @override
  String get fixedBarcodeAssigning => 'बारकोड दिले जात आहेत…';

  @override
  String fixedBarcodeAssigned(String count) {
    return '$count बारकोड दिले.';
  }

  @override
  String get fixedBarcodeFailed => 'बारकोड देता आले नाहीत. पुन्हा प्रयत्न करा.';

  @override
  String get fixedBarcodePrint => 'लेबल छापण्यासाठी पुढे जा';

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
  String get ledgerViewTitle => 'खाते विवरण';

  @override
  String get ledgerViewSubtitle =>
      'आरंभीच्या शिलकीपासून बिले, पावत्या, परतावे आणि समायोजनांद्वारे अखेरच्या शिलकीपर्यंतचा हिशेब पाहा.';

  @override
  String get ledgerViewExportCsv => 'CSV निर्यात करा';

  @override
  String get ledgerViewSearchHint => 'व्हाउचर, तपशील किंवा संबंधित पक्ष';

  @override
  String get ledgerViewVoucherType => 'व्हाउचरचा प्रकार';

  @override
  String get ledgerViewAllTypes => 'सर्व प्रकारचे व्हाउचर';

  @override
  String get ledgerViewEntrySide => 'नोंदीची बाजू';

  @override
  String get ledgerViewBothSides => 'नावे आणि जमा';

  @override
  String get ledgerViewPeriodSummary => 'संपूर्ण कालावधीतील शिल्लक आणि व्यवहार';

  @override
  String ledgerViewPeriodEntries(String count) {
    return 'कालावधीतील $count नोंदी';
  }

  @override
  String get ledgerViewBalanceEquation =>
      'आरंभीची शिल्लक + नावे - जमा = अखेरची शिल्लक. Dr आणि Cr शिलकीची बाजू दर्शवतात.';

  @override
  String ledgerViewShowing(String shown, String total) {
    return '$total पैकी $shown नोंदी दाखवत आहे';
  }

  @override
  String get ledgerViewClearFilters => 'नोंदींचे फिल्टर काढा';

  @override
  String get ledgerViewFilteredNote =>
      'फक्त जुळणाऱ्या नोंदी दिसतात. त्यांची चालू शिल्लक मूळ वहीप्रमाणेच राहते; वरील सारांश नेहमी संपूर्ण कालावधीचा असतो. CSV आणि छपाईसाठी सध्याचे नोंद फिल्टर वापरले जातात.';

  @override
  String ledgerViewTableCaption(String account) {
    return '$account च्या खाते नोंदी';
  }

  @override
  String get ledgerViewShownSubtotal => 'दाखवलेल्या नोंदींची उपबेरीज';

  @override
  String get ledgerViewFilteredTotal => 'फिल्टर केलेले व्यवहार';

  @override
  String get ledgerViewFullClosingAbove =>
      'संपूर्ण अखेरची शिल्लक वर दाखवली आहे';

  @override
  String get ledgerViewNoMatches =>
      'या फिल्टरशी कोणतीही नोंद जुळत नाही. संपूर्ण कालावधी पाहण्यासाठी नोंदींचे फिल्टर काढा.';

  @override
  String get ledgerViewNoParticulars => 'संबंधित पक्ष नोंदवलेला नाही';

  @override
  String get ledgerViewReversal => 'उलट नोंद';

  @override
  String get ledgerViewInvalidPeriod =>
      'वैध तारखा निवडा. सुरुवातीची तारीख शेवटच्या तारखेच्या आधी किंवा त्याच दिवशी असावी.';

  @override
  String get ledgerViewBalanceMismatch =>
      'आरंभीची शिल्लक आणि कालावधीतील व्यवहार यांची बेरीज अखेरच्या शिलकीशी जुळत नाही. हे विवरण वापरण्यापूर्वी लेखापालाकडून खाते तपासून घ्या.';

  @override
  String get ledgerViewBackToLedgers => 'सर्व खात्यांकडे परत जा';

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
