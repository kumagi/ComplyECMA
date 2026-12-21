/*---
description: go-quickjs TestCompletionValuesSurviveDiscard
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(eval("var i = 0; i++"), "0");
});

testCase(1, function () {
checkEval(eval("var i = 0; ++i"), "1");
});

testCase(2, function () {
checkEval(eval("var i = 5; i--"), "5");
});

testCase(3, function () {
checkEval(eval("var x = 0; x = 7"), "7");
});

testCase(4, function () {
checkEval(eval("var x = 1; x += 2"), "3");
});

testCase(5, function () {
checkEval(eval("var x = 0; x ||= 4"), "4");
});

testCase(6, function () {
checkEval(eval("var x = 5; x ||= 4"), "5");
});

testCase(7, function () {
checkEval(eval("var i = 0; { i++ }"), "0");
});

testCase(8, function () {
checkEval(eval("var i = 0; if (1) i++"), "0");
});

testCase(9, function () {
checkEval(eval("var i = 0; for (var n = 0; n < 2; n++) i++"), "1");
});

testCase(10, function () {
checkEval(String(eval("var i = 0; for (var n = 0; n < 2; n++) ;")), "undefined");
});

testCase(11, function () {
checkEval(eval("var i = 0, o = {}; o.x = i++"), "0");
});

testCase(12, function () {
checkEval(eval("var i = 0; (i++, i++)"), "1");
});

testCase(13, function () {
checkEval(eval("eval('var i = 0; i++')"), "0");
});

testCase(14, function () {
var f = new Function("var i = 0; i++; return i"); checkEval(f(), "1");
});

;__ce.end(undefined);
