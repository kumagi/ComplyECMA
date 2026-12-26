/*---
description: njs unit::Object_shorthand_methods
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
var o = {m(){}}; new o.m();
});
});

testCase(1, function () {
var o = {sum(a, b){return a + b;}}; checkEval(o.sum(1, 2), "3");
});

testCase(2, function () {
var o = { [0]: 1, [-0]: 2 }; checkEval(o[0], "2");
});

testCase(3, function () {
var k = 'abc'.split('');var o = {[k[0]]: 'baz'}; checkEval(o.a, "baz");
});

testCase(4, function () {
var k = {}; var o = {[k]() {return 'baz'}}; checkEval(o[k](), "baz");
});

testCase(5, function () {
checkThrows("TypeError", function () {
({[{toString(){return {}}}]:1})
});
});

testCase(6, function () {
checkEval(({['a' + 'v'](){}}).av.name, "av");
});

testCase(7, function () {
checkEval(({[Symbol.toStringTag](){}})[Symbol.toStringTag].name, "[Symbol.toStringTag]");
});

testCase(8, function () {
var anonSym = Symbol(); checkEval(({[anonSym]: () => {}})[anonSym].name, "");
});

testCase(9, function () {
var named = Symbol('xxx'); checkEval(({[named]: () => {}})[named].name, "[xxx]");
});

testCase(10, function () {
var obj = {}; ({[obj](){}}); checkEval(typeof obj, "object");
});

testCase(11, function () {
checkEval([function(){}][0].name, "");
});

testCase(12, function () {
var called = false;checkEval(({   [{toString(){ if (called) throw 'OOps'; called = true; return 'a'}}](){}}).a.name, "a");
});

testCase(13, function () {
var o = { [new Number(12345)]: 1000 }; checkEval(o[12345], "1000");
});

;__ce.end(undefined);
