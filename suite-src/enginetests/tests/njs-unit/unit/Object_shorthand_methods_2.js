/*---
description: njs unit::Object_shorthand_methods_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval(delete -Infinity, "true");
});

testCase(2, function () {
checkEval(delete (1/0), "true");
});

testCase(3, function () {
checkEval(delete 1, "true");
});

testCase(4, function () {
var a = []; checkEval(delete a[1], "true");
});

testCase(5, function () {
var o = {}; checkEval([delete o.m, delete o.m], "true,true");
});

testCase(6, function () {
checkEval([delete Array.nonexistent, delete Array.Array], "true,true");
});

testCase(7, function () {
var a; delete (a = 1); checkEval(a, "1");
});

testCase(11, function () {
var a = { x:1 }; checkEval(('x' in a) +' '+ (1 in a), "true false");
});

testCase(12, function () {
checkEval(delete --[][1], "true");
});

testCase(14, function () {
var a = [1,2,3]; a.x = 10;  checkEval(delete a[1], "true");
});

;__ce.end(undefined);
