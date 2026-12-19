"use strict";
/* TillDiary v0.1.0 — free, offline-first daily closing book for small shops.
   All data stays on this device (localStorage). No accounts, no server, no tracking. */

var APP_VERSION = "0.1.0";
var STORAGE_KEY = "tilldiary.v1";
var EXPENSE_CATEGORIES = ["rawMaterials", "gas", "packaging", "salary", "rent", "electricityWater", "delivery", "other"];

/* ---------------- Translations ---------------- */
var STRINGS = {
  en: {
    tagline: "Close the day. Know your profit.",
    navToday: "Today", navHistory: "History", navMonth: "Month", navSettings: "Settings",
    welcomeTitle: "Welcome to TillDiary",
    welcomeText: "A free daily closing book for your shop. Your data stays only on this phone — no account, no internet needed.",
    shopName: "Shop name", shopNamePlaceholder: "e.g. Sunrise Tea Stall",
    currency: "Currency", language: "Language",
    ownerPinOptional: "Owner PIN (optional)",
    pinHelp: "If you set a PIN, the monthly profit screen asks for it. A PIN on a shared phone gives privacy, not strong security.",
    pinPlaceholder: "4 to 8 digits",
    startButton: "Start using TillDiary",
    setupShopNameRequired: "Please enter your shop name.",
    pinInvalid: "PIN must be 4 to 8 digits, or leave it empty.",
    entryTitle: "Daily close",
    date: "Date",
    openingCash: "Opening cash (in hand at start)",
    salesTitle: "Today's sales",
    salesCash: "Cash sales", salesUpi: "UPI sales", salesCard: "Card sales", salesDelivery: "Delivery app sales",
    totalSales: "Total sales",
    expensesTitle: "Today's expenses",
    expenseCategory: "Category", expenseAmount: "Amount", expenseNote: "Note (optional)",
    notePlaceholder: "e.g. milk, chicken",
    paidByCash: "Paid by cash", paidByBank: "Paid by bank / UPI",
    addExpense: "+ Add expense", removeExpense: "Remove",
    totalExpenses: "Total expenses",
    countedCash: "Cash counted now (in hand)",
    expectedCash: "Expected cash",
    cashExpenses: "Expenses paid by cash",
    differenceBalanced: "Balanced — cash matches.",
    differenceShort: "Short by {amount}",
    differenceExtra: "Extra {amount}",
    dayProfit: "Day profit / loss",
    saveDay: "Save day", saved: "Day saved.",
    shareSummary: "Share summary", whatsappShare: "Share on WhatsApp", copySummary: "Copy summary",
    copied: "Copied.", copyFailed: "Copy failed. Long-press the text to copy.",
    summaryTitle: "Daily summary",
    deleteDay: "Delete this day",
    deleteConfirm: "Delete {date}? Total sales {sales}, total expenses {expenses}. This cannot be undone.",
    deleted: "Day deleted.",
    historyTitle: "History", historyEmpty: "No days saved yet. Close your first day from the Today tab.",
    sampleBadge: "SAMPLE",
    monthTitle: "Monthly report",
    month: "Month", daysClosed: "Days closed",
    netProfit: "Net profit", netLoss: "Net loss",
    expenseBreakdown: "Expenses by category",
    monthEmpty: "No days saved in this month yet.",
    enterPinTitle: "Enter owner PIN", enterPinText: "The monthly profit report is protected by the owner PIN.",
    pinWrong: "Wrong PIN. Try again.",
    unlock: "Unlock",
    settingsTitle: "Settings",
    saveSettings: "Save settings", settingsSaved: "Settings saved.",
    pinSettingsTitle: "Owner PIN",
    setPin: "Set PIN", changePin: "Change PIN", removePin: "Remove PIN",
    newPin: "New PIN (4 to 8 digits)", currentPin: "Current PIN",
    pinSet: "PIN saved.", pinRemoved: "PIN removed.",
    backupTitle: "Backup",
    backupText: "Your book is only on this phone. Export a backup file regularly and keep it safe (for example, send it to yourself on WhatsApp or email).",
    exportBackup: "Export backup (JSON)", importBackup: "Import backup",
    exportCsv: "Export CSV",
    importConfirm: "Import this backup? It will replace ALL current data on this phone ({days} days in backup). Export a backup first if you are not sure.",
    importDone: "Backup imported.", importInvalid: "That file is not a valid TillDiary backup.",
    sampleTitle: "Sample data",
    sampleText: "Load sample days to see how TillDiary works. Sample days are marked SAMPLE and can be removed any time without touching your real entries.",
    loadSample: "Load sample data", removeSample: "Remove sample data",
    sampleLoaded: "Sample data loaded.", sampleRemoved: "Sample data removed.",
    sampleShopName: "SAMPLE Tea Stall",
    helpTitle: "Help — how to close the day",
    helpSteps: [
      "At closing time, open TillDiary and check the date.",
      "Enter opening cash: the cash that was in hand when the shop opened.",
      "Enter today's sales: cash, UPI, card, and delivery apps separately.",
      "Add each expense. Choose 'Paid by cash' if money came from the cash box, or 'Paid by bank / UPI' if it did not.",
      "Count the cash in hand and enter it. TillDiary shows the expected cash and whether you are short, extra, or balanced.",
      "Tap Save day. Then share the summary on WhatsApp if you like.",
      "At month end, open the Month tab to see total sales, expenses, and net profit.",
      "Export a backup from Settings every week. If the phone is lost, the backup file is your book."
    ],
    aboutTitle: "About",
    aboutText: "TillDiary is free and open source. It works offline and your data never leaves this phone. It is a daily book, not audited accounting or tax advice.",
    version: "Version",
    cat_rawMaterials: "Raw materials", cat_gas: "Gas", cat_packaging: "Packaging",
    cat_salary: "Salary", cat_rent: "Rent", cat_electricityWater: "Electricity & water",
    cat_delivery: "Delivery", cat_other: "Other",
    summaryShop: "Shop", summaryDate: "Date",
    summaryOpening: "Opening cash", summarySales: "Sales",
    summaryExpenses: "Expenses", summaryExpected: "Expected cash",
    summaryCounted: "Cash counted", summaryDifference: "Difference",
    summaryProfit: "Day profit", summaryLoss: "Day loss",
    summaryFooter: "Made with TillDiary"
  },
  ml: {
    tagline: "ദിവസം അവസാനിപ്പിക്കൂ. ലാഭം അറിയൂ.",
    navToday: "ഇന്ന്", navHistory: "ചരിത്രം", navMonth: "മാസം", navSettings: "ക്രമീകരണങ്ങൾ",
    welcomeTitle: "TillDiary-ലേക്ക് സ്വാഗതം",
    welcomeText: "നിങ്ങളുടെ കടയ്ക്കുള്ള സൗജന്യ ദൈനംദിന കണക്ക് പുസ്തകം. നിങ്ങളുടെ വിവരങ്ങൾ ഈ ഫോണിൽ മാത്രം — അക്കൗണ്ടും ഇന്റർനെറ്റും വേണ്ട.",
    shopName: "കടയുടെ പേര്", shopNamePlaceholder: "ഉദാ: സൺറൈസ് ചായക്കട",
    currency: "കറൻസി", language: "ഭാഷ",
    ownerPinOptional: "ഉടമയുടെ PIN (ഐച്ഛികം)",
    pinHelp: "PIN വെച്ചാൽ മാസലാഭം കാണാൻ PIN ചോദിക്കും. പങ്കിടുന്ന ഫോണിൽ PIN സ്വകാര്യതയ്ക്ക് മാത്രമാണ്, ശക്തമായ സുരക്ഷയല്ല.",
    pinPlaceholder: "4 മുതൽ 8 അക്കങ്ങൾ",
    startButton: "TillDiary ഉപയോഗിച്ച് തുടങ്ങൂ",
    setupShopNameRequired: "കടയുടെ പേര് നൽകൂ.",
    pinInvalid: "PIN 4 മുതൽ 8 അക്കങ്ങൾ വരെ ആയിരിക്കണം, അല്ലെങ്കിൽ ഒഴിച്ചിടൂ.",
    entryTitle: "ദൈനംദിന കണക്ക്",
    date: "തീയതി",
    openingCash: "തുടക്കത്തിലെ കൈയിലെ പണം",
    salesTitle: "ഇന്നത്തെ വിൽപ്പന",
    salesCash: "പണമായി വിൽപ്പന", salesUpi: "UPI വിൽപ്പന", salesCard: "കാർഡ് വിൽപ്പന", salesDelivery: "ഡെലിവറി ആപ്പ് വിൽപ്പന",
    totalSales: "ആകെ വിൽപ്പന",
    expensesTitle: "ഇന്നത്തെ ചെലവുകൾ",
    expenseCategory: "വിഭാഗം", expenseAmount: "തുക", expenseNote: "കുറിപ്പ് (ഐച്ഛികം)",
    notePlaceholder: "ഉദാ: പാൽ, കോഴി",
    paidByCash: "പണമായി നൽകി", paidByBank: "ബാങ്ക് / UPI വഴി നൽകി",
    addExpense: "+ ചെലവ് ചേർക്കൂ", removeExpense: "നീക്കം ചെയ്യൂ",
    totalExpenses: "ആകെ ചെലവ്",
    countedCash: "ഇപ്പോൾ എണ്ണിയ കൈയിലെ പണം",
    expectedCash: "പ്രതീക്ഷിക്കുന്ന പണം",
    cashExpenses: "പണമായി നൽകിയ ചെലവുകൾ",
    differenceBalanced: "കൃത്യമാണ് — പണം ഒത്തുവരുന്നു.",
    differenceShort: "{amount} കുറവ്",
    differenceExtra: "{amount} കൂടുതൽ",
    dayProfit: "ഇന്നത്തെ ലാഭം / നഷ്ടം",
    saveDay: "ദിവസം സേവ് ചെയ്യൂ", saved: "ദിവസം സേവ് ചെയ്തു.",
    shareSummary: "സംഗ്രഹം പങ്കിടൂ", whatsappShare: "WhatsApp-ൽ പങ്കിടൂ", copySummary: "സംഗ്രഹം പകർത്തൂ",
    copied: "പകർത്തി.", copyFailed: "പകർത്താൻ കഴിഞ്ഞില്ല. വാചകം അമർത്തിപ്പിടിച്ച് പകർത്തൂ.",
    summaryTitle: "ദൈനംദിന സംഗ്രഹം",
    deleteDay: "ഈ ദിവസം ഇല്ലാതാക്കൂ",
    deleteConfirm: "{date} ഇല്ലാതാക്കണോ? ആകെ വിൽപ്പന {sales}, ആകെ ചെലവ് {expenses}. ഇത് തിരികെ എടുക്കാൻ കഴിയില്ല.",
    deleted: "ദിവസം ഇല്ലാതാക്കി.",
    historyTitle: "ചരിത്രം", historyEmpty: "ഇതുവരെ ദിവസങ്ങൾ സേവ് ചെയ്തിട്ടില്ല. 'ഇന്ന്' ടാബിൽ നിന്ന് ആദ്യ ദിവസം അവസാനിപ്പിക്കൂ.",
    sampleBadge: "സാമ്പിൾ",
    monthTitle: "മാസ റിപ്പോർട്ട്",
    month: "മാസം", daysClosed: "അവസാനിപ്പിച്ച ദിവസങ്ങൾ",
    netProfit: "അറ്റ ലാഭം", netLoss: "അറ്റ നഷ്ടം",
    expenseBreakdown: "വിഭാഗം തിരിച്ചുള്ള ചെലവ്",
    monthEmpty: "ഈ മാസം ഇതുവരെ ദിവസങ്ങൾ സേവ് ചെയ്തിട്ടില്ല.",
    enterPinTitle: "ഉടമയുടെ PIN നൽകൂ", enterPinText: "മാസലാഭ റിപ്പോർട്ട് ഉടമയുടെ PIN കൊണ്ട് സംരക്ഷിച്ചിരിക്കുന്നു.",
    pinWrong: "തെറ്റായ PIN. വീണ്ടും ശ്രമിക്കൂ.",
    unlock: "തുറക്കൂ",
    settingsTitle: "ക്രമീകരണങ്ങൾ",
    saveSettings: "ക്രമീകരണങ്ങൾ സേവ് ചെയ്യൂ", settingsSaved: "ക്രമീകരണങ്ങൾ സേവ് ചെയ്തു.",
    pinSettingsTitle: "ഉടമയുടെ PIN",
    setPin: "PIN വെക്കൂ", changePin: "PIN മാറ്റൂ", removePin: "PIN നീക്കം ചെയ്യൂ",
    newPin: "പുതിയ PIN (4 മുതൽ 8 അക്കങ്ങൾ)", currentPin: "നിലവിലെ PIN",
    pinSet: "PIN സേവ് ചെയ്തു.", pinRemoved: "PIN നീക്കം ചെയ്തു.",
    backupTitle: "ബാക്കപ്പ്",
    backupText: "നിങ്ങളുടെ പുസ്തകം ഈ ഫോണിൽ മാത്രമാണ്. പതിവായി ബാക്കപ്പ് ഫയൽ എടുത്ത് സുരക്ഷിതമായി സൂക്ഷിക്കൂ (ഉദാഹരണത്തിന് WhatsApp-ലോ ഇമെയിലിലോ നിങ്ങൾക്ക് തന്നെ അയക്കൂ).",
    exportBackup: "ബാക്കപ്പ് എടുക്കൂ (JSON)", importBackup: "ബാക്കപ്പ് ഇറക്കുമതി ചെയ്യൂ",
    exportCsv: "CSV എടുക്കൂ",
    importConfirm: "ഈ ബാക്കപ്പ് ഇറക്കുമതി ചെയ്യണോ? ഈ ഫോണിലെ നിലവിലെ എല്ലാ വിവരങ്ങളും മാറും (ബാക്കപ്പിൽ {days} ദിവസങ്ങൾ). ഉറപ്പില്ലെങ്കിൽ ആദ്യം ബാക്കപ്പ് എടുക്കൂ.",
    importDone: "ബാക്കപ്പ് ഇറക്കുമതി ചെയ്തു.", importInvalid: "ആ ഫയൽ സാധുവായ TillDiary ബാക്കപ്പ് അല്ല.",
    sampleTitle: "സാമ്പിൾ വിവരങ്ങൾ",
    sampleText: "TillDiary എങ്ങനെ പ്രവർത്തിക്കുന്നു എന്ന് കാണാൻ സാമ്പിൾ ദിവസങ്ങൾ ചേർക്കൂ. സാമ്പിൾ ദിവസങ്ങൾ 'സാമ്പിൾ' എന്ന് അടയാളപ്പെടുത്തിയിരിക്കും; നിങ്ങളുടെ യഥാർത്ഥ കണക്കുകൾ തൊടാതെ എപ്പോൾ വേണമെങ്കിലും നീക്കം ചെയ്യാം.",
    loadSample: "സാമ്പിൾ വിവരങ്ങൾ ചേർക്കൂ", removeSample: "സാമ്പിൾ വിവരങ്ങൾ നീക്കം ചെയ്യൂ",
    sampleLoaded: "സാമ്പിൾ വിവരങ്ങൾ ചേർത്തു.", sampleRemoved: "സാമ്പിൾ വിവരങ്ങൾ നീക്കം ചെയ്തു.",
    sampleShopName: "സാമ്പിൾ ചായക്കട",
    helpTitle: "സഹായം — ദിവസം എങ്ങനെ അവസാനിപ്പിക്കാം",
    helpSteps: [
      "കട അടയ്ക്കുന്ന സമയത്ത് TillDiary തുറന്ന് തീയതി ശരിയാണോ എന്ന് നോക്കൂ.",
      "തുടക്കത്തിലെ കൈയിലെ പണം നൽകൂ: കട തുറന്നപ്പോൾ കൈയിൽ ഉണ്ടായിരുന്ന പണം.",
      "ഇന്നത്തെ വിൽപ്പന നൽകൂ: പണം, UPI, കാർഡ്, ഡെലിവറി ആപ്പുകൾ എന്നിവ വെവ്വേറെ.",
      "ഓരോ ചെലവും ചേർക്കൂ. പണപ്പെട്ടിയിൽ നിന്നാണ് നൽകിയതെങ്കിൽ 'പണമായി നൽകി' തിരഞ്ഞെടുക്കൂ, അല്ലെങ്കിൽ 'ബാങ്ക് / UPI വഴി നൽകി' തിരഞ്ഞെടുക്കൂ.",
      "കൈയിലെ പണം എണ്ണി നൽകൂ. പ്രതീക്ഷിക്കുന്ന പണവും കുറവാണോ കൂടുതലാണോ കൃത്യമാണോ എന്നും TillDiary കാണിക്കും.",
      "'ദിവസം സേവ് ചെയ്യൂ' അമർത്തൂ. വേണമെങ്കിൽ സംഗ്രഹം WhatsApp-ൽ പങ്കിടൂ.",
      "മാസാവസാനം 'മാസം' ടാബ് തുറന്ന് ആകെ വിൽപ്പനയും ചെലവും അറ്റ ലാഭവും കാണൂ.",
      "ഓരോ ആഴ്ചയും ക്രമീകരണങ്ങളിൽ നിന്ന് ബാക്കപ്പ് എടുക്കൂ. ഫോൺ നഷ്ടപ്പെട്ടാൽ ബാക്കപ്പ് ഫയലാണ് നിങ്ങളുടെ പുസ്തകം."
    ],
    aboutTitle: "കുറിച്ച്",
    aboutText: "TillDiary സൗജന്യവും ഓപ്പൺ സോഴ്‌സുമാണ്. ഇന്റർനെറ്റ് ഇല്ലാതെ പ്രവർത്തിക്കും, നിങ്ങളുടെ വിവരങ്ങൾ ഈ ഫോൺ വിട്ട് പോകില്ല. ഇത് ഒരു ദൈനംദിന പുസ്തകമാണ്, ഓഡിറ്റ് ചെയ്ത കണക്കോ നികുതി ഉപദേശമോ അല്ല.",
    version: "പതിപ്പ്",
    cat_rawMaterials: "അസംസ്കൃത വസ്തുക്കൾ", cat_gas: "ഗ്യാസ്", cat_packaging: "പാക്കേജിംഗ്",
    cat_salary: "ശമ്പളം", cat_rent: "വാടക", cat_electricityWater: "വൈദ്യുതിയും വെള്ളവും",
    cat_delivery: "ഡെലിവറി", cat_other: "മറ്റുള്ളവ",
    summaryShop: "കട", summaryDate: "തീയതി",
    summaryOpening: "തുടക്കത്തിലെ പണം", summarySales: "വിൽപ്പന",
    summaryExpenses: "ചെലവുകൾ", summaryExpected: "പ്രതീക്ഷിക്കുന്ന പണം",
    summaryCounted: "എണ്ണിയ പണം", summaryDifference: "വ്യത്യാസം",
    summaryProfit: "ഇന്നത്തെ ലാഭം", summaryLoss: "ഇന്നത്തെ നഷ്ടം",
    summaryFooter: "TillDiary ഉപയോഗിച്ച് ഉണ്ടാക്കിയത്"
  }
};

