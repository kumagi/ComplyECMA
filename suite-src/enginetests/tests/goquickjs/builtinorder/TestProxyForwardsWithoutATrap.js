/*---
description: go-quickjs TestProxyForwardsWithoutATrap
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = Object.preventExtensions({})
		  var p = new Proxy(new Proxy(o, {}), {})
		  checkEval(String(Reflect.defineProperty(p, "foo", {value: 5})), "false");
});

testCase(1, function () {
checkEval((0, eval)("var o = Object.preventExtensions({})\n\t\t  var p = new Proxy(new Proxy(o, {}), {})\n\t\t  try { Object.defineProperty(p, \"foo\", {value: 5}) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
var o = Object.freeze({})
		  var p = new Proxy(new Proxy(o, {}), {})
		  checkEval(String(Reflect.set(p, "y", 1)), "false");
});

testCase(3, function () {
var o = {}
		  var p = new Proxy(new Proxy(o, {}), {setPrototypeOf: null})
		  Object.setPrototypeOf(p, null)
		  checkEval(String(Object.getPrototypeOf(o)), "null");
});

testCase(4, function () {
checkEval((0, eval)("var o = {}\n\t\t  var p = new Proxy(new Proxy(o, {}), {setPrototypeOf: null})\n\t\t  try { Object.setPrototypeOf(p, Object.create(o)) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
checkEval((0, eval)("var t = new Proxy({}, {deleteProperty: function () { return false }})\n\t\t  var p = new Proxy(t, {deleteProperty: undefined})\n\t\t  try { (function () { \"use strict\"; delete p.bar })() } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
var t = new Proxy({}, {deleteProperty: function () { return false }})
		  var p = new Proxy(t, {deleteProperty: undefined})
		  checkEval(String(delete p.bar), "false");
});

;__ce.end(undefined);
