/*---
description: go-quickjs TestProxyStandsInEverywhere
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var p = new Proxy({attr: 1}, {});
		  checkEval([Object.getOwnPropertyNames(p).join("|"),
		   Object.prototype.hasOwnProperty.call(p, "attr"),
		   Object.keys(p).join("|"),
		   Object.prototype.propertyIsEnumerable.call(p, "attr"),
		   JSON.stringify(p)].join(" "), "attr true attr true {\"attr\":1}");
});

testCase(1, function () {
var p = new Proxy({a: 1, b: 2}, {}); var s = ""; for (var k in p) s += k; checkEval(s, "ab");
});

testCase(2, function () {
var p = new Proxy({a: 1}, {}); checkEval(JSON.stringify({...p}), "{\"a\":1}");
});

testCase(3, function () {
var p = new Proxy({foo: 2}, {}); checkEval(String(Object.create(p).foo), "2");
});

testCase(4, function () {
var seen; var p = new Proxy({}, {has: function (t, k) { seen = k; return true }});
		  var o = Object.create(p); checkEval(("x" in o) + "," + seen, "true,x");
});

testCase(5, function () {
var t = new Proxy({foo: 2}, {}); var p = new Proxy(t, {get: undefined});
		  checkEval(String(p.foo), "2");
});

testCase(6, function () {
var t = new Proxy({}, {}); var p = new Proxy(t, {});
		  p.x = 1; checkEval([String(t.x), String(p.x)].join(","), "1,1");
});

testCase(7, function () {
var t = new Proxy({foo: 1}, {}); var p = new Proxy(t, {});
		  checkEval(String(delete p.foo) + "," + String(p.foo), "true,undefined");
});

testCase(8, function () {
var t = new Proxy({}, {}); var p = new Proxy(t, {});
		  Object.preventExtensions(p); checkEval(String(Object.isExtensible(t)), "false");
});

testCase(9, function () {
var p = new Proxy({}, {set: function () { return false }});
		  checkEval(String(Reflect.set(p, "x", 1)), "false");
});

testCase(10, function () {
checkEval((0, eval)("var t = {}; Object.defineProperty(t, \"x\", {value: 1, writable: false, configurable: false});\n\t\t  var p = new Proxy(t, {get: function () { return 2 }});\n\t\t  try { p.x } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(11, function () {
checkEval((0, eval)("var t = {}; Object.defineProperty(t, \"x\", {value: 1, writable: false, configurable: false});\n\t\t  var p = new Proxy(t, {set: function () { return true }});\n\t\t  try { p.x = 2 } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(12, function () {
checkEval((0, eval)("var p = new Proxy({x: 1}, {getOwnPropertyDescriptor: function () {\n\t\t      return {value: 1, configurable: false}\n\t\t  }});\n\t\t  try { Object.getOwnPropertyDescriptor(p, \"x\") } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(13, function () {
checkEval((0, eval)("var t = Object.preventExtensions({x: 1});\n\t\t  var p = new Proxy(t, {deleteProperty: function () { return true }});\n\t\t  try { delete p.x } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(14, function () {
checkEval(Object.getOwnPropertyNames(Proxy).sort().join(","), "length,name,revocable");
});

testCase(15, function () {
checkEval(Proxy.revocable({}, {}).revoke.name, "");
});

;__ce.end(undefined);