/* ---------------- Pure calculations (unit-tested) ---------------- */
function num(v) { var n = parseFloat(v); return isFinite(n) ? n : 0; }
function round2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }

function totalSales(day) {
  var s = (day && day.sales) || {};
  return round2(num(s.cash) + num(s.upi) + num(s.card) + num(s.delivery));
}
function totalExpenses(day) {
  var list = (day && day.expenses) || [], t = 0;
  for (var i = 0; i < list.length; i++) t += num(list[i].amount);
  return round2(t);
}
function cashExpenses(day) {
  var list = (day && day.expenses) || [], t = 0;
  for (var i = 0; i < list.length; i++) {
    if (list[i].paidBy !== "bank") t += num(list[i].amount);
  }
  return round2(t);
}
function expectedCash(day) {
  var s = (day && day.sales) || {};
  return round2(num(day && day.openingCash) + num(s.cash) - cashExpenses(day));
}
function cashDifference(day) {
  return round2(num(day && day.countedCash) - expectedCash(day));
}
function differenceKind(day) {
  var d = cashDifference(day);
  if (d === 0) return "balanced";
  return d < 0 ? "short" : "extra";
}
function dayProfit(day) { return round2(totalSales(day) - totalExpenses(day)); }

function monthlySummary(days, yearMonth) {
  var out = { yearMonth: yearMonth, daysClosed: 0, totalSales: 0, totalExpenses: 0, net: 0, byCategory: {} };
  EXPENSE_CATEGORIES.forEach(function (c) { out.byCategory[c] = 0; });
  (days || []).forEach(function (day) {
    if (!day || typeof day.date !== "string" || day.date.slice(0, 7) !== yearMonth) return;
    out.daysClosed += 1;
    out.totalSales = round2(out.totalSales + totalSales(day));
    out.totalExpenses = round2(out.totalExpenses + totalExpenses(day));
    (day.expenses || []).forEach(function (e) {
      var cat = EXPENSE_CATEGORIES.indexOf(e.category) >= 0 ? e.category : "other";
      out.byCategory[cat] = round2(out.byCategory[cat] + num(e.amount));
    });
  });
  out.net = round2(out.totalSales - out.totalExpenses);
  return out;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    STRINGS: STRINGS, EXPENSE_CATEGORIES: EXPENSE_CATEGORIES,
    totalSales: totalSales, totalExpenses: totalExpenses, cashExpenses: cashExpenses,
    expectedCash: expectedCash, cashDifference: cashDifference,
    differenceKind: differenceKind, dayProfit: dayProfit, monthlySummary: monthlySummary
  };
}

