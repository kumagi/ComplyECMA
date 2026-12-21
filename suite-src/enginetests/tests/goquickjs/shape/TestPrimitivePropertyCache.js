/*---
description: go-quickjs TestPrimitivePropertyCache
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f(s) { return s.slice(1) } var slice = String.prototype.slice, r = []
		  r.push(f("abc"), f("xyz"))
		  String.prototype.slice = function () { return "replaced" }; r.push(f("abc"))
		  delete String.prototype.slice; try { f("abc") } catch (e) { r.push(e.name) }
		  Object.defineProperty(String.prototype, "slice", { get() { return function () { return "getter" } }, configurable: true }); r.push(f("abc"))
		  Object.defineProperty(String.prototype, "slice", { value: slice, writable: true, configurable: true }); r.push(f("abc"))
		  checkEval(r.join(), "bc,yz,replaced,TypeError,getter,bc");
});

testCase(1, function () {
function g(n) { return n.custom } var r = []
		  r.push(String(g(1)))
		  Object.prototype.custom = "object"; r.push(g(1))
		  Number.prototype.custom = "number"; r.push(g(2))
		  delete Number.prototype.custom; r.push(g(3)); delete Object.prototype.custom
		  r.push(String(g(4)), (12.5).toFixed(1), true.toString(), "q".at(0))
		  checkEval(r.join(), "undefined,object,number,object,undefined,12.5,true,q");
});

testCase(2, function () {
function h(s) { return s.trim } var trim = String.prototype.trim
		  var r = [h("a") === trim]; Object.freeze(String.prototype); r.push(h("a") === trim)
		  checkEval(r.join(), "true,true");
});

;__ce.end(undefined);
