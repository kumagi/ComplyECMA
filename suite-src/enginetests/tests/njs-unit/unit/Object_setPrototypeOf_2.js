/*---
description: njs unit::Object_setPrototypeOf_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Object.valueOf.isPrototypeOf(), "false");
});

testCase(1, function () {
var p = {}; var o = Object.create(p);checkEval(o.isPrototypeOf(1), "false");
});

testCase(2, function () {
var p = {}; var o = Object.create(p);checkEval(1..isPrototypeOf(p), "false");
});

testCase(3, function () {
checkEval(Object.create(new String('asdf')).length, "4");
});

testCase(4, function () {
checkEval(Object.create(Object('123')).length, "3");
});

testCase(5, function () {
checkEval(Object.create(function(a,b,c){}).length, "3");
});

testCase(6, function () {
checkEval(Object.create(Math).hasOwnProperty('abs'), "false");
});

testCase(7, function () {
var m = Object.create(Math); m.abs = 3;checkEval([m.hasOwnProperty('abs'), m.abs], "true,3");
});

testCase(8, function () {
var m = Object.create(Math); m.abs = Math.floor;checkEval([m.hasOwnProperty('abs'), delete m.abs, m.abs(-1)], "true,true,1");
});

testCase(9, function () {
var Q = Object.create({}, {a: {value: 'AAA'}, [Symbol.toStringTag]:{value: 'TAG'}});checkEval(Q[Symbol.toStringTag], "TAG");
});

testCase(10, function () {
checkEval(Object.getOwnPropertyDescriptor({a:1}, 'a').value, "1");
});

testCase(11, function () {
checkEval(Object.getOwnPropertyDescriptor({a:1}, 'a').configurable, "true");
});

testCase(12, function () {
checkEval(Object.getOwnPropertyDescriptor({a:1}, 'a').enumerable, "true");
});

testCase(13, function () {
checkEval(Object.getOwnPropertyDescriptor({a:1}, 'a').writable, "true");
});

testCase(14, function () {
checkEval(Object.getOwnPropertyDescriptor({a:1}, 'b'), "undefined");
});

;__ce.end(undefined);