/* ---------------- App state & storage ---------------- */
var state = null;          // { settings:{shopName,currency,lang,pinHash}, days:{date:day} }
var currentView = "entry";
var entryDate = null;      // date being edited
var monthUnlocked = false; // PIN unlock lasts for this session only

function defaultState() {
  return { settings: { shopName: "", currency: "INR", lang: "en", pinHash: "" }, days: {} };
}
function loadState() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    var parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.settings || !parsed.days) return null;
    return parsed;
  } catch (e) { return null; }
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* storage full/blocked */ }
}
function t(key) {
  var lang = (state && state.settings.lang) || "en";
  return (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key;
}
function fill(template, values) {
  return String(template).replace(/\{(\w+)\}/g, function (m, k) {
    return values[k] !== undefined ? values[k] : m;
  });
}
function currencySymbol() { return state.settings.currency === "AED" ? "AED " : "₹"; }
function fmt(amount) {
  var n = round2(num(amount));
  var sign = n < 0 ? "-" : "";
  var abs = Math.abs(n);
  var text = abs.toLocaleString(state.settings.currency === "AED" ? "en-AE" : "en-IN", {
    minimumFractionDigits: abs % 1 === 0 ? 0 : 2, maximumFractionDigits: 2
  });
  return sign + currencySymbol() + text;
}
function todayStr() {
  var d = new Date();
  function p(x) { return (x < 10 ? "0" : "") + x; }
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}
function esc(s) {
  return String(s === undefined || s === null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function emptyDay(date) {
  return {
    date: date, openingCash: 0,
    sales: { cash: 0, upi: 0, card: 0, delivery: 0 },
    expenses: [], countedCash: 0, sample: false, updatedAt: ""
  };
}
function sortedDays() {
  return Object.keys(state.days).sort().reverse().map(function (d) { return state.days[d]; });
}

/* PIN is stored only as a SHA-256 hash (with a simple fallback hash). */
function hashPin(pin) {
  var text = "tilldiary:" + pin;
  if (window.crypto && crypto.subtle && window.TextEncoder) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function (buf) {
      return "sha256:" + Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    });
  }
  var h1 = 0x811c9dc5;
  for (var i = 0; i < text.length; i++) { h1 ^= text.charCodeAt(i); h1 = (h1 * 0x01000193) >>> 0; }
  return Promise.resolve("fnv:" + h1.toString(16));
}
function validPin(pin) { return /^[0-9]{4,8}$/.test(pin); }

/* ---------------- Summary text (share / copy) ---------------- */
function summaryText(day) {
  var diff = cashDifference(day), kind = differenceKind(day);
  var diffText = kind === "balanced" ? t("differenceBalanced")
    : fill(kind === "short" ? t("differenceShort") : t("differenceExtra"), { amount: fmt(Math.abs(diff)) });
  var profit = dayProfit(day);
  var lines = [
    "TillDiary — " + t("summaryTitle") + (day.sample ? " (" + t("sampleBadge") + ")" : ""),
    t("summaryShop") + ": " + state.settings.shopName,
    t("summaryDate") + ": " + day.date,
    t("summaryOpening") + ": " + fmt(day.openingCash),
    t("summarySales") + ": " + fmt(totalSales(day)) +
      " (" + t("salesCash") + " " + fmt(day.sales.cash) +
      ", UPI " + fmt(day.sales.upi) +
      ", " + t("salesCard") + " " + fmt(day.sales.card) +
      ", " + t("salesDelivery") + " " + fmt(day.sales.delivery) + ")",
    t("summaryExpenses") + ": " + fmt(totalExpenses(day)),
    t("summaryExpected") + ": " + fmt(expectedCash(day)),
    t("summaryCounted") + ": " + fmt(day.countedCash),
    t("summaryDifference") + ": " + diffText,
    (profit >= 0 ? t("summaryProfit") : t("summaryLoss")) + ": " + fmt(Math.abs(profit)),
    t("summaryFooter")
  ];
  return lines.join("\n");
}

/* ---------------- Sample data ---------------- */
function sampleDays() {
  var base = new Date(); var out = [];
  function dateStr(offset) {
    var d = new Date(base.getFullYear(), base.getMonth(), base.getDate() - offset);
    function p(x) { return (x < 10 ? "0" : "") + x; }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }
  var specs = [
    { off: 2, opening: 500, sales: { cash: 3200, upi: 1450, card: 0, delivery: 860 },
      expenses: [ { category: "rawMaterials", amount: 1500, paidBy: "cash", note: "" },
                  { category: "gas", amount: 300, paidBy: "cash", note: "" } ], counted: 1900 },
    { off: 1, opening: 1900, sales: { cash: 2850, upi: 1720, card: 400, delivery: 640 },
      expenses: [ { category: "rawMaterials", amount: 1350, paidBy: "bank", note: "" },
                  { category: "packaging", amount: 220, paidBy: "cash", note: "" },
                  { category: "salary", amount: 800, paidBy: "cash", note: "" } ], counted: 3680 },
    { off: 0, opening: 3680, sales: { cash: 3410, upi: 1980, card: 250, delivery: 910 },
      expenses: [ { category: "rawMaterials", amount: 1600, paidBy: "cash", note: "" },
                  { category: "electricityWater", amount: 450, paidBy: "bank", note: "" } ], counted: 5490 }
  ];
  specs.forEach(function (s) {
    out.push({
      date: dateStr(s.off), openingCash: s.opening, sales: s.sales,
      expenses: s.expenses, countedCash: s.counted, sample: true,
      updatedAt: new Date().toISOString()
    });
  });
  return out;
}

/* ---------------- Backup / CSV ---------------- */
function validateBackup(obj) {
  if (!obj || typeof obj !== "object") return null;
  if (obj.app !== "TillDiary" || !obj.data || typeof obj.data !== "object") return null;
  var data = obj.data;
  if (!data.settings || typeof data.settings !== "object") return null;
  if (!data.days || typeof data.days !== "object" || Array.isArray(data.days)) return null;
  var clean = defaultState();
  clean.settings.shopName = String(data.settings.shopName || "");
  clean.settings.currency = data.settings.currency === "AED" ? "AED" : "INR";
  clean.settings.lang = data.settings.lang === "ml" ? "ml" : "en";
  clean.settings.pinHash = typeof data.settings.pinHash === "string" ? data.settings.pinHash : "";
  var dates = Object.keys(data.days);
  for (var i = 0; i < dates.length; i++) {
    var d = data.days[dates[i]];
    if (!d || typeof d !== "object" || !/^\d{4}-\d{2}-\d{2}$/.test(d.date || "")) return null;
    var day = emptyDay(d.date);
    day.openingCash = num(d.openingCash);
    day.countedCash = num(d.countedCash);
    day.sample = d.sample === true;
    ["cash", "upi", "card", "delivery"].forEach(function (k) {
      day.sales[k] = num(d.sales && d.sales[k]);
    });
    if (Array.isArray(d.expenses)) {
      d.expenses.forEach(function (e) {
        if (!e || typeof e !== "object") return;
        day.expenses.push({
          category: EXPENSE_CATEGORIES.indexOf(e.category) >= 0 ? e.category : "other",
          amount: num(e.amount),
          paidBy: e.paidBy === "bank" ? "bank" : "cash",
          note: String(e.note || "").slice(0, 200)
        });
      });
    }
    clean.days[day.date] = day;
  }
  return clean;
}
function csvText() {
  function cell(v) {
    var s = String(v === undefined || v === null ? "" : v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  var rows = [["date", "sample", "opening_cash", "cash_sales", "upi_sales", "card_sales",
    "delivery_sales", "total_sales", "total_expenses", "cash_expenses",
    "expected_cash", "counted_cash", "difference", "day_profit"].join(",")];
  sortedDays().slice().reverse().forEach(function (day) {
    rows.push([day.date, day.sample ? "SAMPLE" : "", day.openingCash, day.sales.cash, day.sales.upi,
      day.sales.card, day.sales.delivery, totalSales(day), totalExpenses(day), cashExpenses(day),
      expectedCash(day), day.countedCash, cashDifference(day), dayProfit(day)].map(cell).join(","));
  });
  return rows.join("\n") + "\n";
}
function downloadFile(filename, text, type) {
  var blob = new Blob([text], { type: type || "text/plain;charset=utf-8" });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
}

/* ---------------- Rendering ---------------- */
var appEl = typeof document !== "undefined" ? document.getElementById("app") : null;
var navEl = typeof document !== "undefined" ? document.getElementById("bottomNav") : null;
var toastTimer = null;
function toast(msg) {
  var el = document.getElementById("toast");
  el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.hidden = true; }, 2600);
}
function moneyField(id, label, value) {
  return '<label class="field"><span>' + esc(label) + '</span>' +
    '<span class="money-wrap"><span class="cur">' + esc(currencySymbol().trim()) + '</span>' +
    '<input type="number" inputmode="decimal" min="0" step="any" id="' + id + '" value="' +
    (value ? esc(value) : "") + '" placeholder="0"></span></label>';
}
function langOptions(selected) {
  return '<option value="en"' + (selected === "en" ? " selected" : "") + '>English</option>' +
    '<option value="ml"' + (selected === "ml" ? " selected" : "") + '>മലയാളം (Malayalam)</option>';
}
function currencyOptions(selected) {
  return '<option value="INR"' + (selected === "INR" ? " selected" : "") + '>₹ INR</option>' +
    '<option value="AED"' + (selected === "AED" ? " selected" : "") + '>AED</option>';
}
function refreshChrome() {
  document.documentElement.lang = state.settings.lang;
  document.getElementById("headerTagline").textContent = t("tagline");
  document.getElementById("headerShop").textContent = state.settings.shopName || "";
  navEl.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
  navEl.querySelectorAll(".nav-btn").forEach(function (btn) {
    if (btn.dataset.view === currentView) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
}
function show(view) {
  currentView = view;
  navEl.hidden = !state.settings.shopName;
  refreshChrome();
  if (!state.settings.shopName) return renderSetup();
  if (view === "entry") renderEntry();
  else if (view === "history") renderHistory();
  else if (view === "month") renderMonth();
  else if (view === "settings") renderSettings();
  window.scrollTo(0, 0);
}

/* ----- First-run setup ----- */
function renderSetup() {
  navEl.hidden = true;
  appEl.innerHTML =
    '<h1>' + esc(t("welcomeTitle")) + '</h1><p class="muted">' + esc(t("welcomeText")) + '</p>' +
    '<div class="card">' +
    '<label class="field"><span>' + esc(t("shopName")) + '</span>' +
    '<input type="text" id="setupShop" autocomplete="off" placeholder="' + esc(t("shopNamePlaceholder")) + '"></label>' +
    '<div class="grid2">' +
    '<label class="field"><span>' + esc(t("currency")) + '</span><select id="setupCurrency">' + currencyOptions(state.settings.currency) + '</select></label>' +
    '<label class="field"><span>' + esc(t("language")) + '</span><select id="setupLang">' + langOptions(state.settings.lang) + '</select></label>' +
    '</div>' +
    '<label class="field"><span>' + esc(t("ownerPinOptional")) + '</span>' +
    '<input type="password" inputmode="numeric" id="setupPin" placeholder="' + esc(t("pinPlaceholder")) + '"></label>' +
    '<p class="small muted">' + esc(t("pinHelp")) + '</p>' +
    '<button type="button" class="btn btn-primary" id="setupStart">' + esc(t("startButton")) + '</button>' +
    '</div>';
  document.getElementById("setupLang").addEventListener("change", function (e) {
    state.settings.lang = e.target.value; refreshChrome(); renderSetup();
    document.getElementById("setupLang").value = state.settings.lang;
  });
  document.getElementById("setupStart").addEventListener("click", function () {
    var name = document.getElementById("setupShop").value.trim();
    var pin = document.getElementById("setupPin").value.trim();
    if (!name) { toast(t("setupShopNameRequired")); return; }
    if (pin && !validPin(pin)) { toast(t("pinInvalid")); return; }
    state.settings.shopName = name;
    state.settings.currency = document.getElementById("setupCurrency").value;
    state.settings.lang = document.getElementById("setupLang").value;
    var done = function () { saveState(); entryDate = todayStr(); show("entry"); };
    if (pin) hashPin(pin).then(function (h) { state.settings.pinHash = h; done(); });
    else done();
  });
}

/* ----- Daily entry ----- */
var draft = null; // day being edited (not yet saved)
function expenseRowHtml(exp, idx) {
  var opts = EXPENSE_CATEGORIES.map(function (c) {
    return '<option value="' + c + '"' + (exp.category === c ? " selected" : "") + '>' + esc(t("cat_" + c)) + '</option>';
  }).join("");
  return '<div class="expense-row" data-idx="' + idx + '">' +
    '<div class="grid2">' +
    '<label class="field" style="margin:0"><span>' + esc(t("expenseCategory")) + '</span>' +
    '<select class="exp-cat">' + opts + '</select></label>' +
    '<label class="field" style="margin:0"><span>' + esc(t("expenseAmount")) + '</span>' +
    '<span class="money-wrap"><span class="cur">' + esc(currencySymbol().trim()) + '</span>' +
    '<input type="number" inputmode="decimal" min="0" step="any" class="exp-amount" value="' +
    (exp.amount ? esc(exp.amount) : "") + '" placeholder="0"></span></label>' +
    '</div>' +
    '<div class="paidby" role="group">' +
    '<button type="button" class="exp-paid" data-paid="cash" aria-pressed="' + (exp.paidBy !== "bank") + '">' + esc(t("paidByCash")) + '</button>' +
    '<button type="button" class="exp-paid" data-paid="bank" aria-pressed="' + (exp.paidBy === "bank") + '">' + esc(t("paidByBank")) + '</button>' +
    '</div>' +
    '<label class="field" style="margin:10px 0 0"><span>' + esc(t("expenseNote")) + '</span>' +
    '<input type="text" class="exp-note" value="' + esc(exp.note || "") + '" placeholder="' + esc(t("notePlaceholder")) + '"></label>' +
    '<button type="button" class="btn btn-plain remove-exp">' + esc(t("removeExpense")) + '</button>' +
    '</div>';
}
function readDraftFromForm() {
  draft.date = document.getElementById("fDate").value || todayStr();
  draft.openingCash = num(document.getElementById("fOpening").value);
  draft.sales = {
    cash: num(document.getElementById("fSalesCash").value),
    upi: num(document.getElementById("fSalesUpi").value),
    card: num(document.getElementById("fSalesCard").value),
    delivery: num(document.getElementById("fSalesDelivery").value)
  };
  draft.countedCash = num(document.getElementById("fCounted").value);
  draft.expenses = [];
  appEl.querySelectorAll(".expense-row").forEach(function (row) {
    var pressed = row.querySelector('.exp-paid[aria-pressed="true"]');
    draft.expenses.push({
      category: row.querySelector(".exp-cat").value,
      amount: num(row.querySelector(".exp-amount").value),
      paidBy: pressed && pressed.dataset.paid === "bank" ? "bank" : "cash",
      note: row.querySelector(".exp-note").value.trim()
    });
  });
  return draft;
}
function calcHtml(day) {
  var diff = cashDifference(day), kind = differenceKind(day), profit = dayProfit(day);
  var diffText = kind === "balanced" ? "✓ " + t("differenceBalanced")
    : (kind === "short" ? "✕ " : "+ ") +
      fill(kind === "short" ? t("differenceShort") : t("differenceExtra"), { amount: fmt(Math.abs(diff)) });
  return '<div class="row"><span>' + esc(t("totalSales")) + '</span><strong>' + esc(fmt(totalSales(day))) + '</strong></div>' +
    '<div class="row"><span>' + esc(t("totalExpenses")) + '</span><strong>' + esc(fmt(totalExpenses(day))) + '</strong></div>' +
    '<div class="row"><span>' + esc(t("cashExpenses")) + '</span><span>' + esc(fmt(cashExpenses(day))) + '</span></div>' +
    '<div class="row total"><span>' + esc(t("expectedCash")) + '</span><span>' + esc(fmt(expectedCash(day))) + '</span></div>' +
    '<div class="diff ' + kind + '">' + esc(diffText) + '</div>' +
    '<div class="row total"><span>' + esc(t("dayProfit")) + '</span>' +
    '<span class="' + (profit >= 0 ? "profit-pos" : "profit-neg") + '">' + esc(fmt(profit)) + '</span></div>';
}
function renderEntry(draftOverride) {
  if (!entryDate) entryDate = todayStr();
  var saved = state.days[entryDate];
  draft = draftOverride || (saved ? JSON.parse(JSON.stringify(saved)) : emptyDay(entryDate));
  var isSaved = !!saved;
  appEl.innerHTML =
    '<h1>' + esc(t("entryTitle")) + (draft.sample ? '<span class="badge">' + esc(t("sampleBadge")) + '</span>' : "") + '</h1>' +
    '<div class="card">' +
    '<label class="field"><span>' + esc(t("date")) + '</span>' +
    '<input type="date" id="fDate" value="' + esc(entryDate) + '"></label>' +
    moneyField("fOpening", t("openingCash"), draft.openingCash) +
    '</div>' +
    '<h2>' + esc(t("salesTitle")) + '</h2><div class="card"><div class="grid2">' +
    moneyField("fSalesCash", t("salesCash"), draft.sales.cash) +
    moneyField("fSalesUpi", t("salesUpi"), draft.sales.upi) +
    moneyField("fSalesCard", t("salesCard"), draft.sales.card) +
    moneyField("fSalesDelivery", t("salesDelivery"), draft.sales.delivery) +
    '</div></div>' +
    '<h2>' + esc(t("expensesTitle")) + '</h2>' +
    '<div id="expenseList">' + draft.expenses.map(expenseRowHtml).join("") + '</div>' +
    '<button type="button" class="btn" id="addExpense">' + esc(t("addExpense")) + '</button>' +
    '<div class="card">' + moneyField("fCounted", t("countedCash"), draft.countedCash) + '</div>' +
    '<div class="calc" id="calcBox">' + calcHtml(draft) + '</div>' +
    '<button type="button" class="btn btn-primary" id="saveDay">' + esc(t("saveDay")) + '</button>' +
    (isSaved ?
      '<h2>' + esc(t("summaryTitle")) + '</h2>' +
      '<pre class="summary" id="summaryPre">' + esc(summaryText(saved)) + '</pre>' +
      '<a class="btn" id="waShare" target="_blank" rel="noopener" href="https://wa.me/?text=' +
        encodeURIComponent(summaryText(saved)) + '">' + esc(t("whatsappShare")) + '</a>' +
      '<button type="button" class="btn btn-plain" id="copySummary">' + esc(t("copySummary")) + '</button>' +
      '<button type="button" class="btn btn-danger" id="deleteDay">' + esc(t("deleteDay")) + '</button>'
      : "");
  function recalc() { document.getElementById("calcBox").innerHTML = calcHtml(readDraftFromForm()); }
  appEl.querySelectorAll("input,select").forEach(function (el) {
    el.addEventListener("input", recalc); el.addEventListener("change", recalc);
  });
  document.getElementById("fDate").addEventListener("change", function (e) {
    if (e.target.value) { entryDate = e.target.value; renderEntry(); }
  });
  appEl.querySelectorAll(".exp-paid").forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.parentElement.querySelectorAll(".exp-paid").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      recalc();
    });
  });
  appEl.querySelectorAll(".remove-exp").forEach(function (btn) {
    btn.addEventListener("click", function () {
      readDraftFromForm();
      draft.expenses.splice(parseInt(btn.closest(".expense-row").dataset.idx, 10), 1);
      renderEntryKeepingDraft();
    });
  });
  document.getElementById("addExpense").addEventListener("click", function () {
    readDraftFromForm();
    draft.expenses.push({ category: "rawMaterials", amount: 0, paidBy: "cash", note: "" });
    renderEntryKeepingDraft();
  });
  document.getElementById("saveDay").addEventListener("click", function () {
    readDraftFromForm();
    draft.expenses = draft.expenses.filter(function (e) { return e.amount > 0 || e.note; });
    draft.updatedAt = new Date().toISOString();
    if (state.days[draft.date] && state.days[draft.date].sample && !draft.sample) draft.sample = true;
    state.days[draft.date] = JSON.parse(JSON.stringify(draft));
    entryDate = draft.date;
    saveState(); toast(t("saved")); renderEntry();
  });
  var copyBtn = document.getElementById("copySummary");
  if (copyBtn) copyBtn.addEventListener("click", function () {
    var text = summaryText(state.days[entryDate]);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(t("copied")); },
        function () { toast(t("copyFailed")); });
    } else toast(t("copyFailed"));
  });
  var delBtn = document.getElementById("deleteDay");
  if (delBtn) delBtn.addEventListener("click", function () {
    var day = state.days[entryDate];
    var msg = fill(t("deleteConfirm"), {
      date: day.date, sales: fmt(totalSales(day)), expenses: fmt(totalExpenses(day))
    });
    if (window.confirm(msg)) {
      delete state.days[entryDate]; saveState(); toast(t("deleted")); renderEntry();
    }
  });
}
function renderEntryKeepingDraft() {
  entryDate = draft.date;
  renderEntry(draft);
}

