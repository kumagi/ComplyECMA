/*---
description: go-quickjs TestIntlSupportedValuesOf
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
checkEval(Intl.supportedValuesOf("unit").length, "45");
});

testCase(3, function () {
checkEval(Intl.supportedValuesOf("numberingSystem").includes("latn"), "true");
});

testCase(4, function () {
checkEval(["Etc/GMT+12", "Etc/GMT-14", "UTC"].every(zone =>
			Intl.supportedValuesOf("timeZone").includes(zone)), "true");
});

testCase(5, function () {
checkEval(["AED", "USD", "XCD"].every(currency =>
			Intl.supportedValuesOf("currency").includes(currency)), "true");
});

testCase(6, function () {
checkEval((() => {
			for (const key of ["calendar", "collation", "currency", "numberingSystem", "timeZone", "unit"]) {
				const first = Intl.supportedValuesOf(key);
				const second = Intl.supportedValuesOf(key);
				if (first === second || first.join() !== [...first].sort().join() ||
					new Set(first).size !== first.length) return false;
			}
			return true;
		})(), "true");
});

testCase(7, function () {
checkEval((() => { try { Intl.supportedValuesOf("units") } catch (error) {
			return error instanceof RangeError; } return false })(), "true");
});

;__ce.end(undefined);
