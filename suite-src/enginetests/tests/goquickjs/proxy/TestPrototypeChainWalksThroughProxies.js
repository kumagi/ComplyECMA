/*---
description: go-quickjs TestPrototypeChainWalksThroughProxies
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var p = {}
		  var o = new Proxy(Object.create(p), {})
		  checkEval(String(p.isPrototypeOf(o)), "true");
});

testCase(1, function () {
var log = []
		  var p = {}
		  var o = new Proxy(Object.create(p), {
		    getPrototypeOf: function (t) { log.push("trap"); return Object.getPrototypeOf(t) }})
		  checkEval(String(p.isPrototypeOf(o)) + "," + log.join(), "true,trap");
});

testCase(2, function () {
function C() {}
		  var o = new Proxy(new C(), {})
		  checkEval(String(o instanceof C), "true");
});

testCase(3, function () {
function C() {}
		  var o = new Proxy({}, {getPrototypeOf: function () { return C.prototype }})
		  checkEval(String(o instanceof C), "true");
});

testCase(4, function () {
checkEval((0, eval)("try { Object.prototype.isPrototypeOf.call(null, {}); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
checkEval(String(Object.prototype.isPrototypeOf.call(null, 1)), "false");
});

;__ce.end(undefined);