/* ----- History ----- */
function renderHistory() {
  var days = sortedDays();
  var html = '<h1>' + esc(t("historyTitle")) + '</h1>';
  if (!days.length) html += '<div class="card"><p class="muted">' + esc(t("historyEmpty")) + '</p></div>';
  days.forEach(function (day) {
    var profit = dayProfit(day), kind = differenceKind(day);
    html += '<button type="button" class="day-item" data-date="' + esc(day.date) + '">' +
      '<span><span class="date">' + esc(day.date) + '</span>' +
      (day.sample ? '<span class="badge">' + esc(t("sampleBadge")) + '</span>' : "") +
      '<br><span class="small muted">' + esc(t("totalSales")) + ' ' + esc(fmt(totalSales(day))) +
      ' · ' + esc(t("totalExpenses")) + ' ' + esc(fmt(totalExpenses(day))) +
      (kind !== "balanced" ? ' · ' + esc(fill(kind === "short" ? t("differenceShort") : t("differenceExtra"),
        { amount: fmt(Math.abs(cashDifference(day))) })) : "") +
      '</span></span>' +
      '<span class="' + (profit >= 0 ? "profit-pos" : "profit-neg") + '">' + esc(fmt(profit)) + '</span>' +
      '</button>';
  });
  appEl.innerHTML = html;
  appEl.querySelectorAll(".day-item").forEach(function (btn) {
    btn.addEventListener("click", function () { entryDate = btn.dataset.date; show("entry"); });
  });
}

