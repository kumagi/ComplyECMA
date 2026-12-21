/*---
description: go-quickjs TestObjectPatternRequiresCoercible
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
var {} = null
});
});

testCase(1, function () {
checkThrows("TypeError", function () {
var {} = undefined
});
});

testCase(2, function () {
checkThrows("TypeError", function () {
var {a} = null
});
});

testCase(3, function () {
checkThrows("TypeError", function () {
var {a} = undefined
});
});

testCase(4, function () {
checkThrows("TypeError", function () {
({} = null)
});
});

testCase(5, function () {
checkThrows("TypeError", function () {
function f({}) {} f(null)
});
});

testCase(6, function () {
checkThrows("TypeError", function () {
function f({} = null) {} f()
});
});

testCase(7, function () {
checkThrows("TypeError", function () {
function* g({} = null) {} g()
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
var C = class { m({} = null) {} }; C.prototype.m()
});
});

testCase(9, function () {
checkThrows("TypeError", function () {
var C = class { *m({} = null) {} }; C.prototype.m()
});
});

testCase(10, function () {
checkThrows("TypeError", function () {
var {a: {b}} = {a: null}
});
});

testCase(11, function () {
checkThrows("TypeError", function () {
for (var {} of [null]) {}
});
});

testCase(12, function () {
checkThrows("TypeError", function () {
try { throw null } catch ({}) {}
});
});

testCase(13, function () {
var {} = {}; checkEval("ok", "ok");
});

testCase(14, function () {
var {a} = {a: 1}; checkEval(String(a), "1");
});

testCase(15, function () {
var {length} = "abc"; checkEval(String(length), "3");
});

testCase(16, function () {
var {constructor} = 5; checkEval(String(constructor === Number), "true");
});

testCase(17, function () {
var {a, ...r} = {a: 1, b: 2}; checkEval(JSON.stringify(r), "{\"b\":2}");
});

testCase(18, function () {
var {a = 5} = {}; checkEval(String(a), "5");
});

;__ce.end(undefined);
