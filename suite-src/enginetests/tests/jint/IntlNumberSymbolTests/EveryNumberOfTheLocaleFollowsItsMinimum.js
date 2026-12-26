/*---
description: jint IntlNumberSymbolTests::EveryNumberOfTheLocaleFollowsItsMinimum
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
checkEval((1234).toLocaleString('es'), "1234");
});

testCase(3, function () {
checkEval((1234n).toLocaleString('es'), "1234");
});

testCase(5, function () {
checkEval(new Intl.NumberFormat('es').formatToParts(1234).map(function (p) { return p.type; }).join(), "integer");
});

;__ce.end(undefined);
