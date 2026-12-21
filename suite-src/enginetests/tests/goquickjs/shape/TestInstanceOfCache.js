/*---
description: go-quickjs TestInstanceOfCache
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function test(o, C) { return o instanceof C }
		  function C() {} var r = []
		  for (var i = 0; i < 3; i++) r.push(test(new C(), C))
		  Object.defineProperty(C, Symbol.hasInstance, {value: () => "yes"})
		  r.push(test({}, C))
		  C.prototype = {}; r.push(test(new C(), C))
		  checkEval(r.join(), "true,true,true,true,true");
});

testCase(1, function () {
function test(o, C) { return o instanceof C }
		  function C() {} var o = new C(), r = []
		  for (var i = 0; i < 3; i++) r.push(test(o, C))
		  C.prototype = {}; r.push(test(o, C))
		  r.push(test(o, C.bind(null)), test(new C(), C.bind(null)))
		  var log = []
		  var P = new Proxy(C, {get(t, k) { log.push(typeof k); return Reflect.get(t, k) }})
		  r.push(test(new C(), P), log.join())
		  checkEval(r.join(), "true,true,true,false,false,true,true,symbol,string");
});

testCase(2, function () {
function test(o, C) { return o instanceof C }
		  class A {} class B extends A {} var r = []
		  for (var i = 0; i < 3; i++) r.push(test(new B(), A), test(new A(), B))
		  class D { static [Symbol.hasInstance](v) { return v === 1 } }
		  r.push(test(1, D), test(new D(), D))
		  checkEval(r.join(), "true,false,true,false,true,false,true,false");
});

testCase(3, function () {
"use strict"
		  function test(o, C) { return o instanceof C }
		  function C() {} for (var i = 0; i < 3; i++) test({}, C)
		  var e = []
		  for (var bad of [{}, 1, {[Symbol.hasInstance]: 1}]) {
		    try { test({}, bad); e.push("none") } catch (x) { e.push(x.constructor.name) }
		  }
		  checkEval(e.join(), "TypeError,TypeError,TypeError");
});

;__ce.end(undefined);
