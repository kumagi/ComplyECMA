/*---
description: go-quickjs TestArgumentsObject
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function() { return arguments.length; })(1,2,3), "3");
});

testCase(1, function () {
checkEval((function() { return arguments[1]; })(1,2,3), "2");
});

testCase(2, function () {
checkEval((function() { return [...arguments].join(","); })(1,2), "1,2");
});

testCase(3, function () {
checkEval((function(a) { return arguments.length; })(), "0");
});

testCase(4, function () {
checkEval((function() { return (() => arguments.length)(); })(1,2), "2");
});

;__ce.end(undefined);
