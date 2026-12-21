/*---
description: go-quickjs TestSuperReferenceOrder
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var proto = {p: "ok"}, proto2 = {p: "bad"}
		  var obj = {__proto__: proto, m() { return super[key] }}
		  var key = {toString() { Object.setPrototypeOf(obj, proto2); return "p" }}
		  checkEval(obj.m(), "ok");
});

testCase(1, function () {
var calls = 0
		  var obj = {__proto__: {set p(v) { calls++ }}, m() { super[key] = 1 }}
		  var key = {toString() { Object.setPrototypeOf(obj, {}); return "p" }}
		  obj.m(); checkEval(String(calls), "1");
});

testCase(2, function () {
var o = {__proto__: {p: 1}, m() { return super["p"] }}; checkEval(String(o.m()), "1");
});

testCase(3, function () {
var o = {__proto__: {p: 1}, m() { super["p"] += 5; return this.p }}
		  checkEval(String(o.m()), "6");
});

testCase(4, function () {
var o = {__proto__: {p: 1}, m() { return super["p"]++ }}; checkEval(String(o.m()), "1");
});

testCase(5, function () {
var o = {__proto__: {p: 1}, m() { return ++super["p"] }}; checkEval(String(o.m()), "2");
});

testCase(6, function () {
var o = {__proto__: {p: 1}, m() { [super["p"]] = [9]; return this.p }}
		  checkEval(String(o.m()), "9");
});

testCase(7, function () {
class B { constructor() { this.v = 1 } }
		  class C extends B { constructor() { super(); super["w"] = 2 } }
		  checkEval(String(new C().w), "2");
});

;__ce.end(undefined);
