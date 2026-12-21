/*---
description: go-quickjs TestSpreadArguments
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Math.max(...[1,5,2]), "5");
});

testCase(1, function () {
function f(a,b,c) { return a+b+c; } checkEval(f(...[1,2,3]), "6");
});

testCase(2, function () {
function f(a,b,c) { return a+b+c; } checkEval(f(1, ...[2,3]), "6");
});

testCase(3, function () {
function f(...a) { return a.join(","); } checkEval(f(...[1,2], 3, ...[4]), "1,2,3,4");
});

testCase(4, function () {
checkEval([...[1,2],3].join(","), "1,2,3");
});

testCase(5, function () {
checkEval([..."abc"].join("-"), "a-b-c");
});

testCase(6, function () {
const a = [1,2]; function f() { a[0] = 9; return arguments[0] } checkEval(f(...a), "1");
});

testCase(7, function () {
const a = [1,2]; a[Symbol.iterator] = function*() { yield 7 };
			checkEval(((...xs) => xs.join(","))(...a), "7");
});

testCase(8, function () {
const a = [,2]; Array.prototype[0] = 8; checkEval(((x,y) => x+y)(...a), "10");
});

testCase(9, function () {
const o = {n: 2, f(a) { return this.n * a; }}; checkEval(o.f(...[3]), "6");
});

testCase(10, function () {
checkEval(new (class { constructor(...a) { this.n = a.length; } })(1,2).n, "2");
});

testCase(11, function () {
const a = [1,2]; function F() { a[0] = 9; this.v = arguments[0] } checkEval(new F(...a).v + a[0], "10");
});

testCase(12, function () {
const a = [1,2]; a[Symbol.iterator] = function*() { yield 7 }
			function F(...xs) { this.v = xs.join(",") } checkEval(new F(...a).v, "7");
});

testCase(13, function () {
const a = [,2]; Array.prototype[0] = 8; function F(x, y) { this.v = x + y } checkEval(new F(...a).v, "10");
});

testCase(14, function () {
class A { constructor(...xs) { this.v = xs.join("") } }
			class B extends A { constructor(...xs) { super(...xs) } }
			checkEval(new B(...["p", "q"]).v + new Date(...[2020, 0, 2]).getDate(), "pq2");
});

testCase(15, function () {
function F(...xs) { this.v = xs.length } checkEval(new F(..."héllo").v, "5");
});

;__ce.end(undefined);
