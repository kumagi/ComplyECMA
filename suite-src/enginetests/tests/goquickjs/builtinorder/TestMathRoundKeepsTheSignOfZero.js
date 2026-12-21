/*---
description: go-quickjs TestMathRoundKeepsTheSignOfZero
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(1 / Math.round(-0.5)), "-Infinity");
});

testCase(1, function () {
checkEval(String(1 / Math.round(-0.2)), "-Infinity");
});

testCase(2, function () {
checkEval(String(1 / Math.round(-0)), "-Infinity");
});

testCase(3, function () {
checkEval(String(1 / Math.round(0.4)), "Infinity");
});

testCase(4, function () {
checkEval(String(1 / Math.round(0)), "Infinity");
});

testCase(5, function () {
checkEval([Math.round(0.5), Math.round(-0.6), Math.round(1.5), Math.round(-1.5)].join(","), "1,-1,2,-1");
});

testCase(6, function () {
checkEval(String(Math.round(4503599627370497)), "4503599627370497");
});

testCase(7, function () {
checkEval([Math.round(Infinity), Math.round(-Infinity), Math.round(NaN)].join(","), "Infinity,-Infinity,NaN");
});

testCase(8, function () {
checkEval(String(Math.round(0.49999999999999994)), "0");
});

;__ce.end(undefined);
