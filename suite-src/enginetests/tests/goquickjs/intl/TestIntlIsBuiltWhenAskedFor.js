/*---
description: go-quickjs TestIntlIsBuiltWhenAskedFor
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(typeof Intl, "object");
});

testCase(1, function () {
checkEval(Intl.NumberFormat === Intl.NumberFormat, "true");
});

testCase(2, function () {
globalThis.Intl = {mine: true}; checkEval(Intl.mine, "true");
});

testCase(3, function () {
globalThis.Intl = 5; checkEval(typeof Intl, "number");
});

testCase(4, function () {
delete globalThis.Intl; checkEval(typeof Intl, "undefined");
});

;__ce.end(undefined);
