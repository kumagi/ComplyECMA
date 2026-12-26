/*---
description: jint IntlNumberSymbolTests::EveryNumberOfTheLocaleHasItsGroups
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((12345678901234567890n).toLocaleString('kok'), "1,23,45,67,89,01,23,45,67,890");
});

testCase(1, function () {
checkEval(new Intl.NumberFormat('kok').format('12345678901234567.25'), "12,34,56,78,90,12,34,567.25");
});

testCase(2, function () {
checkEval(new Intl.NumberFormat('kok', { minimumIntegerDigits: 8 }).format(12), "0,00,00,012");
});

;__ce.end(undefined);
