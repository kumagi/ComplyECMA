/*---
description: go-quickjs TestJoinCycle
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
var once = true, a = [1, {toString() { if (once) { once = false; return a.join("-") } return "x" }}];
		checkEval(a.join(), "1,");
});

testCase(4, function () {
var once = true, o = {length: 2, 0: 1, 1: {toString() { if (once) { once = false; return Array.prototype.join.call(o) } return "x" }}};
		checkEval(Array.prototype.join.call(o), "1,");
});

testCase(6, function () {
var a = [1]; a.push(a); checkEval(a.join(), "1,");
});

testCase(7, function () {
var a = [1]; a.push(a); checkEval(String([a, 2]), "1,,2");
});

testCase(8, function () {
var t = new Uint8Array([1, 2]); checkEval(t.join({toString() { return t.join("+") }}), "11+22");
});

testCase(9, function () {
var a = [1]; checkEval(a.join({toString() { return a.join("+") + a.join() }}), "1");
});

testCase(10, function () {
var a = [1, {toString() { throw 0 }}]; try { a.join() } catch {} a.pop(); a.push(2); checkEval([a, a].join(";"), "1,2;1,2");
});

;__ce.end(undefined);