/* ----- Monthly report (owner PIN) ----- */
function renderMonth() {
  if (state.settings.pinHash && !monthUnlocked) {
    appEl.innerHTML =
      '<h1>' + esc(t("enterPinTitle")) + '</h1><p class="muted">' + esc(t("enterPinText")) + '</p>' +
      '<div class="card">' +
      '<label class="field"><span>PIN</span>' +
      '<input type="password" inputmode="numeric" id="pinInput" autocomplete="off"></label>' +
      '<button type="button" class="btn btn-primary" id="pinUnlock">' + esc(t("unlock")) + '</button>' +
      '</div>';
    document.getElementById("pinUnlock").addEventListener("click", function () {
      hashPin(document.getElementById("pinInput").value.trim()).then(function (h) {
        if (h === state.settings.pinHash) { monthUnlocked = true; renderMonth(); }
        else toast(t("pinWrong"));
      });
    });
    return;
  }
  var ym = todayStr().slice(0, 7);
  appEl.innerHTML =
    '<h1>' + esc(t("monthTitle")) + '</h1>' +
    '<div class="card"><label class="field" style="margin:0"><span>' + esc(t("month")) + '</span>' +
    '<input type="month" id="monthInput" value="' + ym + '"></label></div>' +
    '<div id="monthBody"></div>';
  function draw() {
    var value = document.getElementById("monthInput").value || ym;
    var s = monthlySummary(sortedDays(), value);
    var body = document.getElementById("monthBody");
    if (!s.daysClosed) {
      body.innerHTML = '<div class="card"><p class="muted">' + esc(t("monthEmpty")) + '</p></div>';
      return;
    }
    var rows = EXPENSE_CATEGORIES.filter(function (c) { return s.byCategory[c] > 0; })
      .map(function (c) {
        return '<tr><td>' + esc(t("cat_" + c)) + '</td><td>' + esc(fmt(s.byCategory[c])) + '</td></tr>';
      }).join("");
    body.innerHTML =
      '<div class="calc">' +
      '<div class="row"><span>' + esc(t("daysClosed")) + '</span><strong>' + s.daysClosed + '</strong></div>' +
      '<div class="row"><span>' + esc(t("totalSales")) + '</span><strong>' + esc(fmt(s.totalSales)) + '</strong></div>' +
      '<div class="row"><span>' + esc(t("totalExpenses")) + '</span><strong>' + esc(fmt(s.totalExpenses)) + '</strong></div>' +
      '<div class="row total"><span>' + esc(s.net >= 0 ? t("netProfit") : t("netLoss")) + '</span>' +
      '<span class="' + (s.net >= 0 ? "profit-pos" : "profit-neg") + '">' + esc(fmt(Math.abs(s.net))) + '</span></div>' +
      '</div>' +
      (rows ? '<h2>' + esc(t("expenseBreakdown")) + '</h2><div class="card"><table class="breakdown">' + rows + '</table></div>' : "");
  }
  document.getElementById("monthInput").addEventListener("change", draw);
  draw();
}

