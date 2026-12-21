/*---
description: go-quickjs TestParenthesizedTargetHasNoName
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var fn; (fn) = function () {}; checkEval(JSON.stringify(fn.name), "\"\"");
});

testCase(1, function () {
var fn; (fn) = () => {}; checkEval(JSON.stringify(fn.name), "\"\"");
});

testCase(2, function () {
var fn; (fn) = class {}; checkEval(JSON.stringify(fn.name), "\"\"");
});

testCase(3, function () {
var fn; fn = function () {}; checkEval(JSON.stringify(fn.name), "\"fn\"");
});

testCase(4, function () {
var fn = function () {}; checkEval(JSON.stringify(fn.name), "\"fn\"");
});

testCase(5, function () {
let fn = class {}; checkEval(JSON.stringify(fn.name), "\"fn\"");
});

;__ce.end(undefined);
