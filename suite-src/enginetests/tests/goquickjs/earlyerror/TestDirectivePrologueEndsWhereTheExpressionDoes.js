/*---
description: go-quickjs TestDirectivePrologueEndsWhereTheExpressionDoes
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('MAX_VALUE'
in
Number, "true");
});

testCase(1, function () {
checkEval('MAX_VALUE'
in
Number, "true");
});

testCase(2, function () {
checkEval('use strict'
+ 1, "use strict1");
});

testCase(3, function () {
function f() { 'use strict'; return (function () { return this })() }
		  checkEval(String(f()), "undefined");
});

testCase(4, function () {
function g() { 'use strict'
		  + 1; return (function () { return this })() }
		  checkEval(typeof g(), "object");
});

testCase(5, function () {
function h() { 'a'
		  'b'
		  'use strict'; return (function () { return this })() }
		  checkEval(String(h()), "undefined");
});

testCase(6, function () {
checkEval('a'
.length, "1");
});

;__ce.end(undefined);