/* ----- Settings / help / about ----- */
function renderSettings() {
  var hasPin = !!state.settings.pinHash;
  var helpItems = t("helpSteps").map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
  appEl.innerHTML =
    '<h1>' + esc(t("settingsTitle")) + '</h1>' +
    '<div class="card">' +
    '<label class="field"><span>' + esc(t("shopName")) + '</span>' +
    '<input type="text" id="setShop" value="' + esc(state.settings.shopName) + '"></label>' +
    '<div class="grid2">' +
    '<label class="field"><span>' + esc(t("currency")) + '</span><select id="setCurrency">' + currencyOptions(state.settings.currency) + '</select></label>' +
    '<label class="field"><span>' + esc(t("language")) + '</span><select id="setLang">' + langOptions(state.settings.lang) + '</select></label>' +
    '</div>' +
    '<button type="button" class="btn btn-primary" id="saveSettings">' + esc(t("saveSettings")) + '</button>' +
    '</div>' +

    '<h2>' + esc(t("pinSettingsTitle")) + '</h2><div class="card">' +
    (hasPin ? '<label class="field"><span>' + esc(t("currentPin")) + '</span>' +
      '<input type="password" inputmode="numeric" id="curPin"></label>' : "") +
    '<label class="field"><span>' + esc(t("newPin")) + '</span>' +
    '<input type="password" inputmode="numeric" id="newPin"></label>' +
    '<p class="small muted">' + esc(t("pinHelp")) + '</p>' +
    '<button type="button" class="btn" id="setPinBtn">' + esc(hasPin ? t("changePin") : t("setPin")) + '</button>' +
    (hasPin ? '<button type="button" class="btn btn-danger" id="removePinBtn">' + esc(t("removePin")) + '</button>' : "") +
    '</div>' +

    '<h2>' + esc(t("backupTitle")) + '</h2><div class="card">' +
    '<p class="small muted">' + esc(t("backupText")) + '</p>' +
    '<button type="button" class="btn" id="exportBackup">' + esc(t("exportBackup")) + '</button>' +
    '<button type="button" class="btn btn-plain" id="exportCsv">' + esc(t("exportCsv")) + '</button>' +
    '<label class="btn btn-plain" for="importFile">' + esc(t("importBackup")) + '</label>' +
    '<input type="file" id="importFile" accept="application/json,.json" hidden>' +
    '</div>' +

    '<h2>' + esc(t("sampleTitle")) + '</h2><div class="card">' +
    '<p class="small muted">' + esc(t("sampleText")) + '</p>' +
    '<button type="button" class="btn" id="loadSample">' + esc(t("loadSample")) + '</button>' +
    '<button type="button" class="btn btn-plain" id="removeSample">' + esc(t("removeSample")) + '</button>' +
    '</div>' +

    '<h2>' + esc(t("helpTitle")) + '</h2><div class="card"><ul class="help">' + helpItems + '</ul></div>' +

    '<h2>' + esc(t("aboutTitle")) + '</h2><div class="card">' +
    '<p>' + esc(t("aboutText")) + '</p>' +
    '<p class="small muted">TillDiary · ' + esc(t("version")) + ' v' + APP_VERSION + '</p></div>';

  document.getElementById("saveSettings").addEventListener("click", function () {
    var name = document.getElementById("setShop").value.trim();
    if (!name) { toast(t("setupShopNameRequired")); return; }
    state.settings.shopName = name;
    state.settings.currency = document.getElementById("setCurrency").value;
    state.settings.lang = document.getElementById("setLang").value;
    saveState(); refreshChrome(); toast(t("settingsSaved")); renderSettings();
  });

  function checkCurrentPin() {
    if (!hasPin) return Promise.resolve(true);
    return hashPin(document.getElementById("curPin").value.trim())
      .then(function (h) { return h === state.settings.pinHash; });
  }
  document.getElementById("setPinBtn").addEventListener("click", function () {
    var pin = document.getElementById("newPin").value.trim();
    if (!validPin(pin)) { toast(t("pinInvalid")); return; }
    checkCurrentPin().then(function (ok) {
      if (!ok) { toast(t("pinWrong")); return; }
      hashPin(pin).then(function (h) {
        state.settings.pinHash = h; monthUnlocked = true; saveState();
        toast(t("pinSet")); renderSettings();
      });
    });
  });
  var removePinBtn = document.getElementById("removePinBtn");
  if (removePinBtn) removePinBtn.addEventListener("click", function () {
    checkCurrentPin().then(function (ok) {
      if (!ok) { toast(t("pinWrong")); return; }
      state.settings.pinHash = ""; saveState(); toast(t("pinRemoved")); renderSettings();
    });
  });

  document.getElementById("exportBackup").addEventListener("click", function () {
    downloadFile("tilldiary-backup-" + todayStr() + ".json",
      JSON.stringify({ app: "TillDiary", version: APP_VERSION, exportedAt: new Date().toISOString(), data: state }, null, 2),
      "application/json");
  });
  document.getElementById("exportCsv").addEventListener("click", function () {
    downloadFile("tilldiary-" + todayStr() + ".csv", csvText(), "text/csv;charset=utf-8");
  });
  document.getElementById("importFile").addEventListener("change", function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var parsed = null;
      try { parsed = JSON.parse(String(reader.result)); } catch (err) { parsed = null; }
      var clean = validateBackup(parsed);
      if (!clean) { toast(t("importInvalid")); return; }
      var msg = fill(t("importConfirm"), { days: Object.keys(clean.days).length });
      if (!window.confirm(msg)) return;
      state = clean; monthUnlocked = false; entryDate = todayStr();
      saveState(); toast(t("importDone")); show("entry");
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  document.getElementById("loadSample").addEventListener("click", function () {
    sampleDays().forEach(function (day) {
      if (!state.days[day.date] || state.days[day.date].sample) state.days[day.date] = day;
    });
    saveState(); toast(t("sampleLoaded")); show("history");
  });
  document.getElementById("removeSample").addEventListener("click", function () {
    Object.keys(state.days).forEach(function (d) {
      if (state.days[d].sample) delete state.days[d];
    });
    saveState(); toast(t("sampleRemoved")); renderSettings();
  });
}

/* ---------------- Init ---------------- */
function init() {
  state = loadState() || defaultState();
  entryDate = todayStr();
  navEl.querySelectorAll(".nav-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { show(btn.dataset.view); });
  });
  show(state.settings.shopName ? "entry" : "setup");
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    navigator.serviceWorker.register("service-worker.js").catch(function () { /* offline cache optional */ });
  }
}
if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
}
