/*---
description: go-quickjs TestIntlLocale
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(new Intl.Locale("EN-us").toString(), "en-US");
});

testCase(2, function () {
checkEval(new Intl.Locale("de-latn-de-fonipa-1996-u-ca-gregory-co-phonebk-hc-h23-kf-true-kn-false-nu-latn").baseName, "de-Latn-DE-1996-fonipa");
});

testCase(3, function () {
let l = new Intl.Locale("en", {script: "cyrl", region: "gb", variants: "fonipa-1996", calendar: "BUDDHIST", numeric: true});
		  checkEval([l.language, l.script, l.region, l.variants, l.calendar, l.numeric, l.toString()].join("|"), "en|Cyrl|GB|1996-fonipa|buddhist|true|en-Cyrl-GB-1996-fonipa-u-ca-buddhist-kn");
});

testCase(4, function () {
checkEval(new Intl.Locale("en").maximize().toString(), "en-Latn-US");
});

testCase(5, function () {
checkEval(new Intl.Locale("en-Latn-GB").minimize().toString(), "en-GB");
});

testCase(6, function () {
checkEval(new Intl.Locale("und-Thai").maximize().toString(), "th-Thai-TH");
});

testCase(12, function () {
checkEval(new Intl.Locale("ar-Latn-EG").getNumberingSystems()[0], "latn");
});

testCase(13, function () {
checkEval(String(new Intl.Locale("en").getTimeZones()), "undefined");
});

testCase(15, function () {
checkEval(new Intl.NumberFormat(new Intl.Locale("en-u-nu-arab")).resolvedOptions().locale, "en-u-nu-arab");
});

testCase(16, function () {
class L extends Intl.Locale { toString() { throw new Error("unused") } }
		  checkEval(Intl.getCanonicalLocales(new L("fr-u-ca-gregory"))[0], "fr-u-ca-gregory");
});

testCase(17, function () {
checkEval((0, eval)("try { Intl.Locale(\"en\") } catch (e) { e.name }"), "TypeError");
});

testCase(18, function () {
checkEval((0, eval)("try { new Intl.Locale(\"bad_tag\", null) } catch (e) { e.name }"), "TypeError");
});

testCase(19, function () {
checkEval((0, eval)("try { Intl.Locale.prototype.maximize.call({}) } catch (e) { e.name }"), "TypeError");
});

;__ce.end(undefined);
