/*---
description: go-quickjs TestIntlOptionsCaseIsASCII
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(3, function () {
function t(f) { try { return String(f()) } catch (e) { return e.name + ": " + e.message } }
checkEval([t(() => new Intl.Locale("en", {firstDayOfWeek: "FrI"}).firstDayOfWeek),
		   t(() => new Intl.Locale("en", {firstDayOfWeek: "MON"}).firstDayOfWeek)].join(), "fri,mon");
});

testCase(5, function () {
function t(f) { try { return String(f()) } catch (e) { return e.name + ": " + e.message } }
checkEval(t(() => new Intl.Locale("en", {variants: "FONIPA"}).toString()), "en-fonipa");
});

testCase(7, function () {
function t(f) { try { return String(f()) } catch (e) { return e.name + ": " + e.message } }
checkEval(t(() => new Intl.Locale("en", {calendar: "BUDDHIST"}).calendar), "buddhist");
});

testCase(9, function () {
function t(f) { try { return String(f()) } catch (e) { return e.name + ": " + e.message } }
checkEval(t(() => new Intl.NumberFormat("en", {style: "currency", currency: "uSd"}).resolvedOptions().currency), "USD");
});

;__ce.end(undefined);
