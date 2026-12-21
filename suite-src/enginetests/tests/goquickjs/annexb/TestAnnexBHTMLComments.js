/*---
description: go-quickjs TestAnnexBHTMLComments
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var x = 1; <!-- x = 2
 checkEval(x, "1");
});

testCase(1, function () {
var y = 1;
--> y = 2
checkEval(y, "1");
});

testCase(2, function () {
/* c */ --> z
 checkEval(3, "3");
});

testCase(3, function () {
var a = 1; /* one
 two */ --> a = 2
checkEval(a, "1");
});

testCase(4, function () {
var w = 5; w-->0; checkEval(w, "4");
});

;__ce.end(undefined);
