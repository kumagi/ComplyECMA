/*---
description: njs unit::Object_create
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = Object.create(Object.prototype);checkEval(o.__proto__ === Object.prototype, "true");
});

testCase(1, function () {
var o = Object.create(null); checkEval('__proto__' in o, "false");
});

testCase(2, function () {
checkThrows("TypeError", function () {
Object.create()
});
});

testCase(3, function () {
checkThrows("TypeError", function () {
Object.create(1)
});
});

testCase(4, function () {
var o = Object.create(null, { a: { value: 1 } }); checkEval(o.a, "1");
});

testCase(5, function () {
var o = Object.create({ a: 0 }, { a: { value: 1 } }); checkEval(o.a, "1");
});

testCase(6, function () {
var o = Object.create({ get a() { return this.b; } }, { b: { value: 1 } }); checkEval(o.a, "1");
});

testCase(7, function () {
var o = {a:1, b:2, c:3};checkEval(Object.keys(o), "a,b,c");
});

testCase(8, function () {
var a = []; a.one = 7; checkEval(Object.keys(a), "one");
});

testCase(9, function () {
var a = [,,]; a.one = 7; checkEval(Object.keys(a), "one");
});

testCase(10, function () {
var a = [,6,,3]; a.one = 7; checkEval(Object.keys(a), "1,3,one");
});

testCase(11, function () {
var o = {a:1,b:2}; delete o.a; checkEval(Object.keys(o), "b");
});

testCase(12, function () {
checkThrows("TypeError", function () {
Object.keys()
});
});

testCase(13, function () {
checkEval(Object.keys('αβZ'), "0,1,2");
});

testCase(14, function () {
checkEval(Object.keys(new String('αβZ')), "0,1,2");
});

;__ce.end(undefined);
