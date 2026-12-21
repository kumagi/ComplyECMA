/*---
description: go-quickjs TestProxyTraps
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(Object.getPrototypeOf(new Proxy({}, {getPrototypeOf: () => null}))), "null");
});

testCase(1, function () {
var q = {}; checkEval(String(Object.getPrototypeOf(new Proxy({}, {getPrototypeOf: () => q})) === q), "true");
});

testCase(2, function () {
checkEval(String(Object.isExtensible(new Proxy({}, {}))), "true");
});

testCase(3, function () {
var t = {}; checkEval(String(Object.setPrototypeOf(new Proxy(t, {}), null) !== null), "true");
});

testCase(4, function () {
checkEval(Object.keys(new Proxy({a: 1, b: 2}, {})).join(","), "a,b");
});

testCase(5, function () {
checkEval(Object.keys(new Proxy({a: 1}, {ownKeys: t => ["a"]})).join(","), "a");
});

testCase(7, function () {
var h = {has() { globalThis.ctx = this; return true; }};
		  "x" in new Proxy({}, h); checkEval(String(ctx === h), "true");
});

testCase(8, function () {
function T() {}
		  var p = new Proxy(T, {construct: (t, a, nt) => ({same: nt === p})});
		  checkEval(String(new p().same), "true");
});

testCase(9, function () {
checkEval(String(Reflect.isExtensible(new Proxy({}, {}))), "true");
});

testCase(10, function () {
var t = {a: 1}; checkEval(Reflect.ownKeys(new Proxy(t, {})).join(","), "a");
});

;__ce.end(undefined);
